import { paintUnderstory, understory } from './understory';
import { grassBlade, grassRow, gap, legLength, spacing } from './grass';
import { paintBee } from './bee';
import { stops, Shake } from './meadow';
import { drawBankPlants, drawFlora, drawWoodland } from './flora';
import { landscape, routeHeight, soilHeight } from './landscape';
import { confetti } from './confetti';
import { ink } from './ink';
import { blossom, hive } from './garden';
import { clamp, readTilt, tiltInput, type Tilt } from './tilt';

const canvas = document.querySelector('canvas')!;
const ctx = canvas.getContext('2d')!;
const foreground = document.querySelector<HTMLCanvasElement>('#foreground')!;
const front = foreground.getContext('2d')!;
const passingCanvas = document.createElement('canvas');
const passing = passingCanvas.getContext('2d')!;
const bee = document.querySelector<HTMLElement>('#bee')!;
const beeArt = bee.querySelector('canvas')!;
const hud = document.querySelector<HTMLElement>('#hud')!;
const score = document.querySelector<HTMLOutputElement>('#score')!;
const center = document.querySelector<HTMLButtonElement>('#center')!;
const panel = document.querySelector<HTMLElement>('#panel')!;
const heading = document.querySelector<HTMLElement>('#heading')!;
const instructions = document.querySelector<HTMLElement>('#instructions')!;
const fly = document.querySelector<HTMLButtonElement>('#fly')!;

const hint = document.querySelector<HTMLElement>('#hint')!;
const launchButton = document.querySelector<HTMLButtonElement>('#launch')!;
const shake = new Shake();
let leg = 0;
let rest = 0;
let perched = false;
let rowPassed = 0;
let blocked = false;
let missed = false;
let visits = 0;
function cruiseHeight() { return routeHeight(leg,elapsed/legLength); }
function cameraY() {
  const offset = Math.sign(y)*Math.min(.88,.63+.22*Math.max(0,Math.abs(y)-.63),Math.abs(y));
  return Math.max(soilHeight+.25,cruiseHeight()+y-offset);
}
let landing = -1;
let landX = 0, landY = 0;
let animation = 0;
let homeTime = -1;
const balconyDescent = 1.15;
const victoryDuration = 3.2;
function beeSize() { return clamp(Math.min(width,height)*.16,76,142); }
let launchGrace = 0;
let gravityBase: number[] | undefined;
const gardenFlowers = new Set<string>();
try {
  for (const kind of (localStorage.getItem('bee-express-garden') ?? '').split(',')) {
    if (stops.some(stop => stop.name === kind)) gardenFlowers.add(kind);
  }
} catch { /* The garden can grow for this session. */ }
let audio: AudioContext | undefined;
function note(pitch: number, delay = 0) {
  if (!audio || audio.state !== 'running') return;
  const start = audio.currentTime + delay;
  const oscillator = audio.createOscillator(), gain = audio.createGain();
  oscillator.frequency.value = pitch;
  gain.gain.setValueAtTime(.0001, start);
  gain.gain.exponentialRampToValueAtTime(.075, start + .012);
  gain.gain.exponentialRampToValueAtTime(.0001, start + .24);
  oscillator.connect(gain); gain.connect(audio.destination);
  oscillator.start(start); oscillator.stop(start + .25);
}
const keys = new Set<string>();

let latest: Tilt | undefined;
let neutral: Tilt | undefined;
let active = false;
let elapsed = 0;
let collected = 0;
let x = 0;
let y = 0;
let steerX = 0;
let steerY = 0;
let flash = 0;

let width = 0;
let height = 0;

function onMotion(event: DeviceMotionEvent) {
  const gravity = event.accelerationIncludingGravity;
  const acceleration = event.acceleration;
  let ax = acceleration?.x, ay = acceleration?.y, az = acceleration?.z;
  if (gravity && gravity.x != null && gravity.y != null && gravity.z != null) {
    const values = [gravity.x, gravity.y, gravity.z];
    gravityBase ??= values.slice();
    if (ax == null || ay == null || az == null) {
      [ax, ay, az] = values.map((value, i) => value - gravityBase![i]!);
    }
    values.forEach((value,i) => { gravityBase![i]! += (value - gravityBase![i]!) * .12; });
  }
  if (perched && rest >= 1.2 && ax != null && ay != null && az != null &&
      shake.sample(ax, ay, az, performance.now())) launch();
  if (!gravity || gravity.x === null || gravity.y === null || gravity.z === null) return;
  if (Math.hypot(gravity.x, gravity.y, gravity.z) < 1) return;
  const screenAngle = window.screen.orientation?.angle ?? window.orientation ?? 0;
  latest = readTilt(gravity.x, gravity.y, gravity.z, screenAngle);
  if (neutral?.screenAngle !== screenAngle) neutral = latest;
}

