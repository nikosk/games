import {
  add,
  remove,
  parts,
  trips,
  sandbox,
  tripStats,
  type Piece,
  Part as P,
} from "./rules";
import cabins from "./assets/cabins.webp";
import tools from "./assets/flyParts.webp";
import worlds from "./assets/flyWorlds.webp";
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
  [11, 10, 149, 154],
  [174, 8, 302, 151],
  [324, 25, 477, 141],
  [483, 35, 639, 131],
  [2, 173, 153, 287],
  [164, 182, 316, 292],
  [318, 185, 481, 272],
  [505, 154, 618, 299],
  [4, 319, 155, 438],
  [176, 299, 301, 453],
  [321, 296, 470, 445],
  [478, 316, 638, 430],
  [9, 464, 151, 593],
  [175, 458, 303, 602],
  [331, 458, 470, 598],
  [487, 458, 631, 599],
  [23, 11, 136, 153],
  [169, 8, 311, 154],
  [335, 10, 460, 153],
  [475, 54, 640, 123],
  [0, 194, 160, 287],
  [163, 161, 317, 301],
  [322, 192, 474, 292],
  [476, 188, 640, 288],
  [0, 350, 160, 443],
  [170, 321, 312, 467],
  [316, 342, 476, 454],
  [476, 343, 640, 452],
  [1, 522, 159, 602],
  [186, 480, 293, 634],
  [316, 502, 479, 609],
  [505, 478, 609, 636],
  [6, 0, 157, 155],
  [190, 0, 304, 155],
  [322, 22, 475, 147],
  [478, 0, 638, 157],
  [1, 157, 159, 312],
  [160, 166, 320, 305],
  [326, 156, 476, 313],
  [474, 165, 640, 293],
  [1, 330, 160, 452],
  [164, 312, 318, 468],
  [318, 317, 475, 463],
  [477, 321, 640, 457],
  [4, 476, 155, 625],
  [174, 466, 306, 628],
  [313, 486, 478, 610],
  [478, 486, 640, 624],
] as const;
const sheets = [atlas, load(cabins), load(tools), load(worlds)];
const clamp = (x: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x));
type Point = { x: number; y: number };
type Design = { base: number; ship: Piece[] };
function read<T>(key: string, fallback: T): T {
  try {
    return (
      JSON.parse(localStorage.getItem("wobble." + key) ?? "null") ?? fallback
    );
  } catch {
    return fallback;
  }
}
function save(key: string, value: unknown) {
  try {
    localStorage.setItem("wobble." + key, JSON.stringify(value));
  } catch {}
}
export function savedTrip() {
  const i = read("flight", 0);
  return trips[i] || i === sandbox ? i : 0;
}
export function playSpace(
  level: number,
  tone: (a: number, b: number, delay?: number) => void,
  open: (world: number, stage?: number) => void,
) {
  const free = level === sandbox,
    trip = trips[level],
    key = free ? "crazy" : "machine" + level;
  let completed = read<number>("flown", 0);
  const design = read<Design>(key, { base: free ? 0 : level, ship: [] });
  const { ship } = design;
  let base = design.base;
  const oldRockets = ["ship", "sandbox"]
    .map((k) => ({ base: 7, ship: read<Piece[]>(k, []) }))
    .filter((d) => d.ship.length);
  const favorites = read<Design[]>("favorites", oldRockets);
  function liked() {
    return favorites.findIndex(
      (d) => JSON.stringify(d) === JSON.stringify(design),
    );
  }
  save("flight", level);
  const unlocked = trips.slice(0, completed + 1);
  const available = trip?.tray ?? [
    ...new Set([
      ...unlocked.flatMap((t) => t.tray),
      ...(oldRockets.length ? trips[7]!.tray : []),
      ...ship.map((p) => p.kind),
    ]),
  ];
  const pages = Math.ceil(available.length / 7);
  let page = 0,
    menu = false,
    clock = 0,
    launched = -1,
    finish = false,
    scale = 1,
    ox = 0,
    oy = 0,
    changed = 0;
  const tray = () => available.slice(page * 7, page * 7 + 7);
  const slot = (i: number) =>
    (pages > 1 ? 547 : 600) +
    (i - (tray().length - 1) / 2) *
      Math.min(178, (pages > 1 ? 990 : 1060) / tray().length);
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
  document.body.insertBefore(canvas, document.querySelector("nav"));
  const ctx = canvas.getContext("2d")!;
  let stats = tripStats(ship, level);
  function update() {
    finish = false;
    changed = clock;
    stats = tripStats(ship, level);
    save(key, design);
  }
  let drag:
    | { kind: P; source: Piece | undefined; start: Point; pos: Point }
    | undefined;
  function point(e: PointerEvent) {
    return { x: (e.clientX - ox) / scale, y: (e.clientY - oy) / scale };
  }
  const hits: (Point & { piece: Piece; w: number; h: number })[] = [];
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary || drag) return;
    const p = point(e),
      near = (x: number, y: number, w = 50, h = 50) =>
        Math.abs(x - p.x) < w && Math.abs(y - p.y) < h;
    if (menu) {
      choose(p);
      return;
    }
    if (launched >= 0) {
      if (!finish) return;
      if (stats.arrived && near(763, 641, 145)) open(3, level + 1);
      else if (near(stats.arrived ? 440 : 600, 641, 145)) {
        launched = -1;
        tone(580, 310);
      }
      return;
    }
    if (near(188, 180, 69)) {
      const index = liked();
      if (index >= 0) favorites.splice(index, 1);
      else favorites.unshift(structuredClone(design));
      save("favorites", favorites);
      tone(460, index >= 0 ? 230 : 940);
      return;
    }
    if (free && near(1010, 260, 116, 94)) {
      base = design.base = (base + 1) % unlocked.length;
      update();
      return;
    }
    if (near(975, 44, 86)) {
      menu = true;
      return;
    }
    if (near(1010, 505, 135)) {
      launched = clock;
      finish = false;
      tone(300, 600);
      tone(460, 900, 0.16);
      for (let i = 0; i < 8; i++)
        tone(
          base < 2 ? 320 + i * 52 : 68 + i * 10,
          base < 2 ? 540 + i * 54 : 50,
          0.3 + i * 0.09,
        );
      return;
    }
    if (near(190, 505, 103)) {
      ship.length = 0;
      update();
      tone(400, 110);
      return;
    }
    if (pages > 1 && near(1140, 669, 58, 70)) {
      page = (page + 1) % pages;
      return;
    }
    const source = hits
      .slice()
      .reverse()
      .find((q) => near(q.x, q.y, q.w / 2, q.h / 2))?.piece;
    const kind =
      source?.kind ?? tray().find((_, i) => near(slot(i), 667, 72, 72));
    if (kind === undefined) return;
    drag = { kind, source, start: p, pos: p };
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (e.isPrimary && drag) drag.pos = point(e);
  };
  canvas.onpointercancel = () => {
    drag = undefined;
  };
  canvas.onpointerup = (e) => {
    if (!drag || !e.isPrimary) return;
    const { kind, start, source } = drag,
      p = point(e);
    drag = undefined;
    const tap = Math.hypot(start.x - p.x, start.y - p.y) < 27;
    if (source) remove(ship, source);
    if (tap ? !source : p.y < 590)
      add(
        ship,
        kind,
        tap ? undefined : clamp(Math.round((p.x - 600) / 100), -2, 2),
      );
    update();
    tone(source ? 550 : 420, source ? 250 : 790);
  };
  function sprite(
    i: number,
    x: number,
    y: number,
    w: number,
    h?: number,
    flip = false,
  ) {
    const atlas = sheets[Math.floor(i / 16)]!;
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
  function icon(pic: number, x: number, y: number, size: number) {
    const [a, b, r, d] = cuts[pic]!;
    sprite(pic, x, y, size * Math.min(1, (r - a) / (d - b)));
  }
  function vehicle(
    x: number,
    y: number,
    zoom: number,
    angle = 0,
    flying = false,
    progress = 0,
  ) {
    const floating = [P.Balloon, P.Envelope, P.Blimp],
      above = [P.Rotor, P.Heat],
      below = [P.Skids, P.Hook, P.Wheels, P.Legs, P.Ring];
    const group = (k: P) =>
      floating.includes(k)
        ? 0
        : above.includes(k)
          ? 1
          : below.includes(k)
            ? 2
            : 3;
    const groups = [0, 1, 2, 3].map((g) =>
      ship.filter((p) => group(p.kind) === g).sort((a, b) => a.col - b.col),
    );
    const big = groups[0]!.some((p) => p.kind !== P.Balloon);
    const top = groups[0]!.length,
      high = groups[1]!.length;
    const size = base < 2 ? 164 : [7, 9, 10].includes(base) ? 158 : 258;
    const offset = top ? 104 : high ? 46 : 0;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(zoom, zoom);
    ctx.translate(0, offset);
    function strut(a: number, b: number, c: number, d: number) {
      for (const [color, width] of [
        ["#864120", 23],
        ["#ffbf3e", 14],
        ["#ffdf78", 5],
      ] as const) {
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.beginPath();
        ctx.moveTo(a, b);
        ctx.lineTo(c, d);
        ctx.stroke();
      }
    }
    function line(a: number, b: number, c: number, d: number) {
      ctx.strokeStyle = "#744529";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(a, b);
      ctx.lineTo(c, d);
      ctx.stroke();
    }
    function draw(piece: Piece, a: number, b: number, w: number) {
      const k = piece.kind,
        pic = parts[k]!.pic;
      if (
        flying &&
        stats.arrived &&
        ((base === 4 && [P.Gift, P.Bear].includes(k)) ||
          (base === 9 && k === P.Satellite) ||
          (base === 11 && k === P.Satellite)) &&
        progress > 0.67
      )
        return;
      if (flying && k === P.Booster && base === 9) {
        b += clamp((progress - 0.45) * 3) ** 2 * 1050;
      }
      if (
        flying &&
        [P.Booster, P.Engine].includes(k) &&
        (![7, 9].includes(base) || piece.row === 0)
      )
        sprite(7, a, b + w * 0.94, 53, 90 + Math.sin(50 * clock) * 18);
      if (flying && [P.Jet, P.Crystal, P.Ring].includes(k)) {
        ctx.save();
        ctx.shadowBlur = 34;
        ctx.shadowColor = "#9afaff";
        sprite(pic, a, b, w);
        ctx.restore();
      }
      const [l, t, r, d] = cuts[pic]!,
        h = (w * (d - t)) / (r - l);
      if (!flying)
        hits.push({
          piece,
          x: x + a * zoom,
          y: y + (b + offset) * zoom,
          w: w * zoom,
          h: h * zoom,
        });
      ctx.save();
      ctx.translate(a, b);
      if (flying && [P.Prop, P.Fan].includes(k)) ctx.rotate(clock * 20);
      if (k === P.Rotor)
        ctx.scale(
          0.15 + 0.85 * Math.abs(Math.cos(clock * (flying ? 24 : 3))),
          1,
        );
      sprite(
        pic,
        0,
        0,
        w,
        h,
        [P.Wing, P.Sweep, P.Fin, P.Solar].includes(k) && a > 0,
      );
      ctx.restore();
    }
    if ([7, 9].includes(base) && !top && !high && !groups[2]!.length) {
      const stack = ship.filter((p) => p.col === 0).length;
      const bottom = 15 + stack * 39;
      for (const p of ship) {
        const a = p.col * 95,
          b = bottom - p.row * 78;
        if (base === 9 && flying && p.kind === P.Booster && progress > 0.47)
          continue;
        if (p.col === 0 || p.row > 0)
          strut(a, b, a, b + (p.col === 0 ? -78 : 78));
        if (p.col !== 0) strut(0, bottom - Math.min(stack, p.row) * 78, a, b);
      }
      sprite(16 + base, 0, bottom - stack * 78 - 12, 90);
      for (const p of ship)
        draw(
          p,
          p.col * 95,
          bottom - p.row * 78,
          p.kind === P.Booster ? 55 : 80,
        );
      ctx.restore();
      return;
    }
    groups[0]!.forEach((piece, i) => {
      const n = Math.min(6, top),
        row = Math.floor(i / 6),
        cols = Math.min(n, top - row * 6);
      const a =
          ((i % 6) - (cols - 1) / 2) * Math.min(125, 475 / n) +
          Math.sin(clock * 2 + i) * 6,
        b = -215 - row * 67 + Math.abs(a) * 0.12 + (top > 6 ? 34 : 0);
      line(-43, -40, a, b);
      line(43, -40, a, b);
      draw(piece, a, b, Math.min(big ? 192 : 116, 560 / n, top > 6 ? 88 : 200));
    });
    groups[1]!.forEach((piece, i) => {
      const rotor = piece.kind === P.Rotor,
        a = (i - (high - 1) / 2) * Math.min(189, 475 / high);
      strut(0, -38, a, -114);
      draw(
        piece,
        a,
        rotor ? -123 : -115,
        rotor ? Math.min(294, 560 / high) : 72,
      );
    });

    const bottom = groups[2]!;
    const gear = groups[3]!.filter((p) =>
      [
        P.Prop,
        P.Wing,
        P.Sweep,
        P.Fan,
        P.Jet,
        P.Engine,
        P.Crystal,
        P.Solar,
        P.Booster,
      ].includes(p.kind),
    );
    const extras = groups[3]!.filter((p) => !gear.includes(p));
    const wings = gear.filter((p) =>
      [P.Sweep, P.Wing, P.Solar].includes(p.kind),
    );
    const motors = gear.filter((p) => !wings.includes(p));
    const gap = Math.min(148, 470 / bottom.length);
    if (bottom.length) {
      strut(0, 0, 0, 84);
      const span = (gap * (bottom.length - 1)) / 2;
      strut(-span, 84, span, 84);
    }
    const gapMotor = Math.min(106, 440 / motors.length);
    motors.forEach((p, i) => {
      if (motors.length === 1 && [P.Prop, P.Fan].includes(p.kind)) return;
      const a = (i - (motors.length - 1) / 2) * gapMotor,
        b = p.kind === P.Prop ? -54 : 73;
      strut(0, 0, a, b);
    });
    sprite(16 + base, 0, 0, size, undefined, [2, 3, 4, 6, 11].includes(base));
    bottom.forEach((piece, i) => {
      const a = (i - (bottom.length - 1) / 2) * gap;
      draw(
        piece,
        a,
        84,
        piece.kind === P.Hook ? 72 : Math.min(182, 480 / bottom.length),
      );
    });
    wings.forEach((piece, i) => {
      const side = i % 2 ? 1 : -1;
      draw(
        piece,
        side * (99 + Math.min(2, Math.floor(i / 2)) * 40),
        37 - Math.floor(i / 2) * Math.min(67, 360 / wings.length),
        133,
      );
    });
    motors.forEach((piece, i) => {
      const n = motors.length,
        k = piece.kind;
      const a = k === P.Prop ? 124 : k === P.Fan ? -126 : 0;
      const width = gapMotor;
      if (n === 1 && a) draw(piece, a, 0, 110);
      else
        draw(
          piece,
          (i - (n - 1) / 2) * width,
          k === P.Prop ? -54 : 73,
          width * (k === P.Engine || k === P.Crystal ? 0.72 : 1),
        );
    });
    extras.forEach((piece, i) => {
      const n = Math.min(5, extras.length);
      const a = ((i % 5) - (n - 1) / 2) * 84,
        b = 4 - Math.floor(i / 5) * 76;
      if (Math.abs(a) > 115 || b < -90) line(0, 0, a, b);
      draw(piece, a, b, piece.kind === P.Elephant ? 125 : 81);
    });
    ctx.restore();
  }
  let favoritePage = 0;
  function menuItems() {
    const items = [
      ...trips.map((_, i) => ({
        x: 215 + (i % 4) * 175,
        y: 185 + Math.floor(i / 4) * 176,
        i,
      })),
      { x: 951, y: 173, i: sandbox },
    ];
    return items;
  }
  function choose(p: Point) {
    const near = (x: number, y: number, w: number, h: number) =>
      Math.abs(x - p.x) < w && Math.abs(y - p.y) < h;
    for (const { x, y, i } of menuItems())
      if (near(x, y, i === sandbox ? 134 : 80, 79)) {
        if (i <= completed || i === sandbox) open(3, i);
        else tone(490, 320);
        return;
      }
    if (near(953, 615, 124, 39) && favorites.length > 4) {
      favoritePage = (favoritePage + 1) % Math.ceil(favorites.length / 4);
      return;
    }
    for (let i = 0; i < 4; i++) {
      const d = favorites[i + favoritePage * 4];
      if (
        d &&
        near(882 + (i % 2) * 137, 365 + Math.floor(i / 2) * 139, 65, 66)
      ) {
        save("crazy", d);
        open(3, sandbox);
        return;
      }
    }
    menu = false;
  }
  function gallery() {
    box(600, 375, 2400, 1800, "#1d1b3dc9");
    box(600, 375, 1040, 616, "#24365b", 50);
    text("×", 1080, 99, 40);
    for (const { x, y, i } of menuItems()) {
      const locked = i > completed && i !== sandbox;
      ctx.globalAlpha = locked ? 0.45 : 1;
      box(
        x,
        y,
        i === sandbox ? 268 : 156,
        148,
        i === level ? "#ffcd49" : "#fff1c8",
      );
      if (i === sandbox) {
        icon(47, x - 52, y - 16, 82);
        icon(32, x + 46, y - 17, 83);
        text("Crazy Workshop", x, y + 46, 24);
      } else {
        icon(16 + i, x, y, 124);
        text(i + 1, x - 54, y - 50, 25);
        if (i < completed) icon(60, x + 53, y + 47, 49);
      }
      ctx.globalAlpha = 1;
    }
    text("Favorites", 950, 278, 27, "#ffbfc3");
    favorites.slice(favoritePage * 4, favoritePage * 4 + 4).forEach((d, i) => {
      const x = 882 + (i % 2) * 137,
        y = 365 + Math.floor(i / 2) * 139;
      box(x, y, 126, 126, "#ace7ff");
      icon(16 + d.base, x, y - 11, 91);
      d.ship
        .slice(0, 4)
        .forEach((piece, j) =>
          icon(parts[piece.kind]!.pic, x - 43 + j * 29, y + 42, 30),
        );
    });
    if (!favorites.length) icon(28, 950, 427, 100);
    if (favorites.length > 4) text("More  ›", 953, 615, 28);
  }
  function bench() {
    if (menu) {
      gallery();
      return;
    }
    hits.length = 0;
    box(188, 180, 120, 105, liked() >= 0 ? "#ffc943" : "#233458eb");
    icon(28, 188, 177, 76);
    text(liked() >= 0 ? "✓" : "+", 227, 206, 33);
    if (free) {
      box(1010, 260, 223, 174);
      icon(16 + base, 988, 260, 134);
      text("›", 1090, 260, 52);
    }
    vehicle(600, 331, 1 + 0.04 * Math.max(0, 1 - (clock - changed) * 5));
    button("Clear", 190, 505, 184);
    button("Launch!", 1010, 505, 260, true);
    box(982, 44, 157, 64);
    text("Trips ▾", 982, 44, 28);
    text(trip?.name ?? "Crazy Workshop", 600, 45, 36, "#ffec85");
    if (trip) {
      box(1010, 256, 224, 266);
      icon(trip.goal, 1010, 203, 134);
      box(1010, 296, 184, 22, "#14223d");
      const fill = 180 * clamp(stats.power / stats.target);
      if (fill) box(920 + fill / 2, 296, fill, 18, "#8df059");
      trip.bring.forEach((k, i) => {
        const a =
          1010 +
          (i - (trip.bring.length - 1) / 2) *
            Math.min(58, 200 / trip.bring.length);
        const met =
          ship.filter((p) => p.kind === k).length >
          trip.bring.slice(0, i).filter((q) => q === k).length;
        box(a, 347, 49, 49, met ? "#83ef81" : "#fff3d8", 14);
        icon(parts[k]!.pic, a, 347, 42);
      });
      if (stats.arrived) icon(60, 1095, 134, 74);
    }
    tray().forEach((k, i) => {
      const a = slot(i),
        hint =
          !stats.arrived &&
          stats.hint === k &&
          (level < 3 || finish || Math.floor(clock - changed) > 10);
      box(a, 674, 135, 130, "#743826");
      box(a, 666, 135, 130, hint ? "#ffd43c" : "#fff2cd");
      if (hint) box(a, 666, 121, 116, "#fff9cb");
      icon(parts[k]!.pic, a, 664, 101 + (hint ? Math.sin(clock * 5) * 7 : 0));
      const count = ship.filter((p) => p.kind === k).length;
      if (count) text(count, a + 46, 711, 29);
    });
    if (pages > 1) button("›", 1140, 665, 92);
    if (drag) icon(parts[drag.kind]!.pic, drag.pos.x, drag.pos.y, 113);
  }
  function flight(t: number) {
    const success = stats.arrived,
      ratio = stats.power / stats.target;
    const duration = ratio
      ? clamp(3.2 / Math.sqrt(Math.max(1, ratio)), 1.45, 3.2)
      : 1.15;
    const u = clamp(t / duration),
      progress = u * u * (3 - 2 * u),
      end = t - duration;
    const reach = free || success ? 1 : clamp(ratio, 0.08, 0.78);
    const rise = clamp(ratio) * progress;
    const w = innerWidth / scale,
      h = innerHeight / scale,
      full = Math.max(h * 1.8, w * 1.5);
    if (voyage.naturalWidth)
      ctx.drawImage(
        voyage,
        -ox / scale,
        -oy / scale -
          (full - h) * (1 - rise * (free ? 0.99 : base < 7 ? 0.22 : 0.88)),
        w,
        full,
      );
    ctx.save();
    ctx.globalAlpha = 1 - clamp(rise * 6);
    paintBackground(factory);
    ctx.restore();
    const bounce = Math.sin(u * Math.PI);
    const has = (...kinds: P[]) => ship.some((p) => kinds.includes(p.kind));
    const plane = free
        ? has(P.Wing, P.Sweep, P.Jet, P.Prop)
        : [3, 4, 5, 6, 11].includes(base),
      rocket = free
        ? has(P.Engine, P.Booster, P.Crystal)
        : [7, 9, 10].includes(base);
    const x = plane
      ? 600 - 357 * bounce * reach + 64 * progress
      : rocket
        ? 600
        : 600 - 240 * bounce * reach + 60 * progress;
    const y =
      340 -
      84 * rise -
      (rocket ? 48 : plane ? 53 : 87) * bounce * (0.28 + 0.72 * reach) +
      Math.sin(clock * 4) * 10;
    if (plane)
      for (let i = 0; i < 5; i++)
        sprite(
          8,
          ((i * 351 + 1800 - progress * 1720) % 1750) - 240,
          410 + i * 43,
          190,
        );
    if (rocket)
      for (let i = 0; i < 7; i++)
        icon(60, 110 + i * 164, ((i * 189 + progress * 1300) % 950) - 110, 49);

    const destX = 960 + (1 - progress * reach) * 550;
    if (free) {
      icon(8, destX, 395, 222);
    } else if (base === 0) {
      sprite(48, destX - 350, 540, 290);
      for (let i = 0; i < 3; i++)
        sprite(
          62,
          destX - 580 + i * 209,
          385 - i * 56 - (ratio >= 3 ? progress ** 6 * 520 : 0),
          84,
        );
    } else if (base === 2 || base === 8) {
      sprite(base === 2 ? 50 : 54, destX, 493, 263);
      const gear = ship
        .filter((p) => [P.Skids, P.Hook, P.Ring].includes(p.kind))
        .sort((a, b) => a.col - b.col);
      const hook =
        (gear.findIndex((p) => p.kind === P.Hook) - (gear.length - 1) / 2) *
        Math.min(148, 470 / gear.length);
      const rescue = success ? clamp((u - 0.73) * 4) : 0;
      sprite(
        base === 2 ? 49 : 58,
        destX + (x + 0.86 * hook - destX) * rescue,
        328 +
          (y + (base === 2 ? 169 : 129) - 328) * rescue -
          Math.sin(rescue * Math.PI) * 56,
        94,
      );
    } else if (base === 9 || base === 11) {
      sprite(base === 9 ? 10 : 57, destX, base === 9 ? 414 : 252, 242);
      if (base === 11 && success && end > 0)
        icon(13, destX, 252, clamp(end * 2) * 224);
    } else if (trip)
      sprite(trip.goal, destX, [3, 4, 5].includes(base) ? 422 : 243, 235);
    if (success && [4, 9, 11].includes(base) && progress > 0.67) {
      const f = (progress - 0.67) / 0.33;
      const a = x + (960 - x) * f,
        b = y + ((base === 4 ? 309 : 147) - y) * f - 96 * Math.sin(f * Math.PI);
      if (base === 4) {
        icon(29, a - 41, b, 83);
        icon(31, a + 41, b, 83);
      } else icon(55, a, b, 125);
    }
    const lean = ship.reduce((sum, p) => sum + p.col, 0);
    const bank = plane
      ? -0.24 * Math.sin(2 * u * Math.PI)
      : Math.sin(clock * (base < 2 ? 3 : 8)) * (ratio < 1 ? 0.23 : 0.07);
    const roll =
      free && Math.abs(lean) > 2
        ? progress * Math.PI * 2
        : clamp(lean, -3, 3) * 0.06 * bounce;
    vehicle(x, y, rocket ? 0.74 : 0.86, bank + roll, true, progress);
    if (end < 0) return;
    if (!finish) {
      finish = true;
      if (success && level >= completed) {
        completed = level + 1;
        save("flown", completed);
      }
      (success ? [392, 494, 587, 784] : [440, 330]).forEach((n, i) =>
        tone(n, n, 0.11 * i),
      );
    }
    if (success) {
      for (let i = 0; i < 48; i++) {
        const a = i * 2.4,
          r = 120 + (i % 7) * 54;
        icon(
          60,
          600 + Math.cos(a) * r,
          290 + Math.sin(a) * r + end * 310,
          18 + (i % 24),
        );
      }
      text(trip!.name + "!", 600, 539, 44, "#ffec85");
    } else if (stats.hint !== undefined) {
      box(600, 514, 152, 91);
      text("+", 565, 514, 46);
      icon(parts[stats.hint]!.pic, 626, 514, 77);
    }
    button("↻  Build again", success ? 440 : 600, 641, 278);
    if (success)
      button(
        level === sandbox - 1 ? "Workshop ›" : "Next trip ›",
        763,
        641,
        280,
      );
    if (success) icon(level === sandbox - 1 ? 47 : 17 + level, 781, 592, 64);
  }
  let last = performance.now();
  return {
    frame(t: number) {
      const delta = Math.min(0.09, (t - last) / 1000);
      last = t;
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
    },
    stop() {
      canvas.remove();
    },
  };
}
