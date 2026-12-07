export const stops = [
  { x: -.46, y: -.28, name: 'Clover', gold: false },
  { x: .54, y: .52, name: 'Sunflower', gold: true },
  { x: .34, y: -.48, name: 'Clover', gold: false },
  { x: -.55, y: .38, name: 'Sunflower', gold: true },
];
export const approach = 10;
export function grassGap(leg: number, row: number) {
  return Math.sin(leg * 1.8 + row * 2.2 + .9) * .54;
}

// A shake has a push and a return. Slow rotations and duplicate shelf events
// should not launch the bee. Gravity-inclusive samples work on older tablets.
export class Shake {
  private push: number[] | undefined;
  private since = 0;
  reset() { this.push = undefined; }
  sample(ax: number, ay: number, az: number, now: number) {
    if (this.push && now - this.since > 550) this.reset();
    if (Math.hypot(ax, ay, az) < 4) return false;
    if (this.push && now - this.since > 35 &&
        ax * this.push[0]! + ay * this.push[1]! + az * this.push[2]! < -10) {
      this.reset();
      return true;
    }
    if (!this.push) { this.push = [ax, ay, az]; this.since = now; }
    return false;
  }
}
