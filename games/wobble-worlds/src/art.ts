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
const ink = "#281935",
  cream = "#fff6d8",
  pink = "#ff7383",
  gold = "#ffbc23",
  leaf = "#92dc39",
  red = "#ff433f";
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
export function pet(p: T.Object3D, w: number, c: string) {
  ball(p, c, 0, 0, 0, 0.91, 0.81, 0.72);
  ball(p, cream, 0, -0.28, 0.49, 0.65, 0.49, 0.3);
  for (const i of [-1, 1]) {
    ball(p, c, i * 0.59, -0.62, 0.28, 0.36, 0.21, 0.4);
    ball(p, c, i * 0.83, -0.18, 0.06, 0.2, 0.34, 0.26).rotation.z = i * 0.65;
    const y = w === 1 ? 0.7 : 0.45;
    ball(p, c, i * 0.37, y, 0.29, 0.4);
    ball(p, "white", i * 0.37, y, 0.49, 0.305);
    ball(p, ink, i * 0.34, y, 0.71, 0.18, 0.21, 0.11);
    ball(p, "white", i * 0.34 - 0.055, y + 0.075, 0.81, 0.054);
    ball(p, pink, i * 0.62, 0.11, 0.52, 0.15, 0.085, 0.09);
    if (w !== 1)
      ball(p, gold, i * 0.61, 0.77, -0.08, 0.16, 0.4, 0.15).rotation.z =
        -i * 0.43;
    if (w === 0) {
      ball(p, "#873fbe", i * 0.98, 0.25, -0.36, 0.41, 0.61, 0.12).rotation.z =
        -i * 0.74;
      ball(p, "#f596ea", i * 1.04, 0.26, -0.25, 0.25, 0.4, 0.06).rotation.z =
        -i * 0.74;
      ball(p, c, i * 0.17, 0.1, 0.79, 0.27, 0.19, 0.19);
      ball(p, ink, i * 0.17, 0.15, 0.96, 0.04);
    }
  }
  if (w !== 0) ball(p, ink, 0, 0.095, 0.747, 0.16, 0.083, 0.05);
}
export function tower(p: T.Group) {
  ball(p, "#ffa95b", 0, 0, 0, 0.76, 1, 0.62, true);
  for (const i of [-1, 0, 1])
    ball(p, cream, i * 0.62, 1, 0, 0.24, 0.31, 0.69, true);
  ball(p, cream, 0, 0.68, 0, 0.88, 0.18, 0.69, true);
  ball(p, "#894658", 0, 1.56, 0, 0.053, 0.54, 0.055);
  ball(p, red, 0.34, 1.86, 0, 0.34, 0.22, 0.07, true);
}
export function rocket(p: T.Group) {
  for (const i of [-1, 1])
    ball(p, red, i * 0.63, -0.52, 0, 0.24, 0.57, 0.32).rotation.z = i * 0.38;
  ball(p, red, 0, 0.71, 0, 0.59, 0.97, 0.56);
  ball(p, cream, 0, 0, 0, 0.69, 1.09, 0.68);
  ball(p, "#393468", 0, 0.12, 0.58, 0.47, 0.47, 0.16);
  ball(p, gold, 0, -0.94, 0, 0.49, 0.18, 0.49);
}
export const terrain = ["#98dc49", "#20dacc", "#ffcc65", "#b197ef"];
export function island(p: T.Group, w: number) {
  const land = group(p);
  land.rotation.x = 0.39;
  ball(land, w === 3 ? "#7054ae" : "#bc6545", 0, -0.49, 0, 2.44, 0.95, 1.94);
  ball(land, terrain[w]!, 0, 0, 0, 2.57, 0.57, 2);
  for (let i = 0; i < 13; i++) {
    const x = Math.cos(i * 2.4) * 2,
      z = Math.sin(i * 2.4) * 1.48;
    ball(
      land,
      w === 3 ? "#9068d7" : w === 1 ? leaf : i % 2 ? cream : gold,
      x,
      0.36,
      z,
      0.16 + (i % 3) * 0.065,
      0.12,
      0.22,
    );
  }
  for (const i of [-1, 1]) {
    const tree = group(land, i * 1.79, 0.32, -0.51);
    if (w === 3) {
      ball(tree, "#daafff", 0, 0, 0, 0.46, 0.54, 0.4);
      continue;
    }
    ball(tree, "#ab5937", 0, 0.46, 0, 0.11, 0.62, 0.11);
    for (let k = -1; k <= 1; k++)
      ball(
        tree,
        w === 1 ? pink : k ? "#28ad60" : leaf,
        k * 0.25,
        1 - Math.abs(k) * 0.23,
        0,
        0.26,
        0.56,
        0.28,
      ).rotation.z = -k * 0.78;
  }
}
