import { test } from 'node:test';
import assert from 'node:assert/strict';
import { HarborBoat, harborDock } from '../src/harbor.ts';
import { distance } from '../src/wind.ts';

function glide(boat: HarborBoat, seconds = 1.2): void {
  for (let time = 0; time < seconds; time += 1 / 60) boat.step(1 / 60);
}

function gust(boat: HarborBoat, dx: number, dy: number, length = 150): void {
  const sail = boat.sailPoint;
  const scale = length / Math.hypot(dx, dy) / 2;
  boat.blow({ x: sail.x - dx * scale, y: sail.y - dy * scale }, { x: sail.x + dx * scale, y: sail.y + dy * scale });
}

test('nearby swipes move the boat, with more travel from a stronger gust', () => {
  const soft = new HarborBoat();
  const strong = new HarborBoat();
  soft.blow({ x: 0, y: 100 }, { x: 775, y: 100 });
  assert.equal(soft.velocity.x, 0);
  gust(soft, 1, 0, 40);
  gust(strong, 1, 0, 175);
  const x = soft.position.x;
  glide(soft);
  glide(strong);
  assert.ok(strong.position.x > soft.position.x && soft.position.x > x);
});

test('trim changes direction efficiency and repeated diagonal gusts can reach the patch', () => {
  const across = new HarborBoat();
  const turned = new HarborBoat();
  turned.turn();
  gust(across, 0, -1);
  gust(turned, 0, -1);
  glide(across);
  glide(turned);
  assert.ok(turned.position.y < across.position.y);

  const direct = new HarborBoat();
  for (let i = 0; i < 8 && !direct.docked; i++) {
    gust(direct, direct.heading.x, direct.heading.y);
    glide(direct);
  }
  assert.ok(direct.docked, 'a gradual diagonal approach is playable');

  const dogleg = new HarborBoat();
  while (dogleg.position.x < 750) {
    gust(dogleg, 1, 0);
    glide(dogleg);
  }
  dogleg.turn();
  for (let i = 0; i < 8 && !dogleg.docked; i++) {
    gust(dogleg, dogleg.heading.x, dogleg.heading.y);
    glide(dogleg);
  }
  assert.equal(distance(dogleg.position, harborDock), 0);
});
