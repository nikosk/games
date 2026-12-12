import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
const sphere = new T.SphereGeometry(1, 20, 14),
  box = new RoundedBoxGeometry(2, 2, 2, 2, 0.4);
const mats = new Map<string, T.MeshStandardMaterial>();
export function group(p: T.Object3D, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  p.add(g);
  g.position.set(x, y, z);
  return g;
}
export function ball(
  p: T.Object3D,
  c: string,
  x: number,
  y: number,
  z: number,
  r: number,
  h = r,
  d = r,
  cube = false,
) {
  if (!mats.has(c))
    mats.set(c, new T.MeshStandardMaterial({ color: c, roughness: 0.82 }));
  const o = new T.Mesh(cube ? box : sphere, mats.get(c));
  o.position.set(x, y, z);
  o.scale.set(r, h, d);
  p.add(o);
  return o;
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
import sheet from "./assets/cast.webp";
const atlas = new T.TextureLoader().load(sheet, () => {
  for (const material of materials.values()) material.map!.needsUpdate = true;
});
atlas.colorSpace = T.SRGBColorSpace;
// Pixel bounds of the nine cutouts in the 1254px atlas.
const bounds = {
  dragon: [10, 8, 450, 370],
  frog: [459, 30, 800, 384],
  orange: [818, 7, 1235, 383],
  tower: [65, 396, 406, 798],
  flame: [465, 405, 785, 788],
  rocket: [854, 406, 1202, 797],
  fuel: [87, 824, 352, 1217],
  pink: [406, 823, 801, 1209],
  blue: [806, 820, 1249, 1215],
} as const;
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
const plane = new T.PlaneGeometry();
const materials = new Map<string, T.MeshBasicMaterial>();
export function toy(p: T.Group, key: keyof typeof bounds, height: number) {
  const [x, y, r, b] = bounds[key];
  const width = (height * (r - x)) / (b - y);
  if (!materials.has(key)) {
    const map = atlas.clone();
    map.repeat.set((r - x) / 1254, (b - y) / 1254);
    map.offset.set(x / 1254, 1 - b / 1254);
    map.generateMipmaps = false;
    map.minFilter = T.LinearFilter;
    materials.set(
      key,
      new T.MeshBasicMaterial({ map, transparent: true, alphaTest: 0.06 }),
    );
  }
  const base = new T.Sprite(shadow);
  base.scale.set(width * 1.22, height * 0.24, 1);
  base.position.set(0.04, -height * 0.45, -0.1);
  base.name = "shadow";
  p.add(base);
  const mesh = new T.Mesh(plane, materials.get(key));
  mesh.scale.set(width, height, 1);
  p.add(mesh);
}
