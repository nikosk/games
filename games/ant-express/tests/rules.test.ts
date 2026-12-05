import { describe, expect, it } from 'vitest';
import {
  CHOOSE_AFTER, FORK_ZONES, ROAD_HALF, SPLIT_WIDTH, applyHit, branchCenter, findHits, firstBranch, forkBranches,
  forkOptions, isObstacle, itemU, makeItems, makeRand, nearestBranch, parseSave,
} from '../src/rules';

describe('forks', () => {
  it('offers two different places, never the one just driven', () => {
    for (let seed = 1; seed < 200; seed++) {
      const [a, b] = forkOptions(makeRand(seed), [], 'pond');
      expect(a).not.toBe(b);
      expect([a, b]).not.toContain('pond');
    }
  });
  it('prefers places not seen yet', () => {
    for (let seed = 1; seed < 100; seed++) {
      expect(forkOptions(makeRand(seed), ['flowers', 'veggies'], null).sort()).toEqual(['hedge', 'pond']);
    }
  });
  it('splits into two separate roads that start where the parent ends', () => {
    const [l, r] = forkBranches(firstBranch(), ['pond', 'hedge'], false, 1);
    expect(l.s0).toBe(firstBranch().s1);
    expect(branchCenter(l, l.s0)).toBe(0);
    const gap = branchCenter(r, r.s0 + CHOOSE_AFTER) - branchCenter(l, l.s0 + CHOOSE_AFTER);
    expect(gap).toBeGreaterThan(2 * ROAD_HALF);
    expect(branchCenter(r, r.s1)).toBeCloseTo(SPLIT_WIDTH);
  });
  it('the side the cart is on picks the road', () => {
    const pair = forkBranches(firstBranch(), ['pond', 'hedge'], false, 1);
    const at = pair[0].s0 + CHOOSE_AFTER;
    expect(nearestBranch(pair, at, branchCenter(pair[0], at))?.zone).toBe('pond');
    expect(nearestBranch(pair, at, branchCenter(pair[1], at))?.zone).toBe('hedge');
    expect(nearestBranch(pair, pair[0].s0, 0)?.zone).toBe('hedge');
  });
});

describe('items', () => {
  it('every stretch has food, a friend at the roadside, and items stay on the road', () => {
    for (let seed = 1; seed < 50; seed++) {
      const b = firstBranch();
      const items = makeItems(b, makeRand(seed), 'bee');
      expect(items.filter((i) => i.kind === 'friend')).toHaveLength(1);
      expect(items.filter((i) => i.kind === 'crumb').length).toBeGreaterThan(14);
      for (const it of items) expect(Math.abs(it.lane)).toBeLessThan(ROAD_HALF);
    }
  });
  it('never blocks all three lanes without a gap', () => {
    for (let seed = 1; seed < 50; seed++) {
      const items = makeItems(firstBranch(), makeRand(seed), null);
      const rows = new Map<number, number>();
      for (const it of items) if (isObstacle(it.kind)) rows.set(it.s, (rows.get(it.s) ?? 0) + 1);
      for (const n of rows.values()) expect(n).toBeLessThan(3);
    }
  });
});

describe('hits', () => {
  it('food adds up, bumps drop at most two, never below zero', () => {
    const b = firstBranch();
    const load = { food: 0, friends: [] };
    const make = (kind: 'crumb' | 'sugar' | 'pebble') => ({ kind, branch: 0, s: 10, lane: 0, taken: false });
    expect(applyHit(load, make('pebble')).dropped).toBe(0);
    applyHit(load, make('crumb'));
    applyHit(load, make('sugar'));
    expect(load.food).toBe(4);
    expect(applyHit(load, make('pebble')).dropped).toBe(2);
    expect(load.food).toBe(2);
    const item = make('crumb');
    expect(findHits([item], [b], 9, 10.2, itemU(b, item) + 0.5)).toEqual([item]);
    expect(findHits([item], [b], 9, 10.2, itemU(b, item) + 1.8)).toEqual([]);
    applyHit(load, item);
    expect(findHits([item], [b], 9, 10.2, 0)).toEqual([]);
  });
  it('friends ride once', () => {
    const load = { food: 0, friends: [] as string[] };
    const f = { kind: 'friend' as const, friend: 'bee' as const, branch: 0, s: 1, lane: 2, taken: false };
    applyHit(load as never, f);
    applyHit(load as never, { ...f, taken: false });
    expect(load.friends).toEqual(['bee']);
  });
});

describe('save', () => {
  it('survives junk and keeps only known ids', () => {
    expect(parseSave('nope').food).toBe(0);
    expect(parseSave(null).friends).toEqual([]);
    const s = parseSave(JSON.stringify({ food: 12.7, trips: -3, friends: ['bee', 'dragon'], zones: ['pond', 'lawn', ...FORK_ZONES] }));
    expect(s).toEqual({ food: 12, trips: 0, friends: ['bee'], zones: FORK_ZONES });
  });
});
