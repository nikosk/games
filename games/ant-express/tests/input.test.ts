import { expect, it, vi } from 'vitest';

it('tilt keeps steering while a thumb rests on the screen', async () => {
  const handlers: Record<string, (e: unknown) => void> = {};
  const win = { addEventListener: (k: string, f: (e: unknown) => void) => { handlers[k] = f; }, removeEventListener: () => {} };
  vi.stubGlobal('window', Object.assign(win, { parent: win }));
  vi.stubGlobal('innerWidth', 1000);
  vi.stubGlobal('screen', { orientation: { angle: 0 } });
  const { Steering } = await import('../src/input');
  const canvas = { addEventListener: (k: string, f: (e: unknown) => void) => { handlers['canvas:' + k] = f; } };
  const steering = new Steering(canvas as never);

  handlers['canvas:pointerdown']?.({ pointerId: 1, clientX: 0 }); // thumb on the left edge
  expect(steering.value(1)).toBeLessThan(-0.9); // no tilt yet: touch steers
  handlers.devicemotion?.({ accelerationIncludingGravity: { x: -3, y: 0 } }); // right edge down
  expect(steering.value(1)).toBeGreaterThan(0.9);
  vi.unstubAllGlobals();
});
