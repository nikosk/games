import * as THREE from 'three';
import './style.css';
import { Steering } from './input';
import { flapWings, loadModels, makeAnt, makeCart, makePickup, makePicnic } from './models';
import {
  type Branch, type FriendId, type Item, type Load, type Rand, type ZoneId,
  CHOOSE_AFTER, FOOD_VALUE, FRIENDS, ROAD_HALF, ZONES,
  anthillScale, applyHit, baseX, branchCenter, findHits, firstBranch, forkBranches, forkOptions, height,
  isObstacle, makeCourse, makeItems, makeRand, nearestBranch, parseSave, pickFriend,
} from './rules';
import * as sound from './sound';
import { type BuiltBranch, World } from './world';

const SAVE_KEY = 'ant-express-v1';
const CRUISE = 14;
const $ = <T extends HTMLElement>(sel: string) => document.querySelector(sel) as T;

await loadModels();

const canvas = $<HTMLCanvasElement>('#scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 520);
const steering = new Steering(canvas);

let save = parseSave(readSave());
function readSave(): string | null { try { return localStorage.getItem(SAVE_KEY); } catch { return null; } }
function writeSave(): void { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch { /* private mode */ } }

let rand: Rand = makeRand(1);
const world = new World(makeCourse(rand));
world.scene.add(makePicnic());
const cart = makeCart();
cart.group.rotation.order = 'YXZ';
world.scene.add(cart.group);

type Mode = 'title' | 'drive' | 'arrive' | 'home';
let mode: Mode = 'title';
let paused = false;
let s = 0;
let u = 0;
let uVel = 0;
let speed = 0;
let wobble = 0;
let slow = 1;
let boost = 0; // seconds of speed burst left
let boostLook = 0; // 0..1, eases the camera in and out of the burst
let sparkleClock = 0;
let shake = 0;
let combo = 0;
let lastPickup = 0;
let clock = 0;
let load: Load = { food: 0, friends: [] };
let current: BuiltBranch;
let pending: [BuiltBranch, BuiltBranch] | null = null;
let leaving: BuiltBranch | null = null;
let forks = 0;
let usedFriends: FriendId[] = [];
let homeTime = 0;
let debugSteer: number | null = null;
let snapCamera = true;
const forkPlan = new Map<number, [ZoneId, ZoneId]>();
const riders: THREE.Object3D[] = [];
const homeCast: THREE.Object3D[] = [];
const effects: ((dt: number) => boolean)[] = [];
const v1 = new THREE.Vector3();
const camPos = new THREE.Vector3();
const camLook = new THREE.Vector3();

function buildBranch(b: Branch, others: readonly Branch[], friend: FriendId): BuiltBranch {
  const items = makeItems(b, rand, friend);
  let fork: [ZoneId, ZoneId] | null = null;
  if (!b.last) {
    fork = forkOptions(rand, save.zones, b.dir === 0 ? null : b.zone);
    forkPlan.set(b.id, fork);
    items.push({ kind: 'post', branch: b.id, s: b.s1 - 6, lane: 0, taken: false });
  }
  return world.build(b, rand, items, others, fork && { left: fork[0], right: fork[1] }, anthillScale(save.food));
}

function newTrip(): void {
  world.clear();
  for (const r of riders) r.removeFromParent();
  riders.length = 0;
  for (const h of homeCast) h.removeFromParent();
  homeCast.length = 0;
  effects.length = 0;
  forkPlan.clear();
  rand = makeRand((Date.now() ^ (Math.random() * 1e9)) >>> 0);
  world.course = makeCourse(rand);
  s = 0; u = 0; uVel = 0; speed = 0; wobble = 0; slow = 1; combo = 0; forks = 0; boost = 0; boostLook = 0;
  pending = null; leaving = null;
  load = { food: 0, friends: [] };
  const first = pickFriend(rand, save.friends, []);
  usedFriends = [first];
  const b = firstBranch();
  current = buildBranch(b, [b], first);
  world.setSky('lawn');
  steering.reset();
  snapCamera = true;
  updateHud();
}

function startFork(parent: BuiltBranch): void {
  const options = forkPlan.get(parent.branch.id);
  if (!options) return;
  const last = forks === 1;
  const pair = forkBranches(parent.branch, options, last, parent.branch.id * 2 + 1);
  const f1 = pickFriend(rand, save.friends, usedFriends);
  const f2 = pickFriend(rand, save.friends, [...usedFriends, f1]);
  pending = [buildBranch(pair[0], pair, f1), buildBranch(pair[1], pair, f2)];
}

function candidates(): Branch[] {
  return pending && s >= pending[0].branch.s0 - 1 ? pending.map((p) => p.branch) : [current.branch];
}

function chooseFork(): void {
  if (!pending) return;
  const pick = nearestBranch(pending.map((p) => p.branch), s, u);
  const chosen = pending.find((p) => p.branch === pick) ?? pending[1];
  leaving = pending.find((p) => p !== chosen) ?? null;
  pending = null;
  current = chosen;
  forks++;
  const zone = chosen.branch.zone;
  if (!save.zones.includes(zone)) save.zones.push(zone);
  const friend = chosen.items.find((it) => it.kind === 'friend')?.friend;
  if (friend) usedFriends.push(friend);
  world.setSky(zone);
  sound.choose();
  toast(ZONES[zone].sign);
}

// ---- Hits and effects ----

function handleHit(it: Item, mesh: THREE.Object3D | undefined): void {
  const result = applyHit(load, it);
  if (FOOD_VALUE[it.kind]) {
    combo = clock - lastPickup < 1.2 ? combo + 1 : 0;
    lastPickup = clock;
    sound.pickup(combo);
    // A sugar cube or a whole line of crumbs gives a speed burst.
    if (it.kind === 'sugar' || combo % 6 === 5) startBoost();
    if (mesh) flyTo(mesh, () => cart.group.localToWorld(v1.set(0, 0.9, 1.4)), 0.25, () => { mesh.visible = false; });
  } else if (isObstacle(it.kind)) {
    sound.bump();
    wobble = 1;
    slow = 0.5;
    boost = 0;
    shake = 0.5;
    combo = 0;
    if (mesh && it.kind !== 'post') knockAside(mesh, Math.sign(mesh.position.x - cart.group.position.x) || 1);
    for (let i = 0; i < result.dropped; i++) dropCrumb(i);
  } else if (it.kind === 'puddle') {
    sound.splash();
    wobble = Math.max(wobble, 0.35);
    splashDrops();
  } else if (it.kind === 'friend' && mesh) {
    sound.friend();
    const f = mesh.getObjectByName('friend');
    const ring = mesh.getObjectByName('ring');
    if (ring) ring.visible = false;
    if (f && riders.length < cart.seats.length) {
      const seat = cart.seats[riders.length] as THREE.Vector3;
      riders.push(f);
      cart.body.attach(f);
      const start = f.position.clone();
      const startScale = f.scale.x;
      let t = 0;
      effects.push((dt) => {
        t = Math.min(1, t + dt * 2.2);
        f.position.lerpVectors(start, seat, t);
        f.position.y += Math.sin(t * Math.PI) * 2;
        f.scale.setScalar(startScale + (0.75 - startScale) * t);
        f.rotation.set(0, Math.PI * 0 + t * Math.PI * 2, 0);
        return t < 1;
      });
    }
    toast(FRIENDS.find((x) => x.id === it.friend)?.emoji ?? '');
  }
  updateHud();
}

function flyTo(obj: THREE.Object3D, target: () => THREE.Vector3, time: number, done: () => void): void {
  const start = obj.position.clone();
  let t = 0;
  effects.push((dt) => {
    t = Math.min(1, t + dt / time);
    obj.position.lerpVectors(start, target(), t);
    obj.position.y += Math.sin(t * Math.PI) * 1.2;
    obj.scale.setScalar(1 - t * 0.6);
    if (t >= 1) done();
    return t < 1;
  });
}

function knockAside(obj: THREE.Object3D, dir: number): void {
  let t = 0;
  effects.push((dt) => {
    t += dt;
    obj.position.x += dir * dt * 5 * Math.max(0, 1 - t * 2.5);
    obj.rotation.z -= dir * dt * 6 * Math.max(0, 1 - t * 2.5);
    return t < 0.4;
  });
}

function ballistic(obj: THREE.Object3D, vel: THREE.Vector3, life: number): void {
  world.scene.add(obj);
  let t = 0;
  const floor = obj.position.y;
  effects.push((dt) => {
    t += dt;
    vel.y -= 18 * dt;
    obj.position.addScaledVector(vel, dt);
    if (obj.position.y < floor - 0.3) { obj.position.y = floor - 0.3; vel.y = Math.abs(vel.y) * 0.4; }
    if (t > life) { obj.removeFromParent(); return false; }
    return true;
  });
}

function dropCrumb(i: number): void {
  const c = makePickup('crumb');
  cart.group.localToWorld(c.position.set(0, 0.8, 1.2));
  const side = i % 2 ? 1 : -1;
  ballistic(c, new THREE.Vector3(side * 3, 6, 4 + i * 2).applyEuler(new THREE.Euler(0, cart.group.rotation.y, 0)), 1.6);
}

const dropMat = new THREE.MeshBasicMaterial({ color: 0x9fdcff });
const dropGeo = new THREE.SphereGeometry(0.14, 6, 5);
function splashDrops(): void {
  for (let i = 0; i < 10; i++) {
    const d = new THREE.Mesh(dropGeo, dropMat);
    cart.group.localToWorld(d.position.set((i % 2 ? 1 : -1) * 0.9, 0.3, 0));
    ballistic(d, new THREE.Vector3((i % 2 ? 1 : -1) * (2 + Math.random() * 3), 4 + Math.random() * 4, 2 + Math.random() * 3).applyEuler(cart.group.rotation), 0.8);
  }
}

function startBoost(): void {
  if (boost <= 0) sound.whoosh();
  boost = 1.8;
}

const sparkleMats = [0xffe14d, 0xffffff, 0xffa8d8].map((color) => new THREE.MeshBasicMaterial({ color }));
const sparkleGeo = new THREE.OctahedronGeometry(0.13);
function sparkle(): void {
  const p = new THREE.Mesh(sparkleGeo, sparkleMats[Math.floor(Math.random() * 3)]);
  cart.group.localToWorld(p.position.set((Math.random() - 0.5) * 1.8, 0.4, 1.4));
  ballistic(p, new THREE.Vector3((Math.random() - 0.5) * 3, 2 + Math.random() * 3, 0).applyEuler(cart.group.rotation), 0.5);
}

// ---- Arrival at the anthill ----

function arriveHome(): void {
  mode = 'home';
  homeTime = 0;
  const delivered = load.food;
  const before = anthillScale(save.food);
  save.food += delivered;
  save.trips++;
  for (const f of load.friends) if (!save.friends.includes(f)) save.friends.push(f);
  writeSave();
  const after = anthillScale(save.food);
  const hill = current.anthill;
  sound.engineSpeed(0);
  sound.fanfare();
  if (hill) {
    const hole = () => hill.localToWorld(v1.set(0, 0.5, 6.9));
    const n = Math.min(delivered, 24);
    for (let i = 0; i < n; i++) {
      const c = makePickup(i % 4 === 3 ? 'berry' : 'crumb');
      let wait = 0.6 + i * 0.12;
      let started = false;
      effects.push((dt) => {
        wait -= dt;
        if (wait > 0) return true;
        if (!started) {
          started = true;
          cart.group.localToWorld(c.position.set(0, 1, 1.2));
          world.scene.add(c);
          sound.plop(i);
          cart.pile[Math.min(cart.pile.length - 1, Math.max(0, n - 1 - i))]!.visible = false;
          flyTo(c, hole, 0.45, () => c.removeFromParent());
        }
        return false;
      });
    }
    let t = 0;
    effects.push((dt) => {
      t = Math.min(1, t + dt / Math.max(1.5, n * 0.12 + 0.6));
      const k = before + (after - before) * t;
      hill.scale.setScalar(k);
      world.point(current.branch, current.branch.s1 + 3 + 7 * k, 0, hill.position); // front edge stays put
      return t < 1;
    });
    // Ants come out to cheer, friends hop off to join them.
    for (let i = 0; i < 4; i++) {
      const ant = makeAnt(1, i % 2 ? 0x6a3a2a : 0x4f2c22);
      world.point(current.branch, current.branch.s1 + 1.5 + (i % 2) * 0.8, (i - 1.5) * 1.9, ant.position);
      world.scene.add(ant);
      homeCast.push(ant);
    }
    riders.forEach((r, i) => {
      const spot = world.point(current.branch, current.branch.s1 - 2.5, [-2.8, 2.8, -4.6][i] ?? 0);
      world.scene.attach(r);
      homeCast.push(r);
      const start = r.position.clone();
      let k = 0;
      effects.push((dt) => {
        k = Math.min(1, k + dt * 1.5);
        r.position.lerpVectors(start, spot, k);
        r.position.y += Math.sin(k * Math.PI) * 2.5;
        r.rotation.y = 0;
        return k < 1;
      });
    });
    riders.length = 0;
  }
  setTimeout(() => {
    if (mode !== 'home') return;
    $('#delivered').textContent = String(delivered);
    $('#rode').textContent = load.friends.map((f) => FRIENDS.find((x) => x.id === f)?.emoji).join(' ');
    show('#home');
  }, 2600 + Math.min(delivered, 24) * 120);
}

// ---- UI ----

let toastTimer = 0;
function toast(text: string): void {
  const el = $('#toast');
  el.textContent = text;
  el.classList.remove('show');
  void el.offsetWidth;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove('show'), 1400);
}
function updateHud(): void {
  $('#food b').textContent = String(load.food);
  $('#riders').textContent = load.friends.map((f) => FRIENDS.find((x) => x.id === f)?.emoji).join('');
  $('#riders').hidden = !load.friends.length;
  cart.pile.forEach((p, i) => { p.visible = i < Math.ceil(load.food / 6); }); // full at ~70 food
}
function show(id: string | null): void {
  for (const sel of ['#title', '#home', '#paused']) $(sel).hidden = sel !== id;
  $('#hud').hidden = id !== null || mode === 'title';
}
function renderTitle(): void {
  $('#hill-total').textContent = String(save.food);
  $('#album').replaceChildren(...FRIENDS.map((f) => {
    const span = document.createElement('span');
    span.textContent = f.emoji;
    span.className = save.friends.includes(f.id) ? 'met' : 'unmet';
    return span;
  }));
}

