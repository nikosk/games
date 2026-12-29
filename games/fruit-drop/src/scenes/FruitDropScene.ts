import Phaser from 'phaser';
import { FRUIT_ASSETS, fruitTexture } from '../assets';
import { cellCenter, cellRectangle, createGameLayout, type GameLayout } from '../game/layout';
import {
  firstIncompleteLevel,
  createProgress,
  collectFruits,
  isLevelComplete,
  LEVELS,
  type Goal,
  type Level,
  type Progress,
} from '../game/levels';
import {
  areNeighbors,
  CELL_COUNT,
  cellIndex,
  collapseAndRefill,
  columnOf,
  createBoard,
  findHints,
  findMatches,
  FRUITS,
  isValidSwap,
  rowOf,
  swapFruits,
  type CollapseResult,
  type Fruit,
} from '../game/rules';
import { loadSave, storeSave, type SaveData } from '../game/save';
import { GameSound } from '../sound';

const INK = '#59463b';
const FONT = '"Arial Rounded MT Bold", "Trebuchet MS", sans-serif';

type Mode = 'menu' | 'playing' | 'complete';

interface TileView {
  readonly fruit: Fruit;
  readonly container: Phaser.GameObjects.Container;
}

interface GoalView {
  readonly goal: Goal;
  readonly graphics: Phaser.GameObjects.Graphics;
  readonly chipX: number;
  readonly centerY: number;
  readonly chipWidth: number;
}

interface Press {
  readonly index: number;
  readonly pointerId: number;
  readonly x: number;
  readonly y: number;
}

interface ButtonView {
  readonly container: Phaser.GameObjects.Container;
  readonly label: Phaser.GameObjects.Text;
}

interface ButtonOptions {
  readonly fontSize?: number;
  readonly fill?: number;
  readonly textColor?: string;
}

export class FruitDropScene extends Phaser.Scene {
  private root: Phaser.GameObjects.Container | undefined;
  private layout: GameLayout = createGameLayout(800, 600);
  private mode: Mode = 'menu';
  private levelIndex = 0;
  private level: Level = LEVELS[0]!;
  private board: Fruit[] = [];
  private views: (TileView | undefined)[] = [];
  private progress: Progress = createProgress();
  private save: SaveData = { completed: [], muted: false };
  private fx!: GameSound;
  private selected: number | undefined;
  private selectionRing: Phaser.GameObjects.Graphics | undefined;
  private hintRings: Phaser.GameObjects.Graphics[] = [];
  private hintTimer: Phaser.Time.TimerEvent | undefined;
  private idleTimer: Phaser.Time.TimerEvent | undefined;
  private goalViews: GoalView[] = [];
  private soundLabel: Phaser.GameObjects.Text | undefined;
  private press: Press | undefined;
  private busy = false;
  private layoutPending = false;

  constructor() {
    super('FruitDrop');
  }

  preload(): void {
    for (const fruit of FRUITS) {
      this.load.image(fruitTexture(fruit), FRUIT_ASSETS[fruit]);
    }
  }

  create(): void {
    try {
      this.save = loadSave(window.localStorage);
    } catch {
      this.save = { completed: [], muted: false };
    }
    this.fx = new GameSound(this.save.muted);
    this.scale.on(Phaser.Scale.Events.RESIZE, this.handleResize, this);
    this.input.on('pointerdown', this.handlePointerDown, this);
    this.input.on('pointerup', this.handlePointerUp, this);
    this.input.keyboard?.on('keydown', this.handleKeyDown, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, this.shutdown, this);
    this.showMenu();
  }

  private track<T extends Phaser.GameObjects.GameObject>(object: T): T {
    this.root!.add(object);
    return object;
  }

  private beginRoot(): void {
    this.clearRoot();
    this.root = this.add.container(0, 0);
    this.layout = createGameLayout(this.scale.width, this.scale.height);
  }

  private clearRoot(): void {
    this.clearIdleHint();
    this.clearHint();
    this.tweens.killAll();
    this.root?.destroy(true);
    this.root = undefined;
    this.views = [];
    this.goalViews = [];
    this.selectionRing = undefined;
    this.soundLabel = undefined;
    this.press = undefined;
  }

