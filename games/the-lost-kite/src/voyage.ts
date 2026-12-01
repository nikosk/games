import { distance, pathLength, pointAlong, traceGust } from './wind';
import type { Contact, Point } from './wind';

export type VoyageScene = 'harbor' | 'hill' | 'flight';
type VoyageArt = { boat: HTMLImageElement; tree: HTMLImageElement; frame: HTMLImageElement };
export type Move = {
  trail: Point[];
  message: string;
  tone?: number;
  carry?: Point[];
  advance?: boolean;
  finish?: boolean;
};

const boats = [{ x: 370, y: 440 }, { x: 858, y: 440 }, { x: 858, y: 322 }] as const;
const bells = [{ x: 430, y: 292 }, { x: 752, y: 292 }] as const;
const flight = [
  [{ x: 338, y: 485 }, { x: 428, y: 270 }],
  [{ x: 428, y: 270 }, { x: 790, y: 141 }],
] as const;
const tree = { left: 512, top: 221, right: 719, bottom: 547 };
export const bellOrder = [1, 0, 1] as const;
export const bellNotes = [659, 880] as const;

export class Voyage {
  step = 0;
  sail = 0;
  pulse: { at: number; bell?: number } | undefined;
  lessonAt = -10000;
  movement: { route: Point[]; at: number } | undefined;

  constructor(readonly scene: VoyageScene, private readonly art?: VoyageArt) {}

  get instruction(): string {
    if (this.scene === 'harbor') return this.step === 0 ? 'Turn the sail, then send the boat across' : 'Turn the sail toward the dock';
    if (this.scene === 'hill') return 'Listen, then ring the chimes in the same order';
    return this.step === 0 ? 'Give the kite a lift' : 'Carry the kite around the tree';
  }

  get demo(): Point[] {
    if (this.scene === 'harbor') {
      const boat = boats[this.step]!;
      return [{ x: boat.x - (this.step === 0 ? 168 : 0), y: boat.y + (this.step === 0 ? 0 : 140) }, boat];
    }
    if (this.scene === 'hill') {
      const bell = bells[bellOrder[this.step]!]!;
      return [{ x: bell.x - 156, y: bell.y + 105 }, bell];
    }
    if (this.step === 0) return [...flight[0]];
    return [flight[1][0], { x: 484, y: 178 }, { x: 560, y: 142 }, { x: 690, y: 137 }, flight[1][1]];
  }

  tap(point: Point, now: number): number | undefined {
    if (this.scene === 'harbor' && distance(point, this.sailPoint()) < 112) {
      this.sail = (this.sail + 1) % 4;
      this.pulse = { at: now };
      return 392 + this.sail * 52;
    }
    if (this.scene === 'hill' && distance(point, { x: 591, y: 457 }) < 76) this.lessonAt = now;
    return undefined;
  }

  sailPoint(): Point {
    const boat = boats[this.step] ?? boats[2];
    return { x: boat.x, y: boat.y - 35 };
  }

  private movementResult(to: Point[], trail: Point[], finish: boolean, message: string): Move {
    return { trail, carry: to, advance: true, finish, message, tone: 740 };
  }

  draw(points: Point[]): Move {
    if (this.scene === 'harbor') {
      const boat = boats[this.step]!;
      const hit = traceGust(points, this.sailPoint());
      if (hit.kind !== 'ribbon') return { trail: hit.trail, message: 'Draw the wind into the sail' };
      const from = points[0]!;
      const end = points.at(-1)!;
      const direction = Math.abs(end.x - from.x) > Math.abs(end.y - from.y)
        ? (end.x > from.x ? 1 : 3)
        : (end.y < from.y ? 2 : 0);
      if (direction !== this.step + 1) return { trail: hit.trail, message: this.step === 0 ? 'Blow across the harbor' : 'Blow toward the dock' };
      if (this.sail !== direction) return { trail: hit.trail, message: 'Tap the sail to turn it toward the dock', tone: 330 };
      const destination = boats[this.step + 1]!;
      return this.movementResult([boat, destination], hit.trail, this.step === 1, this.step === 0 ? 'Now head for the dock' : 'The boat brought back the kite’s patch!');
    }
    if (this.scene === 'hill') {
      let best: { index: number; hit: Contact; length: number } | undefined;
      for (const [index, bell] of bells.entries()) {
        const hit = traceGust(points, bell);
        const length = pathLength(hit.trail);
        if (hit.kind === 'ribbon' && (!best || length < best.length)) best = { index, hit, length };
      }
      if (!best) return { trail: points, message: 'Send a gust into a chime' };
      const correct = best.index === bellOrder[this.step];
      const message = correct ? (this.step === 2 ? 'The gate is open!' : 'Keep the tune going') : 'Listen to the tune again';
      return { trail: best.hit.trail, message, tone: bellNotes[best.index]!, advance: correct, finish: correct && this.step === 2 };
    }
    const route = flight[this.step]!;
    const hit = traceGust(points, route[1], this.step === 1 ? tree : undefined, route[0]);
    if (hit.kind === 'ribbon') return this.movementResult([route[0], ...hit.trail, route[1]], hit.trail, this.step === 1, this.step === 0 ? 'Now guide it above the tree' : 'Grandad can see it!');
    return { trail: hit.trail, message: hit.kind === 'blocked' ? 'Try curving up over the tree' : 'Start your gust near the kite' };
  }

