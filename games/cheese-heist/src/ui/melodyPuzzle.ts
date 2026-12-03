import Phaser from 'phaser';
import { playMelody } from '../game/checks';

const INK = 0x35253f;
const CREAM = 0xffedce;
const GOLD = 0xf7c85f;
const TEAL = 0x65c6a5;

interface MelodyOptions {
  readonly sequence: readonly number[];
  readonly buttons: readonly Phaser.GameObjects.Container[];
  readonly colours: readonly number[];
  readonly makeMark: (note: number) => Phaser.GameObjects.Graphics | Phaser.GameObjects.Text | Phaser.GameObjects.Image;
  readonly isOpen: () => boolean;
  readonly onSolved: () => void;
  readonly onNote?: (note: number) => void;
}

export function addMelodyControls(
  scene: Phaser.Scene,
  overlay: Phaser.GameObjects.Container,
  { sequence, buttons, colours, makeMark, isOpen, onSolved, onNote }: MelodyOptions,
): void {
  const panel = scene.add.graphics();
  panel.fillStyle(INK, 0.96);
  panel.fillRoundedRect(-337, -203, 674, 126, 48);
  panel.lineStyle(4, GOLD, 0.48);
  panel.strokeRoundedRect(-337, -203, 674, 126, 48);
  const stride = sequence.length > 4 ? 84 : 112;
  if (stride === 112) {
    for (let index = 1; index < sequence.length; index += 1) {
      const x = (index - sequence.length / 2) * stride;
      panel.fillStyle(CREAM, 0.55);
      panel.fillTriangle(x - 5, -148, x + 7, -140, x - 5, -132);
    }
  }
  overlay.add(panel);

  const phaseIcon = scene.add.graphics().setPosition(-263, -140);
  overlay.add(phaseIcon);

  const slots = sequence.map((_, index) => {
    const x = (index - (sequence.length - 1) / 2) * stride;
    const slot = scene.add.container(x, -140);
    const frame = scene.add.graphics();
    const marks = buttons.map((_, note) => makeMark(note).setVisible(false));
    slot.add([frame, ...marks]);
    overlay.add(slot);
    return { frame, marks };
  });

  const replay = scene.add.container(263, -140).setSize(100, 100);
  const replayIcon = scene.add.graphics();
  replayIcon.fillStyle(CREAM, 1);
  replayIcon.fillCircle(0, 0, 44);
  replayIcon.lineStyle(7, INK, 1);
  replayIcon.beginPath();
  replayIcon.arc(0, 0, 23, -Math.PI * 0.25, Math.PI * 1.27);
  replayIcon.strokePath();
  replayIcon.fillStyle(INK, 1);
  replayIcon.fillTriangle(-20, -24, 2, -22, -9, -5);
  replay.add(replayIcon);
  overlay.add(replay);

  const highlights = buttons.map((button) => {
    const glow = scene.add.graphics();
    glow.fillStyle(GOLD, 0.22);
    glow.fillCircle(0, 0, 108);
    glow.lineStyle(7, GOLD, 1);
    glow.strokeCircle(0, 0, 103);
    button.addAt(glow, 0);
    return glow.setVisible(false);
  });

  let notes: readonly number[] = [];
  let accepting = false;

  function setTurn(playerTurn: boolean): void {
    accepting = playerTurn;
    buttons.forEach((button) => {
      button.setAlpha(playerTurn ? 1 : 0.58);
      if (playerTurn) button.setInteractive({ useHandCursor: true });
      else button.disableInteractive();
    });
    replay.setAlpha(playerTurn ? 1 : 0.35);
    if (playerTurn) replay.setInteractive({ useHandCursor: true });
    else replay.disableInteractive();

    phaseIcon.clear();
    phaseIcon.fillStyle(playerTurn ? TEAL : GOLD, 1);
    phaseIcon.fillCircle(0, 0, 43);
    phaseIcon.fillStyle(INK, 1);
    if (playerTurn) {
      phaseIcon.fillRoundedRect(-7, -25, 14, 35, 7);
      phaseIcon.fillRoundedRect(-12, -3, 35, 28, 10);
      phaseIcon.fillCircle(-13, 1, 7);
    } else {
      phaseIcon.fillEllipse(0, 0, 55, 32);
      phaseIcon.fillStyle(CREAM, 1);
      phaseIcon.fillCircle(0, 0, 10);
      phaseIcon.fillStyle(INK, 1);
      phaseIcon.fillCircle(0, 0, 5);
    }
  }

  function paintSlots(shown: readonly number[], next: number): void {
    slots.forEach(({ frame, marks }, index) => {
      const note = shown[index];
      frame.clear();
      frame.fillStyle(note === undefined ? CREAM : colours[note]!, note === undefined ? 0.14 : 1);
      frame.fillCircle(0, 0, 38);
      frame.lineStyle(index === next ? 6 : 3, index === next ? GOLD : CREAM, index === next ? 1 : 0.48);
      frame.strokeCircle(0, 0, 38);
      marks.forEach((mark, value) => mark.setVisible(note === value));
    });
  }

  function after(delay: number, action: () => void): void {
    scene.time.delayedCall(delay, () => { if (isOpen()) action(); });
  }

  function clearHighlight(note: number): void {
    highlights[note]!.setVisible(false);
    buttons[note]!.setAlpha(accepting ? 1 : 0.58);
  }

  function showSequence(): void {
    notes = [];
    setTurn(false);
    paintSlots([], -1);

    sequence.forEach((note, step) => {
      after(360 + step * 820, () => {
        paintSlots(sequence.slice(0, step + 1), step);
        highlights[note]!.setVisible(true);
        buttons[note]!.setAlpha(1);
        onNote?.(note);
        after(540, () => clearHighlight(note));
      });
    });

    after(380 + sequence.length * 820, () => {
      setTurn(true);
      paintSlots([], 0);
    });
  }

  buttons.forEach((button, note) => {
    button.on('pointerdown', () => {
      if (!accepting || !isOpen()) return;
      const result = playMelody(sequence, notes, note);
      notes = result.notes;
      onNote?.(note);

      if (result.mistake) {
        setTurn(false);
        paintSlots([], -1);
        button.setAlpha(1);
        scene.tweens.add({ targets: button, x: '+=10', duration: 75, yoyo: true, repeat: 1 });
        after(420, showSequence);
        return;
      }

      paintSlots(notes, notes.length);
      highlights[note]!.setVisible(true);
      after(220, () => clearHighlight(note));
      if (result.complete) {
        accepting = false;
        buttons.forEach((key) => key.disableInteractive());
        replay.disableInteractive();
        onSolved();
      }
    });
  });

  replay.on('pointerdown', () => { if (accepting && isOpen()) showSequence(); });
  showSequence();
}