  private showMenu(): void {
    if (this.busy) return;
    this.mode = 'menu';
    this.selected = undefined;
    this.beginRoot();
    this.drawBackground();

    const { width, height } = this.layout;
    const unit = Math.min(width, height);
    const titleY = Math.max(54, height * 0.11);
    const title = this.add.text(width / 2, titleY, 'Fruit Drop', {
      fontFamily: FONT,
      fontSize: `${Math.max(42, Math.min(84, unit * 0.11))}px`,
      fontStyle: 'bold',
      color: '#fffdf2',
      stroke: '#d77c4f',
      strokeThickness: 8,
      shadow: { offsetY: 5, color: '#806149', blur: 5, fill: true },
    }).setOrigin(0.5);
    this.track(title);

    const fruitY = titleY + unit * 0.14;
    const spacing = Math.min(96, width / 6);
    const fruitSize = Math.min(82, spacing * 0.88);
    FRUITS.forEach((fruit, index) => {
      const image = this.add.image(width / 2 + (index - 2) * spacing, fruitY, fruitTexture(fruit));
      image.setDisplaySize(fruitSize, fruitSize);
      this.track(image);
      this.tweens.add({
        targets: image,
        y: fruitY + 9,
        duration: 650,
        delay: index * 100,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
    });

    this.createButton(
      width / 2,
      height * 0.49,
      Math.min(270, width * 0.58),
      76,
      '▶  Play',
      () => this.startLevel(firstIncompleteLevel(this.save.completed)),
      { fontSize: 32, fill: 0xf2bd4f },
    );

    const levelY = height - Math.max(58, unit * 0.09);
    const prompt = this.add.text(width / 2, levelY - 66, 'Pick a basket', {
      fontFamily: FONT,
      fontSize: '20px',
      fontStyle: 'bold',
      color: INK,
    }).setOrigin(0.5);
    this.track(prompt);

    const buttonSize = Math.min(78, width / 6.5);
    const levelSpacing = buttonSize + 12;
    LEVELS.forEach((level, index) => {
      const x = width / 2 + (index - 2) * levelSpacing;
      const fill = Phaser.Display.Color.HexStringToColor(level.color).color;
      const button = this.createButton(x, levelY, buttonSize, buttonSize, String(index + 1), () => {
        this.startLevel(index);
      }, { fontSize: 25, fill, textColor: '#ffffff' });
      button.label.setY(-13);
      const goal = level.goals[0]!;
      const fruit = this.add.image(0, 18, fruitTexture(goal.fruit));
      fruit.setDisplaySize(buttonSize * 0.42, buttonSize * 0.42);
      button.container.add(fruit);
      if (this.save.completed.includes(index)) {
        const star = this.add.text(buttonSize * 0.34, -buttonSize * 0.36, '★', {
          fontFamily: FONT,
          fontSize: '22px',
          color: '#fff3a8',
          stroke: '#806149',
          strokeThickness: 3,
        }).setOrigin(0.5);
        button.container.add(star);
      }
    });

    this.drawSoundButton();
  }

  private startLevel(index: number): void {
    if (this.busy) return;
    this.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
    this.level = LEVELS[this.levelIndex]!;
    this.board = createBoard(Math.random, this.level.fruitCount);
    this.progress = createProgress();
    this.selected = undefined;
    this.mode = 'playing';
    this.layoutPending = false;
    this.buildPlaying(true);
  }

  private buildPlaying(animate: boolean): void {
    this.beginRoot();
    this.drawBackground();
    this.drawBoardFrame();
    this.views = Array(CELL_COUNT);
    this.board.forEach((fruit, index) => {
      const view = this.makeTileView(index, fruit);
      this.views[index] = view;
      if (animate) {
        view.container.setScale(0);
        this.tweens.add({
          targets: view.container,
          scaleX: 1,
          scaleY: 1,
          duration: 320,
          delay: index * 18,
          ease: 'Back.easeOut',
        });
      }
    });
    this.createZones();
    this.drawTopBar();
    this.drawGoalPanel();
    this.drawBottomControls();
    this.updateGoalViews();
    this.drawSelection();
    this.scheduleIdleHint();
  }

  private drawBackground(): void {
    const { width, height } = this.layout;
    const unit = Math.min(width, height);
    const graphics = this.add.graphics();
    this.track(graphics);
    graphics.fillStyle(0xf8edcf, 1);
    graphics.fillRect(0, 0, width, height);
    graphics.fillStyle(0xc7e5dc, 1);
    graphics.fillRect(0, 0, width, height * 0.48);
    graphics.fillStyle(0xffdf78, 0.72);
    graphics.fillCircle(width * 0.12, height * 0.18, unit * 0.065);
    graphics.fillStyle(0xffffff, 0.55);
    graphics.fillCircle(width * 0.82, height * 0.16, unit * 0.035);
    graphics.fillCircle(width * 0.87, height * 0.16, unit * 0.05);
    graphics.fillCircle(width * 0.92, height * 0.17, unit * 0.03);
    graphics.fillStyle(0xa8cf9b, 1);
    graphics.fillEllipse(width * 0.15, height * 0.83, width * 0.75, height * 0.42);
    graphics.fillStyle(0x8fbd83, 1);
    graphics.fillEllipse(width * 0.88, height * 0.86, width * 0.8, height * 0.46);
    graphics.fillStyle(0x77a86f, 0.65);
    graphics.fillRect(0, height * 0.91, width, height * 0.09);

    if (width > 700) {
      for (const x of [54, width - 54]) {
        graphics.fillStyle(0x9a6a45, 0.7);
        graphics.fillRoundedRect(x - 10, height * 0.58, 20, height * 0.25, 8);
        graphics.fillStyle(0x6fa36c, 0.72);
        graphics.fillCircle(x, height * 0.55, unit * 0.09);
        graphics.fillCircle(x - unit * 0.055, height * 0.59, unit * 0.065);
        graphics.fillCircle(x + unit * 0.055, height * 0.59, unit * 0.065);
      }
    }

    const flowerColors = [0xfff4cf, 0xef8d83, 0xf4c64f, 0xd7b4e5];
    for (let index = 0; index < 20; index += 1) {
      const x = (index * 137 + 43) % Math.max(1, width);
      const y = height * 0.9 + ((index * 31) % Math.max(20, height * 0.08));
      graphics.fillStyle(flowerColors[index % flowerColors.length]!, 0.8);
      graphics.fillCircle(x, y, 3.5);
      graphics.fillStyle(0x5f8e5c, 0.65);
      graphics.fillRect(x - 1, y + 3, 2, 8);
    }
  }

  private drawBoardFrame(): void {
    const { frameX, frameY, frameSize, pad } = this.layout;
    const graphics = this.add.graphics();
    this.track(graphics);
    graphics.fillStyle(0x59463b, 0.18);
    graphics.fillRoundedRect(frameX + 7, frameY + 9, frameSize, frameSize, 26);
    graphics.fillStyle(0xc98652, 1);
    graphics.fillRoundedRect(frameX, frameY, frameSize, frameSize, 26);
    graphics.lineStyle(4, 0x77503a, 0.85);
    graphics.strokeRoundedRect(frameX, frameY, frameSize, frameSize, 26);
    graphics.fillStyle(0xe8bd82, 1);
    graphics.fillRoundedRect(frameX + pad * 0.45, frameY + pad * 0.45, frameSize - pad * 0.9, frameSize - pad * 0.9, 20);

    for (let index = 0; index < CELL_COUNT; index += 1) {
      const rect = cellRectangle(this.layout, index);
      graphics.fillStyle((rowOf(index) + columnOf(index)) % 2 === 0 ? 0xfff9e9 : 0xffefc9, 1);
      graphics.fillRoundedRect(rect.x, rect.y, rect.size, rect.size, rect.size * 0.18);
      graphics.lineStyle(2, 0xdfc69d, 0.65);
      graphics.strokeRoundedRect(rect.x, rect.y, rect.size, rect.size, rect.size * 0.18);
    }

    graphics.fillStyle(0x77503a, 0.7);
    for (const [x, y] of [
      [frameX + pad * 0.55, frameY + pad * 0.55],
      [frameX + frameSize - pad * 0.55, frameY + pad * 0.55],
      [frameX + pad * 0.55, frameY + frameSize - pad * 0.55],
      [frameX + frameSize - pad * 0.55, frameY + frameSize - pad * 0.55],
    ]) {
      graphics.fillCircle(x!, y!, Math.max(2, pad * 0.12));
    }
  }

  private makeTileView(index: number, fruit: Fruit, startY?: number): TileView {
    const center = cellCenter(this.layout, index);
    const container = this.add.container(center.x, startY ?? center.y);
    const shadow = this.add.ellipse(0, this.layout.cell * 0.29, this.layout.cell * 0.5, this.layout.cell * 0.13, 0x59463b, 0.18);
    const image = this.add.image(0, -this.layout.cell * 0.025, fruitTexture(fruit));
    image.setDisplaySize(this.layout.cell * 0.84, this.layout.cell * 0.84);
    container.add([shadow, image]);
    this.track(container);
    return { fruit, container };
  }

  private createZones(): void {
    for (let index = 0; index < CELL_COUNT; index += 1) {
      const center = cellCenter(this.layout, index);
      const zone = this.add.zone(center.x, center.y, this.layout.cell + this.layout.gap, this.layout.cell + this.layout.gap);
      zone.setInteractive({ useHandCursor: true });
      zone.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
        if (this.mode !== 'playing' || this.busy || this.press) return;
        this.press = { index, pointerId: pointer.id, x: pointer.x, y: pointer.y };
      });
      this.track(zone);
    }
  }

