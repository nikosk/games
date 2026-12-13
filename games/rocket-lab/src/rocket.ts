// Rocket maths. Real formulas (thrust against weight, the rocket equation, staging)
// with friendly part sizes and a small made-up solar system.
export const g0 = 9.81;

export type Kind = 'smallTank' | 'bigTank' | 'smallEngine' | 'bigEngine' | 'boosters';
export type Extra = 'legs' | 'chute' | 'shield';
export interface Stage { parts: Kind[] }
export interface Rocket { stages: Stage[]; extras: Extra[] } // stages[0] carries the capsule; the last stage lights first

interface Spec { mass: number; fuel: number; thrust: number; isp: number }
export const specs: Record<Kind, Spec> = {
  smallTank: { mass: 0.2, fuel: 1.5, thrust: 0, isp: 0 },
  bigTank: { mass: 0.7, fuel: 6, thrust: 0, isp: 0 },
  smallEngine: { mass: 0.4, fuel: 0, thrust: 40, isp: 340 },
  bigEngine: { mass: 1.5, fuel: 0, thrust: 250, isp: 290 },
  // A pair of solid side boosters with their own fuel.
  boosters: { mass: 1.6, fuel: 6, thrust: 240, isp: 220 },
};
export const extraMass: Record<Extra, number> = { legs: 0.3, chute: 0.15, shield: 0.4 };
export const capsuleMass = 1;
export const decouplerMass = 0.15;

export type Place = 'earth' | 'space' | 'moon' | 'mars';
export const gravity: Record<Place, number> = { earth: 9.81, space: 0, moon: 1.6, mars: 3.7 };
export interface Leg { name: string; need: number; place: Place; landing?: boolean }
export interface Mission { id: string; name: string; legs: Leg[] }

export const missions: Mission[] = [
  { id: 'space', name: 'Up to space', legs: [{ name: 'Space', need: 2200, place: 'earth' }] },
  { id: 'orbit', name: 'Around the Earth', legs: [{ name: 'Orbit', need: 5200, place: 'earth' }] },
  { id: 'moon', name: 'Land on the Moon', legs: [
    { name: 'Orbit', need: 5200, place: 'earth' },
    { name: 'To the Moon', need: 1200, place: 'space' },
    { name: 'Landing', need: 800, place: 'moon', landing: true },
  ] },
  { id: 'mars', name: 'Land on Mars', legs: [
    { name: 'Orbit', need: 5200, place: 'earth' },
    { name: 'To Mars', need: 1300, place: 'space' },
    { name: 'Landing', need: 0, place: 'mars', landing: true },
  ] },
];

/** Mars air does the braking: a heat shield is a must, and a parachute saves most of the landing burn. */
export function landingNeed(leg: Leg, extras: Extra[]) {
  if (leg.place !== 'mars') return leg.need;
  return extras.includes('chute') ? 150 : 700;
}

export function stageMass(stage: Stage, top: boolean, extras: Extra[]) {
  let mass = top ? capsuleMass + extras.reduce((m, x) => m + extraMass[x], 0) : decouplerMass;
  for (const k of stage.parts) mass += specs[k].mass + specs[k].fuel;
  return mass;
}
const fuelOf = (s: Stage) => s.parts.reduce((f, k) => f + specs[k].fuel, 0);
const thrustOf = (s: Stage) => s.parts.reduce((f, k) => f + specs[k].thrust, 0);
/** Engines burning together act like one engine with a thrust-weighted efficiency. */
function ispOf(s: Stage) {
  let thrust = 0, flow = 0;
  for (const k of s.parts) if (specs[k].thrust) { thrust += specs[k].thrust; flow += specs[k].thrust / specs[k].isp; }
  return flow ? thrust / flow : 0;
}
/** Fuel in a stage only reaches engines in the same stage; boosters bring their own. */
export function stageInfo(rocket: Rocket, i: number) {
  const { stages, extras } = rocket;
  const s = stages[i]!;
  let m0 = 0;
  for (let j = 0; j <= i; j++) m0 += stageMass(stages[j]!, j === 0, extras);
  const thrust = thrustOf(s);
  const fuel = thrust ? fuelOf(s) : 0;
  const isp = ispOf(s);
  const dv = thrust ? isp * g0 * Math.log(m0 / (m0 - fuel)) : 0;
  return { m0, mf: m0 - fuel, thrust, isp, dv };
}

export type Fail = 'heavy' | 'fuel' | 'burn' | 'weak' | 'legs';
export interface Segment { stage: number; from: number; to: number } // distance along the route, in legs (1.5 = halfway through leg 2)
export interface Result { segments: Segment[]; reach: number; fail?: Fail | undefined; failLeg: number; twr: number }

/** Flies the autopilot route stage by stage and reports how far each stage carries the rocket. */
export function fly(rocket: Rocket, mission: Mission): Result {
  const { stages, extras } = rocket;
  const segments: Segment[] = [];
  const first = stageInfo(rocket, stages.length - 1);
  const twr = first.thrust / (first.m0 * g0);
  if (twr < 1.15) return { segments, reach: 0, fail: 'heavy', failLeg: 0, twr };
  let leg = 0, used = 0;
  for (let i = stages.length - 1; i >= 0; i--) {
    const info = stageInfo(rocket, i);
    let left = info.dv;
    const from = leg + used / Math.max(1, need(leg));
    while (left > 0 && leg < mission.legs.length) {
      const L = mission.legs[leg]!;
      if (L.landing) {
        if (L.place === 'mars' && !extras.includes('shield')) return done('burn');
        // A lander must hold itself up in the local gravity.
        if (info.thrust / (info.m0 * gravity[L.place]) < 1.1) { segments.push({ stage: i, from, to: from }); return done('weak'); }
      }
      const step = Math.min(left, need(leg) - used);
      left -= step; used += step;
      if (used >= need(leg) - 1e-6) {
        if (L.landing && !extras.includes('legs')) { segments.push({ stage: i, from, to: leg + 1 }); return done('legs'); }
        leg++; used = 0;
      }
    }
    const to = leg + used / Math.max(1, need(leg));
    segments.push({ stage: i, from, to });
    if (leg >= mission.legs.length) return { segments, reach: leg, failLeg: leg, twr };
  }
  return done('fuel');

  function need(l: number) { const L = mission.legs[l]; return L ? landingNeed(L, extras) : 1; }
  function done(fail: Fail): Result {
    if (fail === 'burn') return { segments, reach: leg, fail, failLeg: leg, twr };
    return { segments, reach: leg + used / Math.max(1, need(leg)), fail, failLeg: leg, twr };
  }
}
