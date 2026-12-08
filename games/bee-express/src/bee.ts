import { ink } from './ink';

const TAU = Math.PI * 2;

export function paintBee(canvas: HTMLCanvasElement, time: number, settled: number, bank: number, step: number, pitch: number) {
  const c = canvas.getContext('2d')!;
  c.setTransform(2, 0, 0, 2, 0, 0);
  c.clearRect(0, 0, 100, 100);
  c.translate(50, 50);
  // Narrow the silhouette briefly as she pivots to face the player on touchdown.
  c.scale(1-.48*Math.sin(settled*Math.PI)**2,1+pitch*.10);
  c.lineCap = 'round';
  c.lineJoin = 'round';
  function oval(x: number,y: number,rx: number,ry: number,color: string,angle = 0,line = 0) {
    c.beginPath(); c.ellipse(x,y,rx,ry,angle,0,TAU); c.fillStyle=color; c.fill();
    if (line) { c.strokeStyle=ink; c.lineWidth=line; c.stroke(); }
  }
  const flying = 1-settled;

  // Wings, with a little whoosh arc while flying.
  for (const side of [-1,1]) {
    c.save(); c.translate(side*12,-4); c.scale(side,1);
    const flap = Math.sin(time*60);
    c.rotate(.18 + flap*.40*flying + .55*settled);
    if (flying > .5) {
      c.strokeStyle='#ffffff99'; c.lineWidth=2;
      c.beginPath(); c.arc(4,4,27,-1.25,-.35); c.stroke();
      c.beginPath(); c.arc(4,4,22,-1.15,-.55); c.stroke();
    }
    oval(14,-6,19,9,'#e9fbff',-.39,2.4);
    oval(11,3,12,5.5,'#c6efff',.08,2.2);
    oval(17,-10,7,2.2,'#ffffff',-.42);
    c.restore();
  }
  // Legs.
  for (const side of [-1,1]) {
    const kick = step * side;
    c.strokeStyle=ink; c.lineWidth=3.2;
    c.beginPath(); c.moveTo(side*13,14); c.lineTo(side*19,18+kick*4); c.stroke();
    c.beginPath(); c.moveTo(side*9,25); c.lineTo(side*(12+settled*3),29+kick*3); c.stroke();
    oval(side*(13+settled*3),29+kick*3,4.2,2.8,ink);
  }
  // Round striped body.
  oval(0,11,20,22,'#ffd21f',-.08);
  c.save(); c.clip();
  c.strokeStyle=ink; c.lineWidth=6.5;
  for (const y of [9,21]) {
    c.beginPath(); c.moveTo(-22,y-4); c.bezierCurveTo(-10,y+6,10,y+6,24,y-6); c.stroke();
  }
  oval(-8,2,5,9,'#fff4a8b0',-.35);
  c.restore();
  c.beginPath(); c.ellipse(0,11,20,22,-.08,0,TAU); c.strokeStyle=ink; c.lineWidth=2.8; c.stroke();
  // Stinger.
  c.beginPath(); c.moveTo(-3,32); c.lineTo(0,38); c.lineTo(3,32); c.fillStyle=ink; c.fill();

  c.save(); c.translate(bank*1.6,-11-pitch*4); c.rotate(step*.12);
  for (const side of [-1,1]) {
    c.strokeStyle=ink; c.lineWidth=2.6;
    const tipX = side*16, tipY = -25+side*step*2+Math.sin(time*9+side)*1.2*flying;
    c.beginPath(); c.moveTo(side*6,-12); c.quadraticCurveTo(side*8,-25,tipX,tipY); c.stroke();
    oval(tipX,tipY,4.2,4,'#ffd21f',0,2.2);
  }
  if (settled<.5) {
    // Back of her fuzzy head.
    oval(0,-1-pitch*3,17,13.5,'#3a2a33',0,2.8);
    oval(-5,-7-pitch*3,6,3,'#ffffff40',-.3);
    // Fuzzy collar.
    oval(0,8,18,9,'#ffe27a',0,2.4);
    for(let i=0;i<12;i++){
      const a=i*TAU/12;
      oval(15*Math.cos(a),8+7*Math.sin(a),2.2,1.2,'#fff3b8',a);
    }
    c.restore(); return;
  }
  // Facing the player: big shiny eyes and rosy cheeks.
  oval(0,0,21,18,'#ffd21f',0,2.8);
  oval(-6,-8,7,3.5,'#fff4a8',-.3);
  for (const side of [-1,1]) {
    oval(side*8,-1,6.4,7.8,'#ffffff',side*.10,2.2);
    oval(side*8+1+bank,0,4,5.2,ink);
    oval(side*8+2.2+bank,-2.2,1.8,1.9,'white');
    oval(side*8-.4+bank,2.2,.8,.8,'white');
    oval(side*15,7,4,2.5,'#ff8a8a');
  }
  c.beginPath(); c.moveTo(-5,8); c.quadraticCurveTo(0,14+Math.abs(step)*3,6,7);
  c.strokeStyle=ink; c.lineWidth=2.4; c.stroke();
  c.restore();
}