  private drawTopBar(): void {
    const y = this.layout.top / 2;
    this.createButton(34, y, 54, 54, '🏠', () => this.showMenu(), { fontSize: 25 });
    this.drawSoundButton(this.layout.width - 34, y);
  }

  private drawSoundButton(x = this.layout.width - 34, y = 34): void {
    const button = this.createButton(x, y, 54, 54, this.save.muted ? '🔇' : '🔊', () => {
      this.toggleSound();
    }, { fontSize: 24 });
    this.soundLabel = button.label;
  }

  private drawGoalPanel(): void {
    const { width, top } = this.layout;
    const count = this.level.goals.length;
    const chipWidth = Math.min(142, Math.max(72, (width - 150) / count));
    const panelWidth = chipWidth * count + 12;
    const centerY = top / 2;
    const startX = width / 2 - panelWidth / 2;
    const panel = this.add.graphics();
    this.track(panel);
    panel.fillStyle(0x59463b, 0.14);
    panel.fillRoundedRect(startX + 3, centerY - 29, panelWidth, 64, 20);
    panel.fillStyle(0xfffdf4, 0.96);
    panel.fillRoundedRect(startX, centerY - 32, panelWidth, 64, 20);
    panel.lineStyle(2, 0xd9bd8f, 0.8);
    panel.strokeRoundedRect(startX, centerY - 32, panelWidth, 64, 20);

    this.goalViews = this.level.goals.map((goal, index) => {
      const chipX = startX + 6 + index * chipWidth;
      const image = this.add.image(chipX + chipWidth / 2, centerY - 11, fruitTexture(goal.fruit));
      image.setDisplaySize(36, 36);
      this.track(image);
      const graphics = this.add.graphics();
      this.track(graphics);
      return { goal, graphics, chipX, centerY, chipWidth };
    });
  }

