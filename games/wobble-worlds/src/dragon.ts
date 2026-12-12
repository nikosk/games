import { Body, Composite, Engine, Query } from "matter-js";
import { buildFort, floor, forts, toppled, type Block } from "./castles";
import sprites from "./assets/breath.webp";
import valley from "./assets/valley.webp";

const atlas = new Image();
atlas.src = sprites;
// Bounds in the original 1254px clay sprite sheet.
const cuts = [
  [11, 0, 395, 381],
  [438, 0, 377, 381],
  [842, 0, 409, 383],
  [24, 429, 358, 353],
  [414, 529, 424, 147],
  [867, 428, 365, 355],
  [15, 805, 381, 417],
  [443, 794, 335, 432],
  [829, 883, 422, 248],
] as const;
const launch = { x: 337, y: 442 };
type Point = { x: number; y: number };
type Sound = (from: number, to: number, delay?: number) => void;

export function playDragon(
  level: number,
  tone: Sound,
  open: (world: number, stage?: number) => void,
) {
  const canvas = document.createElement("canvas");
  canvas.style.cssText =
    "position:absolute;inset:0;width:100%;height:100%;background:center / 100% 100% no-repeat url(" +
    valley +
    ")";
  document.body.insertBefore(canvas, document.querySelector("nav"));
  const ctx = canvas.getContext("2d")!;
  const { blocks, engine } = buildFort(level);
  const ammo = forts[level]!.ammo.slice();
  let selected = 0,
    aim: Point | undefined,
    origin: Point | undefined,
    shot: (Point & { vx: number; vy: number; power: number }) | undefined;
  let clock = 0,
    fired = -10,
    settle = 0,
    finish = 0,
    won = false;
  let scale = 1,
    ox = 0,
    oy = 0;
  const particles: {
    x: number;
    y: number;
    vx: number;
    vy: number;
    life: number;
    size: number;
    color: string;
  }[] = [];
  const runners: { x: number; y: number; age: number }[] = [];
  function sprite(i: number, x: number, y: number, w: number, h: number) {
    const [sx, sy, sw, sh] = cuts[i]!;
    ctx.drawImage(atlas, sx, sy, sw, sh, x - w / 2, y - h / 2, w, h);
  }
  function label(
    value: string | number,
    x: number,
    y: number,
    size: number,
    color = "white",
  ) {
    ctx.font = "1000 " + size + "px system-ui";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#422044";
    ctx.lineWidth = size * 0.19;
    ctx.strokeText(String(value), x, y);
    ctx.fillStyle = color;
    ctx.fillText(String(value), x, y);
  }
  function shadow(x: number, y: number, w: number) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(w, 14);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, "#32152488");
    g.addColorStop(1, "#29162200");
    ctx.fillStyle = g;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
  }
  function scatter(x: number, y: number, party = false) {
    const colors = party
      ? ["#ff3974", "#27e2ff", "#ffdb39", "#ad67ff"]
      : ["#ff6826", "#ffce47", "#fff7ad", "#bb7032"];
    for (let i = 0; i < 32; i++)
      particles.push({
        x,
        y,
        vx: Math.random() * 490 - 245,
        vy: -Math.random() * 480,
        life: 0.45 + Math.random() * 0.42,
        size: 3 + Math.random() * 8,
        color: colors[i % 4]!,
      });
  }
  function hit(block: Block) {
    if (!shot) return;
    const { x, y, power } = shot;
    scatter(x, y);
    tone(120, 32);
    tone(680, 94, 0.045);
    if (block.hp) {
      block.hp -= power;
      if (block.hp <= 0) {
        scatter(x, y);
        Composite.remove(engine.world, block.body);
        blocks.splice(blocks.indexOf(block), 1);
        if (block.hp < 0) shot.power = -block.hp;
        else shot = undefined;
        return;
      }
    }
    Body.setVelocity(block.body, { x: 1.6, y: -0.45 });
    shot = undefined;
  }
  function step(dt: number) {
    clock += dt;
    if (shot) {
      shot.x += shot.vx * dt;
      shot.y += shot.vy * dt + 450 * dt * dt;
      shot.vy += 900 * dt;
      const target = blocks.find((b) => Query.point([b.body], shot!).length);
      if (target) hit(target);
      else if (shot.y >= floor || shot.x > 1230) {
        scatter(shot.x, shot.y);
        tone(155, 47);
        shot = undefined;
      }
      if (!shot) settle = clock + 1.35;
    }
    Engine.update(engine, dt * 1000);
    for (const b of blocks) {
      if (b.roof && !b.fallen && toppled(b)) {
        b.fallen = true;
        const { x, y } = b.body.position;
        scatter(x, y, true);
        runners.push({ x, y: y - 70, age: 0 });
        tone(520, 1150);
        tone(720, 1400, 0.14);
      }
    }
    for (const r of runners) r.age += dt;
    for (const p of particles) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 900 * dt;
      p.life -= dt;
    }
    if (!finish && !shot) {
      won = blocks.every((b) => !b.roof || b.fallen);
      if (won || (!ammo.length && clock > settle + 0.7)) {
        origin = aim = undefined;
        finish = clock;
        if (won) [392, 494, 587, 784].forEach((n, i) => tone(n, n, 0.12 * i));
        else tone(330, 145);
      }
    }
  }
  const slot = (i: number) => 600 + (i - (ammo.length - 1) / 2) * 110;
  function point(e: PointerEvent) {
    return { x: (e.clientX - ox) / scale, y: (e.clientY - oy) / scale };
  }
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary || shot) return;
    const p = point(e);
    if (finish) {
      if (
        clock > finish + 0.75 &&
        Math.abs(p.x - 600) < 170 &&
        Math.abs(p.y - 342) < 52
      )
        open(won && level === 4 ? -1 : 0, won ? level + 1 : level);
      return;
    }
    if (!ammo.length) return;
    const i = ammo.findIndex(
      (_, i) => Math.hypot(p.x - slot(i), p.y - 639) < 53,
    );
    if (i >= 0) {
      selected = i;
      tone(420, 650);
      return;
    }
    if (clock < settle - 0.65) return;
    canvas.setPointerCapture(e.pointerId);
    origin = p;
    aim = undefined;
  };
  canvas.onpointermove = (e) => {
    if (!origin || !e.isPrimary) return;
    const p = point(e),
      dx = origin.x - p.x,
      dy = origin.y - p.y;
    aim =
      dx > 12
        ? {
            x: Math.min(1120, dx * 5 + 260),
            y: Math.max(-910, Math.min(365, dy * 5)),
          }
        : undefined;
  };
  canvas.onpointercancel = () => {
    origin = aim = undefined;
  };
  canvas.onpointerup = (e) => {
    if (!e.isPrimary) return;
    if (aim && !finish) {
      shot = {
        ...launch,
        vx: aim.x,
        vy: aim.y,
        power: ammo.splice(selected, 1)[0]!,
      };
      fired = clock;
      selected = 0;
      tone(110, 680);
      tone(230, 52, 0.07);
    }
    origin = aim = undefined;
  };
  function draw() {
    const dpr = Math.min(devicePixelRatio, 2);
    if (
      canvas.width !== Math.round(innerWidth * dpr) ||
      canvas.height !== Math.round(innerHeight * dpr)
    ) {
      canvas.width = Math.round(innerWidth * dpr);
      canvas.height = Math.round(innerHeight * dpr);
    }
    scale = Math.min(innerWidth / 1200, innerHeight / 700);
    ox = (innerWidth - 1200 * scale) / 2;
    // Keep feet on the meadow across tablet aspect ratios.
    oy = (innerHeight - 700 * scale) * 0.83;
    ctx.setTransform(scale * dpr, 0, 0, scale * dpr, ox * dpr, oy * dpr);
    ctx.clearRect(
      -ox / scale,
      -oy / scale,
      innerWidth / scale,
      innerHeight / scale,
    );
    for (const [x] of forts[level]!.towers) shadow(x, floor, 170);
    shadow(219, floor, 148);
    const breath = clock - fired < 0.39;
    sprite(
      breath ? 2 : aim ? 1 : 0,
      219,
      461 + Math.sin(clock * 4) * 2,
      245,
      242,
    );
    for (const b of blocks) {
      const { position, angle } = b.body;
      ctx.save();
      ctx.translate(position.x, position.y);
      ctx.rotate(angle);
      if (b.hp) {
        sprite(3, 0, 0, 72, 72);
        label(b.hp, 0, 1, 37);
      } else {
        if (b.roof && !b.fallen) {
          sprite(6, -36, -98, 142, 146);
          sprite(7, 63, -74 - Math.abs(Math.sin(clock * 4)) * 6, 78, 101);
        }
        sprite(4, 0, 0, 229, 60);
      }
      ctx.restore();
    }
    for (const { x, y, age } of runners) {
      if (age < 1.6) {
        ctx.save();
        ctx.translate(x - 42 - 190 * age, y - 470 * age + 540 * age * age);
        ctx.rotate(-age * 6);
        sprite(6, 0, 0, 142, 146);
        ctx.restore();
      }
      const rx = x + age * 250,
        ry =
          Math.min(floor - 45, y - 430 * age + 565 * age * age) -
          Math.abs(Math.sin(age * 12)) * 15;
      sprite(7, rx, ry, 75, 97);
    }
    if (aim) {
      for (let i = 1; i <= 264; i++) {
        const t = i / 120,
          x = launch.x + aim.x * t,
          y = launch.y + aim.y * t + 450 * t * t;
        if (y > floor || x > 1200) break;
        const contact = blocks.find(
          (b) => Query.point([b.body], { x, y }).length,
        );
        if (!contact && i % 4 !== 0) continue;
        ctx.beginPath();
        ctx.arc(x, y, contact ? 11 : 5, 0, Math.PI * 2);
        ctx.fillStyle = "white";
        ctx.fill();
        ctx.strokeStyle = "#4b3159aa";
        ctx.lineWidth = 2;
        ctx.stroke();
        if (contact) {
          const power = ammo[selected]!;
          if (contact.hp) {
            const bigger = Math.max(power, contact.hp);
            const smaller = Math.min(power, contact.hp);
            label(
              `${bigger} − ${smaller} = ${bigger - smaller}`,
              x - 90,
              y - 72,
              30,
              "#ffec82",
            );
          }
          break;
        }
      }
    }
    if (shot) {
      ctx.save();
      ctx.translate(shot.x, shot.y);
      ctx.rotate(Math.atan2(shot.vy, shot.vx));
      sprite(8, -18, 0, 105, 63);
      ctx.restore();
      label(shot.power, shot.x, shot.y, 27);
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i]!;
      if (p.life < 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.life * 12);
      ctx.fillStyle = p.color;
      ctx.fillRect(0, 0, p.size, p.size * 1.35);
      ctx.restore();
    }
    label("Topple the flags!", 600, (innerHeight * 0.06 - oy) / scale, 36);
    if (fired < 0 && !aim) {
      const hint = [
        "Pull back to breathe fire",
        "Tap a fireball to choose",
        "Try both towers",
        "Pull down for a high arc",
        "",
      ][level]!;
      label(hint, 285, 309, 27);
    }
    ammo.forEach((n, i) => {
      const x = slot(i);
      ctx.beginPath();
      ctx.arc(x, 639, 44, 0, Math.PI * 2);
      ctx.fillStyle = i === selected ? "#ffcd49" : "#482044c9";
      ctx.fill();
      ctx.strokeStyle = i === selected ? "#fffbd9" : "#ffdea6";
      ctx.lineWidth = i === selected ? 6 : 3;
      ctx.stroke();
      sprite(8, x - 5, 637, 85, 54);
      label(n, x + 4, 640, 35);
    });
    if (finish && clock > finish + 0.75) {
      if (won)
        label(
          ammo.length ? ammo.length + " left!" : "All clear!",
          600,
          253,
          36,
          "#ffec82",
        );
      ctx.fillStyle = "#54284b";
      ctx.beginPath();
      ctx.roundRect(430, 300, 340, 90, 44);
      ctx.fill();
      ctx.fillStyle = "#ffcb42";
      ctx.beginPath();
      ctx.roundRect(430, 292, 340, 90, 44);
      ctx.fill();
      label(
        won ? (level === 4 ? "Islands  ★" : "Next castle  ›") : "Try again  ↻",
        600,
        338,
        36,
      );
    }
  }
  let last = performance.now(),
    acc = 0;
  return {
    frame(t: number) {
      acc += Math.min(0.08, (t - last) / 1000);
      last = t;
      while (acc >= 1 / 120) {
        step(1 / 120);
        acc -= 1 / 120;
      }
      draw();
    },
    stop() {
      canvas.remove();
      Engine.clear(engine);
    },
  };
}
