export const stops = [
  { x: -.46, y: -.28, name: 'Clover', tiltScale: .55 },
  { x: .54, y: 1.17, name: 'Cornflower', tiltScale: .68 },
  { x: .34, y: -1.52, name: 'Poppy', tiltScale: .55 },
  { x: -.55, y: .38, name: 'Sunflower', tiltScale: .68 },
];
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
