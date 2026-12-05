import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import type { FriendId, ItemKind } from './rules';

const gradient = (() => {
  const t = new THREE.DataTexture(new Uint8Array([90, 175, 255]), 3, 1, THREE.RedFormat);
  t.minFilter = THREE.NearestFilter;
  t.magFilter = THREE.NearestFilter;
  t.needsUpdate = true;
  return t;
})();

const toonCache = new Map<number, THREE.MeshToonMaterial>();
export function toon(color: number, vertexColors = false): THREE.MeshToonMaterial {
  const key = vertexColors ? color + 0x1000000 : color;
  let m = toonCache.get(key);
  if (!m) {
    m = new THREE.MeshToonMaterial({ color, gradientMap: gradient, vertexColors });
    toonCache.set(key, m);
  }
  return m;
}
const white = new THREE.MeshToonMaterial({ color: 0xffffff, gradientMap: gradient });
export const toonWhite = () => white;

// Inverted-hull outline: pushes back faces out along normals.
const outlineMat = new THREE.MeshBasicMaterial({ color: 0x2a1d1a, side: THREE.BackSide });
outlineMat.onBeforeCompile = (shader) => {
  shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position + normal * 0.035;');
};

const library = new Map<string, THREE.Object3D>();
const shared = new WeakSet<THREE.BufferGeometry>();
export const isModelGeometry = (geometry: THREE.BufferGeometry) => shared.has(geometry);

function named(root: THREE.Object3D, name: string): THREE.Object3D {
  const node = root.getObjectByName(name);
  if (!node) throw new Error(`Missing Ant Express model node: ${name}`);
  return node;
}

function instance(name: string): THREE.Group {
  const source = library.get(name);
  if (!source) throw new Error(`Missing Ant Express model: ${name}`);
  return new THREE.Group().copy(source, true);
}

export async function loadModels(): Promise<void> {
  const { scene } = await new GLTFLoader().loadAsync(new URL('../assets/ant-express.glb', import.meta.url).href);
  for (const root of scene.children) {
    library.set(root.name, root);
    if (root.name in scenery) {
      const id = root.name as DecorId;
      const kind = scenery[id];
      DECOR[id] = { ...kind, parts: kind.parts.map(part => ({
        colors: part.colors,
        geo: (named(root, id + '_' + part.name) as THREE.Mesh).geometry,
      })) };
      continue;
    }
    const surfaces: THREE.Mesh[] = [];
    root.traverse(node => { if (node instanceof THREE.Mesh) surfaces.push(node); });
    for (const mesh of surfaces) {
      const base = (mesh.material as THREE.MeshStandardMaterial).color.getHex();
      mesh.material = toon(base, mesh.geometry.hasAttribute('color'));
      shared.add(mesh.geometry);
      mesh.add(new THREE.Mesh(mesh.geometry, outlineMat));
    }
  }
}

export function makeAnt(facing: 1 | -1 = -1, body = 0x784735): THREE.Group {
  const ant = instance('ant');
  (named(ant, 'ant_chitin') as THREE.Mesh).material = toon(body);
  ant.rotation.y = facing === -1 ? Math.PI : 0;
  return ant;
}

export interface Cart { group: THREE.Group; body: THREE.Group; wheels: THREE.Object3D[]; seats: THREE.Vector3[]; pile: THREE.Object3D[] }
export function makeCart(): Cart {
  const group = new THREE.Group();
  const body = instance('cart');
  group.add(body);
  const wheels = ['wheel_fl', 'wheel_fr', 'wheel_rl', 'wheel_rr'].map(name => named(body, name));
  const driver = makeAnt(-1);
  driver.scale.setScalar(0.85);
  named(body, 'driver').add(driver);
  const seats = [0, 1, 2].map(i => named(body, 'seat_' + i).position.clone());
  const cargo = named(body, 'pile');
  const pile: THREE.Object3D[] = [];
  for (let i = 0; i < 12; i++) {
    const c = makePickup(i % 5 === 4 ? 'berry' : 'crumb');
    const a = i * 2.4;
    c.position.set(Math.cos(a) * 0.26 * (1 - i / 16), Math.floor(i / 5) * 0.13, Math.sin(a) * 0.16);
    c.scale.setScalar(0.4);
    c.visible = false;
    cargo.add(c);
    pile.push(c);
  }
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(1.4, 24), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.18, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.scale.set(0.85, 1.4, 1);
  shadow.position.y = 0.06;
  group.add(shadow);
  return { group, body, wheels, seats, pile };
}

