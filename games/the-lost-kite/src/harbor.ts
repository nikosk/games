import { distance } from './wind';
import type { Point } from './wind';

export const harborDock: Point = { x: 875, y: 337 };
const start: Point = { x: 367, y: 440 };
const water = { left: 103, right: 1061, top: 204, bottom: 560 };
const pier = { left: 902, right: 1090, top: 170, bottom: 310 };
const windReach = 121;
const maxSpeed = 420;
const drag = 1.65;

const clamp = (value: number, min: number, max: number): number => Math.min(max, Math.max(min, value));

export class HarborBoat {
  position: Point = { ...start };
  velocity: Point = { x: 0, y: 0 };
  sail: 'across' | 'upriver' = 'across';
  docked = false;

  get sailPoint(): Point {
    return { x: this.position.x, y: this.position.y - 36 };
  }

  get heading(): Point {
    return { x: harborDock.x - this.position.x, y: harborDock.y - this.position.y };
  }

  turn(): void {
    this.sail = this.sail === 'across' ? 'upriver' : 'across';
  }

  // Each swipe pushes the sail only while that part of the swipe is near it.
  // Sampling by distance keeps a sparse touch stream from missing the sail.
  blow(from: Point, to: Point): number {
    if (this.docked) return 0;
    const length = distance(from, to);
    if (!length) return 0;
    const steps = Math.ceil(length / 12);
    const dx = (to.x - from.x) / steps;
    const dy = (to.y - from.y) / steps;
    const sail = this.sailPoint;
    let force = 0;
    for (let i = 0; i < steps; i++) {
      const sample = { x: from.x + dx * (i + .5), y: from.y + dy * (i + .5) };
      const reach = 1 - distance(sample, sail) / windReach;
      if (reach <= 0) continue;
      const push = reach * 3.75;
      this.velocity.x += dx * push * (this.sail === 'across' ? 1 : .52);
      this.velocity.y += dy * push * (this.sail === 'upriver' ? 1 : .52);
      force += push;
    }
    const speed = Math.hypot(this.velocity.x, this.velocity.y);
    if (speed > maxSpeed) {
      this.velocity.x *= maxSpeed / speed;
      this.velocity.y *= maxSpeed / speed;
    }
    return force;
  }

  step(dt: number): void {
    if (this.docked || dt <= 0) return;
    const decay = Math.exp(-drag * dt);
    const travel = (1 - decay) / drag;
    const previous = this.position;
    const x = previous.x + this.velocity.x * travel;
    const y = previous.y + this.velocity.y * travel;
    this.position = { x: clamp(x, water.left, water.right), y: clamp(y, water.top, water.bottom) };
    this.velocity.x *= this.position.x === x ? decay : -.33;
    this.velocity.y *= this.position.y === y ? decay : -.33;

    if (this.position.x > pier.left && this.position.x < pier.right && this.position.y > pier.top && this.position.y < pier.bottom) {
      if (previous.y >= pier.bottom) {
        this.position.y = pier.bottom;
        this.velocity.y = Math.abs(this.velocity.y) * .32;
      } else {
        this.position.x = pier.left;
        this.velocity.x = -Math.abs(this.velocity.x) * .32;
      }
    }

    if (distance(this.position, harborDock) < 45) {
      this.position = { ...harborDock };
      this.velocity = { x: 0, y: 0 };
      this.docked = true;
    }
  }
}
