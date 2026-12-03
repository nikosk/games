import type Phaser from 'phaser';
import carnivalRoomUrl from '../../assets/images/clockwork-carnival-room.webp';
import carnivalToysUrl from '../../assets/images/clockwork-carnival-toys.webp';
import { FINALE_PUZZLES, type FinaleStation } from '../ui/toyshopFinalePuzzles';
import { PaperToyRoomScene } from './PaperToyRoomScene';

export const CARNIVAL_ROOM = 'clockwork-carnival-room';
const TOYS = 'clockwork-carnival-toys';
const EMBLEMS = {
  parade: 0, chorus: 1, mirror: 2, balance: 4, trail: 6, crate: 7, lights: 5, dials: 3,
} as const;
const STATIONS = [
  { puzzle: 'parade', x: 267, y: 255, width: 248, height: 168 },
  { puzzle: 'chorus', x: 258, y: 425, width: 267, height: 161 },
  { puzzle: 'mirror', x: 1020, y: 244, width: 257, height: 187 },
  { puzzle: 'balance', x: 1021, y: 423, width: 257, height: 166 },
  { puzzle: 'trail', x: 343, y: 594, width: 164, height: 124 },
  { puzzle: 'crate', x: 545, y: 593, width: 161, height: 123 },
  { puzzle: 'lights', x: 728, y: 583, width: 120, height: 140 },
  { puzzle: 'dials', x: 925, y: 598, width: 167, height: 115 },
] as const;
const visit = { round: 0, solved: new Set<FinaleStation>() };

function carnivalToy(scene: Phaser.Scene, frame: number, size: number): Phaser.GameObjects.Image {
  return scene.add.image(0, 0, TOYS, frame).setDisplaySize(size, size);
}

export class ClockworkCarnivalScene extends PaperToyRoomScene<FinaleStation> {
  constructor() {
    super({
      key: 'ClockworkCarnival',
      title: 'Clockwork Carnival',
      titleColor: '#684253',
      texture: CARNIVAL_ROOM,
      backdrop: carnivalRoomUrl,
      gateY: 328,
      starSlots: [[435, 260], [435, 305], [840, 260], [840, 305], [435, 349], [435, 397], [840, 349], [840, 397]],
      stations: STATIONS,
      sheets: [{ key: TOYS, url: carnivalToysUrl, frameSize: 192 }],
      visit,
      emblem: (scene, station, size) => carnivalToy(scene, EMBLEMS[station], size),
      open: (station, puzzle) => FINALE_PUZZLES[station]({
        ...puzzle,
        toy: (frame, size) => carnivalToy(puzzle.scene, frame, size),
      }),
    });
  }
}
