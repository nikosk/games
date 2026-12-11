import * as T from "three";
import { group, ball, digit, pet, island, tower, rocket, terrain } from "./art";
import { levels, combine } from "./rules";
const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
const canvas = renderer.domElement;
document.body.prepend(canvas);
const scene = new T.Scene(),
  camera = new T.OrthographicCamera(-7, 7, 5, -5, 0.1, 100);
camera.position.z = 30;
const sun = new T.DirectionalLight("#fff1cb", 2.2);
sun.position.set(-5, 9, 6);
scene.add(sun, new T.HemisphereLight("#fffaff", "#ffc3eb", 1.8));
const board = group(scene),
  effects = group(scene);
function resize() {
  const ratio = innerWidth / innerHeight;
  camera.top = Math.max(5, 6.6 / ratio);
  camera.bottom = -camera.top;
  camera.right = camera.top * ratio;
  camera.left = -camera.right;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);
}
resize();
window.onresize = resize;
const header = document.querySelector("header")!,
  nav = document.querySelector("nav")!,
  footer = document.querySelector("footer")!;
let audio: AudioContext | undefined;
function tone(f: number, end: number, delay = 0) {
  if (!audio) return;
  const o = audio.createOscillator(),
    g = audio.createGain(),
    t = audio.currentTime + delay;
  o.type = "triangle";
  o.frequency.setValueAtTime(f, t);
  o.frequency.exponentialRampToValueAtTime(end, t + 0.19);
  g.gain.setValueAtTime(0.14, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.31);
  o.connect(g).connect(audio.destination);
  o.start(t);
  o.stop(t + 0.32);
}
type Piece = { g: T.Group; x: number; y: number; n: number; target: boolean };
let world = -1,
  stage = 0,
  pieces: Piece[] = [],
  drag: Piece | undefined,
  locked = false,
  start = 0;
