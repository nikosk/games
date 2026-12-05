// Turns branches of the trip into roads, ground, scenery and item meshes.
import * as THREE from 'three';
import { flapWings, isModelGeometry, DECOR, type DecorId, type DecorKind, makeAnthill, makeFriend, makeObstacle, makePickup, makeSignpost, toonWhite } from './models';
import { type Branch, type Course, type Item, type Rand, FOOD_VALUE, ROAD_HALF, ZONES, type ZoneId, baseX, branchCenter, height, itemU } from './rules';

const MIX: Record<ZoneId, [DecorId, number][]> = {
  lawn: [['grass', 1.1], ['clover', 0.25], ['daisy', 0.1], ['dandelion', 0.07], ['stone', 0.03]],
  flowers: [['grass', 0.6], ['tulip', 0.4], ['daisy', 0.18], ['sunflower', 0.06], ['clover', 0.1]],
  veggies: [['grass', 0.35], ['carrot', 0.3], ['lettuce', 0.14], ['pumpkin', 0.04], ['stone', 0.04]],
  pond: [['grass', 0.5], ['reed', 0.35], ['pool', 0.035], ['stone', 0.06], ['clover', 0.1]],
  hedge: [['bush', 0.12], ['fern', 0.3], ['mushroom', 0.12], ['grass', 0.35]],
};