  private updateGoalViews(): void {
    for (const view of this.goalViews) {
      const { goal, graphics, chipX, centerY, chipWidth } = view;
      graphics.clear();
      const spacing = Math.min(14, (chipWidth - 14) / goal.amount);
      const startX = chipX + chipWidth / 2 - (goal.amount - 1) * spacing / 2;
      for (let index = 0; index < goal.amount; index += 1) {
        const filled = index < this.progress[goal.fruit];
        graphics.fillStyle(filled ? 0xf2bd4f : 0xe7dcc8, 1);
        graphics.fillCircle(startX + index * spacing, centerY + 22, 4.5);
        graphics.lineStyle(1.5, filled ? 0xc68b2c : 0xb9a98d, 1);
        graphics.strokeCircle(startX + index * spacing, centerY + 22, 4.5);
      }
    }
  }

  private drawBottomControls(): void {
    const { width, height, bottom } = this.layout;
    const y = height - bottom / 2;
    this.createButton(34, y, 54, 54, '↻', () => this.startLevel(this.levelIndex), { fontSize: 34 });
    this.createButton(width - 34, y, 60, 60, '💡', () => this.showHint(), { fontSize: 28, fill: 0xffdf78 });
    const name = this.add.text(width / 2, y - 37, this.level.name, {
      fontFamily: FONT,
      fontSize: '17px',
      fontStyle: 'bold',
      color: INK,
    }).setOrigin(0.5);
    this.track(name);
    const instruction = this.add.text(width / 2, y + 2, 'Tap or swipe neighbors', {
      fontFamily: FONT,
      fontSize: `${Math.max(14, Math.min(19, width / 35))}px`,
      color: INK,
      align: 'center',
      wordWrap: { width: Math.max(120, width - 170), useAdvancedWrap: true },
    }).setOrigin(0.5);
    this.track(instruction);
  }

  private createButton(
    x: number,
    y: number,
    width: number,
    height: number,
    label: string,
    callback: () => void,
    options: ButtonOptions = {},
  ): ButtonView {
    const container = this.add.container(x, y);
    const graphics = this.add.graphics();
    graphics.fillStyle(0x59463b, 0.18);
    graphics.fillRoundedRect(-width / 2 + 3, -height / 2 + 5, width, height, Math.min(20, height / 3));
    graphics.fillStyle(options.fill ?? 0xfff9e9, 1);
    graphics.fillRoundedRect(-width / 2, -height / 2, width, height - 4, Math.min(20, height / 3));
    graphics.lineStyle(3, 0x8a6847, 0.72);
    graphics.strokeRoundedRect(-width / 2, -height / 2, width, height - 4, Math.min(20, height / 3));
    const text = this.add.text(0, -2, label, {
      fontFamily: FONT,
      fontSize: `${options.fontSize ?? 28}px`,
      fontStyle: 'bold',
      color: options.textColor ?? INK,
      align: 'center',
    }).setOrigin(0.5);
    container.add([graphics, text]);
    this.track(container);

    // A stationary zone is more reliable than a transformed container on touch screens.
    const zone = this.add.zone(x, y, width, height);
    zone.setInteractive({ useHandCursor: true });
    let pressed = false;
    zone.on('pointerdown', () => {
      pressed = true;
      this.fx.unlock();
      container.setScale(0.94);
    });
    zone.on('pointerup', () => {
      if (!pressed) return;
      pressed = false;
      container.setScale(1);
      this.fx.tap();
      callback();
    });
    zone.on('pointerout', () => {
      pressed = false;
      container.setScale(1);
    });
    this.track(zone);
    return { container, label: text };
  }

