import {
  distance,
  dt,
  launch,
  pond,
  ponds,
  radius,
  speed,
  type Frog,
  type Point,
} from "./pond";
import art from "./assets/frogs.webp";
import water from "./assets/pond.webp";

const atlas = new Image();
atlas.src = art;
// Coordinates on a 540-wide copy of the square atlas.
const cells = [
  [14, 21, 155, 142],
  [190, 22, 153, 140],
  [359, 21, 174, 142],
  [16, 184, 155, 159],
  [184, 197, 167, 134],
  [375, 181, 143, 169],
  [1, 369, 187, 157],
  [188, 361, 170, 155],
  [357, 354, 183, 171],
] as const;
const hints = [
  "Pull back a frog and let go",
  "Merge small frogs first",
  "Split the splash!",
  "Bounce off the bank",
  "Find the biggest chain",
];

export function savedPond() {
  try {
    const level = Number(localStorage.getItem("wobble.pond"));
    if (Number.isInteger(level) && ponds[level]) return level;
  } catch {}
  return 0;
}

export function playFrogs(
  level: number,
  tone: (a: number, b: number, delay?: number) => void,
  open: (world: number, stage?: number) => void,
) {
  const canvas = document.createElement("canvas");
  canvas.style.cssText =
    "position:absolute;inset:0;width:100%;height:100%;background:url(" +
    water +
    ") center/100% 100% no-repeat";
  document.body.insertBefore(canvas, document.querySelector("nav"));
  const ctx = canvas.getContext("2d")!;
  const game = pond(level);
  const { frogs, rocks, events, waves } = game;
  let chain = 0,
    clock = 0,
    done = 0,
    rolling = false,
    started = false;
  const picker = document.createElement("dialog");
  picker.className = "ponds";
  picker.innerHTML =
    '<form method="dialog"><button aria-label="Close">×</button></form><strong>Choose a pond</strong><section></section>';
  for (let i = 0; i < ponds.length; i++) {
    const button = document.createElement("button");
    button.textContent = String(i + 1);
    if (i === level) button.setAttribute("aria-current", "true");
    button.onclick = () => open(1, i);
    picker.querySelector("section")!.append(button);
  }
  document.body.append(picker);
  const choose = document.createElement("button");
  choose.className = "choose";
  choose.textContent = "Pond " + (level + 1) + " ▾";
  choose.onclick = () => {
    cancel();
    picker.showModal();
  };
  document.body.append(choose);
  try {
    localStorage.setItem("wobble.pond", String(level));
  } catch {}
  let held: Frog | undefined,
    start: Point | undefined,
    pull = { x: 0, y: 0 };
  let scale = 1,
    ox = 0,
    oy = 0;
  function point(e: PointerEvent) {
    return { x: (e.clientX - ox) / scale, y: (e.clientY - oy) / scale };
  }
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary || rolling) return;
    const p = point(e);
    if (done) {
      if (
        clock - done > 0.7 &&
        Math.abs(p.x - 600) < 175 &&
        Math.abs(p.y - 413) < 52
      ) {
        if (level === ponds.length - 1) open(-1);
        else open(1, level + 1);
      }
      return;
    }
    held = frogs.find((f) => distance(f, p) < radius(f.n) + 20);
    if (!held) return;
    canvas.setPointerCapture(e.pointerId);
    start = p;
    pull = { x: 0, y: 0 };
    tone(360, 550);
  };
  canvas.onpointermove = (e) => {
    if (!start || !e.isPrimary) return;
    const p = point(e);
    pull = { x: start.x - p.x, y: start.y - p.y };
  };
  function cancel() {
    held = start = undefined;
  }
  canvas.onpointercancel = cancel;
  canvas.onpointerup = (e) => {
    if (!e.isPrimary) return;
    if (held && Math.hypot(pull.x, pull.y) > 12) {
      launch(held, pull);
      started = true;
      rolling = true;
      chain = 0;
      tone(260, 790);
    }
    cancel();
  };
  function tick() {
    if (picker.open) return;
    clock += dt;
    for (const e of events) e.age += dt;
    if (!rolling) return;
    const before = events.length;
    if (game.step()) tone(280, 144);
    if (events.length > before) {
      const e = events[before]!,
        sum = e.a + e.b;
      if (sum === 10) {
        chain++;
        const base = 440 + chain * 110;
        for (let i = 0; i < 5; i++)
          tone(base + i * 85, base * 1.6 + i * 70, i * 0.052);
      } else tone(230, 320 + sum * 64);
    }
    if (game.moving) return;
    rolling = false;
    if (!frogs.length) {
      done = clock;
      [523, 659, 784, 1046].forEach((n, i) => tone(n, n, 0.18 + i * 0.105));
    }
  }
  function sprite(i: number, x: number, y: number, w: number, angle = 0) {
    const [sx, sy, sw, sh] = cells[i]!,
      k = atlas.naturalWidth / 540;
    if (!k) return;
    const h = (w * sh) / sw;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.drawImage(atlas, sx * k, sy * k, sw * k, sh * k, -w / 2, -h / 2, w, h);
    ctx.restore();
  }
  function text(
    s: string | number,
    x: number,
    y: number,
    size: number,
    color = "white",
  ) {
    ctx.font = "1000 " + size + "px system-ui";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineWidth = size * 0.19;
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#302046";
    ctx.strokeText(String(s), x, y);
    ctx.fillStyle = color;
    ctx.fillText(String(s), x, y);
  }
  function ring(x: number, y: number, r: number, alpha: number, width = 3) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(207,255,255," + alpha + ")";
    ctx.lineWidth = width;
    ctx.stroke();
  }
  function draw() {
    const d = Math.min(devicePixelRatio, 2);
    if (
      canvas.width !== Math.round(innerWidth * d) ||
      canvas.height !== Math.round(innerHeight * d)
    ) {
      canvas.width = Math.round(innerWidth * d);
      canvas.height = Math.round(innerHeight * d);
    }
    scale = Math.min(innerWidth / 1200, innerHeight / 750);
    ox = (innerWidth - scale * 1200) / 2;
    oy = (innerHeight - scale * 750) / 2;
    ctx.setTransform(scale * d, 0, 0, scale * d, ox * d, oy * d);
    ctx.clearRect(
      -ox / scale,
      -oy / scale,
      innerWidth / scale,
      innerHeight / scale,
    );
    for (const r of rocks) {
      ring(r.x, r.y, 57, 0.38);
      sprite(4, r.x, r.y, 126);
    }
    for (const w of waves) {
      const alpha = 1 - w.r / 310;
      ring(w.x, w.y, w.r, alpha, 10);
      ring(w.x, w.y, w.r * 0.88, alpha * 0.6, 4);
    }
    const prediction =
      held && Math.hypot(pull.x, pull.y) > 12
        ? game.trace(held, pull)
        : undefined;
    for (const p of prediction?.dots ?? []) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#fffbbe";
      ctx.fill();
      ctx.strokeStyle = "#08526a";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    for (const f of frogs) {
      const { y, n } = f,
        r = radius(n),
        phase = clock * 2.9 + f.x * 0.027;
      const x = f.x + (held || rolling ? 0 : Math.sin(phase * 0.5) * 3);
      const bob = Math.sin(phase) * 3;
      const moving = speed(f) > 20;
      const target = prediction?.target === f;
      if (moving) {
        const v = speed(f);
        for (let i = 1; i < 5; i++)
          ring(
            x - (i * 22 * f.vx) / v,
            y - (i * 22 * f.vy) / v,
            r * (1 - i * 0.1),
            0.55 - i * 0.11,
          );
      } else ring(x, y, r + 7 + bob, 0.36);
      if (target || held === f) ring(x, y, r + 10, 0.98, 6);
      if (held && held !== f && game.matches(held, f)) {
        ctx.beginPath();
        ctx.arc(x, y, r + 14 + bob, 0, Math.PI * 2);
        ctx.strokeStyle = "#fff582";
        ctx.lineWidth = 6;
        ctx.stroke();
      }
      sprite(3, x, y + 7 + bob * 0.6, r * 2.33, Math.sin(phase) * 0.14);
      sprite(
        f === held ? 1 : moving || target ? 2 : 0,
        x,
        y - r * 0.36 + bob,
        r * 2.15,
        Math.sin(phase) * 0.04,
      );
      text(n, x, y + r * 0.48 + bob, 43, "#fffada");
    }
    if (held && prediction?.target) {
      const t = prediction.target,
        n = t.n + held.n;
      text(
        `${held.n} + ${t.n} = ${n}`,
        t.x,
        t.y < 200 ? t.y + 97 : t.y - 97,
        30,
        game.matches(held, t) ? "#fff696" : "white",
      );
    }
    for (const e of events) {
      const t = e.age,
        n = e.a + e.b;
      if (t > 1.5) continue;
      ctx.save();
      ctx.globalAlpha = Math.min(1, (1.5 - t) * 2);
      if (n === 10) {
        for (let j = 0; j < 10; j++) {
          const a = (j * Math.PI) / 5 + Math.sin(t * 7 + j) * 0.11;
          const dist = 42 + t * (120 + 24 * Math.sin(j * 4));
          sprite(
            5,
            e.x + dist * Math.cos(a),
            e.y + dist * Math.sin(a),
            34,
            a + 0.85 + Math.sin(t * 19 + j) * 0.25,
          );
        }
        if (t < 0.68)
          sprite(7, e.x, e.y - 25, 190 * Math.sin((Math.PI * t) / 0.68));
      }
      if (t < 0.96)
        text(
          n === 10 ? "10!" : e.a + " + " + e.b + " = " + n,
          e.x,
          e.y - 58 - 52 * t,
          n === 10 ? 46 : 32,
          "#fff588",
        );
      ctx.restore();
    }
    const fly = clock * 0.87;
    sprite(
      6,
      607 + 244 * Math.cos(fly),
      656 + 26 * Math.sin(fly * 2),
      66,
      1.3 * Math.sin(fly),
    );
    const top = (innerHeight * 0.06 - oy) / scale;
    text("Make 10!", 600, top, 39);
    if (!done) {
      if (chain > 1 && !held)
        text(chain + " splashes!", 600, 699, 35, "#fff685");
      else if (!rolling)
        text(
          held
            ? "Aim for a glowing frog"
            : !started && hints[level]
              ? hints[level]!
              : "Make 10 to splash",
          600,
          699,
          29,
        );
    }
    if (done && clock - done > 0.7) {
      ctx.fillStyle = "#123649dd";
      ctx.beginPath();
      ctx.roundRect(383, 272, 434, 204, 52);
      ctx.fill();
      text("Pond clear!", 600, 323, 41, "#fff595");
      ctx.fillStyle = "#ffc540";
      ctx.beginPath();
      ctx.roundRect(429, 370, 342, 86, 44);
      ctx.fill();
      text(
        level === ponds.length - 1 ? "Islands ★" : "Next pond ›",
        600,
        412,
        35,
      );
      const flowers = 3;
      for (let j = 0; j < flowers; j++)
        sprite(
          8,
          600 + (j - (flowers - 1) / 2) * 84,
          249,
          84,
          Math.sin(clock * 3 + j) * 0.11,
        );
    }
  }
  let last = performance.now(),
    acc = 0;
  return {
    frame(t: number) {
      acc += Math.min(0.1, (t - last) / 1000);
      last = t;
      while (acc >= dt) {
        tick();
        acc -= dt;
      }
      draw();
    },
    stop() {
      canvas.remove();
      picker.remove();
      choose.remove();
    },
  };
}