const roadTexture = (() => {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 256;
  const x = c.getContext('2d') as CanvasRenderingContext2D;
  x.fillStyle = '#ffffff';
  x.fillRect(0, 0, 64, 256);
  x.fillStyle = '#e4dccf';
  x.fillRect(14, 0, 7, 256);
  x.fillRect(43, 0, 7, 256);
  for (let i = 0; i < 70; i++) {
    x.fillStyle = i % 3 ? '#ddd2c2' : '#f7f2ea';
    x.beginPath();
    x.ellipse((i * 37) % 64, (i * 71) % 256, 2 + (i % 3), 1.5 + (i % 2), 0, 0, 6.3);
    x.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
})();

export interface BuiltBranch { branch: Branch; group: THREE.Group; items: Item[]; meshes: Map<Item, THREE.Object3D>; anthill: THREE.Group | null }

export class World {
  readonly scene = new THREE.Scene();
  readonly built: BuiltBranch[] = [];
  readonly ground: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshLambertMaterial>;
  private groundAt = new THREE.Vector2(1e9, 1e9);
  private readonly sky = new THREE.Color(ZONES.lawn.sky);
  private readonly skyTarget = new THREE.Color(ZONES.lawn.sky);
  private readonly clouds = new THREE.Group();

  constructor(public course: Course) {
    this.scene.background = this.sky;
    this.scene.fog = new THREE.Fog(this.sky, 45, 160);
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x9fc98a, 1.6));
    const sun = new THREE.DirectionalLight(0xfff2dd, 1.8);
    sun.position.set(-30, 60, 20);
    this.scene.add(sun);
    const geo = new THREE.PlaneGeometry(320, 320, 80, 80);
    geo.rotateX(-Math.PI / 2);
    geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(geo.attributes.position!.count * 3), 3));
    this.ground = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true }));
    this.scene.add(this.ground);
    const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false });
    for (let i = 0; i < 7; i++) {
      const c = new THREE.Group();
      for (let j = 0; j < 4; j++) {
        const p = new THREE.Mesh(new THREE.SphereGeometry(8 + (j % 2) * 4, 12, 8), cloudMat);
        p.position.set(j * 10 - 15, (j % 2) * 4, 0);
        p.scale.y = 0.7;
        c.add(p);
      }
      c.position.set((i - 3) * 90 + (i % 2) * 30, 70 + (i % 3) * 18, -260 - (i % 2) * 40);
      this.clouds.add(c);
    }
    this.scene.add(this.clouds);
  }

  point(b: Branch, s: number, lane: number, out = new THREE.Vector3()): THREE.Vector3 {
    return out.set(baseX(this.course, s) + branchCenter(b, s) + lane, height(this.course, s), -s);
  }

  setSky(zone: ZoneId): void {
    this.skyTarget.set(ZONES[zone].sky);
  }

  build(b: Branch, rand: Rand, items: Item[], others: readonly Branch[], fork: { left: ZoneId; right: ZoneId } | null, hillScale: number): BuiltBranch {
    const group = new THREE.Group();
    const from = b.dir === 0 ? -40 : b.s0;
    const to = b.last ? b.s1 + 3 : b.s1 + 1;
    const roadColor = new THREE.Color(ZONES[b.zone].road);
    group.add(new THREE.Mesh(this.strip(b, from, to, ROAD_HALF + 0.45, 0.03), new THREE.MeshLambertMaterial({ color: roadColor.clone().multiplyScalar(0.82), polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 })));
    group.add(new THREE.Mesh(this.strip(b, from, to, ROAD_HALF, 0.05), new THREE.MeshLambertMaterial({ color: roadColor, map: roadTexture, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })));
    this.scatter(b, rand, group, others, from);

    const meshes = new Map<Item, THREE.Object3D>();
    for (const it of items) {
      const m = it.kind === 'friend' && it.friend ? this.friendSpot(it.friend) : FOOD_VALUE[it.kind] ? makePickup(it.kind) : it.kind === 'post' && fork ? makeSignpost(ZONES[fork.left].sign, ZONES[fork.right].sign) : makeObstacle(it.kind);
      this.point(b, it.s, it.lane, m.position);
      m.rotation.y = it.kind === 'post' ? 0 : it.s * 1.7;
      if (it.kind === 'friend') m.rotation.y = 0;
      group.add(m);
      meshes.set(it, m);
    }
    let anthill: THREE.Group | null = null;
    if (b.last) {
      anthill = makeAnthill();
      anthill.scale.setScalar(hillScale);
      this.point(b, b.s1 + 3 + 7 * hillScale, 0, anthill.position);
      group.add(anthill);
    }
    this.scene.add(group);
    const built = { branch: b, group, items, meshes, anthill };
    this.built.push(built);
    this.groundAt.set(1e9, 1e9);
    return built;
  }

  remove(b: BuiltBranch): void {
    this.scene.remove(b.group);
    b.group.traverse((o) => {
      // GLB clones and scattered instances share their source geometry.
      if (o instanceof THREE.InstancedMesh) o.dispose();
      else if (o instanceof THREE.Mesh && !isModelGeometry(o.geometry)) o.geometry.dispose();
    });
    this.built.splice(this.built.indexOf(b), 1);
    this.groundAt.set(1e9, 1e9);
  }

  clear(): void {
    for (const b of [...this.built]) this.remove(b);
  }

  private friendSpot(id: Parameters<typeof makeFriend>[0]): THREE.Group {
    const g = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.RingGeometry(1.0, 1.35, 28), new THREE.MeshBasicMaterial({ color: 0xffe14d, transparent: true, opacity: 0.9, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.09;
    ring.name = 'ring';
    g.add(ring);
    const f = makeFriend(id);
    f.name = 'friend';
    f.scale.setScalar(1.15);
    g.add(f);
    return g;
  }

  private strip(b: Branch, from: number, to: number, half: number, y: number): THREE.BufferGeometry {
    const pos: number[] = [];
    const uv: number[] = [];
    const idx: number[] = [];
    let n = 0;
    for (let s = from; ; s = Math.min(to, s + 2)) {
      const cx = baseX(this.course, s) + branchCenter(b, s);
      const h = height(this.course, s) + y;
      pos.push(cx - half, h, -s, cx + half, h, -s);
      uv.push(0, s / 12, 1, s / 12);
      if (n > 0) { const a = (n - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
      n++;
      if (s >= to) break;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
    g.setIndex(idx);
    return g;
  }

  private scatter(b: Branch, rand: Rand, group: THREE.Group, others: readonly Branch[], from: number): void {
    const length = b.s1 - from;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    for (const [id, density] of MIX[b.zone]) {
      const kind: DecorKind = DECOR[id];
      const spots: THREE.Matrix4[] = [];
      const target = Math.round(length * density);
      for (let tries = 0; spots.length < target && tries < target * 3; tries++) {
        const s = from + rand() * length;
        const side = rand() < 0.5 ? -1 : 1;
        const dist = ROAD_HALF + 0.9 + (kind.near ?? 0) + Math.pow(rand(), 1.6) * 55;
        const lane = side * dist;
        const x = branchCenter(b, s) + lane;
        // Keep scenery off a sibling road at a fork, and off the picnic blanket.
        if (others.some((o) => o !== b && s > o.s0 - 5 && s < o.s1 && Math.abs(x - branchCenter(o, s)) < ROAD_HALF + 1.5 + (kind.near ?? 0))) continue;
        if (b.dir === 0 && s < 4 && Math.abs(lane) < 20) continue;
        this.point(b, s, lane, dummy.position);
        const sc = kind.scale[0] + rand() * (kind.scale[1] - kind.scale[0]);
        dummy.scale.setScalar(sc);
        dummy.rotation.set((rand() - 0.5) * (kind.tilt ?? 0), rand() * 6.28, (rand() - 0.5) * (kind.tilt ?? 0));
        dummy.updateMatrix();
        spots.push(dummy.matrix.clone());
      }
      if (!spots.length) continue;
      for (const part of kind.parts) {
        const inst = new THREE.InstancedMesh(part.geo, toonWhite(), spots.length);
        spots.forEach((m, i) => {
          inst.setMatrixAt(i, m);
          inst.setColorAt(i, color.set(part.colors[Math.floor(rand() * part.colors.length)] as number));
        });
        inst.computeBoundingSphere();
        group.add(inst);
      }
    }
  }

  /** Recenter the ground grid near the camera and color it by the closest place. */
  updateGround(cam: THREE.Vector3, dt: number): void {
    this.sky.lerp(this.skyTarget, Math.min(1, dt * 1.2));
    (this.scene.fog as THREE.Fog).color.copy(this.sky);
    this.clouds.position.set(cam.x, 0, cam.z);
    const gx = Math.round(cam.x / 4) * 4;
    const gz = Math.round((cam.z - 90) / 4) * 4;
    if (gx === this.groundAt.x && gz === this.groundAt.y) return;
    this.groundAt.set(gx, gz);
    const geo = this.ground.geometry;
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const col = geo.attributes.color as THREE.BufferAttribute;
    const params = geo.parameters;
    const c = new THREE.Color();
    const tmp = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const lx = (i % (params.widthSegments + 1)) / params.widthSegments - 0.5;
      const lz = Math.floor(i / (params.widthSegments + 1)) / params.heightSegments - 0.5;
      const x = gx + lx * params.width;
      const z = gz + lz * params.height;
      const s = -z;
      pos.setXYZ(i, x, height(this.course, s) - 0.02, z);
      const zone = this.zoneAt(x, s, tmp);
      const n = Math.sin(x * 0.11 + Math.sin(s * 0.07) * 2) * Math.sin(s * 0.09 + x * 0.03);
      c.copy(zone).multiplyScalar(1 + n * 0.07);
      col.setXYZ(i, c.r, c.g, c.b);
    }
    pos.needsUpdate = true;
    col.needsUpdate = true;
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
  }

  private zoneAt(x: number, s: number, out: THREE.Color): THREE.Color {
    let best: Branch | undefined;
    let bestD = Infinity;
    for (const { branch: b } of this.built) {
      const cs = Math.min(Math.max(s, b.dir === 0 ? -1e9 : b.s0), b.last ? 1e9 : b.s1);
      const d = Math.abs(x - baseX(this.course, cs) - branchCenter(b, cs)) + (cs === s ? 0 : Math.abs(cs - s) * 2);
      if (d < bestD) { bestD = d; best = b; }
    }
    if (!best) return out.set(ZONES.lawn.ground);
    out.set(ZONES[best.zone].ground);
    const t = (s - best.s0) / 40;
    if (best.dir !== 0 && t < 1) out.lerp(tmp2.set(ZONES[best.parentZone].ground), 1 - Math.max(0, t));
    return out;
  }

  /** Bob pickups, wave friends. */
  animate(time: number, s: number): void {
    for (const b of this.built) {
      for (const [it, m] of b.meshes) {
        if (it.taken || Math.abs(it.s - s) > 160) continue;
        if (FOOD_VALUE[it.kind]) {
          m.rotation.y = time * 2 + it.s;
          m.position.y = height(this.course, it.s) + 0.15 + Math.sin(time * 4 + it.s) * 0.12;
        } else if (it.kind === 'friend') {
          const f = m.getObjectByName('friend');
          const ring = m.getObjectByName('ring');
          if (f) { flapWings(f, time); f.position.y = Math.abs(Math.sin(time * 5)) * 0.45; f.rotation.z = Math.sin(time * 5) * 0.15; }
          if (ring) ring.scale.setScalar(1 + Math.sin(time * 6) * 0.1);
        }
      }
    }
  }

  itemWorld(it: Item, out: THREE.Vector3): THREE.Vector3 {
    const b = this.built.find((x) => x.branch.id === it.branch)?.branch;
    return b ? out.set(baseX(this.course, it.s) + itemU(b, it), height(this.course, it.s), -it.s) : out;
  }
}
const tmp2 = new THREE.Color();