// Tilt steering means no touches, so keep the screen from dimming while the game is open.
// The browser drops the lock when the page is hidden; take it again when it comes back.
let wakeLock: WakeLockSentinel | null = null;
async function keepAwake(): Promise<void> {
  if (wakeLock || document.hidden || !('wakeLock' in navigator)) return;
  try {
    wakeLock = await navigator.wakeLock.request('screen');
    wakeLock.addEventListener('release', () => { wakeLock = null; });
  } catch { /* not allowed here; nothing to do */ }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && mode !== 'title') void keepAwake(); });

function drive(): void {
  void keepAwake();
  sound.unlock();
  void steering.askForTilt();
  if (mode !== 'title') newTrip();
  mode = 'drive';
  paused = false;
  sound.honk();
  show(null);
}
$('#start').addEventListener('click', drive);
$('#again').addEventListener('click', drive);
$('#pause').addEventListener('click', () => { paused = true; sound.engineSpeed(0); show('#paused'); });
$('#resume').addEventListener('click', () => { paused = false; show(null); });
$('#restart').addEventListener('click', () => { paused = false; newTrip(); mode = 'drive'; show(null); });
const soundButton = $('#sound');
const paintSound = () => { soundButton.textContent = sound.isMuted() ? '🔇' : '🔊'; };
soundButton.addEventListener('click', () => { sound.setMuted(!sound.isMuted()); paintSound(); });
paintSound();
document.addEventListener('visibilitychange', () => {
  if (document.hidden && (mode === 'drive' || mode === 'arrive') && !paused) { paused = true; sound.engineSpeed(0); show('#paused'); }
});