window.addEventListener('devicemotion', onMotion);
// The shelf can hold focus while the game is playing in its iframe.
if (window.parent !== window) {
  try {
    window.parent.addEventListener('devicemotion', onMotion);
    window.addEventListener('pagehide', () => window.parent.removeEventListener('devicemotion', onMotion));
  } catch { /* The game can also run outside the shelf. */ }
}

function onKey(event: KeyboardEvent) {
  if (event.code === 'Space' && perched) {
    event.preventDefault();
    if (event.type === 'keydown' && !event.repeat) launch();
    return;
  }
  if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
  event.preventDefault();
  if (event.type === 'keydown') keys.add(event.key);
  else keys.delete(event.key);
}
window.addEventListener('keydown', onKey);
window.addEventListener('keyup', onKey);
window.addEventListener('blur', () => keys.clear());
document.addEventListener('gesturestart', (event) => event.preventDefault());

function recenter() {
  neutral = latest;
  steerX = 0;
  steerY = 0;
}
center.addEventListener('click', recenter);

fly.addEventListener('click', async () => {
  fly.disabled = true;
  try {
    audio ??= new AudioContext();
    void audio.resume().catch(() => {});
  } catch { /* Silent flight on browsers without Web Audio. */ }
  const motion = window.DeviceMotionEvent as (typeof DeviceMotionEvent & {
    requestPermission?: () => Promise<string>;
  }) | undefined;
  try { await motion?.requestPermission?.(); } catch { /* Arrow keys remain available. */ }
  recenter();
  keys.clear();
  leg = rest = elapsed = collected = x = y = flash = launchGrace = 0;
  perched = false;
  homeTime = -1; visits = 0; missed = false;
  rowPassed = leg * 6;
  blocked = false;
  landing = -1;
  panel.classList.remove('homecoming');
  score.value = 'Pollen 0';
  panel.hidden = true;
  hud.hidden = false;
  active = true;
  fly.disabled = false;
});

function resize() {
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  const ratio = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  foreground.width = canvas.width;
  foreground.height = canvas.height;
  front.setTransform(ratio,0,0,ratio,0,0);
  passingCanvas.width = canvas.width;
  passingCanvas.height = canvas.height;
  passing.setTransform(ratio,0,0,ratio,0,0);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}
window.addEventListener('resize', resize);
resize();

function launch() {
  if (!perched || rest < 1.2) return;
  perched = false;
  bee.classList.remove('perched');
  launchButton.hidden = true;
  hint.textContent = '';
  missed = false;
  leg++;
  rowPassed = leg * 6;
  blocked = false;
  landing = -1;
  elapsed = 0;
  launchGrace = .55;
  note(392); note(659,.09);
}
launchButton.addEventListener('click', launch);

function obstruction(row: number) {
  ctx.save();
  ctx.resetTransform();
  const bx = width*(.5+x*.4), by = height*(.49-(cruiseHeight()+y)*.31);
  const radius = Math.min(width,height)*.019;
  const samples=[[0,0],[1,0],[-1,0],[0,1],[0,-1]];
  const contact=(shape:Path2D) => samples.some(([dx,dy]) =>
    ctx.isPointInPath(shape,bx+dx!*radius,by+dy!*radius));
  const plants=understory(width,height,row);
  let message = '';
  if (contact(plants.branch) || contact(plants.secondBranch)) message = 'Duck around the branch';
  else if (contact(plants.root) || contact(plants.vine) || contact(plants.stalk)) message = 'Steer past the roots and stems';
  else if ([-1,1].some(side => [0,1,2,3].some(index =>
    contact(grassBlade(width,height,row,index,side,1).outline)))) message = 'Tilt around the blade';
  ctx.restore();
  return message;
}

function overPollen(stop: typeof stops[number]) {
  const dx = (x-stop.x)*width*.40, dy = (stop.y-y)*height*.31;
  const angle = stop.x<0 ? -.32 : .26;
  const along = dx*Math.cos(angle)+dy*Math.sin(angle);
  const across = (-dx*Math.sin(angle)+dy*Math.cos(angle))/stop.tiltScale;
  return Math.hypot(along,across) < Math.min(height*.32,width*.25)*.37;
}