  assist(): void {
    if (this.scene === 'harbor') this.sail = this.step + 1;
  }

  apply(move: Move, now: number): void {
    if (this.scene === 'hill' && move.tone) {
      this.pulse = { at: now, bell: bellNotes[0] === move.tone ? 0 : 1 };
      if (!move.advance) this.step = 0;
    }
    if (move.carry) this.movement = { route: move.carry, at: now };
    if (move.advance) this.step++;
  }

  render(ctx: CanvasRenderingContext2D, time: number, reduced: boolean): void {
    if (this.scene === 'harbor') this.drawHarbor(ctx, time, reduced);
    else if (this.scene === 'hill') this.drawHill(ctx, time, reduced);
    else this.drawFlight(ctx, time, reduced);
  }

  private position(time: number, stationary: Point, reduced: boolean): Point {
    if (!this.movement || reduced) return stationary;
    const t = Math.min(1, (time - this.movement.at) / 850);
    const eased = t * t * (3 - 2 * t);
    return pointAlong(this.movement.route, pathLength(this.movement.route) * eased);
  }

  private drawHarbor(ctx: CanvasRenderingContext2D, time: number, reduced: boolean): void {
    const end = boats[2];
    if (this.step < 2) {
      label(ctx, end.x, end.y - 20, '◆', '#92b8eb');
      if (this.step === 0) {
        ctx.save();
        ctx.setLineDash([6, 12]);
        ctx.strokeStyle = '#fff7b7b0';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(boats[1].x, boats[1].y);
        ctx.lineTo(end.x, end.y);
        ctx.stroke();
        ctx.restore();
      }
      label(ctx, boats[this.step + 1]!.x, boats[this.step + 1]!.y + 22, '○', '#fff8d3');
    }
    const boat = this.position(time, boats[this.step] ?? end, reduced);
    const bob = reduced ? 0 : Math.sin(time / 330) * 3;
    ctx.save();
    ctx.translate(boat.x, boat.y + bob);
    ctx.strokeStyle = '#fffde68c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, 12, 73, 16, 0, 0, Math.PI * 2);
    ctx.stroke();
    const hull = this.art?.boat;
    if (hull?.naturalWidth) ctx.drawImage(hull, -78, -87, 156, 108);
    const sinceTap = time - (this.pulse?.at ?? -10000);
    const flutter = reduced || sinceTap > 460 ? 0 : Math.sin(sinceTap / 47) * (1 - sinceTap / 460) * 11;
    const span = [18, 54, -18, -54][this.sail]! + flutter;
    const sail = ctx.createLinearGradient(-60, -74, 60, -20);
    sail.addColorStop(0, '#d6a971');
    sail.addColorStop(.52, '#fff0c1');
    sail.addColorStop(1, '#e5ad71');
    ctx.fillStyle = sail;
    ctx.beginPath(); ctx.moveTo(3,-83); ctx.quadraticCurveTo(span * .66,-58,span,-21); ctx.lineTo(3,-21); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#cc7150'; ctx.lineWidth = 3; ctx.stroke();
    label(ctx, -9, -112, ['↓','→','↑','←'][this.sail]!, '#fff3bb');
    ctx.restore();
  }

