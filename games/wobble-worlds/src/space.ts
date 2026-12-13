import { pitch, launch, floating } from "./flight";
import {
  add,
  sockets,
  snap,
  remove,
  parts,
  trips,
  sandbox,
  tripStats,
  type Piece,
  Part as P,
} from "./rules";
import blocks from "./assets/blocks.webp";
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
  [11, 10, 153, 153],
  [169, 10, 311, 154],
  [329, 10, 470, 153],
  [489, 10, 629, 154],
  [9, 177, 150, 310],
  [168, 176, 308, 310],
  [315, 181, 486, 299],
  [486, 163, 639, 317],
  [10, 327, 150, 468],
  [170, 326, 310, 468],
  [329, 327, 470, 468],
  [489, 327, 629, 469],
  [1, 476, 158, 626],
  [175, 475, 298, 625],
  [319, 481, 473, 628],
  [483, 476, 637, 628],
] as const;
const sheets = [atlas, load(cabins), load(tools), load(worlds), load(blocks)];
const clamp = (x: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x));
type Point = { x: number; y: number };
type Design = { base: number; ship: Piece[]; grid?: boolean };
function onGrid(d: Design): Design {
  if (d.grid) return d;
  const ship: Piece[] = [];
  for (const p of d.ship)
    if (parts[p.kind]) add(ship, p.kind, p.col, 1 - p.row);
  return { base: d.base, ship, grid: true };
}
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
  const stored = read<Design>(key, { base: free ? 0 : level, ship: [] });
  const design = onGrid(stored);
  const { ship } = design;
  let base = design.base;
  const oldRockets = ["ship", "sandbox"]
    .map((k) => ({ base: 7, ship: read<Piece[]>(k, []) }))
    .filter((d) => d.ship.length);
  const favorites = read<Design[]>("favorites", oldRockets).map(onGrid);
  // Give returning builders a bare starter, keeping their old model in Favorites.
  if (!free && !stored.grid && ship.length) {
    if (liked() < 0) favorites.push(structuredClone(design));
    save("favorites", favorites);
    ship.length = 0;
    save(key, design);
  }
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
  let world: ReturnType<typeof launch> | undefined, pull: Point | undefined;
  let screen = { x: 600, y: 331 },
    won = -1,
    celebrated = false,
    lastImpact = 0;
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
      if (won < 0 && (!finish || p.y < 570)) {
        canvas.setPointerCapture(e.pointerId);
        tug(p);
        return;
      }
      if (!finish) return;
      if (won >= 0 && near(763, 641, 145)) open(3, level + 1);
      else if (near(won >= 0 ? 440 : 600, 641, 145)) {
        launched = -1;
        world = undefined;
        pull = undefined;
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
    if (free && near(1050, 260, 116, 94)) {
      base = design.base = (base + 1) % unlocked.length;
      update();
      return;
    }
    if (near(975, 44, 86)) {
      menu = true;
      return;
    }
    if (near(1050, 505, 116)) {
      launched = clock;
      world = launch(ship, level);
      won = -1;
      pull = undefined;
      celebrated = false;
      lastImpact = 0;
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
    if (near(154, 505, 103)) {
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
  function tug(p: Point) {
    pull = {
      x: clamp(p.x - screen.x, -175, 175),
      y: clamp(p.y - screen.y, -160, 160),
    };
  }
  canvas.onpointermove = (e) => {
    if (e.isPrimary && pull) tug(point(e));
    if (e.isPrimary && drag) drag.pos = point(e);
  };
  canvas.onpointercancel = () => {
    pull = undefined;
    drag = undefined;
  };
  canvas.onpointerup = (e) => {
    if (e.isPrimary) pull = undefined;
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
        tap ? undefined : toCell(p).col,
        tap ? undefined : toCell(p).row,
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
  const toCell = ({ x, y }: Point) => ({
    col: Math.round((x - 600) / pitch),
    row: Math.round((y - 331) / pitch),
  });
  const starters = [16, 17, 64, 65, 66, 74, 67, 0, 72, 0, 73, 75];
  const starter = () => starters[base]!;
  function vehicle(
    x: number,
    y: number,
    zoom: number,
    angle = 0,
    flying = false,
    progress = 0,
    fall = 0,
  ) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(zoom, zoom);

    const stopped = fall >= 1;
    const visible = ship.filter((p) => {
      if (!flying && p === drag?.source) return false;
      if (flying && floating(p.kind)) return false;
      if (!flying || won < 0) return true;
      if (base === 4 && [P.Gift, P.Bear].includes(p.kind)) return false;
      if ([9, 11].includes(base) && p.kind === P.Satellite) return false;
      return true;
    });
    if (!flying) {
      const target = drag && drag.pos.y < 590 ? toCell(drag.pos) : undefined;
      const ghost =
        target && drag && visible.length < 20
          ? snap(visible, drag.kind, target.col, target.row)
          : undefined;
      for (const c of visible.length >= 20 ? [] : sockets(visible)) {
        const a = c.col * pitch,
          b = c.row * pitch;
        if (c.col === ghost?.col && c.row === ghost.row) {
          box(a, b, 91, 88, "#ffec70ea", 19);
        } else {
          box(
            a,
            b,
            drag ? 63 : 36,
            drag ? 63 : 36,
            drag ? "#ffffff99" : "#ffffff53",
            19,
          );
          text("+", a, b, drag ? 29 : 19, "#fff6b8");
        }
      }
    }
    function position(p: Piece) {
      const detached =
        flying && won >= 0 && base === 9 && p.kind === P.Booster
          ? clamp((progress - 0.45) * 3) ** 2
          : 0;
      return {
        a: p.col * pitch + Math.sign(p.col) * detached * 150,
        b: p.row * pitch + detached * 1100,
        detached,
      };
    }
    // Join each brick to its nearest neighbour, including across a gap left by removal.
    const joined = [{ a: 0, b: 0 }],
      pending = visible
        .filter((p) => !floating(p.kind))
        .map(position)
        .filter((p) => !p.detached);
    while (pending.length) {
      let best = Infinity,
        index = 0,
        start = joined[0]!;
      for (const from of joined)
        pending.forEach((v, i) => {
          const d = (from.a - v.a) ** 2 + (from.b - v.b) ** 2;
          if (d < best) {
            best = d;
            index = i;
            start = from;
          }
        });
      const v = pending.splice(index, 1)[0]!;
      for (const [color, width] of [
        ["#7c3d20", 24],
        ["#ffb32a", 17],
        ["#ffe28b", 6],
      ] as const) {
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.beginPath();
        ctx.moveTo(start.a, start.b);
        ctx.lineTo(v.a, v.b);
        ctx.stroke();
      }
      joined.push(v);
    }
    for (const piece of ship.filter(
      (p) => floating(p.kind) && p !== drag?.source,
    )) {
      const a = piece.col * 35,
        b = piece.row < 0 ? -40 : 0;
      if (!flying) {
        ctx.strokeStyle = "#724021";
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(a, b);
        ctx.lineTo(piece.col * pitch, piece.row * pitch);
        ctx.stroke();
      }
      ctx.strokeStyle = "#bd7527";
      ctx.lineWidth = 13;
      ctx.beginPath();
      ctx.moveTo(0, b * 0.66);
      ctx.lineTo(a, b);
      ctx.stroke();
      box(a, b, 17, 17, "#ffb535");
    }
    icon(starter(), 0, 0, 99);
    for (const p of visible) {
      const { a, b } = position(p),
        k = p.kind;
      if (!flying)
        hits.push({
          piece: p,
          x: x + a * zoom,
          y: y + b * zoom,
          w: 95 * zoom,
          h: 91 * zoom,
        });
      ctx.save();
      ctx.translate(a, b);
      if (flying && [P.Booster, P.Engine, P.Jet, P.Crystal].includes(k)) {
        if (stopped) icon(76, 0, 66, 45);
        else sprite(7, 0, 70, 44, 74 + Math.sin(50 * clock) * 18);
      }
      if (flying && [P.Prop, P.Fan, P.Turbine].includes(k) && !stopped)
        ctx.rotate(clock * 18);
      if (k === P.Rotor && !stopped)
        ctx.scale(
          0.22 + 0.78 * Math.abs(Math.cos(clock * (flying ? 21 : 2))),
          1,
        );
      if ([P.Blimp, P.Envelope, P.Balloon].includes(k)) {
        ctx.rotate(Math.sin(clock * 3 + p.col) * 0.09);
        if (stopped) ctx.scale(1.05, 1 - 0.84 * fall);
      }
      if (k === P.Heat && stopped) ctx.scale(1, 1 - 0.8 * fall);
      if ([P.Wing, P.Fin, P.Sweep, P.Solar].includes(k) && p.col > 0)
        ctx.scale(-1, 1);
      const span = [P.Rotor, P.Blimp, P.Wing, P.Sweep].includes(k);
      const clear = !visible.some(
        (q) => q !== p && q.row === p.row && Math.abs(q.col - p.col) === 1,
      );
      icon(
        parts[k]!.pic,
        0,
        0,
        span && clear && p.row !== 0 ? 170 : span ? 108 : 94,
      );
      ctx.restore();
    }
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
      icon(starters[d.base]!, x, y - 11, 45);
      for (const p of d.ship)
        icon(parts[p.kind]!.pic, x + p.col * 16, y - 11 + p.row * 16, 18);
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
      box(1050, 260, 223, 174);
      icon(starter(), 1028, 260, 112);
      text("›", 1130, 260, 52);
    }
    vehicle(600, 331, 1 + 0.04 * Math.max(0, 1 - (clock - changed) * 5));
    button("Clear", 154, 505, 184);
    if (stats.ready || free) {
      ctx.globalAlpha = 0.35 + 0.25 * Math.sin(clock * 5);
      box(1050, 509, 262, 112, "#fff6a0", 56);
      ctx.globalAlpha = 1;
    }
    button("Launch!", 1050, 505, 226, true);
    box(982, 44, 157, 64);
    text("Trips ▾", 982, 44, 28);
    text(trip?.name ?? "Crazy Workshop", 600, 45, 36, "#ffec85");
    if (trip) {
      box(1050, 256, 224, 266);
      icon(trip.goal, 1050, 203, 134);
      box(1050, 296, 184, 22, "#14223d");
      const fill = 180 * clamp(stats.power / stats.target);
      if (fill)
        box(960 + fill / 2, 296, fill, 18, stats.ready ? "#ffd43c" : "#8df059");
      if (stats.ready) icon(60, 1138, 296, 46 + Math.sin(clock * 6) * 5);
      trip.bring.forEach((k, i) => {
        const a =
          1050 +
          (i - (trip.bring.length - 1) / 2) *
            Math.min(58, 200 / trip.bring.length);
        const met =
          ship.filter((p) => p.kind === k).length >
          trip.bring.slice(0, i).filter((q) => q === k).length;
        box(a, 347, 49, 49, met ? "#83ef81" : "#fff3d8", 14);
        icon(parts[k]!.pic, a, 347, 42);
      });
    }
    tray().forEach((k, i) => {
      const a = slot(i),
        hint =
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
    if (drag) {
      ctx.globalAlpha = 0.78;
      icon(parts[drag.kind]!.pic, drag.pos.x, drag.pos.y - 27, 105);
      ctx.globalAlpha = 1;
    }
  }
  function flight(t: number) {
    if (!world) return;
    const elapsed =
      won < 0 ? t * 0.84 : won * 0.84 + Math.min(0.18, (t - won) * 0.19);
    const pose = world.advance(elapsed, pull);
    if (won < 0 && pose.wonAt !== undefined) won = t;
    const success = won >= 0,
      end = t - won;
    const { origin, angle, altitude, height, ground } = pose;
    const progress = clamp(altitude / height);
    const zoom = 0.73,
      c = Math.cos(angle),
      s = Math.sin(angle);
    const left = origin.x * zoom;
    let x = 600 + clamp(left, -258, 212);
    const top = Math.min(
      0,
      ...ship
        .filter((p) => !floating(p.kind))
        .map((p) => pitch * (p.col * s + p.row * c)),
      ...pose.balloons.map((b) => b.position.y - origin.y - b.radius + 45),
    );
    let y = Math.max(
      59 - top * zoom,
      clamp(517 + (origin.y - ground) * zoom, 238, 460),
    );
    const floorY = y + (ground - origin.y) * zoom;
    screen = { x, y };
    const w = innerWidth / scale,
      h = innerHeight / scale,
      full = Math.max(h * 1.8, w * 1.5);
    if (voyage.naturalWidth)
      ctx.drawImage(
        voyage,
        -ox / scale,
        -oy / scale - (full - h) * (1 - progress * (base < 7 ? 0.22 : 0.88)),
        w,
        full,
      );
    ctx.save();
    ctx.globalAlpha = clamp(1 - altitude / 270);
    ctx.translate(0, floorY - 535);
    paintBackground(factory);
    ctx.restore();
    // Clouds provide a stationary reference as the camera follows the craft.
    for (let i = 0; i < 8; i++) {
      const a = ((((i * 401 - left * 0.56) % 1550) + 1550) % 1550) - 175;
      const b = ((i * 193 + floorY * 0.72) % 1130) - 206;
      if (altitude > 60) icon(base < 7 ? 8 : 60, a, b, base < 7 ? 124 : 41);
    }
    if (floorY < 780 && altitude < 260) {
      ctx.save();
      ctx.globalAlpha = clamp(1 - altitude / 260);
      box(600, floorY + 13, 894, 31, "#783e29");
      box(600, floorY + 5, 894, 10, "#ffc247");
      for (let i = 0; i < 10; i++)
        box(195 + i * 90, floorY + 18, 42, 10, "#442e40");
      ctx.restore();
    }
    const destX = 967;
    const destY = clamp(y + (altitude - height) * zoom, 141, 320);
    // After a winning climb the machine glides over and settles beside its destination.
    const glide = success ? 1 - (1 - clamp(end / 1.4)) ** 3 : 0;
    x += (destX - 175 - x) * glide;
    y += (destY - 10 - y) * glide - Math.sin(glide * Math.PI) * 40;
    if (trip) {
      if (base === 2 || base === 8)
        icon(base === 2 ? 50 : 54, destX, destY + 98, 216);
      const hook = ship.find((p) => p.kind === P.Hook);
      const reach = success && hook ? clamp(end * 1.65) : 0;
      const dx = (hook?.col ?? 0) * pitch * zoom,
        dy = (hook?.row ?? 0) * pitch * zoom;
      icon(
        base === 8 ? 58 : trip.goal,
        destX + (x + dx * c - dy * s - destX) * reach,
        destY +
          (y + dx * s + dy * c + 53 - destY) * reach -
          Math.sin(reach * Math.PI) * 100,
        hook ? 81 : 194,
      );
      if (success && [4, 9, 11].includes(base)) {
        const f = clamp(end * 1.5);
        const a = x + (destX - x) * f,
          b = y + (destY - 80 - y) * f - 100 * Math.sin(f * Math.PI);
        if (base === 4) {
          icon(29, a - 29, b, 64);
          icon(31, a + 29, b, 64);
        } else icon(55, a, b, 100);
        if (base === 11) icon(13, destX, destY, clamp(end) * 193);
      }
      box(1148, 299, 28, 291, "#273056bb");
      if (progress)
        box(1148, 439 - progress * 140, 16, progress * 280, "#9dea61");
      icon(60, 1148, 150, 51);
    }
    if (base === 0)
      for (let i = 0; i < 3; i++)
        icon(
          62,
          115 + i * 151 - left * 0.35,
          415 - i * 56 + altitude * 0.35,
          72,
        );
    if (stats.motors) {
      icon(2, 136, 135, 68);
      box(136, 194, 163, 31);
      if (pose.fuel > 0)
        box(
          62 + 74 * pose.fuel,
          194,
          148 * pose.fuel,
          17,
          pose.fuel < 0.25 ? "#ff6040" : "#99ec60",
        );
    }
    for (const b of pose.balloons) {
      const a = x + (b.anchor.x - origin.x) * zoom,
        d = y + (b.anchor.y - origin.y) * zoom;
      const bx = x + (b.position.x - origin.x) * zoom,
        by = y + (b.position.y - origin.y) * zoom;
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#724021";
      ctx.beginPath();
      ctx.moveTo(a, d);
      ctx.quadraticCurveTo(
        (a + bx) / 2,
        (d + by) / 2 + Math.max(0, 89 - Math.hypot(a - bx, d - by)) * 0.5,
        bx,
        by,
      );
      ctx.stroke();
      box(a, d, 14, 14, "#ffb535");
    }
    if (pose.chute) {
      const canopyY = y - 168;
      ctx.strokeStyle = "#6b422d";
      ctx.lineWidth = 3;
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + side * 87, canopyY);
        ctx.stroke();
      }
      sprite(14, x, canopyY, 202, 154);
    }
    vehicle(x, y, zoom, angle, true, success ? end + 1 : 0, 1 - pose.fuel);
    for (const b of pose.balloons) {
      const bx = x + (b.position.x - origin.x) * zoom,
        by = y + (b.position.y - origin.y) * zoom;
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(
        Math.atan2(b.position.x - b.anchor.x, b.anchor.y - b.position.y),
      );
      if (b.piece.kind !== P.Balloon) ctx.scale(1, 0.17 + 0.83 * pose.heat);
      icon(parts[b.piece.kind]!.pic, 0, 0, b.radius * zoom * 2.35);
      ctx.restore();
    }
    if (!finish && t < 0.85) text("↔", 600, 60, 44, "#ffe584");
    if (pull) {
      ctx.strokeStyle = "white";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + pull.x, y + pull.y);
      ctx.stroke();
    }
    if (pose.impact > lastImpact + 0.18) {
      lastImpact = pose.impact;
      tone(115, 480);
    }
    if (!success && pose.time > 1.15) {
      const dry = stats.motors && pose.fuel <= 0;
      if (dry || stats.cold || pose.impact) {
        text(
          dry
            ? "Pffft!"
            : stats.cold
              ? "Fffffff…"
              : "Boing!",
          600,
          69,
          45,
          "#ffec85",
        );
        if (pose.impact)
          for (let i = 0; i < 3; i++)
            icon(
              i === 1 ? 79 : 60,
              x + 107 * Math.cos(clock * 5 + i * 2.094),
              y - 92 + 22 * Math.sin(clock * 5 + i * 2.094),
              45,
            );
      }
    }
    if ((!success && t < 3.15) || (success && end < 1.3)) return;
    if (!finish || (success && !celebrated)) {
      finish = true;
      if (success) {
        celebrated = true;
        if (level >= completed) {
          completed = level + 1;
          save("flown", completed);
        }
        [392, 494, 587, 784].forEach((n, i) => tone(n, n, 0.11 * i));
      }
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
    } else if (!free) {
      box(972, 428, 154, 92);
      const hint = stats.hint ?? stats.extra;
      if (hint !== undefined) {
        text("+", 933, 428, 42);
        icon(parts[hint]!.pic, 1000, 428, 74);
      }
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
