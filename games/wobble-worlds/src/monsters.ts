import { levelPicker } from "./picker";
import * as T from "three";
import { digit, group, shadow } from "./art";
import { chase, yards, radius, type Point } from "./chase";
import meadow from "./assets/meadow.webp";
import critters from "./assets/critters.webp";

// The poses share one texture. Each quad samples its own part of the sheet.
const cuts = [
  [4, 16, 155, 148],
  [161, 6, 315, 149],
  [322, 9, 478, 149],
  [483, 16, 638, 149],
  [12, 171, 149, 309],
  [167, 162, 315, 305],
  [333, 166, 478, 309],
  [494, 170, 627, 309],
  [12, 323, 152, 470],
  [165, 321, 316, 469],
  [329, 319, 475, 470],
  [490, 324, 629, 470],
  [6, 487, 155, 629],
  [168, 488, 315, 629],
  [340, 485, 458, 629],
  [490, 500, 630, 620],
] as const;
const loader = new T.TextureLoader();
const texture = loader.load(critters),
  lawn = loader.load(meadow);
texture.colorSpace = lawn.colorSpace = T.SRGBColorSpace;
const clay = new T.MeshBasicMaterial({
  map: texture,
  transparent: true,
  alphaTest: 0.08,
  depthWrite: false,
});
const poses = cuts.map(([x, y, r, b]) => {
  const shape = new T.PlaneGeometry();
  const uv = shape.attributes.uv!;
  for (let i = 0; i < 4; i++)
    uv.setXY(i, (uv.getX(i) ? r : x) / 640, 1 - (uv.getY(i) ? y : b) / 640);
  return shape;
});
const circle = new T.RingGeometry(0.87, 1, 64);
const gold = new T.MeshBasicMaterial({
  color: 0xffbd12,
  side: T.DoubleSide,
  depthWrite: false,
});
const white = new T.MeshBasicMaterial({
  color: 0xffffff,
  side: T.DoubleSide,
  depthWrite: false,
});
const ground = new T.MeshBasicMaterial({ map: lawn, depthWrite: false });
const square = new T.PlaneGeometry();
export function savedYard() {
  try {
    const n = Number(localStorage.getItem("wobble.yard"));
    if (yards[n]) return n;
  } catch {}
  return 0;
}
export function playMonsters(
  level: number,
  tone: (a: number, b: number, delay?: number) => void,
  open: (world: number, stage?: number) => void,
  renderer: T.WebGLRenderer,
) {
  const overlay = document.createElement("div");
  overlay.className = "yard";
  overlay.innerHTML =
    "<strong>Eat smaller ones!</strong><span>Drag to guide the orange monster</span><button hidden></button>";
  document.body.insertBefore(overlay, document.querySelector("nav"));
  const title = overlay.querySelector("strong")!,
    hint = overlay.querySelector("span")!,
    next = overlay.querySelector("button")!;
  try {
    localStorage.setItem("wobble.yard", String(level));
  } catch {}
  const scene = new T.Scene();
  const notes: { el: HTMLElement; birth: number }[] = [];
  let started = false,
    clock = 0,
    won = 0,
    goal: Point | undefined;
  const picker = levelPicker(
    "Yard",
    level,
    yards.length,
    (i) => open(2, i),
    () => {
      goal = undefined;
    },
  );
  const game = chase(level, (e) => {
    if (e.kind === "win") {
      won = clock;
      title.textContent = "Biggest monster!";
      hint.hidden = true;
      [392, 494, 587, 784, 988].forEach((n, i) => tone(n, n, 0.12 * i));
      return;
    }
    if (e.kind === "catch") {
      tone(170, 75);
      tone(210, 95, 0.18);
      tone(230, 68, 0.36);
    } else if (e.kind === "spit") {
      tone(130, 920);
      tone(810, 200, 0.17);
      goal = undefined;
    } else {
      tone(530, 115);
      tone(320, 680, 0.1);
    }
    const el = document.createElement("em");
    el.textContent = e.sum || (e.kind === "catch" ? "Nom nom…" : "Ptooey!");
    el.style.left = Math.max(11, Math.min(89, (e.x / width) * 100)) + "%";
    el.style.top = Math.max(21, (e.y / height) * 100 - 11) + "%";
    overlay.append(el);
    notes.push({ el, birth: clock });
  });
  const { hero, monsters, rocks, berries, width, height } = game;
  const camera = new T.OrthographicCamera(
    -width / 2,
    width / 2,
    height / 2,
    -height / 2,
    1,
    4000,
  );
  camera.position.set(width / 2, 1600, height / 1.6 + 1200);
  camera.lookAt(width / 2, 0, height / 1.6);
  const floor = new T.Mesh(square, ground);
  floor.renderOrder = -2;
  floor.rotation.x = -Math.PI / 2;
  floor.scale.set(width, height / 0.8, 1);
  floor.position.set(width / 2, 0, height / 1.6);
  scene.add(floor);
  function ring(mat: T.MeshBasicMaterial) {
    const r = new T.Mesh(circle, mat);
    r.rotation.x = -Math.PI / 2;
    scene.add(r);
    return r;
  }
  const halo = ring(gold),
    rim = ring(white),
    destination = ring(white);
  function figure() {
    const root = group(scene);
    const base = new T.Sprite(shadow);
    const body = new T.Mesh(poses[0], clay);
    const label = group(root);
    root.add(base, body);
    let number = 0;
    function paint(
      p: Point,
      id: number,
      w: number,
      lift: number,
      n = 0,
      tilt = 0,
    ) {
      const [x, y, r, b] = cuts[id]!;
      const h = (w * (b - y)) / (r - x);
      const aspect = innerWidth / innerHeight / (width / height);
      const correction = Math.max(0.82, Math.min(1.4, 1 / aspect));
      root.position.set(p.x, 0, p.y / 0.8);
      base.scale.set(w * 1.35 * correction, w * 0.4, 1);
      base.position.set(0, 2, w * 0.29);
      base.renderOrder = 1;
      body.geometry = poses[id]!;
      body.quaternion.copy(camera.quaternion);
      body.rotateZ(tilt);
      body.scale.set(w * correction, h, 1);
      body.position.set(0, lift / 0.6, 0);
      body.renderOrder = 2 + Math.round(p.y);
      if (number !== n) {
        label.clear();
        if (n) digit(label, n, 0);
        number = n;
      }
      label.position.set(0, lift / 0.6, h * 0.32);
      label.scale.set(53 * correction, 53, 53);
      for (const item of label.children) item.renderOrder = 2000;
    }
    return { root, paint };
  }
  const actors = monsters.map(() => figure());
  const fruits = [figure(), figure(), figure()];
  const props = rocks.map(() => figure());
  const crown = figure();
  next.textContent =
    level === yards.length - 1 ? "Islands ★" : "Next playground ›";
  next.onclick = () =>
    level === yards.length - 1 ? open(-1) : open(2, level + 1);
  function steer(e: PointerEvent) {
    if (!e.isPrimary || won || game.chewing || game.flight) return;
    started = true;
    goal = {
      x: (e.clientX / innerWidth) * width,
      y: (e.clientY / innerHeight) * height,
    };
  }
  overlay.onpointerdown = (e) => {
    if (won || !e.isPrimary) return;
    overlay.setPointerCapture(e.pointerId);
    steer(e);
  };
  overlay.onpointermove = (e) => {
    if (overlay.hasPointerCapture(e.pointerId)) steer(e);
  };
  overlay.onpointerup = overlay.onpointercancel = () => {
    goal = undefined;
  };
  function draw() {
    if (!won && started) {
      const count = "You • " + hero.n;
      if (title.textContent !== count) title.textContent = count;
      const message = game.chewing
        ? "Here comes the bounce!"
        : berries.length
          ? "Strawberries give +1"
          : game.safe
            ? "Quick, run!"
            : monsters.every((m) => m === hero || m.n < hero.n)
              ? "Now chase them!"
              : "Hide behind the rocks";
      if (hint.textContent !== message) hint.textContent = message;
    }
    for (const { el, birth } of notes) {
      const t = clock - birth;
      el.style.transform = "translate(-50%," + -t * 48 + "px)";
      el.style.opacity = String(Math.max(0, 2 - 2 * t));
      if (t > 1) el.remove();
    }
    while (notes.length && clock - notes[0]!.birth > 1) notes.shift();
    destination.visible = !!goal && !won;
    if (goal) {
      destination.position.set(goal.x, 2, goal.y / 0.8);
      destination.scale.setScalar(28 + 4 * Math.sin(clock * 10));
    }
    for (const a of actors) a.root.visible = false;
    for (const m of monsters) {
      const player = m === hero;
      if (player && game.chewing) continue;
      const actor = actors[m.id]!;
      actor.root.visible = true;
      const jump = player ? Math.sin((game.flight / 0.48) * Math.PI) * 135 : 0;
      const size = radius(m.n) * 2.65;
      const lift =
        jump + Math.abs(Math.sin(m.pace)) * 11 + Math.sin(clock * 4 + m.id) * 2;
      const angle =
        player && game.flight ? game.flight * 13 : Math.sin(m.pace) * 0.115;
      const pose = (player ? 0 : m.id % 2 ? 4 : 8) + m.pose;
      const chomp =
        game.chewing === m
          ? Math.sin(clock * 32) * 0.1
          : m.chew > 0
            ? Math.sin((m.chew / 0.38) * Math.PI) * 0.17
            : 0;
      actor.paint(m, pose, size * (1 + chomp), lift, m.n, angle);
    }
    halo.visible = !game.chewing;
    halo.position.set(hero.x, 2, hero.y / 0.8);
    halo.scale.setScalar(
      radius(hero.n) * 1.65 + (game.safe ? 7 * Math.sin(clock * 12) : 0),
    );
    rim.visible = halo.visible;
    rim.position.copy(halo.position);
    rim.scale.setScalar(halo.scale.x * 1.14);
    fruits.forEach((f, i) => {
      const b = berries[i];
      f.root.visible = !!b;
      if (b) f.paint(b, 14, 58, 5 + Math.sin(clock * 5 + i) * 5, 1);
    });
    rocks.forEach((r, i) => props[i]!.paint(r, 12 + (i % 2), r.r * 2.15, 0));
    crown.root.visible = !!won;
    if (won) {
      crown.paint(
        hero,
        15,
        80,
        radius(hero.n) * 1.45 + 17 + Math.sin(clock * 6) * 6,
      );
      next.hidden = clock - won < 0.8;
    }
    renderer.render(scene, camera);
  }
  let last = performance.now(),
    acc = 0;
  return {
    frame(t: number) {
      if (picker.open) {
        last = t;
        return;
      }
      acc += Math.min(0.1, (t - last) / 1000);
      last = t;
      while (acc >= 1 / 60) {
        clock += 1 / 60;
        if (started && !won) game.step(1 / 60, goal);
        acc -= 1 / 60;
      }
      draw();
    },
    stop() {
      picker.remove();
      overlay.remove();
      scene.clear();
    },
  };
}
