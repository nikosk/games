import { expect, it } from 'vitest';
import { WORKSHOP_STATIONS } from '../src/game/moonWorkshop';
import {
  GEARBOXES, LANTERN_ROUNDS, MAIL_ROUNDS, MIRRORS, TRAY_HEIGHT, TRAY_WIDTH, fitsTray, lanternsSolved,
  litLanterns, mailMatches, mirrorCell, mirrorMatches, trayCells, type Cell,
} from '../src/game/moonWorkshopExtras';

it('has eight distinct Moon Workshop stations', () => {
  expect(new Set(WORKSHOP_STATIONS).size).toBe(8);
});

it('reflects each row across the middle line and needs both kinds of marks', () => {
  expect(Array.from({ length: 9 }, (_, i) => mirrorCell(i))).toEqual([2, 1, 0, 5, 4, 3, 8, 7, 6]);
  for (const { model, etched } of MIRRORS) {
    const reflection = model.map((_, i) => model[mirrorCell(i)]!);
    expect(mirrorMatches(model, reflection)).toBe(true);
    const blanks = reflection.map((mark, i) => etched.includes(mirrorCell(i)) ? mark : null);
    expect(mirrorMatches(model, blanks)).toBe(false);
    const missing = reflection.filter((mark, i) => mark !== null && !etched.includes(mirrorCell(i)));
    expect(new Set(missing)).toEqual(new Set([0, 1]));
    const first = reflection.findIndex((mark, i) => mark !== null && !etched.includes(mirrorCell(i)));
    reflection[first] = reflection[first] === 0 ? 1 : 0;
    expect(mirrorMatches(model, reflection)).toBe(false);
  }
});

it('routes parcels to one matching door, not a match by color or symbol alone', () => {
  expect(mailMatches(0, 1)).toBe(false);
  expect(mailMatches(0, 2)).toBe(false);
  for (const { doors, parcels } of MAIL_ROUNDS) {
    expect(new Set(doors)).toEqual(new Set(parcels));
    expect(doors.every((door, i) => door === parcels[i])).toBe(false);
    for (const parcel of parcels) expect(doors.filter((door) => mailMatches(parcel, door))).toHaveLength(1);
  }
});

it('rejects overlaps and off-tray drops; each tray has a complete packing', () => {
  expect(fitsTray([[0, 0]], [-1, 1], [])).toBe(false);
  expect(fitsTray([[0, 0]], [TRAY_WIDTH, 0], [])).toBe(false);
  expect(fitsTray([[0, 0], [1, 0]], [1, 1], [[2, 1]])).toBe(false);
  for (const pieces of GEARBOXES) {
    let solutions = 0;
    const check = (i: number, occupied: readonly Cell[]): void => {
      const piece = pieces[i];
      if (!piece) { if (occupied.length === TRAY_WIDTH * TRAY_HEIGHT) solutions++; return; }
      for (let y = 0; y < TRAY_HEIGHT; y++) for (let x = 0; x < TRAY_WIDTH; x++) {
        if (fitsTray(piece, [x, y], occupied)) check(i + 1, [...occupied, ...trayCells(piece, [x, y])]);
      }
    };
    check(0, []);
    expect(solutions).toBe(1);
  }
});

it('has just one pair of switches that light all five lamps in each round', () => {
  for (const wiring of LANTERN_ROUNDS) {
    const pairs = wiring.flatMap((_, a) => wiring.flatMap((__, b) => a < b && lanternsSolved(wiring, [a, b]) ? [[a, b]] : []));
    expect(pairs).toHaveLength(1);
    expect(litLanterns(wiring, pairs[0]!)).toEqual(new Set([0, 1, 2, 3, 4]));
    expect(lanternsSolved(wiring, [0])).toBe(false);
    expect(lanternsSolved(wiring, [0, 0])).toBe(false);
  }
});
