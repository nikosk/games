import { expect, it } from 'vitest';
import { ANIMAL_BOUNDS, layoutAnimalGroup } from '../src/ui/animalGroupLayout';

it('fits up to five animals in the narrowest card without crowding their outlines', () => {
  const width = 176;
  const height = 150;
  ANIMAL_BOUNDS.forEach(({ left, right, top, bottom }, animal) => {
    for (let count = 1; count <= 5; count++) {
      const { scale, positions } = layoutAnimalGroup(animal, count, width, height);
      expect(positions).toHaveLength(count);
      expect(scale).toBeGreaterThan(0.5);
      positions.forEach(({ x, y }, index) => {
        expect(x + left * scale).toBeGreaterThanOrEqual(-width / 2 - 0.001);
        expect(x + right * scale).toBeLessThanOrEqual(width / 2 + 0.001);
        expect(y + top * scale).toBeGreaterThanOrEqual(-height / 2 - 0.001);
        expect(y + bottom * scale).toBeLessThanOrEqual(height / 2 + 0.001);
        for (const other of positions.slice(0, index)) {
          const gapX = Math.abs(x - other.x) - (right - left) * scale;
          const gapY = Math.abs(y - other.y) - (bottom - top) * scale;
          expect(Math.max(gapX, gapY)).toBeGreaterThanOrEqual(25);
        }
      });
    }
  });
});
