import { distance, pathLength, pointAlong, traceGust } from './wind';
import type { Contact, Point } from './wind';
import { HarborBoat, harborDock } from './harbor';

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
  readonly harbor: HarborBoat | undefined;
  pulse: { at: number; bell?: number } | undefined;
  lessonAt = -10000;
  movement: { route: Point[]; at: number } | undefined;

  constructor(readonly scene: VoyageScene, private readonly art?: VoyageArt) {
    if (scene === 'harbor') this.harbor = new HarborBoat();
  }

  get instruction(): string {
    if (this.harbor) return 'Swipe beside the sail to push the boat to the blue patch';
    if (this.scene === 'hill') return 'Listen, then ring the chimes in the same order';
    return this.step === 0 ? 'Give the kite a lift' : 'Carry the kite around the tree';
  }

  get demo(): Point[] {
    if (this.harbor) {
      const sail = this.harbor.sailPoint;
      const aim = this.harbor.heading;
      const length = Math.hypot(aim.x, aim.y) || 1;
      const dx = aim.x / length;
      const dy = aim.y / length;
      return [{ x: sail.x - dx * 90, y: sail.y - dy * 90 }, { x: sail.x + dx * 85, y: sail.y + dy * 85 }];
    }
    if (this.scene === 'hill') {
      const bell = bells[bellOrder[this.step]!]!;
      return [{ x: bell.x - 156, y: bell.y + 105 }, bell];
    }
    if (this.step === 0) return [...flight[0]];
    return [flight[1][0], { x: 484, y: 178 }, { x: 560, y: 142 }, { x: 690, y: 137 }, flight[1][1]];
  }

  tap(point: Point, now: number): number | undefined {
    if (this.harbor && distance(point, this.harbor.sailPoint) < 112) {
      this.harbor.turn();
      this.pulse = { at: now };
      return this.harbor.sail === 'across' ? 392 : 523;
    }
    if (this.scene === 'hill' && distance(point, { x: 591, y: 457 }) < 76) this.lessonAt = now;
    return undefined;
  }

  private movementResult(to: Point[], trail: Point[], finish: boolean, message: string): Move {
    return { trail, carry: to, advance: true, finish, message, tone: 740 };
  }

  draw(points: Point[]): Move {
    if (this.harbor) return { trail: points, message: this.instruction };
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
    const model = this.harbor!;
    const boat = model.position;
    if (!model.docked) {
      const glow = reduced ? .7 : .68 + Math.sin(time / 330) * .19;
      ctx.save();
      ctx.globalAlpha = glow;
      ctx.strokeStyle = '#fff3bd';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(harborDock.x, harborDock.y + 8, 41, 15, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      label(ctx, harborDock.x, harborDock.y - 12, '◆', '#92b8eb');
    }
    const speed = Math.hypot(model.velocity.x, model.velocity.y);
    if (!reduced && speed > 16) {
      const dx = model.velocity.x / speed;
      const dy = model.velocity.y / speed;
      ctx.strokeStyle = '#fffde68c';
      ctx.lineWidth = 3;
      for (let i = 0; i < 3; i++) {
        const tail = 28 + i * 22;
        ctx.beginPath();
        ctx.ellipse(boat.x - dx * tail, boat.y - dy * tail + 14, 23 + i * 11, 6 + i * 2, Math.atan2(dy, dx), .3, Math.PI * 1.65);
        ctx.stroke();
      }
    }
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
    const span = (model.sail === 'across' ? 54 : -35) + flutter;
    const sail = ctx.createLinearGradient(-60, -74, 60, -20);
    sail.addColorStop(0, '#d6a971');
    sail.addColorStop(.52, '#fff0c1');
    sail.addColorStop(1, '#e5ad71');
    ctx.fillStyle = sail;
    ctx.beginPath(); ctx.moveTo(3,-83); ctx.quadraticCurveTo(span * .66,-58,span,-21); ctx.lineTo(3,-21); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#cc7150'; ctx.lineWidth = 3; ctx.stroke();
    if (model.docked) label(ctx, 32, -25, '◆', '#92b8eb');
    else label(ctx, -9, -112, model.sail === 'across' ? '↔' : '↕', '#fff3bb');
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
