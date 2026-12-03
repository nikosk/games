import Phaser from 'phaser';

export interface ToyPuzzle {
  readonly scene: Phaser.Scene;
  readonly overlay: Phaser.GameObjects.Container;
  readonly round: number;
  readonly isOpen: () => boolean;
  readonly chime: (step: number) => void;
  readonly solved: () => void;
}

export function puzzleButton(
  puzzle: ToyPuzzle, x: number, y: number, width: number, height: number, tap?: () => void,
): Phaser.GameObjects.Container {
  const tile = puzzle.scene.add.container(x, y).setSize(width, height);
  puzzle.overlay.add(tile);
  if (tap) {
    tile.setInteractive({ useHandCursor: true });
    tile.on('pointerdown', () => { if (puzzle.isOpen()) tap(); });
  }
  return tile;
}

export function nudge(puzzle: ToyPuzzle, tile: Phaser.GameObjects.Container): void {
  puzzle.chime(-1);
  puzzle.scene.tweens.killTweensOf(tile);
  tile.setScale(1);
  puzzle.scene.tweens.add({ targets: tile, scale: 0.9, duration: 100, yoyo: true });
}
