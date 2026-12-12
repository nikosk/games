import {
  add,
  remove,
  parts,
  trips,
  rows,
  sandbox,
  heightAt,
  tripStats,
  type Piece,
} from "./rules";
import { levelPicker } from "./picker";
import toys from "./assets/spaceToys.webp";
import workshop from "./assets/factory.webp";
import sky from "./assets/voyage.webp";

function load(src: string) {
  const img = new Image();
  img.src = src;
  return img;
}
const atlas = load(toys),
  factory = load(workshop),
  voyage = load(sky);
// Rectangle edges measured on the 640-pixel preview of the clay sheet.
const cuts = [
  [23, 17, 161, 164],
  [179, 12, 315, 168],
  [346, 15, 464, 166],
  [511, 8, 603, 171],
  [22, 175, 158, 318],
  [174, 171, 316, 315],
  [331, 174, 478, 315],
  [503, 174, 605, 318],
  [10, 336, 159, 447],
  [160, 331, 328, 456],
  [330, 319, 472, 463],
  [481, 318, 628, 459],
  [1, 467, 177, 605],
  [176, 460, 327, 609],
  [327, 463, 474, 608],
  [481, 472, 621, 602],
] as const;
const labels = [
  "+5 power",
  "+4 range",
  "+3 power",
  "Balance",
  "2 weight",
  "3 weight",
  "4 weight",
];
const clamp = (x: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x));
const xOf = (col: number) => 600 + col * 100;
const yOf = (row: number) => 536 - row * 87;
const slot = (i: number) => 129 + i * 157;
type Point = { x: number; y: number };
export function savedTrip() {
  try {
    const level = Number(localStorage.getItem("wobble.trip"));
    if (trips[level]) return level;
  } catch {}
  return 0;
}

