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
  const ink = '#48312d';
  function oval(x: number,y: number,rx: number,ry: number,color: string,angle = 0,outline = false) {
    c.beginPath(); c.ellipse(x,y,rx,ry,angle,0,TAU); c.fillStyle=color; c.fill();
    if (outline) { c.strokeStyle=ink; c.lineWidth=1.8; c.stroke(); }
  }

  for (const side of [-1,1]) {
    c.save(); c.translate(side*12,-4); c.scale(side,1);
    c.rotate(.18 + Math.sin(time*60)*.40*(1-settled) + .55*settled);
    oval(14,-6,19,8,'#d7f8f2',-.39,true);
    oval(11,2,12,5,'#b3dfdb',.08,true);
    oval(19,-9,7,1.5,'white',-.42);
    c.restore();
    const kick = step * side;
    c.strokeStyle=ink; c.lineWidth=3;
    c.beginPath(); c.moveTo(side*13,12); c.lineTo(side*19,16+kick*4); c.stroke();
    c.beginPath(); c.moveTo(side*9,23); c.lineTo(side*(12+settled*3),28+kick*3); c.stroke();
    oval(side*(13+settled*3),28+kick*3,4,2.4,ink);
  }
  oval(0,10,19,22,'#ffcb49',-.08,true);
  c.save(); c.clip();
  c.strokeStyle='#58403a'; c.lineWidth=6;
  for (const y of [10,22]) {
    c.beginPath(); c.moveTo(-21,y-4); c.bezierCurveTo(-10,y+6,10,y+6,24,y-6); c.stroke();
  }
  c.restore();
  c.save(); c.translate(bank*1.6,-11-pitch*4); c.rotate(step*.12);
  for (const side of [-1,1]) {
    c.strokeStyle=ink; c.lineWidth=2.5;
    c.beginPath(); c.moveTo(side*7,-13); c.quadraticCurveTo(side*9,-24,side*16,-24+side*step*2); c.stroke();
    oval(side*16,-24+side*step*2,3.8,3.5,'#684739',0,true);
  }
  if (settled<.5) {
    oval(0,-1-pitch*3,17,13,'#6b4631',0,true);
    oval(-3,-8-pitch*3,9,3,'#9b7045',-.2);
    oval(0,7,18,10,'#edb444',0,true);
    for(let i=0;i<14;i++){
      const a=i*2.4;
      oval(12*Math.cos(a),7+6*Math.sin(a),2,.9,i%2?'#ffda79':'#cf953b',a);
    }
    c.restore(); return;
  }
  oval(0,0,20,17,'#ffda67',0,true);
  for (const side of [-1,1]) {
    oval(side*8,-2,6,7.3,'#fff9e9',side*.10,true);
    oval(side*8+1+bank,-1,3.6,4.7,ink);
    oval(side*8+2+bank,-3,1.5,1.6,'white');
    oval(side*14,6,4.1,2.5,'#f69869');
  }
  c.beginPath(); c.moveTo(-5,7); c.quadraticCurveTo(0,13+Math.abs(step)*2,6,6); c.strokeStyle=ink; c.lineWidth=2; c.stroke();
  c.restore();
}
