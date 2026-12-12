import * as T from "three";

export function group(p: T.Object3D, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  p.add(g);
  g.position.set(x, y, z);
  return g;
}
const ink = "#361847";
const labels = new Map<number, T.SpriteMaterial>();
export function digit(p: T.Object3D, n: number, y = 0) {
  if (!labels.has(n)) {
    const c = document.createElement("canvas");
    c.width = c.height = 160;
    const a = c.getContext("2d")!;
    a.font = "1000 116px sans-serif";
    a.textAlign = "center";
    a.lineJoin = "round";
    a.lineWidth = 17;
    a.strokeStyle = ink;
    a.strokeText(String(n), 80, 122);
    a.fillStyle = "white";
    a.fillText(String(n), 80, 122);
    const map = new T.CanvasTexture(c);
    map.colorSpace = T.SRGBColorSpace;
    labels.set(n, new T.SpriteMaterial({ map, depthTest: false }));
  }
  const s = new T.Sprite(labels.get(n));
  s.position.y = y;
  s.scale.setScalar(1.1);
  s.renderOrder = 5;
  p.add(s);
}
const shade = document.createElement("canvas");
shade.width = shade.height = 128;
const ctx = shade.getContext("2d")!;
const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
gradient.addColorStop(0, "#1d1036ad");
gradient.addColorStop(0.58, "#29132e66");
gradient.addColorStop(1, "#29132e00");
ctx.fillStyle = gradient;
ctx.fillRect(0, 0, 128, 128);
export const shadow = new T.SpriteMaterial({
  map: new T.CanvasTexture(shade),
  depthWrite: false,
});
