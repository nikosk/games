import Matter from "matter-js";
const { Bodies, Body, Composite, Engine } = Matter;

export const pitch = 92;
type Load = {
  col: number;
  row: number;
  mass: number;
  lift: number;
  directed: boolean;
};
const fps = 60;
export const duration = 3.2;

// Simulate one rigid toy at a fixed timestep, once per edit. The preview and
// the flight then agree even on tablets that occasionally drop frames.
export function simulate(loads: Load[]) {
  const mass = 2 + loads.reduce((m, p) => m + p.mass, 0);
  const cx = loads.reduce((n, p) => n + p.mass * p.col * pitch, 0) / mass;
  const cy = loads.reduce((n, p) => n + p.mass * p.row * pitch, 0) / mass;
  const inertia =
    2 * (cx * cx + cy * cy) +
    (mass * pitch ** 2) / 6 +
    loads.reduce(
      (n, p) =>
        n + p.mass * ((p.col * pitch - cx) ** 2 + (p.row * pitch - cy) ** 2),
      0,
    );
  const engine = Engine.create();
  engine.gravity.scale = 0.00055;
  const body = Bodies.rectangle(cx, cy, pitch, pitch, { frictionAir: 0.038 });
  Body.setMass(body, mass);
  Body.setInertia(body, inertia);
  Composite.add(engine.world, body);
  const forces = loads.filter((p) => p.lift > 0);
  const frames = [{ x: 0, y: 0, angle: 0 }];
  let peak = 0;
  for (let i = 0; i < fps * duration; i++) {
    const c = Math.cos(body.angle),
      s = Math.sin(body.angle);
    for (const p of forces) {
      const dx = p.col * pitch - cx,
        dy = p.row * pitch - cy;
      const force = p.lift * 0.00043;
      // Buoyancy is vertical. Motors push along the toy's local up axis.
      Body.applyForce(
        body,
        {
          x: body.position.x + c * dx - s * dy,
          y: body.position.y + s * dx + c * dy,
        },
        { x: p.directed ? s * force : 0, y: p.directed ? -c * force : -force },
      );
      // A little self-righting assistance keeps small builds forgiving.
      body.torque -= s * force * pitch * (p.directed ? 1.6 : 0.62);
    }
    // Air resistance on a tilted frame deflects a rising toy sideways.
    const crosswind = body.velocity.x * c + body.velocity.y * s;
    body.force.x -= crosswind * c * mass * 0.00019;
    body.force.y -= crosswind * s * mass * 0.00019;
    body.torque -= body.angularVelocity * inertia * 0.00034;
    Engine.update(engine, 1000 / fps);
    const angle = body.angle;
    if (Math.abs(angle) > Math.abs(peak)) peak = angle;
    frames.push({
      x: body.position.x - cx * Math.cos(angle) + cy * Math.sin(angle),
      y: body.position.y - cx * Math.sin(angle) - cy * Math.cos(angle),
      angle,
    });
  }
  const last = frames[frames.length - 1]!;
  function at(seconds: number) {
    const n = Math.min(frames.length - 1, Math.max(0, seconds * fps));
    const a = frames[Math.floor(n)]!,
      b = frames[Math.ceil(n)]!,
      f = n % 1;
    return {
      x: a.x + (b.x - a.x) * f,
      y: a.y + (b.y - a.y) * f,
      angle: a.angle + (b.angle - a.angle) * f,
    };
  }
  return { peak, last, at };
}
