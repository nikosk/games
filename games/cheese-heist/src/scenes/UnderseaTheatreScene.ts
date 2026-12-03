import type Phaser from 'phaser';
import roomUrl from '../../assets/images/undersea-theatre-room.webp';
import toysUrl from '../../assets/images/undersea-theatre-toys.webp';
import { UNDERSEA_PUZZLES, type UnderseaStation } from '../ui/underseaTheatrePuzzles';
import { PaperToyRoomScene } from './PaperToyRoomScene';

export const UNDERSEA_ROOM = 'undersea-theatre-room';
const TOYS = 'undersea-theatre-toys';
const EMBLEMS = {
  shells: 0, pearls: 7, echo: 3, ribbons: 1, dive: 4, mosaic: 2, lights: 5, compass: 2,
} as const;
const STATIONS = [
  { puzzle: 'shells', x: 260, y: 194, width: 294, height: 199 },
  { puzzle: 'pearls', x: 260, y: 391, width: 294, height: 137 },
  { puzzle: 'echo', x: 1014, y: 203, width: 302, height: 175 },
  { puzzle: 'ribbons', x: 1019, y: 392, width: 251, height: 194 },
  { puzzle: 'dive', x: 316, y: 558, width: 205, height: 174 },
  { puzzle: 'mosaic', x: 527, y: 584, width: 179, height: 124 },
  { puzzle: 'lights', x: 734, y: 567, width: 174, height: 155 },
  { puzzle: 'compass', x: 942, y: 576, width: 192, height: 126 },
] as const;
const visit = { round: 0, solved: new Set<UnderseaStation>() };

function seaToy(scene: Phaser.Scene, frame: number, size: number): Phaser.GameObjects.Image {
  return scene.add.image(0, 0, TOYS, frame).setDisplaySize(size, size);
}

export class UnderseaTheatreScene extends PaperToyRoomScene<UnderseaStation> {
  constructor() {
    super({
      key: 'UnderseaTheatre',
      title: 'Undersea Theatre',
      titleColor: '#31556b',
      texture: UNDERSEA_ROOM,
      backdrop: roomUrl,
      gateY: 314,
      stations: STATIONS,
      sheets: [{ key: TOYS, url: toysUrl, frameSize: 192 }],
      visit,
      emblem: (scene, station, size) => seaToy(scene, EMBLEMS[station], size),
      open: (station, puzzle) => UNDERSEA_PUZZLES[station]({
        ...puzzle,
        toy: (frame, size) => seaToy(puzzle.scene, frame, size),
      }),
    });
  }
}