  private drawHill(ctx: CanvasRenderingContext2D, time: number, reduced: boolean): void {
    const opening = this.step < bellOrder.length ? 0 : reduced ? 1 : Math.min(1, (time - (this.pulse?.at ?? time)) / 770);
    if (opening < 1) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(1083, 371);
      ctx.lineTo(1083, 238);
      ctx.quadraticCurveTo(1083, 192, 1131, 191);
      ctx.quadraticCurveTo(1178, 193, 1178, 238);
      ctx.lineTo(1178, 371);
      ctx.clip();
      ctx.translate(96 * opening, 0);
      const boards = ctx.createLinearGradient(1083, 0, 1178, 0);
      boards.addColorStop(0, '#4d665c');
      boards.addColorStop(1, '#799486');
      ctx.fillStyle = boards;
      ctx.fillRect(1083, 190, 96, 182);
      ctx.fillStyle = '#405b53';
      for (let x = 1095; x < 1175; x += 16) ctx.fillRect(x, 189, 2, 184);
      ctx.fillRect(1084, 246, 94, 6);
      ctx.fillRect(1084, 343, 94, 6);
      ctx.strokeStyle = '#dbbd81';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(1098, 299, 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    const frame = this.art?.frame;
    if (frame?.naturalWidth) ctx.drawImage(frame, 260, 121, 656, 375);
    const lesson = Math.floor((time - this.lessonAt) / 560);
    const currentLesson = lesson >= 0 && lesson < bellOrder.length ? bellOrder[lesson] : -1;
    bells.forEach((bell, index) => {
      const ringing = currentLesson === index || (this.pulse?.bell === index && time - this.pulse.at < 440);
      ctx.save();
      ctx.translate(bell.x, bell.y);
      ctx.rotate(ringing && !reduced ? Math.sin(time / 45) * .10 : 0);
      ctx.fillStyle = index ? '#9c603e' : '#55786d';
      ctx.fillRect(-58, -142, 116, 10);
      for (const [i, length] of [62, 92, 75].entries()) {
        const dx = (i - 1) * 32;
        ctx.strokeStyle = '#655646'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(dx, -132); ctx.lineTo(dx, -72); ctx.stroke();
        ctx.fillStyle = index ? '#bb8347' : '#598976';
        ctx.beginPath(); ctx.roundRect(dx - 9, -84, 18, length, 8); ctx.fill();
        ctx.strokeStyle = '#ffe4a8ba'; ctx.stroke();
      }
      if (ringing) label(ctx, 48, -32, '♪', '#fff2a5');
      ctx.restore();
    });
    ctx.fillStyle = '#263f36df';
    ctx.beginPath(); ctx.arc(591, 457, 32, 0, Math.PI * 2); ctx.fill();
    label(ctx, 591, 459, '♪', '#ffecb3');
    for (let i = 0; i < bellOrder.length; i++) label(ctx, 557 + i * 34, 518, i < this.step ? '●' : '○', '#fff4bd');
  }

  private drawFlight(ctx: CanvasRenderingContext2D, time: number, reduced: boolean): void {
    if (this.step >= 1) {
      const olive = this.art?.tree;
      if (olive?.naturalWidth) ctx.drawImage(olive, 468, 210, 300, 385);
    }
    const goal = flight[this.step]?.[1];
    if (goal) label(ctx, goal.x, goal.y, '✧', '#fff2ac');
    const stationary = this.step === 0 ? flight[0][0] : this.step === 1 ? flight[0][1] : flight[1][1];
    const pos = this.position(time, stationary, reduced);
    ctx.save();
    ctx.translate(pos.x, pos.y);
    ctx.rotate(reduced ? .12 : .12 + Math.sin(time / 320) * .09);
    ctx.strokeStyle = '#815d4f'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0,24); ctx.quadraticCurveTo(-45,98,-89,132); ctx.stroke();
    ctx.strokeStyle = '#efd27f'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(0,34); ctx.bezierCurveTo(22,62,-33,56,-17,93); ctx.stroke();
    for (let i = 0; i < 4; i++) {
      const corners = [[0,-42],[35,-4],[0,37],[-35,-4],[0,-42]] as const;
      ctx.fillStyle = i % 2 ? '#5079ad' : '#bb5344';
      ctx.beginPath(); ctx.moveTo(0,-4); ctx.lineTo(corners[i]![0], corners[i]![1]); ctx.lineTo(corners[i+1]![0], corners[i+1]![1]); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#f2cd84'; ctx.lineWidth = 2; ctx.stroke();
    }
    ctx.restore();
  }
}

function label(ctx: CanvasRenderingContext2D, x: number, y: number, text: string, color: string): void {
  ctx.font = 'bold 31px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.strokeStyle = '#254844c0';
  ctx.lineWidth = 4;
  ctx.strokeText(text, x, y);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}