export function playSpace(
  level: number,
  tone: (a: number, b: number, delay?: number) => void,
  open: (world: number, stage?: number) => void,
) {
  const trip = trips[level]!,
    free = level === sandbox;
  const key = free ? "wobble.sandbox" : "wobble.ship";
  const ship: Piece[] = [];
  try {
    localStorage.setItem("wobble.trip", String(level));
    const saved = JSON.parse(localStorage.getItem(key) ?? "[]");
    for (const p of saved)
      if (parts[p.kind] && Number.isInteger(p.col) && Math.abs(p.col) <= 2)
        add(ship, p.kind, p.col);
  } catch {}
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
  document.body.insertBefore(canvas, document.querySelector("nav"));
  const ctx = canvas.getContext("2d")!;
  let clock = 0,
    scale = 1,
    ox = 0,
    oy = 0,
    launched = -1,
    finish = false,
    changed = -5;
  let stats = tripStats(ship, level);
  let drag:
    { kind: number; source?: Piece; start: Point; pos: Point } | undefined;
  const picker = levelPicker(
    "Trip",
    level,
    trips.length,
    (i) => open(3, i),
    () => {
      drag = undefined;
    },
    trips.map((t) => t.name),
  );
  function update() {
    changed = clock;
    stats = tripStats(ship, level);
    try {
      localStorage.setItem(key, JSON.stringify(ship));
    } catch {}
  }
  function point(e: PointerEvent) {
    return { x: (e.clientX - ox) / scale, y: (e.clientY - oy) / scale };
  }
  function launch() {
    launched = clock;
    finish = false;
    tone(300, 600);
    tone(460, 900, 0.16);
    if (stats.high) {
      for (let i = 0; i < 12; i++) tone(65 + i * 8, 42, 0.35 + i * 0.08);
      if (stats.loose) tone(850, 120, 1.05);
      else if (stats.spin)
        for (let i = 0; i < 4; i++) tone(220, 880, 0.4 + i * 0.44);
    } else {
      tone(95, 470, 0.36);
      tone(390, 86, 0.74);
    }
  }
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary || drag) return;
    const p = point(e);
    if (launched >= 0) {
      if (!finish || Math.abs(p.y - 641) > 54) return;
      if (stats.arrived && Math.abs(p.x - 763) < 153) {
        open(3, level + 1);
        return;
      }
      if (Math.abs(p.x - (stats.arrived ? 440 : 600)) < 145) {
        launched = -1;
        tone(580, 310);
      }
      return;
    }
    if (Math.abs(p.x - 1010) < 137 && Math.abs(p.y - 505) < 61) {
      launch();
      return;
    }
    if (Math.abs(p.x - 190) < 103 && Math.abs(p.y - 505) < 43) {
      ship.length = 0;
      update();
      tone(400, 110);
      return;
    }
    const index = parts.findIndex(
      (_, i) => Math.abs(slot(i) - p.x) < 74 && Math.abs(p.y - 667) < 72,
    );
    const part = ship.find(
      (q) => Math.abs(p.x - xOf(q.col)) < 51 && Math.abs(p.y - yOf(q.row)) < 46,
    );
    if (part) drag = { kind: part.kind, source: part, start: p, pos: p };
    else if (index >= 0) drag = { kind: index, start: p, pos: p };
    else return;
    canvas.setPointerCapture(e.pointerId);
    tone(260, 450);
  };
  canvas.onpointermove = (e) => {
    if (drag && e.isPrimary) drag.pos = point(e);
  };
  canvas.onpointercancel = () => {
    drag = undefined;
  };
  const tap = (p: Point, q: Point) => Math.hypot(p.x - q.x, p.y - q.y) < 17;
  const onPad = (p: Point) => Math.abs(p.x - 600) < 308 && p.y < 598;
  canvas.onpointerup = (e) => {
    if (!e.isPrimary || !drag) return;
    const { kind, start, source } = drag,
      p = point(e);
    drag = undefined;
    if (source) remove(ship, source);
    if (tap(p, start)) {
      if (!source) add(ship, kind);
    } else if (onPad(p)) add(ship, kind, Math.round((p.x - 600) / 100));
    update();
    tone(420, 830);
    tone(690, 1080, 0.055);
  };
  function sprite(
    i: number,
    x: number,
    y: number,
    w: number,
    h?: number,
    flip = false,
  ) {
    if (!atlas.naturalWidth) return;
    const [a, b, r, d] = cuts[i]!,
      k = atlas.naturalWidth / 640;
    const height = h ?? (w * (d - b)) / (r - a);
    ctx.save();
    ctx.translate(x, y);
    if (flip) ctx.scale(-1, 1);
    ctx.drawImage(
      atlas,
      a * k,
      b * k,
      (r - a) * k,
      (d - b) * k,
      -w / 2,
      -height / 2,
      w,
      height,
    );
    ctx.restore();
  }
  function box(
    x: number,
    y: number,
    w: number,
    h: number,
    color = "#233458eb",
    rad = 24,
  ) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x - w / 2, y - h / 2, w, h, rad);
    ctx.fill();
  }
  function text(
    value: string | number,
    x: number,
    y: number,
    size: number,
    color = "white",
  ) {
    ctx.font = "1000 " + size + "px system-ui";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.strokeStyle = "#342044";
    ctx.lineWidth = size * 0.17;
    ctx.lineJoin = "round";
    ctx.strokeText(String(value), x, y);
    ctx.fillStyle = color;
    ctx.fillText(String(value), x, y);
  }
  function button(label: string, x: number, y: number, w: number, red = false) {
    box(x, y + 8, w, 80, red ? "#93243c" : "#ac5229", 42);
    box(x, y, w, 80, red ? "#ff3e42" : "#ffc644", 42);
    box(x, y - 30, w - 74, 6, "#ffffff82");
    text(label, x, y, red ? 36 : 29);
  }
  function tile(kind: number, x: number, y: number, h: number, flip = false) {
    const pic = parts[kind]!.pic;
    sprite(pic, x, y, pic === 3 ? h * 0.69 : h * 1.07, h, flip);
  }
  function vehicle(flying = false, evacuated = false) {
    const center = heightAt(ship, 0);
    // Short gold couplers join the toy stacks, leaving real gaps visible.
    for (let col = -2; col <= 2; col++) {
      const count = heightAt(ship, col) + (col === 0 ? 1 : 0);
      for (let j = 0; j < count; j++) {
        const x = xOf(col),
          y = yOf(j);
        if (j > 0) {
          box(x, y + 43, 36, 55, "#875221", 7);
          box(x - 3, y + 43, 21, 54, "#ffc752", 5);
        }
        const previous = heightAt(ship, col - 1) + (col === 1 ? 1 : 0);
        if (j < previous) {
          box(x - 50, y, 100, 26, "#875221", 9);
          box(x - 50, y - 4, 100, 12, "#ffc752", 6);
        }
      }
    }
    for (const p of ship) {
      if (p === drag?.source) continue;
      const x = xOf(p.col),
        y = yOf(p.row);
      if (
        flying &&
        p.row === 0 &&
        ship.some((q) => q.col === p.col && parts[q.kind]!.power)
      ) {
        sprite(7, x, y + 80, 63, 88 + Math.sin(50 * clock + p.col) * 19);
      }
      if (evacuated && (p.kind === 4 || p.kind === 5)) {
        box(x, y, 66, 92, "#734733");
        box(x, y, 54, 84, "#ecad4e");
        box(x, y, 45, 46, "#32557c");
      } else tile(p.kind, x, y, 95, p.col > 0);
    }
    sprite(0, 600, yOf(center) - 6, 109, 108);
  }
  function bench() {
    box(187, 286, 247, 299);
    text(free ? "Free play" : trip.name, 187, 172, 29, "#ffe383");
    sprite(free ? 13 : 8 + level, 187, 265, 151);
    text(free ? "Anything goes!" : "Reach " + trip.height, 187, 366, 25);
    if (trip.bring.length) {
      trip.bring.forEach((kind, i) =>
        tile(kind, 187 + (i - (trip.bring.length - 1) / 2) * 47, 407, 42),
      );
    } else text(free ? "Build and fly" : "Go up!", 187, 406, 22, "#95faed");
    box(1010, 282, 260, 280);
    for (const [i, name] of ["Power", "Weight", "Fuel"].entries()) {
      const y = 188 + 52 * i;
      text(name, 965, y, 26);
      text(
        ["", "−", "+"][i]! + [stats.power, stats.weight, stats.fuel][i]!,
        1082,
        y,
        33,
        ["#a0ff88", "#ffba92", "#6ceeff"][i]!,
      );
    }
    box(1010, 335, 211, 4, "#ffffff70");
    text("Range  " + stats.high, 1010, 376, 33, "#ffec75");
    if (ship.length) button("Clear", 190, 505, 183);
    button("Launch!", 1010, 505, 254, true);
    const msg =
      ship.length === rows * 5
        ? "Tap a part to remove it"
        : !ship.length
          ? "Tap or drag parts"
          : stats.tip === "Ready!"
            ? "Tap a part to remove it"
            : stats.tip;
    text(msg, 600, 94, 25, "#fffab9");

    ctx.save();
    const pulse =
      1 +
      0.1 *
        Math.exp(-10 * (clock - changed)) *
        Math.sin(24 * (clock - changed));
    ctx.translate(600, 569);
    ctx.scale(pulse, pulse);
    ctx.translate(-600, -569);
    vehicle();
    ctx.restore();
    if (drag && !tap(drag.pos, drag.start)) {
      const col = clamp(Math.round((drag.pos.x - 600) / 100), -2, 2);
      for (let c = -2; c <= 2; c++) {
        const row = heightAt(ship, c) - (drag.source?.col === c ? 1 : 0);
        if (row >= rows) continue;
        box(xOf(c), yOf(row), 92, 86, c === col ? "#fff39ad9" : "#ffffff77");
      }
    }
    for (const [i, p] of parts.entries()) {
      const x = slot(i);
      box(x, 668, 147, 144, "#162648ea");
      text(p.name, x, 614, 21, "#fff3b0");
      tile(i, x, 662, 69);
      text(labels[i]!, x, 718, 21);
    }
    if (drag && !tap(drag.pos, drag.start))
      tile(drag.kind, drag.pos.x, drag.pos.y, 101, drag.pos.x > 600);
  }
  function paintBackground(image: HTMLImageElement) {
    if (image.naturalWidth)
      ctx.drawImage(
        image,
        -ox / scale,
        -oy / scale,
        innerWidth / scale,
        innerHeight / scale,
      );
  }
  function flight(t: number) {
    const spin = stats.spin,
      loose = stats.loose;
    const success = stats.arrived;
    const peak = success ? trip.height : stats.high;
    const boosted = ship.filter((p) => p.kind === 2).length >= 4;
    const duration = 1.6 + Math.min(3, peak * 0.14) * (boosted ? 0.57 : 1);
    const u = clamp((t - 0.35) / duration);
    const progress = u * u * (3 - 2 * u);
    const altitude = peak * progress;
    const end = t - duration - 0.35;
    if (voyage.naturalWidth) {
      const w = innerWidth / scale,
        h = innerHeight / scale;
      const full = Math.max(h * 1.8, w * 1.5);
      ctx.drawImage(
        voyage,
        -ox / scale,
        -oy / scale - (full - h) * (1 - clamp(altitude / 22)),
        w,
        full,
      );
    }
    if (!peak || u < 0.27) {
      ctx.save();
      ctx.globalAlpha = peak ? 1 - clamp(u / 0.27) : 1;
      paintBackground(factory);
      ctx.restore();
    }
    if (boosted && peak && u > 0.1 && u < 0.98) {
      for (let i = 0; i < 24; i++) {
        const x = ((i * 401) % 1160) + 20;
        const y = ((i * 137 + u * 2700) % 970) - 130;
        box(x, y, 4, 36 + (i % 5) * 14, "#ffffff8c", 2);
      }
    }
    if (peak > 0) {
      for (let i = 0; i < sandbox; i++) {
        const y = 300 + (altitude - trips[i]!.height) * 190;
        if (y > -220 && y < 990) sprite(8 + i, i % 2 ? 213 : 993, y, 260);
      }
    }
    if (u < 0.44) {
      for (let i = 0; i < 16; i++) {
        const a = clamp((u - 0.008 * i) * 3);
        ctx.save();
        ctx.globalAlpha = (1 - a) * 0.86;
        sprite(
          8,
          600 + (i % 2 ? -1 : 1) * (42 + 370 * a),
          579 + Math.sin(i * 17) * 55 * a - 85 * a,
          20 + a * 175,
        );
        ctx.restore();
      }
    }

    const rise = clamp(u * 3);
    const center =
      536 - Math.max(heightAt(ship, 0), ...ship.map((p) => p.row)) * 43.5;
    const zoom = peak ? 1 - 0.4 * rise : 1;
    const y =
      center +
      (320 - center) * rise -
      45 * Math.sin(Math.PI * u) +
      6 * Math.sin(t * 3);
    ctx.save();
    ctx.translate(
      600 +
        Math.sin(t * 40) * 4 * (1 - rise) +
        Math.sign(spin) * 120 * Math.sin(u * Math.PI),
      y,
    );
    ctx.rotate(
      spin ? Math.sign(spin) * progress * Math.PI * 4 : Math.sin(t * 6) * 0.035,
    );
    ctx.scale(zoom, zoom);
    ctx.translate(-600, -center);
    const evacuate = Boolean(loose || spin || !peak) && u > 0.45;
    if (loose && u > 0.3) {
      for (const p of ship) {
        if (evacuate && (p.kind === 4 || p.kind === 5)) continue;
        const a = clamp((u - 0.3) / 0.7);
        ctx.save();
        ctx.translate(
          xOf(p.col) + p.col * a * 113,
          yOf(p.row) + a * a * 400 - (p.row * 42 + 362) * a,
        );
        ctx.rotate(a * (p.col + 1) * 6);
        tile(p.kind, 0, 0, 95);
        ctx.restore();
      }
      sprite(0, 600, yOf(heightAt(ship, 0)), 110);
    } else if (!peak) {
      ctx.translate(
        0,
        (center - 320) * rise -
          120 * Math.abs(Math.sin(u * Math.PI * 2)) * (1 - u),
      );
      vehicle(false, evacuate);
    } else vehicle(end < 0, evacuate);
    ctx.restore();
    if (evacuate) {
      ship
        .filter((p) => p.kind === 4 || p.kind === 5)
        .forEach((p, i) => {
          const x =
              (i % 2 ? 1000 : 200) + (i % 5) * 15 + 30 * Math.sin(t * 4 + i),
            y =
              100 +
              clamp((u - 0.45) * 1.5 + Math.max(0, end) * 0.19) * 200 +
              (Math.floor(i / 2) % 3) * 94;
          sprite(14, x, y, 121);
          tile(p.kind, x, y + 90, 73);
        });
    }
    text("Height  " + Math.round(altitude), 600, 99, 31, "#ffef9d");
    if (success && end >= 0 && end < 2) {
      for (let i = 0; i < 54; i++) {
        const a = i * 2.4,
          r = 130 + end * (160 + (i % 9) * 27);
        const x = 600 + Math.cos(a) * r,
          y = 310 + Math.sin(a) * r + end * end * 170;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(a + end * 9);
        box(
          0,
          0,
          10,
          19,
          ["#ffc84b", "#ff708a", "#86efff", "#b4fa52"][i % 4]!,
          4,
        );
        ctx.restore();
      }
    }
    if (end >= 0) {
      if (!finish) {
        finish = true;
        [392, 494, 587, 784].forEach((n, i) => tone(n, n, 0.11 * i));
      }
      const caption = success
        ? trip.name + "!"
        : loose
          ? "Pop!"
          : spin
            ? "Wheeeee!"
            : !peak
              ? "Boing!"
              : free
                ? "What a ride!"
                : "Back to the workshop!";
      text(caption, 600, peak ? 512 : 163, 43, "#ffef93");
      if (!success && !free) text(stats.tip, 600, peak ? 561 : 215, 29);
      button("Build again", success ? 440 : 600, 641, 278);
      if (success)
        button(
          level === sandbox - 1 ? "Free play" : "Next trip ›",
          763,
          641,
          280,
        );
    }
  }
  let last = performance.now();
  return {
    frame(t: number) {
      const delta = Math.min(0.09, (t - last) / 1000);
      last = t;
      if (picker.open) return;
      clock += delta;
      const d = Math.min(2, devicePixelRatio);
      if (
        canvas.width !== Math.round(innerWidth * d) ||
        canvas.height !== Math.round(innerHeight * d)
      ) {
        canvas.width = Math.round(innerWidth * d);
        canvas.height = Math.round(innerHeight * d);
      }
      scale = Math.min(innerWidth / 1200, innerHeight / 750);
      ox = (innerWidth - 1200 * scale) / 2;
      oy = (innerHeight - 750 * scale) / 2;
      ctx.setTransform(scale * d, 0, 0, scale * d, ox * d, oy * d);
      if (launched < 0) {
        paintBackground(factory);
        bench();
      } else flight(clock - launched);
      text(
        free
          ? "Free play"
          : level >= 4
            ? "To " + trip.name
            : "To the " + trip.name,
        600,
        (innerHeight * 0.05 - oy) / scale,
        33,
        "#ffed86",
      );
    },
    stop() {
      picker.remove();
      canvas.remove();
    },
  };
}
