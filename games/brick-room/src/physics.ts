import Matter from 'matter-js';
import { brickCells, brickPivot, footprint, type Brick, type Cell, type PlacedBrick } from './blocks';

const { Bodies, Body, Composite, Engine, Query, Sleeping } = Matter;
const unit = 48;
const quarterTurn = Math.PI / 2;
export const physicsStep = 1000 / 60;

export type PhysicalBrick = {
  brick: Brick;
  body: Matter.Body;
  pivot: Cell;
  size: { width: number; height: number };
};

function rectangles(cells: readonly Cell[], width: number, height: number) {
  const runs: { x: number; y: number; width: number; height: number }[] = [];
  for (let y = 0; y < height; y++) {
    let start = -1;
    for (let x = 0; x <= width; x++) {
      if (cells.some(([cx, cy]) => cx === x && cy === y)) {
        if (start < 0) start = x;
      } else if (start >= 0) {
        const runWidth = x - start;
        const above = runs.find(run => run.x === start && run.width === runWidth && run.y + run.height === y);
        if (above) above.height++;
        else runs.push({ x: start, y, width: runWidth, height: 1 });
        start = -1;
      }
    }
  }
  return runs;
}

function hasRoom(body: Matter.Body, nearby: Matter.Body[]): boolean {
  // Test the rectangles of irregular pieces so their empty corners stay usable.
  const parts = body.parts.length === 1 ? body.parts : body.parts.slice(1);
  return parts.every(part => Query.collides(part, nearby).every(collision => collision.depth < 0.5));
}

export function makePhysicalBrick(brick: Brick, x = 0, y = 0, angle = 0): PhysicalBrick {
  const cells = brickCells(brick);
  const pivot = brickPivot(cells);
  const size = footprint(cells);
  const options = { friction: 0.88, frictionStatic: 0.65, frictionAir: 0.026, restitution: 0.045, sleepThreshold: 40 };
  const parts = rectangles(cells, size.width, size.height).map(rect => Bodies.rectangle(
    (rect.x + rect.width / 2) * unit, (rect.y + rect.height / 2) * unit,
    rect.width * unit, rect.height * unit, options,
  ));
  const body = parts.length === 1 ? parts[0]! : Body.create({ ...options, parts });
  Body.setPosition(body, { x: (x + pivot[0]) * unit, y: (y + pivot[1]) * unit });
  Body.setAngle(body, angle);
  return { brick: { shape: brick.shape, color: brick.color, turn: brick.turn }, body, pivot, size };
}

export function brickPose({ brick, body, pivot }: PhysicalBrick): PlacedBrick {
  return { ...brick, x: body.position.x / unit - pivot[0], y: body.position.y / unit - pivot[1], angle: body.angle };
}

export class BrickPhysics {
  readonly pieces: PhysicalBrick[] = [];
  private readonly bodies: Matter.Body[] = [];
  private readonly engine = Engine.create({ enableSleeping: true, positionIterations: 10, velocityIterations: 8 });
  private floorWidth = 128 * unit;
  private readonly floor = Bodies.rectangle(0, unit, this.floorWidth, 2 * unit, { isStatic: true, friction: 1 });

  constructor(saved: readonly PlacedBrick[] = []) {
    Composite.add(this.engine.world, this.floor);
    for (const brick of saved) this.add(makePhysicalBrick(brick, brick.x, brick.y, brick.angle), false);
  }

  get active(): boolean { return this.bodies.some(body => !body.isStatic && !body.isSleeping); }

  step(): void {
    Engine.update(this.engine, physicsStep);
    for (const body of this.bodies) {
      if (body.speed > unit / 3) Body.setSpeed(body, unit / 3);
    }
  }

  private wake(): void {
    for (const body of this.bodies) Sleeping.set(body, false);
  }

  private extendFloor(x: number): void {
    const requiredWidth = 2 * (Math.abs(x) + 32 * unit);
    if (requiredWidth > this.floorWidth) {
      const newWidth = Math.max(requiredWidth, 2 * this.floorWidth);
      Body.scale(this.floor, newWidth / this.floorWidth, 1);
      this.floorWidth = newWidth;
    }
  }

  add(piece: PhysicalBrick, wake = true): void {
    const { body } = piece;
    this.extendFloor(body.position.x);
    this.pieces.push(piece);
    this.bodies.push(body);
    Composite.add(this.engine.world, body);
    if (wake) this.wake();
  }

