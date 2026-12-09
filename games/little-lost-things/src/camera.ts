export const pictureWidth = 1536;
export const pictureHeight = 1024;

export interface Point { x: number; y: number }

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));
const midpoint = (a: Point, b: Point) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const pictureCenter = { x: pictureWidth / 2, y: pictureHeight / 2 };

export function createCamera(
  stage: HTMLElement,
  picture: SVGSVGElement,
  tap: (point: Point, scale: number) => void,
) {
  let width = 0, height = 0, scale = 1;
  let left = 0, top = 0;
  let minZoom = 1, startZoom = 1, maxZoom = 1;
  const pointers = new Map<number, Point>();
  let start: Point | undefined;

  const center = () => ({ x: width / 2, y: height / 2 });
  const scenePoint = (point: Point) => ({ x: left + point.x / scale, y: top + point.y / scale });

  function draw() {
    const viewWidth = width / scale, viewHeight = height / scale;
    left = viewWidth >= pictureWidth ? (pictureWidth - viewWidth) / 2 : clamp(left, 0, pictureWidth - viewWidth);
    top = viewHeight >= pictureHeight ? (pictureHeight - viewHeight) / 2 : clamp(top, 0, pictureHeight - viewHeight);
    picture.setAttribute('viewBox', `${left} ${top} ${viewWidth} ${viewHeight}`);
  }

  function place(world: Point, screen: Point, zoom: number) {
    scale = clamp(zoom, minZoom, maxZoom);
    left = world.x - screen.x / scale;
    top = world.y - screen.y / scale;
    draw();
  }

  function overview() {
    place(pictureCenter, center(), minZoom);
  }

  function zoomBy(factor: number, screen = center()) {
    place(scenePoint(screen), screen, scale * factor);
  }

  function pan(dx: number, dy: number) {
    left -= dx / scale;
    top -= dy / scale;
    draw();
  }

  function clearPointers() {
    const ids = [...pointers.keys()];
    pointers.clear();
    start = undefined;
    stage.classList.remove('dragging');
    for (const id of ids) {
      if (stage.hasPointerCapture(id)) stage.releasePointerCapture(id);
    }
  }

  function resize(restart = false) {
    if (!stage.clientWidth || !stage.clientHeight) return;
    if (!restart && width === stage.clientWidth && height === stage.clientHeight) return;
    clearPointers();
    const world = scenePoint(center()), relativeZoom = scale / minZoom;
    width = stage.clientWidth;
    height = stage.clientHeight;
    const cover = Math.max(width / pictureWidth, height / pictureHeight);
    minZoom = Math.min(width / pictureWidth, height / pictureHeight);
    startZoom = Math.max(cover, minZoom * 1.65);
    maxZoom = Math.max(cover * 2.2, minZoom * 4);
    place(restart ? pictureCenter : world, center(), restart ? startZoom : minZoom * relativeZoom);
  }

  function reveal(point: Point, margin: number) {
    if (point.x - margin < left || point.x + margin > left + width / scale ||
        point.y - margin < top || point.y + margin > top + height / scale) {
      place(point, center(), Math.min(startZoom, scale));
    }
  }

  function local(ev: MouseEvent) {
    const rect = stage.getBoundingClientRect();
    return { x: ev.clientX - rect.left, y: ev.clientY - rect.top };
  }

  stage.addEventListener('pointerdown', (ev) => {
    if (ev.button !== 0 || pointers.size >= 2) return;
    const point = local(ev);
    start = pointers.size === 0 ? point : undefined;
    pointers.set(ev.pointerId, point);
    stage.setPointerCapture(ev.pointerId);
    if (!start) stage.classList.add('dragging');
  });

  stage.addEventListener('pointermove', (ev) => {
    const previous = pointers.get(ev.pointerId);
    if (!previous) return;
    const point = local(ev);
    pointers.set(ev.pointerId, point);

    if (pointers.size === 2) {
      const other = [...pointers].find(([id]) => id !== ev.pointerId)![1];
      const factor = distance(point, other) / Math.max(1, distance(previous, other));
      place(scenePoint(midpoint(previous, other)), midpoint(point, other), scale * factor);
    } else {
      if (start && distance(point, start) < 8) return;
      const from = start ?? previous;
      start = undefined;
      stage.classList.add('dragging');
      pan(point.x - from.x, point.y - from.y);
    }
  });

  function release(ev: PointerEvent) {
    if (!pointers.delete(ev.pointerId)) return;
    const point = local(ev);
    const isTap = ev.type === 'pointerup' && start && distance(point, start) < 8;
    start = undefined;
    if (!pointers.size) stage.classList.remove('dragging');
    if (isTap) tap(scenePoint(point), scale);
  }

  stage.addEventListener('pointerup', release);
  stage.addEventListener('pointercancel', release);
  stage.addEventListener('lostpointercapture', release);
  stage.addEventListener('wheel', (ev) => {
    ev.preventDefault();
    const units = ev.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : ev.deltaMode === WheelEvent.DOM_DELTA_PAGE ? height : 1;
    zoomBy(Math.exp(clamp(-ev.deltaY * units * .002, -.7, .7)), local(ev));
  }, { passive: false });

  stage.addEventListener('keydown', (ev) => {
    switch (ev.key) {
      case 'ArrowLeft': pan(75, 0); break;
      case 'ArrowRight': pan(-75, 0); break;
      case 'ArrowUp': pan(0, 75); break;
      case 'ArrowDown': pan(0, -75); break;
      case '+': case '=': zoomBy(1.3); break;
      case '-': zoomBy(1 / 1.3); break;
      case 'Home': overview(); break;
      default: return;
    }
    ev.preventDefault();
  });

  new ResizeObserver(() => resize()).observe(stage);
  return { reset: () => resize(true), clearPointers, reveal, overview, zoomBy };
}
