import Phaser from 'phaser';
import { SandcastleSmashScene } from './scenes/SandcastleSmashScene';

export const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  width: window.innerWidth,
  height: window.innerHeight,
  backgroundColor: '#8fd3ee',
  scene: [SandcastleSmashScene],
  scale: {
    mode: Phaser.Scale.RESIZE,
    autoCenter: Phaser.Scale.NO_CENTER,
  },
  render: {
    antialias: true,
    pixelArt: false,
    roundPixels: true,
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { x: 0, y: 1500 },
      debug: false,
    },
  },
  input: {
    activePointers: 2,
  },
  audio: {
    noAudio: true,
  },
});