function update(dt: number) {
  const stop = stops[leg];
  if (homeTime >= 0) {
    const previous = homeTime;
    homeTime += dt;
    const t = Math.min(1,homeTime/balconyDescent);
    const ease = t*t*(3-2*t);
    x = landX*(1-ease);
    y = landY*(1-ease) + beeSize()*.23/(height*.31)*ease + .21*Math.sin(t*Math.PI);
    steerX *= Math.exp(-5*dt);
    if (previous < balconyDescent && homeTime >= balconyDescent) {
      note(523); note(659,.18); note(784,.36); note(1047,.68);
    }
    if (homeTime >= balconyDescent + victoryDuration) finish();
    return;
  }
  if (landing >= 0 && stop) {
    landing = Math.min(1,landing+dt/.95);
    const ease = landing*landing*(3-2*landing);
    x = landX+(stop.x-landX)*ease;
    y = landY+(stop.y-landY)*ease+.13*Math.sin(Math.PI*landing);
    steerX *= Math.exp(-dt*5);
    if (landing === 1) {
      landing = -1; perched = true; rest = 0;
      bee.classList.add('perched'); shake.reset();
      visits++;
      gardenFlowers.add(stop.name);
      hint.textContent = 'Gathering ' + stop.name.toLowerCase() + ' pollen…';
      note(523); note(659,.13); note(784,.26); note(988,.42);
    }
    return;
  }
  if (perched) {
    const previous = rest;
    rest += dt;
    if (previous < 1.2 && rest >= 1.2) {
      collected += 5;
      score.value = 'Pollen ' + collected;
      hint.textContent = 'Shake to take flight';
      launchButton.hidden = false;
      shake.reset();
      note(784);
    }
    return;
  }
  launchGrace = Math.max(0, launchGrace - dt);
  const tilt = launchGrace === 0 && latest && neutral ? tiltInput(latest, neutral) : { x: 0, y: 0 };
  const input = keys.size === 0 ? tilt : {
    x: Number(keys.has('ArrowRight')) - Number(keys.has('ArrowLeft')),
    y: Number(keys.has('ArrowUp')) - Number(keys.has('ArrowDown')),
  };
  const blend = 1 - Math.exp(-dt * 13);
  steerX += (input.x - steerX) * blend;
  steerY += (input.y - steerY) * blend;
  x = clamp(x + steerX * dt * 1.5, -1, 1);
  y = clamp(y + steerY * dt * 2.45, Math.max(-7,soilHeight+.24-cruiseHeight()), 7);
  const distance = leg*legLength + elapsed;
  const row = rowPassed + 1;
  flash = Math.max(0,flash-dt*1.6);
  if (distance + dt >= row*spacing - .000001) {
    const contact = obstruction(row);
    if (contact) {
      elapsed = row*spacing - leg*legLength;
      if (!blocked) { note(147); flash = 1; }
      blocked = true;
      hint.textContent = contact;
      return;
    }
    blocked = false;
    rowPassed = row;
  }
  elapsed = stop ? elapsed+dt : Math.min(legLength,elapsed+dt);
  if (stop) {
    if (elapsed >= legLength && overPollen(stop)) {
      landing = 0; landX = x; landY = y;
      elapsed = legLength;
      hint.textContent = '';
    } else if (elapsed >= legLength+.28) {
      missed = true;
      leg++;
      elapsed -= legLength;
      hint.textContent = '';
    } else if (elapsed > legLength - 2) hint.textContent = 'Land on the golden center';
    else if (!flash) hint.textContent = leg === 0 && elapsed < 4 ? 'Weave through the tall grass' : '';
    return;
  }
  if (elapsed < legLength) {
    if (!flash) hint.textContent = 'Home to the hive!';
    return;
  }
  hint.textContent = '';
  landX = x; landY = y;
  homeTime = 0;
  hud.hidden = true;
}

function finish() {
  let honey = collected;
  try {
    honey += Math.max(0, Number(localStorage.getItem('bee-express-honey')) || 0);
    localStorage.setItem('bee-express-honey', String(honey));
    localStorage.setItem('bee-express-garden', [...gardenFlowers].join(','));
  } catch { /* The trip still counts when storage is unavailable. */ }
  active = false;
  hud.hidden = true;
  panel.classList.add('homecoming');
  heading.textContent = 'Back at the hive!';
  instructions.textContent = `${visits} ${visits === 1 ? 'flower' : 'flowers'} visited. You brought home ${collected} pollen! Hive stores: ${honey}.`;
  fly.textContent = 'Fly again';
  panel.hidden = false;
  fly.focus({ preventScroll: true });
}