  snapshot(): PlacedBrick[] { return this.pieces.map(brickPose); }

  pieceAt([x, y]: Cell): PhysicalBrick | undefined {
    const hit = Query.point(this.bodies, { x: x * unit, y: y * unit }).at(-1);
    return this.pieces.find(piece => piece.body === hit);
  }

  remove(piece: PhysicalBrick): void {
    const index = this.pieces.indexOf(piece);
    this.pieces.splice(index, 1);
    this.bodies.splice(index, 1);
    Composite.remove(this.engine.world, piece.body);
    this.wake();
  }

  hold({ body }: PhysicalBrick): void {
    Body.setVelocity(body, { x: 0, y: 0 });
    Body.setStatic(body, true);
    Body.setPosition(body, body.position);
  }

  moveHeld({ body, pivot }: PhysicalBrick, [x, y]: Cell): boolean {
    const start = { ...body.position };
    const dx = (x + pivot[0]) * unit - start.x;
    const dy = Math.min((y + pivot[1]) * unit - start.y, -body.bounds.max.y);
    const nearby = Query.region(this.bodies, {
      min: { x: body.bounds.min.x + Math.min(0, dx), y: body.bounds.min.y + Math.min(0, dy) },
      max: { x: body.bounds.max.x + Math.max(0, dx), y: body.bounds.max.y + Math.max(0, dy) },
    }).filter(other => other !== body);

    if (!nearby.length) Body.setPosition(body, { x: start.x + dx, y: start.y + dy });
    else {
      // Check the whole path and slide along an edge when only one axis is blocked.
      const steps = Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / (unit * 0.16));
      for (let step = 0; step < steps; step++) {
        const from = { ...body.position };
        if (dx) {
          Body.setPosition(body, { x: from.x + dx / steps, y: from.y });
          if (!hasRoom(body, nearby)) Body.setPosition(body, from);
        }
        if (dy) {
          const x = body.position.x;
          Body.setPosition(body, { x, y: from.y + dy / steps });
          if (!hasRoom(body, nearby)) Body.setPosition(body, { x, y: from.y });
        }
        if (body.position.x === from.x && body.position.y === from.y) break;
      }
    }
    if (Math.hypot(body.position.x - start.x, body.position.y - start.y) < 0.001) return false;
    this.extendFloor(body.position.x);
    this.wake();
    return true;
  }

  release({ body }: PhysicalBrick): void {
    Body.setStatic(body, false);
    Sleeping.set(body, false);
  }

  private clearAbove(body: Matter.Body, maxLift: number): boolean {
    const origin = { ...body.position };
    const floorLift = Math.max(0, body.bounds.max.y);
    const nearby = Query.region(this.bodies, {
      min: { x: body.bounds.min.x, y: body.bounds.min.y - floorLift - maxLift * unit },
      max: body.bounds.max,
    }).filter(other => other !== body);
    for (let lift = 0; lift <= maxLift; lift += 0.15) {
      Body.setPosition(body, { x: origin.x, y: origin.y - floorLift - lift * unit });
      if (hasRoom(body, nearby)) return true;
    }
    Body.setPosition(body, { x: origin.x, y: origin.y - floorLift });
    return false;
  }

  positionDrop({ body, size, pivot }: PhysicalBrick, [x, y]: Cell): boolean {
    Body.setPosition(body, { x: (x - size.width / 2 + pivot[0]) * unit, y: (y - size.height / 2 + pivot[1]) * unit });
    return this.clearAbove(body, 3.15);
  }

  straighten(piece: PhysicalBrick): boolean { return this.align(piece, 0); }

  rotate(piece: PhysicalBrick): boolean { return this.align(piece, quarterTurn); }

  private align({ body }: PhysicalBrick, turn: number): boolean {
    const previousAngle = body.angle;
    const angle = Math.round(previousAngle / quarterTurn) * quarterTurn + turn;
    if (Math.abs(angle - previousAngle) < 0.012) return false;
    const position = { ...body.position };
    Body.setAngle(body, angle);
    if (!this.clearAbove(body, 0.9)) {
      Body.setAngle(body, previousAngle);
      Body.setPosition(body, position);
      return false;
    }
    this.wake();
    Body.setVelocity(body, { x: 0, y: 0 });
    Body.setAngularVelocity(body, 0);
    return true;
  }
}
