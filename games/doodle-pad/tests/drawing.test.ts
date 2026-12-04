import { describe, expect, it } from 'vitest';
import { DrawingHistory, exportFrame, pictureBounds, readDrawing, type Stroke } from '../src/drawing';
import { HOME_VIEW, fitView, moveView, readView, screenToWorld, type Size } from '../src/viewport';

const line: Stroke = {
  kind: 'stroke', tool: 'brush', color: '#53316e', size: 18, mirror: false, points: [[10, 11], [88, 52]],
};

describe('Doodle Pad pictures', () => {
  it('can undo and redo a new page after reopening the saved draft', () => {
    const history = new DrawingHistory();
    history.add(line);
    history.add({ kind: 'clear' });
    const reopened = new DrawingHistory(readDrawing(JSON.stringify(history.marks)));
    expect(reopened.hasDrawing).toBe(false);
    expect(reopened.visibleMarks()).toEqual([]);
    expect(reopened.undo()).toBe(true);
    expect(reopened.visibleMarks()).toEqual([line]);
    expect(reopened.redo()).toBe(true);
    expect(reopened.visibleMarks()).toEqual([]);
  });

  it('drops redo when a new mark replaces an undone mark', () => {
    const history = new DrawingHistory([line]);
    expect(history.undo()).toBe(true);
    history.add({ kind: 'stamp', sticker: 4, size: 190, point: [100, 100], mirror: true });
    expect(history.redo()).toBe(false);
    expect(history.marks).toHaveLength(1);
  });

  it('skips damaged draft entries and tolerates missing or invalid storage', () => {
    expect(readDrawing(null)).toEqual([]);
    expect(readDrawing('[broken')).toEqual([]);
    expect(readDrawing(JSON.stringify([line, { ...line, points: [[null, 0]] }, null]))).toEqual([line]);
  });

  it('keeps negative coordinates and fits both old and off-screen marks', () => {
    const far: Stroke = { ...line, points: [[-20000, 50]], mirror: true, mirrorX: -5000 };
    const marks = readDrawing(JSON.stringify([line, far, { ...line, points: [[-90000, -100]], tool: 'erase' }]));
    expect(marks).toHaveLength(3);
    const bounds = pictureBounds(marks)!;
    expect(bounds).toEqual({ left: -20009, right: 10009, top: 2, bottom: 61 });
    const size = { width: 720, height: 500 };
    expect(fitView(bounds, size).center[0]).toBe(-5000);
    const png = exportFrame(bounds);
    expect(png.left).toBeLessThan(bounds.left);
    expect(png.right).toBeGreaterThan(bounds.right);
    expect(png.width).toBe(4096);
  });

  it('preserves the world point under a moving pinch and restores its view', () => {
    const size: Size = { width: 720, height: 500 };
    const from = [105, 235] as const;
    const to = [155, 221] as const;
    const moved = moveView(HOME_VIEW, size, from, to, 2);
    expect(screenToWorld(to, moved, size)).toEqual(screenToWorld(from, HOME_VIEW, size));
    expect(readView(JSON.stringify(moved))).toEqual(moved);
  });
});
