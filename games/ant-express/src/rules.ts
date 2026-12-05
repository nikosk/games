// Pure trip rules: course shape, forks, items, hits and saves.

export type ZoneId = 'lawn' | 'flowers' | 'veggies' | 'pond' | 'hedge';
export interface Zone { id: ZoneId; sign: string; ground: number; road: number; sky: number }

export const ZONES: Record<ZoneId, Zone> = {
  lawn: { id: 'lawn', sign: '🌱', ground: 0x8fd16a, road: 0xd8aa70, sky: 0xbfe6ff },
  flowers: { id: 'flowers', sign: '🌷', ground: 0x9ed978, road: 0xe2b37e, sky: 0xffdcec },
  veggies: { id: 'veggies', sign: '🥕', ground: 0x9cbf5a, road: 0xbf8c58, sky: 0xffefc4 },
  pond: { id: 'pond', sign: '🐸', ground: 0x7fd39c, road: 0xd3aa7a, sky: 0xc4f0ff },
  hedge: { id: 'hedge', sign: '🍄', ground: 0x5f9e58, road: 0xae875e, sky: 0xaad9b4 },
};
export const FORK_ZONES: ZoneId[] = ['flowers', 'veggies', 'pond', 'hedge'];

export type FriendId = 'ladybug' | 'beetle' | 'snail' | 'caterpillar' | 'bee' | 'cricket';
export const FRIENDS: { id: FriendId; emoji: string }[] = [
  { id: 'ladybug', emoji: '🐞' },
  { id: 'beetle', emoji: '🪲' },
  { id: 'snail', emoji: '🐌' },
  { id: 'caterpillar', emoji: '🐛' },
  { id: 'bee', emoji: '🐝' },
  { id: 'cricket', emoji: '🦗' },
];

export const ROAD_HALF = 3;
export const FIRST_LENGTH = 380;
export const ZONE_LENGTH = 420;
export const SPLIT_LENGTH = 140;
export const SPLIT_WIDTH = 50;
export const CHOOSE_AFTER = 24;