  private toggleSound(): void {
    this.save = { ...this.save, muted: !this.save.muted };
    this.fx.setMuted(this.save.muted);
    this.soundLabel?.setText(this.save.muted ? '🔇' : '🔊');
    this.persist();
    if (!this.save.muted) this.fx.tap();
  }

  private persist(): void {
    try {
      storeSave(window.localStorage, this.save);
    } catch {
      // Storage can be unavailable in strict privacy modes.
    }
  }

  private handlePointerDown(): void {
    this.fx.unlock();
  }

  private handlePointerUp(pointer: Phaser.Input.Pointer): void {
    const press = this.press;
    if (!press || press.pointerId !== pointer.id) return;
    this.press = undefined;
    if (this.mode !== 'playing' || this.busy) return;

    const dx = pointer.x - press.x;
    const dy = pointer.y - press.y;
    let target = -1;
    if (Math.max(Math.abs(dx), Math.abs(dy)) > this.layout.cell * 0.2) {
      if (Math.abs(dx) > Math.abs(dy)) {
        target = cellIndex(rowOf(press.index), columnOf(press.index) + (dx > 0 ? 1 : -1));
      } else {
        target = cellIndex(rowOf(press.index) + (dy > 0 ? 1 : -1), columnOf(press.index));
      }
    }

    if (areNeighbors(press.index, target)) void this.attemptSwap(press.index, target);
    else this.chooseTile(press.index);
  }

  private chooseTile(index: number): void {
    if (this.busy || this.mode !== 'playing') return;
    this.clearHint();
    if (this.selected === undefined) {
      this.selected = index;
      this.fx.tap();
    } else if (this.selected === index) {
      this.selected = undefined;
      this.fx.tap();
    } else if (areNeighbors(this.selected, index)) {
      const first = this.selected;
      this.selected = undefined;
      this.drawSelection();
      void this.attemptSwap(first, index);
      return;
    } else {
      this.selected = index;
      this.fx.tap();
    }
    this.drawSelection();
    this.scheduleIdleHint();
  }

  private async attemptSwap(first: number, second: number): Promise<void> {
    if (this.busy || this.mode !== 'playing' || !areNeighbors(first, second)) return;
    this.busy = true;
    this.clearIdleHint();
    this.clearHint();
    this.selected = undefined;
    this.drawSelection();

    const firstView = this.views[first];
    const secondView = this.views[second];
    if (!firstView || !secondView) {
      this.finishTurn();
      return;
    }

    if (!isValidSwap(this.board, first, second)) {
      this.fx.invalid();
      this.tweens.add({
        targets: [firstView.container, secondView.container],
        angle: 10,
        duration: 70,
        yoyo: true,
        repeat: 3,
        onComplete: () => {
          firstView.container.setAngle(0);
          secondView.container.setAngle(0);
        },
      });
      await this.wait(310);
      this.finishTurn();
      return;
    }

    const swapped = swapFruits(this.board, first, second)!;
    const firstTarget = cellCenter(this.layout, second);
    const secondTarget = cellCenter(this.layout, first);
    this.fx.swap();
    this.tweens.add({ targets: firstView.container, ...firstTarget, duration: 180, ease: 'Power2.easeInOut' });
    this.tweens.add({ targets: secondView.container, ...secondTarget, duration: 180, ease: 'Power2.easeInOut' });
    await this.wait(200);
    this.board = swapped;
    this.views[first] = secondView;
    this.views[second] = firstView;

    await this.resolveMatches();
    if (findHints(this.board).length === 0) await this.replaceBoard();
    this.finishTurn();
  }

  private async resolveMatches(): Promise<void> {
    let matches = findMatches(this.board);
    let cascade = 0;
    while (matches.length > 0 && cascade < 12) {
      const clearedFruits = matches.map((index) => this.board[index]!);
      this.progress = collectFruits(this.progress, clearedFruits, this.level);
      this.updateGoalViews();
      this.fx.match(cascade);
      this.burstAt(matches);
      await this.popTiles(matches);
      const collapsed = collapseAndRefill(this.board, matches, Math.random, this.level.fruitCount);
      this.board = collapsed.board;
      await this.applyCollapse(collapsed);
      matches = findMatches(this.board);
      cascade += 1;
    }
    if (matches.length > 0) await this.replaceBoard();
  }

