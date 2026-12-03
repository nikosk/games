import { describe, expect, it } from 'vitest';
import { DrawingHistory, PAPER_HEIGHT, PAPER_WIDTH, paperPoint, readDrawing, type Stroke } from '../src/drawing';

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
    expect(readDrawing(JSON.stringify([line, { ...line, points: [[-1, 0]] }, null]))).toEqual([line]);
  });

  it('maps tablet coordinates into the fixed-size picture after resizing', () => {
    const bounds = { left: 80, top: 50, width: 720, height: 500 } as DOMRectReadOnly;
    expect(paperPoint(440, 300, bounds)).toEqual([PAPER_WIDTH / 2, PAPER_HEIGHT / 2]);
    expect(paperPoint(815, 20, bounds)).toEqual([PAPER_WIDTH, 0]);
  });
});