export type Rand = () => number;
export function makeRand(seed: number): Rand {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function pick<T>(rand: Rand, list: readonly T[]): T {
  return list[Math.floor(rand() * list.length)] as T;
}
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

// Gentle curves and hills shared by every branch of one trip.
export interface Course { a1: number; a2: number; p1: number; p2: number; h1: number; h2: number }
export function makeCourse(rand: Rand): Course {
  return { a1: 8 + rand() * 4, a2: 2 + rand() * 1.5, p1: rand() * 6.28, p2: rand() * 6.28, h1: rand() * 6.28, h2: rand() * 6.28 };
}
export function baseX(c: Course, s: number): number {
  const fade = smooth(clamp(s / 60, 0, 1)); // straight start off the picnic blanket
  return fade * (c.a1 * Math.sin(s / 60 + c.p1) + c.a2 * Math.sin(s / 23 + c.p2) - c.a1 * Math.sin(c.p1) - c.a2 * Math.sin(c.p2));
}
export function height(c: Course, s: number): number {
  const fade = smooth(clamp(s / 60, 0, 1));
  return fade * (1.2 * Math.sin(s / 45 + c.h1) + 0.5 * Math.sin(s / 17 + c.h2));
}

export interface Branch { id: number; zone: ZoneId; parentZone: ZoneId; s0: number; s1: number; base: number; dir: -1 | 0 | 1; last: boolean }

/** Lateral offset of a branch's road center from the course line. */
export function branchCenter(b: Branch, s: number): number {
  if (b.dir === 0) return b.base;
  return b.base + b.dir * SPLIT_WIDTH * smooth(clamp((s - b.s0) / SPLIT_LENGTH, 0, 1));
}
export function firstBranch(): Branch {
  return { id: 0, zone: 'lawn', parentZone: 'lawn', s0: 0, s1: FIRST_LENGTH, base: 0, dir: 0, last: false };
}
export function forkBranches(parent: Branch, options: [ZoneId, ZoneId], last: boolean, nextId: number): [Branch, Branch] {
  const base = branchCenter(parent, parent.s1);
  const make = (zone: ZoneId, dir: -1 | 1, id: number): Branch => ({
    id, zone, parentZone: parent.zone, s0: parent.s1, s1: parent.s1 + ZONE_LENGTH, base, dir, last,
  });
  return [make(options[0], -1, nextId), make(options[1], 1, nextId + 1)];
}
/** Two different places to pick from, preferring ones not seen yet. */
export function forkOptions(rand: Rand, seen: readonly ZoneId[], exclude: ZoneId | null): [ZoneId, ZoneId] {
  const pool = FORK_ZONES.filter((z) => z !== exclude)
    .map((z) => ({ z, key: (seen.includes(z) ? 1 : 0) + rand() * 0.9 }))
    .sort((a, b) => a.key - b.key)
    .map((x) => x.z);
  const pair: [ZoneId, ZoneId] = [pool[0] as ZoneId, pool[1] as ZoneId];
  return rand() < 0.5 ? pair : [pair[1], pair[0]];
}
/** The branch whose road center is closest to lateral position u. Ties go right. */
export function nearestBranch(branches: readonly Branch[], s: number, u: number): Branch | undefined {
  let best: Branch | undefined;
  let bestD = Infinity;
  for (const b of branches) {
    if (s < b.s0 - 1 || s > b.s1 + 40) continue;
    const d = Math.abs(u - branchCenter(b, s)) - b.dir * 1e-6;
    if (d < bestD) { bestD = d; best = b; }
  }
  return best;
}

export type ItemKind = 'crumb' | 'berry' | 'sugar' | 'pebble' | 'twig' | 'acorn' | 'puddle' | 'post' | 'friend';
export interface Item { kind: ItemKind; branch: number; s: number; lane: number; friend?: FriendId; taken: boolean }
export const FOOD_VALUE: Partial<Record<ItemKind, number>> = { crumb: 1, berry: 2, sugar: 3 };
const OBSTACLES: ItemKind[] = ['pebble', 'twig', 'acorn'];
export const isObstacle = (k: ItemKind) => OBSTACLES.includes(k) || k === 'post';
const RADIUS: Record<ItemKind, number> = { crumb: 1, berry: 1, sugar: 1, pebble: 0.95, twig: 1.1, acorn: 0.9, puddle: 1.3, post: 0.9, friend: 1.5 };
const LANES = [-1.8, 0, 1.8];

export function makeItems(b: Branch, rand: Rand, friend: FriendId | null): Item[] {
  const items: Item[] = [];
  const add = (kind: ItemKind, s: number, lane: number) => items.push({ kind, branch: b.id, s, lane, taken: false });
  const end = b.s1 - (b.last ? 60 : 30);
  let s = b.s0 + (b.dir === 0 ? 35 : 45);
  while (s < end) {
    const r = rand();
    if (r < 0.5) {
      const from = pick(rand, LANES);
      const to = clamp(from + pick(rand, [-1.8, 0, 1.8]), -1.8, 1.8);
      for (let i = 0; i < 6; i++) add(i === 5 && rand() < 0.5 ? 'berry' : 'crumb', s + i * 3.2, from + (to - from) * (i / 5));
      s += 16;
    } else if (r < 0.75) {
      const lane = pick(rand, LANES);
      add(pick(rand, OBSTACLES), s, lane);
      add(rand() < 0.35 ? 'sugar' : 'berry', s, pick(rand, LANES.filter((l) => l !== lane)));
    } else if (r < 0.88) {
      const gap = pick(rand, LANES);
      for (const lane of LANES) add(lane === gap ? 'sugar' : pick(rand, OBSTACLES), s, lane);
    } else {
      add('puddle', s, pick(rand, LANES));
    }
    s += 14 + rand() * 8;
  }
  if (friend) {
    const fs = b.s0 + (b.s1 - b.s0) * 0.55;
    const lane = (rand() < 0.5 ? -1 : 1) * (ROAD_HALF - 0.8);
    const clear = items.filter((it) => Math.abs(it.s - fs) > 7);
    items.length = 0;
    items.push(...clear, { kind: 'friend', branch: b.id, s: fs, lane, friend, taken: false });
  }
  return items;
}

export function itemU(b: Branch, item: Item): number {
  return branchCenter(b, item.s) + item.lane;
}
/** Items the cart touches while moving from prevS to s at lateral position u. */
export function findHits(items: readonly Item[], branches: readonly Branch[], prevS: number, s: number, u: number): Item[] {
  const hits: Item[] = [];
  for (const it of items) {
    if (it.taken || s < it.s - 0.8 || prevS > it.s + 0.8) continue;
    const b = branches.find((x) => x.id === it.branch);
    if (b && Math.abs(u - itemU(b, it)) < RADIUS[it.kind]) hits.push(it);
  }
  return hits;
}

export interface Load { food: number; friends: FriendId[] }
export function applyHit(load: Load, item: Item): { gained: number; dropped: number } {
  item.taken = true;
  const value = FOOD_VALUE[item.kind];
  if (value) { load.food += value; return { gained: value, dropped: 0 }; }
  if (isObstacle(item.kind)) {
    const dropped = Math.min(2, load.food);
    load.food -= dropped;
    return { gained: 0, dropped };
  }
  if (item.kind === 'friend' && item.friend && !load.friends.includes(item.friend)) load.friends.push(item.friend);
  return { gained: 0, dropped: 0 };
}

/** A friend for this branch, preferring ones not met yet and not already in this trip. */
export function pickFriend(rand: Rand, met: readonly FriendId[], used: readonly FriendId[]): FriendId {
  const free = FRIENDS.map((f) => f.id).filter((f) => !used.includes(f));
  const fresh = free.filter((f) => !met.includes(f));
  return pick(rand, fresh.length ? fresh : free);
}

export interface Save { food: number; trips: number; friends: FriendId[]; zones: ZoneId[] }
export function parseSave(text: string | null): Save {
  const empty: Save = { food: 0, trips: 0, friends: [], zones: [] };
  if (!text) return empty;
  try {
    const raw = JSON.parse(text) as Partial<Save>;
    const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0);
    return {
      food: num(raw.food),
      trips: num(raw.trips),
      friends: Array.isArray(raw.friends) ? FRIENDS.map((f) => f.id).filter((id) => raw.friends?.includes(id)) : [],
      zones: Array.isArray(raw.zones) ? FORK_ZONES.filter((z) => raw.zones?.includes(z)) : [],
    };
  } catch {
    return empty;
  }
}
export function anthillScale(food: number): number {
  return Math.min(3.2, 1 + Math.sqrt(food) / 7);
}
