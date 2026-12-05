import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { Box3, Vector3, Raycaster } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const file = readFileSync(new URL('../assets/ant-express.glb', import.meta.url));
const { scene } = await new GLTFLoader().parseAsync(Uint8Array.from(file).buffer, '');
scene.updateMatrixWorld(true);
function node(name, root = scene) {
  const part = root.getObjectByName(name);
  expect(part, name).toBeDefined();
  return part;
}
const bounds = name => new Box3().setFromObject(node(name), true);
const size = name => bounds(name).getSize(new Vector3());
function triangles(name) {
  let total = 0;
  node(name).traverse(o => { if (o.isMesh) total += o.geometry.index.count / 3; });
  return total;
}

test('the cart faces -Z with four centered X axles, seats and rear cargo', () => {
  const cart = node('cart');
  expect(size('cart').x).toBeCloseTo(2, 0);
  expect(size('cart').z).toBeCloseTo(3.2, 0);
  expect(bounds('cart').min.y).toBeCloseTo(0, 2);
  for (const end of ['f', 'r']) for (const side of ['l', 'r']) {
    const wheel = node('wheel_' + end + side, cart);
    expect(Math.sign(wheel.position.x)).toBe(side === 'l' ? -1 : 1);
    expect(Math.sign(wheel.position.z)).toBe(end === 'f' ? -1 : 1);
    const box = bounds(wheel.name);
    const center = box.getCenter(new Vector3());
    expect(center.y).toBeCloseTo(wheel.position.y, 3);
    expect(center.z).toBeCloseTo(wheel.position.z, 3);
    expect(size(wheel.name).x).toBeLessThan(size(wheel.name).y / 2);
  }
  const driver = node('driver', cart).position;
  for (const i of [0,1,2]) {
    const seat = node('seat_' + i, cart).position;
    expect(seat.z).toBeGreaterThan(driver.z);
    expect(seat.z).toBeLessThan(node('pile', cart).position.z);
  }
});

test('characters stand on the ground with painted eyes toward the camera', () => {
  for (const id of ['ant','ladybug','beetle','snail','caterpillar','bee','cricket']) {
    expect(triangles(id)).toBeLessThanOrEqual(3000);
    expect(Math.abs(bounds(id).min.y)).toBeLessThan(.08);
    expect(size(id).y).toBeCloseTo(id === 'ant' ? 1.9 : 1, 0);
    const { color, position } = node(id + '_paint').geometry.attributes;
    const eye = Array.from({ length: color.count }, (_, i) => i)
      .filter(i => color.getX(i) > .98 && color.getY(i) > .92 && color.getZ(i) > .79);
    expect(eye.length).toBeGreaterThan(10);
    expect(Math.min(...eye.map(i => position.getZ(i)))).toBeGreaterThan(.38);
  }
  expect(node('wing', node('bee')).position.x).toBeLessThan(0);
  expect(node('wing_right', node('bee')).position.x).toBeGreaterThan(0);
});

test('road props, fork arrows, picnic and home fit the road', () => {
  for (const [id, axis, extent] of [
    ['crumb','y',.8],['berry','y',.8],['sugar','y',.7],['pebble','x',1.5],
    ['twig','x',2.4],['acorn','y',1.6],['signpost','y',4.2],['apple','y',6.5],
    ['basket','x',7],['basket','z',5],['anthill','x',14],
  ]) {
    expect(size(id)[axis], id).toBeCloseTo(extent, 0);
  }
  for (const id of ['crumb','berry','sugar','pebble','twig','acorn']) expect(triangles(id), id).toBeLessThanOrEqual(500);
  expect(node('board_left', node('signpost')).position.x).toBeLessThan(0);
  expect(node('board_right', node('signpost')).position.x).toBeGreaterThan(0);
  // A ray into the tunnel reaches the back wall behind the forward arch.
  const entrance = new Raycaster(new Vector3(0,.8,10), new Vector3(0,0,-1));
  const [back] = entrance.intersectObject(node('anthill'));
  expect(back.point.z).toBeGreaterThan(4.9);
  expect(back.point.z).toBeLessThan(5.3);
});

test('all scattered garden pieces have neutral, origin-aligned geometry within budget', () => {
  const heights = { grass:5.7, clover:1.5, daisy:4, dandelion:7.7, tulip:6,
    sunflower:11.3, carrot:3.5, lettuce:2, pumpkin:3, reed:9, pool:.16,
    bush:6, fern:3.5, mushroom:3, stone:1.3 };
  for (const [id, height] of Object.entries(heights)) {
    const root = node(id);
    expect(Math.abs(bounds(id).min.y), id).toBeLessThan(.18);
    expect(Math.abs(bounds(id).max.y-height), id).toBeLessThan(.45);
    expect(triangles(id), id).toBeLessThanOrEqual(600);
    for (const part of root.children) {
      expect(part.isMesh).toBe(true);
      expect(part.matrix.equals(root.matrix)).toBe(true);
      expect(part.material.color.getHex()).toBe(0xffffff);
    }
  }
  expect(bounds('sunflower_heart').max.z).toBeGreaterThan(bounds('sunflower_petals').max.z);
  expect(size('pool').x).toBeCloseTo(10, 0);
});
