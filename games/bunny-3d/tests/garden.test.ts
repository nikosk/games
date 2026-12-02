import test from 'node:test';
import assert from 'node:assert/strict';
import { advance, hopProgress } from '../src/garden-navigation';

test('airborne travel preserves corners and cannot overshoot a destination', () => {
  const pos={x:0,z:0},route=[{x:1,z:0},{x:1,z:1}];
  assert.equal(advance(pos,route,1.5),0);assert.deepEqual(pos,{x:1,z:.5});
  assert.equal(advance(pos,route,1),.5);assert.deepEqual(pos,{x:1,z:1});assert.equal(route.length,0);
  assert.equal(hopProgress(0),0);assert.equal(hopProgress(.1),0);
  assert.equal(hopProgress(.9),1);assert.equal(hopProgress(1),1);
  let previous=0,travel=0;
  for(let frame=0;frame<=60;frame++){const p=hopProgress(frame/60);assert.ok(p>=previous&&p<=1);travel+=p-previous;previous=p;}
  assert.equal(travel,1);
});
