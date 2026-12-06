// Steering from tilt, touch (hold left/right of center) or arrow keys. Returns -1..1.
const clamp = (v: number) => Math.max(-1, Math.min(1, v));

export class Steering {
  private tilt: number | null = null;
  private tiltAt = 0;
  private smooth = 0;
  private pointer: { id: number; x: number } | null = null;
  private keys = { left: false, right: false };

  constructor(private readonly target: HTMLElement) {
    window.addEventListener('devicemotion', this.onMotion);
    // The game runs inside the shelf page; if that page holds focus, motion may arrive there instead.
    try {
      const shelf = window.parent;
      if (shelf !== window) {
        shelf.addEventListener('devicemotion', this.onMotion);
        window.addEventListener('pagehide', () => shelf.removeEventListener('devicemotion', this.onMotion));
      }
    } catch { /* other origin */ }
    target.addEventListener('pointerdown', this.onDown);
    window.addEventListener('pointermove', this.onMove);
    window.addEventListener('pointerup', this.onUp);
    window.addEventListener('pointercancel', this.onUp);
    window.addEventListener('keydown', this.onKey);
    window.addEventListener('keyup', this.onKey);
  }

  /** iOS asks for motion permission; must be called from a tap. */
  async askForTilt(): Promise<void> {
    const dm = (window as { DeviceMotionEvent?: { requestPermission?: () => Promise<string> } }).DeviceMotionEvent;
    if (dm?.requestPermission) try { await dm.requestPermission(); } catch { /* touch still works */ }
  }

  /** Tilt is live when motion readings arrived in the last second. */
  get usingTilt(): boolean { return this.tilt !== null && performance.now() - this.tiltAt < 1000; }

  value(dt: number): number {
    let raw = 0;
    // With tilt, touches are ignored: thumbs gripping the screen edge would otherwise override it.
    if (this.pointer && !this.usingTilt) raw = clamp((this.pointer.x - innerWidth / 2) / (innerWidth * 0.28));
    else if (this.keys.left !== this.keys.right) raw = this.keys.left ? -1 : 1;
    else if (this.tilt !== null) {
      const t = Math.abs(this.tilt) < 0.05 ? 0 : this.tilt - Math.sign(this.tilt) * 0.05;
      raw = clamp(t / 0.28);
    }
    this.smooth += (raw - this.smooth) * Math.min(1, dt * 12);
    return this.smooth;
  }

  reset(): void { this.smooth = 0; this.pointer = null; }

  private onMotion = (e: DeviceMotionEvent) => {
    const g = e.accelerationIncludingGravity;
    if (!g || g.x === null || g.y === null) return;
    const angle = ((screen.orientation?.angle ?? 0) * Math.PI) / 180;
    // Gravity along the screen's horizontal axis: tilting the right edge down steers right.
    const sideways = g.x * Math.cos(angle) - g.y * Math.sin(angle);
    this.tilt = -sideways / 9.81;
    this.tiltAt = performance.now();
  };
  private onDown = (e: PointerEvent) => {
    if (!this.pointer) this.pointer = { id: e.pointerId, x: e.clientX };
  };
  private onMove = (e: PointerEvent) => {
    if (this.pointer?.id === e.pointerId) this.pointer.x = e.clientX;
  };
  private onUp = (e: PointerEvent) => {
    if (this.pointer?.id === e.pointerId) this.pointer = null;
  };
  private onKey = (e: KeyboardEvent) => {
    const down = e.type === 'keydown';
    if (e.key === 'ArrowLeft' || e.key === 'a') this.keys.left = down;
    if (e.key === 'ArrowRight' || e.key === 'd') this.keys.right = down;
  };
}