  private async popTiles(matches: readonly number[]): Promise<void> {
    for (const index of matches) {
      const view = this.views[index];
      if (!view) continue;
      this.tweens.add({
        targets: view.container,
        scaleX: 0,
        scaleY: 0,
        alpha: 0,
        angle: index % 2 === 0 ? -18 : 18,
        duration: 220,
        ease: 'Back.easeIn',
      });
    }
    await this.wait(240);
    for (const index of matches) {
      this.views[index]?.container.destroy();
      this.views[index] = undefined;
    }
  }

  private async applyCollapse(collapsed: CollapseResult): Promise<void> {
    const nextViews: (TileView | undefined)[] = Array(CELL_COUNT);
    for (const movement of collapsed.movements) {
      const view = this.views[movement.from];
      if (!view) continue;
      nextViews[movement.to] = view;
      const center = cellCenter(this.layout, movement.to);
      this.tweens.add({
        targets: view.container,
        x: center.x,
        y: center.y,
        duration: 310,
        ease: 'Bounce.easeOut',
      });
    }
    for (const added of collapsed.added) {
      const center = cellCenter(this.layout, added.index);
      const startY = this.layout.frameY - this.layout.cell * (1 + rowOf(added.index) * 0.4);
      const view = this.makeTileView(added.index, added.fruit, startY);
      nextViews[added.index] = view;
      this.tweens.add({
        targets: view.container,
        y: center.y,
        duration: 360,
        delay: rowOf(added.index) * 35,
        ease: 'Bounce.easeOut',
      });
    }
    this.views = nextViews;
    await this.wait(410);
  }

  private burstAt(matches: readonly number[]): void {
    for (const index of matches) {
      const center = cellCenter(this.layout, index);
      for (let particle = 0; particle < 2; particle += 1) {
        const angle = Math.random() * Math.PI * 2;
        const distance = this.layout.cell * (0.45 + Math.random() * 0.35);
        const star = this.add.text(center.x, center.y, '✦', {
          fontFamily: FONT,
          fontSize: `${Math.max(18, this.layout.cell * 0.24)}px`,
          color: particle === 0 ? '#fff3a8' : '#ffffff',
          stroke: '#d99a45',
          strokeThickness: 2,
        }).setOrigin(0.5);
        this.track(star);
        this.tweens.add({
          targets: star,
          x: center.x + Math.cos(angle) * distance,
          y: center.y + Math.sin(angle) * distance,
          alpha: 0,
          scaleX: 0.4,
          scaleY: 0.4,
          duration: 520,
          onComplete: () => star.destroy(),
        });
      }
    }
  }

  private async replaceBoard(): Promise<void> {
    this.clearHint();
    this.selected = undefined;
    this.drawSelection();
    const oldViews = this.views.filter((view): view is TileView => view !== undefined);
    for (const view of oldViews) {
      this.tweens.add({ targets: view.container, scaleX: 0, scaleY: 0, duration: 180 });
    }
    await this.wait(200);
    for (const view of oldViews) view.container.destroy();

    this.board = createBoard(Math.random, this.level.fruitCount);
    this.views = Array(CELL_COUNT);
    this.board.forEach((fruit, index) => {
      const center = cellCenter(this.layout, index);
      const startY = this.layout.frameY - this.layout.cell * (1 + rowOf(index) * 0.35);
      const view = this.makeTileView(index, fruit, startY);
      this.views[index] = view;
      this.tweens.add({
        targets: view.container,
        y: center.y,
        duration: 400,
        delay: rowOf(index) * 45,
        ease: 'Bounce.easeOut',
      });
    });
    this.showMessage('Fresh fruit!');
    await this.wait(540);
  }

  private showMessage(message: string): void {
    const x = this.layout.width / 2;
    const y = this.layout.frameY + this.layout.frameSize / 2;
    const bubble = this.add.graphics();
    bubble.fillStyle(0x59463b, 0.2);
    bubble.fillRoundedRect(x - 112, y - 25, 224, 58, 22);
    bubble.fillStyle(0xfffdf4, 0.97);
    bubble.fillRoundedRect(x - 112, y - 30, 224, 58, 22);
    const label = this.add.text(x, y - 2, message, {
      fontFamily: FONT,
      fontSize: '25px',
      fontStyle: 'bold',
      color: INK,
    }).setOrigin(0.5);
    this.track(bubble);
    this.track(label);
    this.tweens.add({
      targets: [bubble, label],
      alpha: 0,
      delay: 650,
      duration: 250,
      onComplete: () => {
        bubble.destroy();
        label.destroy();
      },
    });
  }