export function makePickup(kind: ItemKind): THREE.Group {
  return instance(kind === 'crumb' || kind === 'berry' ? kind : 'sugar');
}

export function makeObstacle(kind: ItemKind): THREE.Group {
  if (kind === 'pebble' || kind === 'twig' || kind === 'acorn') return instance(kind);
  const g = new THREE.Group();
  if (kind === 'puddle') {
    const p = new THREE.Mesh(new THREE.CircleGeometry(1.4, 24), new THREE.MeshBasicMaterial({ color: 0x7cc7ee, transparent: true, opacity: 0.85, polygonOffset: true, polygonOffsetFactor: -2 }));
    p.rotation.x = -Math.PI / 2;
    p.scale.set(1, 0.7, 1);
    p.position.y = 0.06;
    g.add(p);
  }
  return g;
}

const signTextures = new Map<string, THREE.CanvasTexture>();
function signTexture(text: string): THREE.CanvasTexture {
  let t = signTextures.get(text);
  if (!t) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 160;
    const x = c.getContext('2d') as CanvasRenderingContext2D;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.font = '110px system-ui, "Noto Color Emoji", sans-serif';
    x.fillText(text, 128, 88);
    t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    signTextures.set(text, t);
  }
  return t;
}
/** Fork signpost: left sign points to the left place, right sign to the right. */
export function makeSignpost(left: string, right: string): THREE.Group {
  const g = instance('signpost');
  g.scale.setScalar(1.7);
  for (const [name, emoji] of [['board_left', left], ['board_right', right]] as const) {
    const board = named(g, name);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.06), new THREE.MeshBasicMaterial({ map: signTexture(emoji), transparent: true }));
    face.position.z = 0.15;
    board.add(face);
  }
  return g;
}

const wings = new WeakMap<THREE.Object3D, [THREE.Object3D, THREE.Object3D]>();

export function flapWings(friend: THREE.Object3D, time: number): void {
  const pair = wings.get(friend);
  if (pair) {
    const angle = Math.sin(time * 22) * 0.38;
    pair[0].rotation.z = angle;
    pair[1].rotation.z = -angle;
  }
}

export function makeFriend(id: FriendId): THREE.Group {
  const friend = instance(id);
  if (id === 'bee') {
    const left = named(friend, 'wing');
    const right = named(friend, 'wing_right');
    right.name = 'wing';
    wings.set(friend, [left, right]);
  }
  return friend;
}

export function makeAnthill(): THREE.Group {
  return instance('anthill');
}

/** Picnic blanket with a giant apple and basket where every trip starts. */
export function makePicnic(): THREE.Group {
  const g = new THREE.Group();
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d') as CanvasRenderingContext2D;
  x.fillStyle = '#fff6ec';
  x.fillRect(0, 0, 256, 256);
  x.fillStyle = '#e8545c';
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2 === 0) x.fillRect(i * 32, j * 32, 32, 32);
  x.globalAlpha = 0.45;
  for (let i = 0; i < 8; i++) { x.fillRect(i * 32, 0, 32, 256); x.fillRect(0, i * 32, 256, 32); }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  const blanket = new THREE.Mesh(new THREE.PlaneGeometry(36, 36), new THREE.MeshBasicMaterial({ map: tex, polygonOffset: true, polygonOffsetFactor: -1 }));
  blanket.rotation.x = -Math.PI / 2;
  blanket.rotation.z = 0.08;
  blanket.position.set(0, 0.05, 14);
  g.add(blanket);
  const apple = instance('apple');
  apple.position.set(-10, 0, 8);
  const basket = instance('basket');
  basket.position.set(11, 0, 10);
  basket.rotation.y = -0.3;
  const biscuit = instance('biscuit');
  biscuit.position.set(7, 0, 21);
  g.add(apple, basket, biscuit);
  return g;
}