const colors = ["#ff5647", "#54d83e", "#ed63ad", "#32b9ff", "#ffaf22"];
function piece(x: number, y: number, n: number, target = false) {
  const g = group(board, x, y);
  pieces.push({ g, x, y, n, target });
  return g;
}
function draw(p: Piece) {
  const { g, n, target } = p;
  g.clear();
  const model = group(g);
  if (world === 1) {
    ball(model, "#419640", 0, -0.7, 0, 1.04, 0.23, 0.79);
    pet(model, 1, n > 6 ? "#79dd21" : "#49d77e");
    model.scale.setScalar(0.68 + n * 0.045);
  } else if (world === 2) {
    if (n < 0) {
      ball(model, "#7126aa", 0, 0, 0, 0.68);
      ball(model, "#bdf145", 0, 0.66, 0, 0.15, 0.29, 0.12).rotation.z = -0.6;
    } else {
      pet(model, 2, target ? "#ff8b27" : colors[n % 5]!);
      model.scale.setScalar(target ? 0.89 + n * 0.052 : 0.78);
    }
  } else if (target) {
    if (world === 0) tower(model);
    else rocket(model);
  } else if (world === 0) {
    ball(model, "#ff4321", 0, 0, 0, 0.74);
    for (let i = -1; i <= 1; i++)
      ball(
        model,
        "#ffad09",
        i * 0.36,
        0.49,
        -0.13,
        0.29,
        0.77 - Math.abs(i) * 0.27,
        0.33,
      ).rotation.z = -0.28;
  } else {
    ball(model, "#22c7cf", 0, 0, 0, 0.6, 0.72, 0.53, true);
    for (const i of [-1, 1])
      ball(model, "#414175", 0, i * 0.68, 0, 0.61, 0.14, 0.53, true);
    ball(model, "#ffc635", 0, 0.88, 0, 0.26, 0.12, 0.27, true);
  }
  digit(g, n, world === 1 || world === 2 ? -0.32 : 0);
}
let animation: ((t: number) => void) | undefined;
function open(w: number, l = 0) {
  world = w;
  stage = l;
  locked = false;
  drag = undefined;
  animation = undefined;
  board.scale.setScalar(1);
  board.position.set(0, 0, 0);
  board.clear();
  effects.clear();
  pieces = [];
  start = performance.now();
  header.hidden = w >= 0;
  nav.hidden = w < 0;
  footer.replaceChildren();
  document.body.style.background = [
    "linear-gradient(#69c9fc,#fcf8ce)",
    "linear-gradient(#74cef8 0%,#ffe8a6 44%,#a8dd58 45%,#55b875)",
    "linear-gradient(#117fa3,#36daca)",
    "linear-gradient(#62cbe6,#fce59f 36%,#fcad67)",
    "linear-gradient(#24215b,#7657bc 46%,#bf99ec 47%,#8565bf)",
  ][w + 1]!;
  if (w < 0) {
    for (let i = 0; i < 4; i++) {
      const a = piece(i % 2 ? 3.14 : -3.14, i < 2 ? 1.06 : -2.76, i);
      island(a, i);
      const hero = group(a, i === 0 ? -0.47 : 0, 1.02, 1);
      hero.scale.setScalar(1.09);
      if (i === 3) rocket(hero);
      else pet(hero, i, ["#ab65fb", "#63e348", "#ff7443"][i]!);
      if (i === 0) {
        const castle = group(a, 0.84, 1, 0);
        castle.scale.setScalar(0.69);
        tower(castle);
      }
    }
    return;
  }
  for (let i = 0; i < 5; i++) {
    const dot = document.createElement("i");
    if (i <= l) dot.style.background = "#ffce31";
    footer.append(dot);
  }
  if (w === 0 || w === 2) {
    for (const side of [-1, 1]) {
      const cloud = group(board, side * 4, 3.55, -6);
      for (let j = -1; j <= 1; j++)
        ball(cloud, "#fff9ec", j * 0.64, 0, 0, 0.7, j ? 0.32 : 0.57, 0.45);
      if (w === 0) {
        ball(board, "#69bd69", side * 5, 0, -6, 3.9, 1.52, 1);
        ball(board, "#9fdb58", side * 6, 0.1, -5, 2.77, 1.05, 1);
        for (let j = 0; j < 3; j++) {
          const tree = group(board, side * (5.6 + j * 0.86), 0.36, -4);
          ball(tree, "#945239", 0, 0, 0, 0.12, 0.58, 0.12);
          ball(tree, "#289c64", 0, 0.66, 0, 0.49, 0.82, 0.5);
        }
      }
    }
  }
  for (let i = 0; i < 45; i++) {
    const x = Math.sin(47 * i) * 12,
      y = Math.cos(i * 13) * 5;
    if (w === 3 && y > 0.4)
      ball(board, "white", x, y, -6, 0.025 + (i % 4) * 0.012);
    else if ((w === 1 || y < 0) && (Math.abs(x) > 5.6 || y < -3.6 || y > 3.9))
      ball(
        board,
        w === 1 ? "#83d950" : terrain[w]!,
        x,
        y,
        -6,
        0.28 + (i % 5) * 0.14,
        0.16,
        0.3,
      );
  }
  if (w === 0) pet(group(board, 0, -0.23, -3), 0, "#aa58ee");
  const rows = levels[w]![l]!;
  rows.forEach((row, r) =>
    row.forEach((n, i) => {
      const pond = w === 1;
      const count = pond ? Math.ceil(row.length / 2) : row.length;
      const top = pond ? i < count : r === 0;
      const len = top ? count : pond ? row.length - count : count;
      piece(
        ((i % count) - (len - 1) / 2) * Math.min(3.55, 11.8 / len),
        top ? 1.8 : -2.12,
        n,
        !r,
      );
    }),
  );
  pieces.forEach(draw);
}
nav.children[0]!.addEventListener("click", () => open(-1));
nav.children[1]!.addEventListener("click", () => open(world, stage));
function burst(x: number, y: number) {
  for (let i = 0; i < 34; i++) {
    const b = ball(effects, colors[i % 5]!, x, y, 4, 0.09, 0.16, 0.09, true);
    b.userData = {
      x,
      y,
      t: performance.now(),
      vx: Math.sin(i * 12) * 5,
      vy: Math.cos(i * 31) * 4 + 4,
    };
  }
}
function hit(x: number, y: number, skip?: Piece) {
  return pieces
    .filter((p) => p !== skip)
    .sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))
    .find((p) => Math.hypot(p.x - x, p.y - y) < (world < 0 ? 2.16 : 1.26));
}
function pointer(e: PointerEvent) {
  return [
    ((2 * e.clientX) / innerWidth - 1) * camera.right,
    (1 - (2 * e.clientY) / innerHeight) * camera.top,
  ] as const;
}
canvas.onpointerdown = (e) => {
  if (locked || drag || !e.isPrimary) return;
  audio ??= new AudioContext();
  void audio.resume();
  const p = hit(...pointer(e));
  if (!p) return;
  if (world < 0) {
    locked = true;
    tone(250, 780);
    const now = performance.now();
    animation = (t) => {
      const f = Math.min(1, (t - now) / 400) ** 2;
      board.scale.setScalar(1 + f * 2);
      board.position.set(-p.x * f * 3, -p.y * f * 3, 0);
      if (f === 1) {
        board.scale.setScalar(1);
        board.position.set(0, 0, 0);
        open(p.n);
      }
    };
  } else if (!p.target) {
    drag = p;
    canvas.setPointerCapture(e.pointerId);
    tone(300, 460);
  }
};
canvas.onpointermove = (e) => {
  if (drag && e.isPrimary) drag.g.position.set(...pointer(e), 3);
};
canvas.onpointercancel = () => {
  drag = undefined;
};
canvas.onpointerup = (e) => {
  if (!drag || !e.isPrimary) return;
  const p = drag;
  drag = undefined;
  const q = hit(...pointer(e), p);
  if (!q || (!q.target && world !== 1)) return;
  const n = combine(world, q.n, p.n);
  locked = true;
  const now = performance.now();
  if (n === null) {
    p.g.position.set(p.x, p.y, 0);
    tone(190, 54);
    animation = (t) => {
      const f = Math.min(1, (t - now) / 530);
      q.g.rotation.z = Math.sin(f * 12) * 0.48 * (1 - f);
      if (f === 1) {
        locked = false;
        animation = undefined;
      }
    };
    return;
  }
  tone(180, 420 + n * 44);
  pieces = pieces.filter((a) => a !== p);
  board.remove(p.g);
  burst(q.x, q.y);
  if (!n && world === 1) {
    effects.children.slice(-10).forEach((b) => {
      b.scale.setScalar(0.23);
      ball(b, "#233349", 0, 0, 0, 1.1);
      ball(b, "#233349", 0, -1.3, 0, 0.37, 1.2, 0.36);
      for (const i of [-1, 1]) ball(b, "white", i * 0.44, 0.2, 0.96, 0.26);
    });
  }
  if (!n && world === 3) {
    ball(q.g, "#ff7623", 0, -1.61, 0, 0.39, 0.87, 0.3);
    ball(q.g, "#ffe850", 0, -1.45, 0.16, 0.29, 0.62, 0.27);
  }
  q.n = n;
  if (n) draw(q);
  else tone(100, 38);
  const win = pieces.every((a) => a.target || (a === q && n === 0));
  if (win) [392, 494, 587, 784].forEach((v, i) => tone(v, v, i * 0.13));
  animation = (t) => {
    const f = Math.min(1, (t - now) / 570);
    if (n) q.g.scale.setScalar(1 + Math.sin(f * Math.PI) * 0.32);
    else if (world === 3) q.g.position.y = q.y + f * f * 12;
    else {
      q.g.rotation.z = f * 2;
      q.g.scale.setScalar(1 - f);
    }
    if (f === 1) {
      if (!n) {
        board.remove(q.g);
        pieces = pieces.filter((a) => a !== q);
      }
      if (win) {
        if (t - now > 1100) open(stage === 4 ? -1 : world, stage + 1);
      } else {
        locked = false;
        animation = undefined;
      }
    }
  };
};
open(-1);
renderer.setAnimationLoop(() => {
  const t = performance.now();
  for (const p of pieces) {
    if (p === drag || locked) continue;
    p.g.position.set(p.x, p.y + 0.065 * Math.sin(t * 0.003 + p.x), 0);
    p.g.scale.setScalar(Math.min(1, (t - start) / 240));
  }
  for (const b of [...effects.children]) {
    const { x, y, vx, vy, t: birth } = b.userData,
      f = (t - birth) / 1000;
    b.position.set(x + vx * f, y + vy * f - 10 * f * f, 4);
    b.rotation.z = f * 9;
    if (f > 0.8) effects.remove(b);
  }
  renderer.render(scene, camera);
  animation?.(t);
});