function draw() {
  const middle = width / 2;

  const flightCenter = height * 0.49;
  const spanX = width * 0.40;
  const spanY = height * 0.31;
  const beeX = middle + x * spanX;
  const eye = cameraY();
  const altitude = cruiseHeight()+y;
  const beeY = flightCenter - (altitude-eye) * spanY;

  ctx.clearRect(0, 0, width, height);
  const stop = stops[leg];
  const distance = leg*legLength + elapsed;
  landscape(ctx,width,height,eye,distance,x);
  drawWoodland(ctx,width,height,eye,distance,x);
  const nearest = Math.max(0,Math.ceil((distance-.80)/spacing));
  const farthest = nearest + 6;
  const flowerRow = (leg+1)*6;
  front.clearRect(0,0,width,height);
  const drawRow = (row: number) => {
    const ahead = row*spacing-distance;
    const scale = 1/(1+ahead*.81);
    const fade = clamp((ahead+.8)/.23,0,1);
    const sheet = ahead < -.08 && fade < 1;
    const layer = sheet ? passing : ahead < -.08 ? front : ctx;
    if (sheet) passing.clearRect(0,0,width,height);
    layer.save();
    layer.translate(x*spanX*(1-scale)*.74,0);
    if (!sheet) layer.globalAlpha = fade;
    layer.translate(0,eye*spanY*scale);
    drawBankPlants(layer,width,height,row,scale,gap(row));
    grassRow(layer,width,height,row,scale);
    drawFlora(layer,width,height,row,scale,gap(row));
    layer.translate(middle,flightCenter);
    layer.scale(scale,scale);
    layer.translate(-middle,-flightCenter);
    paintUnderstory(layer,width,height,row);
    layer.restore();
    if (sheet) {
      // Fade a passing row as one sheet so its ink outlines don't show through.
      front.save(); front.resetTransform(); front.globalAlpha = fade;
      front.drawImage(passingCanvas,0,0); front.restore();
    }
  };
  for (let row=farthest;row>flowerRow && row>=nearest;row--) drawRow(row);
  if (!active || !stop) {
    for (const [index,kind] of [...gardenFlowers].entries()) {
      const side = index%2 ? 1 : -1;
      for (let i=0;i<3;i++) {
        blossom(ctx,width*(.5+side*(.29+i*.068)),height*(.84+i*.035-(index>>1)*.075),height*(.03+i*.006),kind);
      }
    }
  }
  let beaconX = 0, beaconY = 0, beaconOpacity = 0;
  if (stop) {
    const scale = 1 / (1 + (legLength - elapsed) * .81);
    const bearing = .47+.53*scale;
    const fx = middle + spanX*(stop.x*bearing + x*(1-bearing)*.74);
    const fy = flightCenter - spanY*(routeHeight(leg,1)+stop.y-eye)*scale;
    beaconX=fx; beaconY=clamp(fy,height*.12,height*.89);
    beaconOpacity=clamp((legLength-elapsed-1.0)/1.8,0,1);
    const r = Math.min(height*.32,width*.25)*scale;
    const high = routeHeight(leg,1)>4;
    const side=stop.x<0 ? -1 : 1;
    ctx.beginPath(); ctx.moveTo(fx,fy);
    ctx.bezierCurveTo(fx+side*r*.48,fy+r*1.6,
      fx+side*r*(high?3.6:.6),fy+r*(high?1.7:1.9),
      fx+side*r*(high?4.6:.35),fy+(routeHeight(leg,1)+stop.y-soilHeight)*spanY*scale);
    ctx.lineCap='round';
    ctx.lineWidth = r*.13+Math.max(2,r*.05); ctx.strokeStyle=ink; ctx.stroke();
    ctx.lineWidth = r*.13; ctx.strokeStyle=high?'#b5733f':'#3fae4f'; ctx.stroke();
    if(high){
      for(let i=1;i<=3;i++){
        ctx.fillStyle=i%2?'#45b44a':'#6ccf55';ctx.beginPath();
        ctx.ellipse(fx+side*i*r*.14,fy+i*r*.30,r*.22,r*.078,side*.52,0,7);ctx.fill();
        ctx.lineWidth=Math.max(1.5,r*.025);ctx.strokeStyle=ink;ctx.stroke();
      }
    }
    ctx.save(); ctx.translate(fx,fy);
    ctx.rotate(stop.x < 0 ? -.32 : .26); ctx.scale(1,stop.tiltScale);
    blossom(ctx,0,0,r,stop.name);
    const settle = perched ? 1 : Math.max(0,landing);
    if (settle) {
      ctx.fillStyle = 'rgba(77,51,25,' + (.24*settle) + ')';
      ctx.beginPath(); ctx.ellipse(0,4,r*.10,r*.17,0,0,Math.PI*2); ctx.fill();
    }
    for (let i = 0; i < 18; i++) {
      const angle = i * 2.4, radius = r*.30*Math.sqrt(i/18);
      const gather = perched ? clamp(1-rest/1.2,0,1) : 1;
      ctx.fillStyle = '#ffe690'; ctx.beginPath();
      ctx.arc(Math.cos(angle)*radius*gather,Math.sin(angle)*radius*gather,Math.max(1,r*.029),0,Math.PI*2); ctx.fill();
    }
    ctx.restore();
  }
  if (!stop && homeTime<0) hive(ctx,width,height,1/(1+(legLength-elapsed)*.81));
  for(let row=Math.min(flowerRow,farthest);row>=nearest;row--) drawRow(row);
  if (homeTime>=0) hive(ctx,width,height,1);
  if (stop && beaconOpacity>0) {
    // A pollen glint traces the bearing even when a close blade crosses the bloom.
    const r=clamp(height*.017,7,15);
    front.save(); front.globalAlpha=beaconOpacity;
    const glow=front.createRadialGradient(beaconX,beaconY,0,beaconX,beaconY,r*2.7);
    glow.addColorStop(0,'#fff2aca8');glow.addColorStop(1,'#ffec9900');
    front.fillStyle=glow;front.fillRect(beaconX-r*2.7,beaconY-r*2.7,r*5.4,r*5.4);
    blossom(front,beaconX,beaconY,r,stop.name); front.restore();
  }
  const lastFlower = stops[leg-1];
  if (lastFlower && elapsed < .85) {
    const lift = elapsed/.85;
    const r = Math.min(height*.32,width*.25)*(1+lift*1.1);
    // The bee rises above the flower immediately after takeoff.
    ctx.save(); const spread = missed ? 1+lift*1.9 : 1;
    ctx.translate(beeX+(lastFlower.x-x)*spanX*spread,
      beeY+(altitude-routeHeight(leg,0)-lastFlower.y)*spanY*spread + height*lift*lift*(missed ? .25 : 1));
    if (missed) ctx.globalAlpha=1-lift;
    ctx.rotate(lastFlower.x<0 ? -.32 : .26); ctx.scale(1,lastFlower.tiltScale);
    blossom(ctx,0,0,r,lastFlower.name); ctx.restore();
  }
  if (flash > 0) {
    ctx.strokeStyle = `rgba(255, 186, 36, ${flash})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(beeX, beeY, 26 + (1 - flash) * 38, 0, Math.PI * 2);
    ctx.stroke();
  }
  const atHome = homeTime >= 0;
  const settled = atHome ? Math.min(1,homeTime/balconyDescent) : perched ? 1 : Math.max(0,landing);
  const danceTime = atHome ? homeTime-balconyDescent : rest;
  const duration = atHome ? victoryDuration : 1.15;
  const dancing = (atHome || perched) && danceTime>0 && danceTime<duration;
  const amplitude = dancing ? Math.min(1,danceTime*8,(duration-danceTime)*8) : 0;
  const phase = danceTime*Math.PI*(atHome ? 3 : 4);
  const step = Math.sin(phase)*amplitude;
  const sway = step*beeSize()*(atHome ? .19 : .10);
  const hop = Math.abs(Math.sin(phase))*amplitude*beeSize()*(atHome ? .19 : .045);
  const targetX = (stop?.x ?? 0)-x;
  const targetY = routeHeight(leg,1)+(stop?.y ?? 0)-altitude;
  const guide = clamp(targetX*18,-19,19)*(1-settled);
  const pitch = clamp(targetY*.22,-1,1)*(1-settled);
  const angle = guide + steerX*13 + (atHome ? 0 : settled*(x<0 ? -19 : 15)) + step*(atHome ? 21 : 16);
  paintBee(beeArt,animation,settled,steerX,step,pitch);
  if (active && (perched || atHome) && danceTime>=0) confetti(front,beeX,beeY,beeSize(),danceTime,atHome);
  bee.style.transform = `translate(${beeX+sway}px, ${beeY-hop}px) translate(-50%, -50%) rotate(${angle}deg) scale(${1-.08*settled})`;
}

let lastFrame = performance.now();
function frame(now: number) {
  const dt = clamp((now - lastFrame) / 1000, 0, 0.05);
  lastFrame = now;
  animation += dt;
  if (active) update(dt);
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