  private finishTurn(): void {
    this.busy = false;
    if (this.mode !== 'playing') return;
    if (isLevelComplete(this.progress, this.level)) {
      this.completeLevel();
      return;
    }
    if (this.layoutPending) {
      this.layoutPending = false;
      this.buildPlaying(false);
      return;
    }
    this.scheduleIdleHint();
  }

  private showHint(): void {
    if (this.mode !== 'playing' || this.busy) return;
    const hints = findHints(this.board);
    if (hints.length === 0) {
      void this.refreshBoard();
      return;
    }
    this.clearIdleHint();
    this.clearHint();
    this.selected = undefined;
    this.drawSelection();
    const hint = hints[Math.floor(Math.random() * hints.length)]!;
    for (const index of [hint.first, hint.second]) {
      const rect = cellRectangle(this.layout, index);
      const ring = this.add.graphics();
      ring.lineStyle(Math.max(5, this.layout.cell * 0.055), 0xffdf78, 1);
      ring.strokeRoundedRect(rect.x + 3, rect.y + 3, rect.size - 6, rect.size - 6, rect.size * 0.18);
      ring.lineStyle(2, 0x9b6a3d, 0.8);
      ring.strokeRoundedRect(rect.x + 7, rect.y + 7, rect.size - 14, rect.size - 14, rect.size * 0.15);
      this.track(ring);
      this.hintRings.push(ring);
      this.tweens.add({ targets: ring, alpha: 0.25, duration: 420, yoyo: true, repeat: -1 });
    }
    this.fx.hint();
    this.hintTimer = this.time.delayedCall(2800, () => this.clearHint());
    this.scheduleIdleHint();
  }

  private async refreshBoard(): Promise<void> {
    if (this.busy || this.mode !== 'playing') return;
    this.busy = true;
    this.clearIdleHint();
    await this.replaceBoard();
    this.finishTurn();
  }

  private drawSelection(): void {
    this.selectionRing?.destroy();
    this.selectionRing = undefined;
    if (this.selected === undefined) return;
    const rect = cellRectangle(this.layout, this.selected);
    const ring = this.add.graphics();
    ring.lineStyle(Math.max(7, this.layout.cell * 0.07), 0x8a6847, 0.45);
    ring.strokeRoundedRect(rect.x + 2, rect.y + 2, rect.size - 4, rect.size - 4, rect.size * 0.18);
    ring.lineStyle(Math.max(4, this.layout.cell * 0.04), 0xfff3a8, 1);
    ring.strokeRoundedRect(rect.x + 5, rect.y + 5, rect.size - 10, rect.size - 10, rect.size * 0.16);
    this.track(ring);
    this.selectionRing = ring;
  }

  private clearHint(): void {
    this.hintTimer?.remove();
    this.hintTimer = undefined;
    if (this.hintRings.length > 0) this.tweens.killTweensOf(this.hintRings);
    for (const ring of this.hintRings) ring.destroy();
    this.hintRings = [];
  }

  private scheduleIdleHint(): void {
    this.clearIdleHint();
    if (this.mode !== 'playing' || this.busy) return;
    this.idleTimer = this.time.delayedCall(9000, () => this.showHint());
  }

  private clearIdleHint(): void {
    this.idleTimer?.remove();
    this.idleTimer = undefined;
  }

  private completeLevel(): void {
    const completed = [...new Set([...this.save.completed, this.levelIndex])].sort((a, b) => a - b);
    this.save = { ...this.save, completed };
    this.persist();
    this.mode = 'complete';
    this.busy = false;
    this.layoutPending = false;
    this.clearIdleHint();
    this.clearHint();
    this.fx.win();
    this.buildComplete(true);
  }

