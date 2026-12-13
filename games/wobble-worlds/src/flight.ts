import Matter from "matter-js";
import { Part as P, parts, tripStats, sandbox, type Piece } from "./rules";
const { Body, Bodies, Composite, Engine, Vector } = Matter;
export const pitch = 92;
const dt = 1 / 120;
type Point = { x: number; y: number };
export const floating = (k: P) => [P.Balloon, P.Envelope, P.Blimp].includes(k);
const motor = (k: P) => [P.Jet, P.Engine, P.Booster].includes(k);
const local = (p: Piece) => ({ x: p.col * pitch, y: p.row * pitch });

export function launch(ship: Piece[], level: number) {
  const stats = tripStats(ship, level);
  const engine = Engine.create();
  engine.gravity.scale = 0.00125;
  const rigid = ship.filter((p) => !floating(p.kind));
  function brick(x: number, y: number, mass: number) {
    const b = Bodies.rectangle(x, y, 82, 82, { chamfer: { radius: 14 } });
    Body.setMass(b, mass);
    return b;
  }
  const blocks = [
    brick(0, 0, 2),
    ...rigid.map((p) =>
      brick(p.col * pitch, p.row * pitch, 0.18 + parts[p.kind]!.weight * 0.39),
    ),
  ];
  const body = Body.create({
    parts: blocks,
    frictionAir: 0.018,
    restitution: 0.54,
    friction: 0.46,
  });
  const centre = { ...body.position };
  Body.setInertia(
    body,
    blocks.reduce(
      (sum, b) =>
        sum +
        b.inertia +
        b.mass * Vector.magnitudeSquared(Vector.sub(b.position, centre)),
      0,
    ),
  );
  const ground = body.bounds.max.y + 12;
  const floor = Bodies.rectangle(0, ground + 80, 30000, 160, {
    isStatic: true,
    restitution: 0.5,
  });
  Composite.add(engine.world, [body, floor]);
  const point = (v: Point) =>
    Vector.add(body.position, Vector.rotate(Vector.sub(v, centre), body.angle));
  const balloons = ship
    .filter((p) => floating(p.kind))
    .map((piece) => {
      const { col, row, kind } = piece;
      const radius = kind === P.Balloon ? 37 : kind === P.Envelope ? 54 : 62;
      const anchor = { x: col * 35, y: row < 0 ? -40 : 0 };
      const ball = Bodies.circle(
        col * pitch,
        Math.min(-85, row * pitch),
        radius,
        { frictionAir: 0.021, restitution: 0.52 },
      );
      Body.setMass(ball, 0.26);
      Composite.add(engine.world, ball);
      return {
        piece,
        ball,
        anchor,
        radius,
        length: radius + 69 + Math.max(0, -row - 1) * 65,
      };
    });
  // The target stays fixed in world coordinates throughout a launch.
  const height = 300 + stats.target * 22;
  // A ready machine never runs dry or cools; a short one sputters out near its best height.
  const free = level === sandbox;
  const tank =
    stats.motors && !stats.ready && !(free && !stats.dry) ? 1.4 : Infinity;
  // Flights follow the bench bar: ready builds climb all the way, others top out and drop back.
  const ceiling =
    stats.ready || free
      ? Infinity
      : height * 0.62 * Math.min(1, stats.power / stats.target);
  let time = 0,
    steps = 0,
    wonAt: number | undefined,
    tip = 0,
    impact = 0,
    gain = 1;
  const start = body.position.y;
  const altitude = () => start - body.position.y;
  const heat = () =>
    stats.cold && !stats.ready ? Math.max(0.06, 1 - time * 0.58) : 1;
  const chute = () => time >= tank && body.velocity.y > 0;
  function tick(pull?: Point) {
    time = ++steps * dt;
    const density = Math.min(1, Math.exp((height + 220 - altitude()) / 280));
    const s = Math.sin(body.angle),
      c = Math.cos(body.angle);
    // Slack ropes don't push. Each taut line pulls equally at both ends.
    for (const { piece, ball, anchor, length } of balloons) {
      const k = piece.kind;
      const buoyancy =
        k === P.Balloon
          ? 2
          : (parts[k]!.lift + (2 * stats.burners) / stats.gas) * heat();
      Body.applyForce(ball, ball.position, {
        x: 0,
        y: -0.000325 - buoyancy * 0.00064 * density * gain,
      });
      const a = point(anchor),
        delta = Vector.sub(ball.position, a),
        distance = Vector.magnitude(delta);
      if (distance <= length) continue;
      const n = Vector.mult(delta, 1 / distance);
      const offset = Vector.sub(a, body.position);
      const speed =
        Vector.dot(n, Vector.sub(ball.velocity, body.velocity)) -
        body.angularVelocity * Vector.cross(offset, n);
      const tension = Math.max(
        0,
        (distance - length) * 0.00023 + speed * 0.00062,
      );
      const force = Vector.mult(n, tension);
      Body.applyForce(body, a, force);
      Body.applyForce(ball, ball.position, Vector.neg(force));
    }
    for (const p of rigid) {
      const k = p.kind;
      if (k === P.Heat || !parts[k]!.lift || (motor(k) && time >= tank))
        continue;
      const thrust =
        (parts[k]!.lift +
          (motor(k) ? Math.min(4, (4 * stats.fuel) / stats.motors) : 0)) *
        0.00067 *
        density *
        gain;
      const powered =
        motor(k) ||
        [P.Rotor, P.Prop, P.Fan, P.Turbine, P.Ring, P.Crystal].includes(k);
      Body.applyForce(
        body,
        point(local(p)),
        powered ? { x: s * thrust, y: -c * thrust } : { x: 0, y: -thrust },
      );
    }
    // Drag across the wide face of the frame, plus rotational resistance.
    const cross = body.velocity.x * c + body.velocity.y * s;
    body.force.x -= cross * c * body.mass * 0.00012;
    body.force.y -= cross * s * body.mass * 0.00012;
    body.torque -= body.angularVelocity * body.inertia * 0.00089;
    // A clay keel: machines lean and wobble but swing back before they flip.
    body.torque -= Math.sin(body.angle) * body.inertia * 0.00004;
    if (chute()) body.force.y -= body.mass * 0.00009 * body.velocity.y;
    if (pull)
      Body.applyForce(
        body,
        point({ x: 0, y: 0 }),
        Vector.mult(pull, body.mass * 0.000004),
      );
    // Nudge the lift so the climb matches the bar while the physics keeps its wobble.
    const rising = -body.velocity.y,
      want = altitude() < ceiling - 40 ? (stats.ready ? 5.5 : 3.5) : -2;
    if (!free) gain = Math.max(0, Math.min(4, gain + (want - rising) * 0.02));
    const vy = body.velocity.y;
    Engine.update(engine, dt * 1000);
    if (vy > 1 && body.velocity.y < vy * 0.3) impact = time;
    if (Math.abs(body.angle) > Math.abs(tip)) tip = body.angle;
    if (
      wonAt === undefined &&
      !free &&
      stats.ready &&
      altitude() >= height
    )
      wonAt = time;
  }
  function advance(seconds: number, pull?: Point) {
    while (steps < Math.floor(seconds / dt)) tick(pull);
    const origin = point({ x: 0, y: 0 });
    return {
      origin,
      angle: body.angle,
      altitude: altitude(),
      height,
      ground,
      time,
      impact,
      tip,
      wonAt,
      chute: chute(),
      fuel: tank === Infinity ? 1 : Math.max(0, 1 - time / tank),
      heat: heat(),
      balloons: balloons.map(({ piece, ball, anchor, radius }) => ({
        piece,
        position: { ...ball.position },
        anchor: point(anchor),
        radius,
      })),
    };
  }
  return { advance };
}
