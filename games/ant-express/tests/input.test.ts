import { expect, it, vi } from 'vitest';

it('a thumb on the screen does not steer unless touch is turned on', async () => {
  const handlers: Record<string, (e: unknown) => void> = {};
  const win = { addEventListener: (k: string, f: (e: unknown) => void) => { handlers[k] = f; }, removeEventListener: () => {} };
  vi.stubGlobal('window', Object.assign(win, { parent: win }));
  vi.stubGlobal('innerWidth', 1000);
  vi.stubGlobal('screen', { orientation: { angle: 0 } });
  vi.stubGlobal('location', { search: '' });
  const { Steering } = await import('../src/input');
  const canvas = { addEventListener: (k: string, f: (e: unknown) => void) => { handlers['canvas:' + k] = f; } };

  const tablet = new Steering(canvas as never);
  handlers['canvas:pointerdown']?.({ pointerId: 1, clientX: 0 }); // thumb on the left edge
  expect(tablet.value(1)).toBe(0);
  handlers.devicemotion?.({ accelerationIncludingGravity: { x: -3, y: 0 } }); // right edge down
  expect(tablet.value(1)).toBeGreaterThan(0.9);

  delete handlers['canvas:pointerdown'];
  const withTouch = new Steering(canvas as never, true);
  handlers['canvas:pointerdown']?.({ pointerId: 1, clientX: 0 });
  expect(withTouch.value(1)).toBeLessThan(-0.9);
  vi.unstubAllGlobals();
});