  private buildComplete(celebrate: boolean): void {
    this.beginRoot();
    this.drawBackground();
    this.drawBoardFrame();
    this.views = Array(CELL_COUNT);
    this.board.forEach((fruit, index) => {
      this.views[index] = this.makeTileView(index, fruit);
    });
    this.drawGoalPanel();
    this.updateGoalViews();

    const { width, height } = this.layout;
    const shade = this.add.rectangle(width / 2, height / 2, width, height, 0x49374f, 0.5);
    this.track(shade);
    if (celebrate) this.makeConfetti();

    const panelWidth = Math.min(500, width - 32);
    const panelHeight = Math.min(390, height - 40);
    const centerX = width / 2;
    const centerY = height / 2;
    const panel = this.add.graphics();
    panel.fillStyle(0x59463b, 0.25);
    panel.fillRoundedRect(centerX - panelWidth / 2 + 7, centerY - panelHeight / 2 + 9, panelWidth, panelHeight, 30);
    panel.fillStyle(0xfff9e9, 1);
    panel.fillRoundedRect(centerX - panelWidth / 2, centerY - panelHeight / 2, panelWidth, panelHeight, 30);
    panel.lineStyle(5, 0xd99a55, 1);
    panel.strokeRoundedRect(centerX - panelWidth / 2, centerY - panelHeight / 2, panelWidth, panelHeight, 30);
    this.track(panel);

    const title = this.add.text(centerX, centerY - panelHeight * 0.32, 'Basket full!', {
      fontFamily: FONT,
      fontSize: `${Math.max(32, Math.min(46, panelWidth / 10))}px`,
      fontStyle: 'bold',
      color: '#d77c4f',
    }).setOrigin(0.5);
    this.track(title);

    for (let index = 0; index < 3; index += 1) {
      const star = this.add.text(centerX + (index - 1) * 72, centerY - panelHeight * 0.12, '⭐', {
        fontSize: '52px',
      }).setOrigin(0.5);
      this.track(star);
      if (celebrate) {
        star.setScale(0);
        this.tweens.add({
          targets: star,
          scaleX: 1,
          scaleY: 1,
          delay: 120 + index * 130,
          duration: 360,
          ease: 'Back.easeOut',
        });
      }
    }

    const goalSpacing = Math.min(82, panelWidth / (this.level.goals.length + 1));
    this.level.goals.forEach((goal, index) => {
      const offset = (index - (this.level.goals.length - 1) / 2) * goalSpacing;
      const image = this.add.image(centerX + offset, centerY + panelHeight * 0.08, fruitTexture(goal.fruit));
      image.setDisplaySize(64, 64);
      this.track(image);
    });

    const buttonY = centerY + panelHeight * 0.32;
    this.createButton(centerX - 93, buttonY, 64, 64, '↻', () => {
      this.startLevel(this.levelIndex);
    }, { fontSize: 34 });
    const last = this.levelIndex === LEVELS.length - 1;
    this.createButton(centerX + 40, buttonY, 170, 64, last ? '🏠  Menu' : '➜  Next', () => {
      if (last) this.showMenu();
      else this.startLevel(this.levelIndex + 1);
    }, { fontSize: 25, fill: 0xf2bd4f });
  }

  private makeConfetti(): void {
    const colors = [0xef6a5b, 0xf7d54a, 0x72ad62, 0xa876c7, 0xf5a13d, 0xffffff];
    for (let index = 0; index < 38; index += 1) {
      const bit = this.add.rectangle(
        Math.random() * this.layout.width,
        -20 - Math.random() * 80,
        8 + Math.random() * 7,
        12 + Math.random() * 8,
        colors[index % colors.length]!,
      );
      this.track(bit);
      this.tweens.add({
        targets: bit,
        y: this.layout.height + 30,
        x: bit.x + Math.random() * 160 - 80,
        angle: Math.random() * 720 - 360,
        duration: 1500 + Math.random() * 1200,
        delay: Math.random() * 350,
        onComplete: () => bit.destroy(),
      });
    }
  }

  private wait(milliseconds: number): Promise<void> {
    return new Promise((resolve) => {
      this.time.delayedCall(milliseconds, () => resolve());
    });
  }

  private handleResize(): void {
    if (this.busy) {
      this.layoutPending = true;
      return;
    }
    if (this.mode === 'menu') this.showMenu();
    else if (this.mode === 'playing') this.buildPlaying(false);
    else this.buildComplete(false);
  }

  private handleKeyDown(event: KeyboardEvent): void {
    const key = event.key.toLowerCase();
    if (key === 'm') {
      this.toggleSound();
      event.preventDefault();
      return;
    }
    if (this.mode === 'menu' && (key === 'enter' || key === ' ')) {
      this.startLevel(firstIncompleteLevel(this.save.completed));
      event.preventDefault();
    } else if (this.mode === 'playing' && key === 'h') {
      this.showHint();
      event.preventDefault();
    } else if (this.mode === 'playing' && key === 'r') {
      this.startLevel(this.levelIndex);
      event.preventDefault();
    } else if (key === 'escape') {
      this.showMenu();
      event.preventDefault();
    }
  }

  private shutdown(): void {
    this.scale.off(Phaser.Scale.Events.RESIZE, this.handleResize, this);
    this.input.off('pointerdown', this.handlePointerDown, this);
    this.input.off('pointerup', this.handlePointerUp, this);
    this.input.keyboard?.off('keydown', this.handleKeyDown, this);
    this.clearIdleHint();
    this.clearHint();
    this.fx.dispose();
  }
}