// ---- Main loop ----

function step(dt: number): void {
  clock += dt;
  const prevS = s;
  const cur = current.branch;

  if (mode === 'drive' || mode === 'arrive') {
    boost = Math.max(0, boost - dt);
    let target = CRUISE * slow * (boost > 0 && mode === 'drive' ? 1.65 : 1);
    const stopAt = cur.s1 - 4;
    if (mode === 'drive' && cur.last && s > cur.s1 - 40) mode = 'arrive';
    if (mode === 'arrive') target = Math.min(target, Math.sqrt(Math.max(0, stopAt - s) * 9));
    const cands = candidates();
    const followed = nearestBranch(cands, s, u) ?? cur;
    const offRoad = Math.abs(u - branchCenter(followed, s)) > ROAD_HALF - 0.2;
    if (offRoad) target *= 0.75;
    speed += (target - speed) * Math.min(1, dt * (mode === 'arrive' ? 3 : boost > 0 ? 3.5 : 1.6));
    boostLook += ((boost > 0 ? 1 : 0) - boostLook) * Math.min(1, dt * 4);
    if (boost > 0 && (sparkleClock += dt) > 0.04) { sparkleClock = 0; sparkle(); }
    s += speed * dt;
    slow += (1 - slow) * Math.min(1, dt * 1.1);

    const steer = mode === 'arrive' ? 0 : debugSteer ?? steering.value(dt);
    uVel += (steer * 8 - uVel) * Math.min(1, dt * 8);
    u += uVel * dt + (branchCenter(followed, s) - branchCenter(followed, prevS));
    if (mode === 'arrive') u += (branchCenter(cur, s) - u) * Math.min(1, dt * 2);
    const near = nearestBranch(candidates(), s, u) ?? cur;
    const c = branchCenter(near, s);
    const lim = ROAD_HALF + 1.5;
    if (u > c + lim) { u = c + lim; uVel = Math.min(uVel, 0); }
    if (u < c - lim) { u = c - lim; uVel = Math.max(uVel, 0); }
    if (offRoad) wobble = Math.max(wobble, 0.12);

    if (!pending && !cur.last && s > cur.s1 - 210) startFork(current);
    if (pending && s >= pending[0].branch.s0 + CHOOSE_AFTER) chooseFork();
    for (const b of [current, ...(pending ?? [])]) {
      const list = candidates();
      if (!list.includes(b.branch) && b !== current) continue;
      for (const it of findHits(b.items, list, prevS, s, u)) handleHit(it, b.meshes.get(it));
    }
    for (const b of [...world.built]) {
      if (b === current || pending?.includes(b)) continue;
      if (b === leaving ? s > b.branch.s0 + 150 : s > b.branch.s1 + 30) {
        world.remove(b);
        if (b === leaving) leaving = null;
      }
    }
    sound.engineSpeed(paused ? 0 : speed);
    if (mode === 'arrive' && stopAt - s < 0.4) arriveHome();
  }
  if (mode === 'home') homeTime += dt;

  // Cart pose
  const f = nearestBranch(candidates(), s, u) ?? cur;
  const x = (q: number) => baseX(world.course, q) + branchCenter(f, q);
  const dxds = x(s + 1) - x(s) + uVel / Math.max(speed, 4);
  cart.group.position.set(baseX(world.course, s) + u, height(world.course, s), -s);
  cart.group.rotation.set(Math.atan(height(world.course, s + 1) - height(world.course, s)), -Math.atan(dxds), 0);
  wobble = Math.max(0, wobble - dt * 1.6);
  cart.body.rotation.z = -uVel * 0.025 + Math.sin(clock * 24) * 0.2 * wobble;
  cart.body.position.y = Math.abs(Math.sin(clock * 14)) * 0.35 * wobble + Math.abs(Math.sin(clock * speed * 0.9)) * 0.03;
  for (const w of cart.wheels) w.rotation.x -= (speed * dt) / 0.34;
  riders.forEach((r, i) => { flapWings(r, clock); r.position.y = (cart.seats[i]?.y ?? 0.6) + Math.abs(Math.sin(clock * 6 + i)) * 0.08; });

  // Camera
  if (mode === 'title') {
    const a = clock * 0.25;
    camPos.set(Math.sin(a) * 7, 3.2, 4 + Math.cos(a) * 7);
    camLook.set(0, 0.8, 0);
    camera.position.copy(camPos);
  } else if (mode === 'home') {
    const k = current.anthill?.scale.x ?? 1;
    const end = current.branch.s1;
    world.point(current.branch, end + 2, 0, v1);
    v1.y += 1.5 + k;
    camLook.lerp(v1, Math.min(1, dt * 2));
    world.point(current.branch, end - 13 - 3 * k, Math.sin(homeTime * 0.3) * 7, v1);
    v1.y += 3.5 + k * 1.5;
    camera.position.lerp(v1, Math.min(1, dt * 1.5));
  } else {
    const lane = u - branchCenter(f, s);
    const cs = s - 6.5;
    const ls = s + 14;
    camPos.set(x(cs) + lane * 0.65, height(world.course, cs) + 2.9, -cs);
    v1.set(x(ls) + lane * 0.45, height(world.course, ls) + 0.7, -ls);
    const k = snapCamera ? 1 : Math.min(1, dt * 7);
    snapCamera = false;
    camera.position.lerp(camPos, k);
    camLook.lerp(v1, k);
    shake = Math.max(0, shake - dt * 2);
    if (shake) camera.position.y += Math.sin(clock * 50) * shake * 0.25;
  }
  const fov = (camera.aspect < 1 ? 75 : 62) + boostLook * 12;
  if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }
  camera.lookAt(camLook);

  for (let i = effects.length - 1; i >= 0; i--) if (!effects[i]!(dt)) effects.splice(i, 1);
  for (const [i, h] of homeCast.entries()) {
    flapWings(h, clock);
    const base = h.userData.y ?? (h.userData.y = h.position.y);
    if (homeTime > 1.2) h.position.y = base + Math.abs(Math.sin(homeTime * 5 + i)) * 0.8;
  }
  world.animate(clock, s);
  world.updateGround(camera.position, dt);
}

function resize(): void {
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.fov = camera.aspect < 1 ? 75 : 62;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
resize();

newTrip();
renderTitle();
show('#title');
camLook.set(0, 0.8, 0);

let last = performance.now();
renderer.setAnimationLoop((now) => {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!paused) step(dt);
  renderer.render(world.scene, camera);
});

// Let a dev console drive it.
Object.assign(window, { antExpress: { get s() { return s; }, get mode() { return mode; }, get speed() { return speed; }, get load() { return load; }, jump: (to: number) => { s = to; }, get items() { return current.items; },
  /** Fast-forward the game; steer() returns -1..1 for the cart's lane offset. */
  run: (seconds: number, steer?: (lane: number, items: Item[], s: number) => number) => {
    for (let t = 0; t < seconds; t += 1 / 60) {
      debugSteer = steer ? steer(u - branchCenter(current.branch, s), current.items, s) : null;
      step(1 / 60);
    }
    debugSteer = null;
  } } });
