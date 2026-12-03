import { expect, it } from 'vitest';
import { layoutAnimalGroup } from '../src/ui/animalGroupLayout';

it.each([
  { width: 250, height: 122, maxCount: 3 }, // Addition
  { width: 254, height: 198, maxCount: 5 }, // Narrowest width and height among the three-column layouts
  { width: 286, height: 182, maxCount: 5 }, // Odd one out
])('fits up to $maxCount large animals with room between them', ({ width, height, maxCount }) => {
  for (let count = 1; count <= maxCount; count++) {
    const { size, positions } = layoutAnimalGroup(count, width, height);
    expect(positions).toHaveLength(count);
    expect(size).toBeGreaterThanOrEqual(62);
    positions.forEach(({ x, y }, index) => {
      expect(Math.abs(x) + size / 2).toBeLessThanOrEqual(width / 2 + 0.001);
      expect(Math.abs(y) + size / 2).toBeLessThanOrEqual(height / 2 + 0.001);
      for (const other of positions.slice(0, index)) {
        const distance = Math.max(Math.abs(x - other.x), Math.abs(y - other.y));
        expect(distance - size).toBeGreaterThanOrEqual(31.999);
      }
    });
  }
});

it('can keep the animals the same size in both comparison groups', () => {
  const { size } = layoutAnimalGroup(5, 342, 254);
  expect(layoutAnimalGroup(2, 342, 254, size).size).toBe(size);
});
