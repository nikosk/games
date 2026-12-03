import gardenRoomUrl from '../../assets/images/wind-up-garden-eight.webp';
import gardenToysUrl from '../../assets/images/wind-up-garden-toys.webp';
import gardenPuzzleToysUrl from '../../assets/images/wind-up-garden-puzzle-toys.webp';
import { GARDEN_PUZZLE_TOYS, GARDEN_TOYS, GARDEN_TOY_SIZE, gardenToy } from '../ui/gardenToyArt';
import { GARDEN_EMBLEMS, openGardenPuzzle, type GardenPuzzle } from '../ui/windUpGardenPuzzles';
import { PaperToyRoomScene } from './PaperToyRoomScene';

export const GARDEN_ROOM = 'wind-up-garden-room';
const STATIONS = [
  { puzzle: 'bee', x: 295, y: 242, width: 242, height: 179 },
  { puzzle: 'blooms', x: 292, y: 433, width: 291, height: 184 },
  { puzzle: 'wheels', x: 983, y: 247, width: 225, height: 202 },
  { puzzle: 'frogs', x: 984, y: 448, width: 301, height: 156 },
  { puzzle: 'ladybugs', x: 328, y: 597, width: 154, height: 119 },
  { puzzle: 'ribbon', x: 532, y: 597, width: 174, height: 119 },
  { puzzle: 'waterways', x: 737, y: 597, width: 182, height: 119 },
  { puzzle: 'fireflies', x: 926, y: 596, width: 163, height: 124 },
] as const;
const visit = { round: 0, solved: new Set<GardenPuzzle>() };

export class WindUpGardenScene extends PaperToyRoomScene<GardenPuzzle> {
  constructor() {
    super({
      key: 'WindUpGarden',
      title: 'Wind-Up Garden',
      titleColor: '#365242',
      texture: GARDEN_ROOM,
      backdrop: gardenRoomUrl,
      gateY: 328,
      stations: STATIONS,
      sheets: [
        { key: GARDEN_TOYS, url: gardenToysUrl, frameSize: GARDEN_TOY_SIZE },
        { key: GARDEN_PUZZLE_TOYS, url: gardenPuzzleToysUrl, frameSize: GARDEN_TOY_SIZE },
      ],
      visit,
      emblem: (scene, station, size) => gardenToy(scene, GARDEN_EMBLEMS[station], size),
      open: openGardenPuzzle,
    });
  }
}
