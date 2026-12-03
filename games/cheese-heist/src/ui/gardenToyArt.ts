import type Phaser from 'phaser';

export const GARDEN_TOYS = 'wind-up-garden-toys';
export const GARDEN_PUZZLE_TOYS = 'wind-up-garden-puzzle-toys';
export const GARDEN_TOY_SIZE = 192;

export function gardenToy(scene: Phaser.Scene, frame: number, size: number): Phaser.GameObjects.Image {
  const texture = frame < 8 ? GARDEN_TOYS : GARDEN_PUZZLE_TOYS;
  return scene.add.image(0, 0, texture, frame % 8).setDisplaySize(size, size);
}