// ---- Scenery: instanced, each kind made of parts that share one transform ----

export interface DecorPart { geo: THREE.BufferGeometry; colors: number[] }
export interface DecorKind { parts: DecorPart[]; scale: [number, number]; tilt?: number; near?: number; far?: number }

const GREENS = [0x5fb74a, 0x6fc653, 0x4fa63f, 0x86d35e];

const scenery = {
  grass: { parts: [{ name: 'blades', colors: GREENS }], scale: [0.7, 1.4], tilt: 0.15 },
  clover: { parts: [{ name: 'stem', colors: [0x4fa63f] }, { name: 'leaves', colors: [0x5fbf4c, 0x6ccb57] }], scale: [0.8, 1.4] },
  daisy: { parts: [{ name: 'stem', colors: [0x4fa63f] }, { name: 'petals', colors: [0xffffff, 0xfff3f8] }, { name: 'heart', colors: [0xffc52e] }], scale: [0.8, 1.3] },
  dandelion: { parts: [{ name: 'stem', colors: [0x5aa848] }, { name: 'puff', colors: [0xffffff, 0xf6f6ee] }], scale: [0.8, 1.2] },
  tulip: { parts: [{ name: 'stem', colors: [0x4fa63f] }, { name: 'head', colors: [0xff5c8a, 0xff8f3a, 0xffd23f, 0xc26bff, 0xff4b4b] }], scale: [0.8, 1.3] },
  sunflower: { parts: [{ name: 'stem', colors: [0x4f9e3a] }, { name: 'petals', colors: [0xffc62e] }, { name: 'heart', colors: [0x6b4428] }], scale: [0.9, 1.2] },
  carrot: { parts: [{ name: 'root', colors: [0xff8a2a] }, { name: 'tops', colors: [0x5cbf3f] }], scale: [0.9, 1.4] },
  lettuce: { parts: [{ name: 'leaves', colors: [0x8fdc5a, 0x76cc4b] }], scale: [1, 1.6] },
  pumpkin: { parts: [{ name: 'fruit', colors: [0xff9a2e, 0xffae3e] }, { name: 'stem', colors: [0x5a8a2e] }], scale: [1.2, 2.2] },
  reed: { parts: [{ name: 'stem', colors: [0x6ba64a] }, { name: 'head', colors: [0x8a5530] }], scale: [0.8, 1.2] },
  pool: { parts: [{ name: 'water', colors: [0x6fc4ea, 0x7fd0f0] }, { name: 'pads', colors: [0x5cb84a] }], scale: [0.8, 1.5], near: 6 },
  bush: { parts: [{ name: 'leaves', colors: [0x3f8a43, 0x4a9a4c, 0x377d3c] }], scale: [1, 2], near: 4 },
  fern: { parts: [{ name: 'leaves', colors: [0x4f9e4a, 0x5aac50] }], scale: [0.8, 1.4] },
  mushroom: { parts: [{ name: 'stem', colors: [0xfff1dc] }, { name: 'cap', colors: [0xe8434b, 0xff8a3d, 0xc65fd6] }], scale: [0.8, 1.8] },
  stone: { parts: [{ name: 'rock', colors: [0xa4a8b0, 0x969aa3] }], scale: [0.6, 1.6] },
} satisfies Record<string, Omit<DecorKind, 'parts'> & { parts: { name: string; colors: number[] }[] }>;
export type DecorId = keyof typeof scenery;
export const DECOR = {} as Record<DecorId, DecorKind>;
