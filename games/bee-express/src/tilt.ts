export const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

export function readTilt(x: number, y: number, z: number, screenAngle: number) {
  const angle = screenAngle * Math.PI / 180;
  const right = x * Math.cos(angle) - y * Math.sin(angle);
  const up = x * Math.sin(angle) + y * Math.cos(angle);
  return {
    roll: Math.atan2(-right, Math.hypot(up, z)),
    pitch: Math.atan2(up, z),
    screenAngle,
  };
}

export type Tilt = ReturnType<typeof readTilt>;

function axis(angle: number, neutral: number, range: number) {
  const difference = Math.atan2(Math.sin(angle - neutral), Math.cos(angle - neutral));
  const deadZone = 0.035;
  if (Math.abs(difference) <= deadZone) return 0;
  return Math.sign(difference) * clamp((Math.abs(difference) - deadZone) / (range - deadZone), 0, 1);
}

export function tiltInput(tilt: Tilt, neutral: Tilt) {
  return {
    x: axis(tilt.roll, neutral.roll, 0.29),
    y: axis(tilt.pitch, neutral.pitch, 0.20),
  };
}
