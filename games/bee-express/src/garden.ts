import { ink } from './ink';
type Paint = CanvasRenderingContext2D;

function oval(c: Paint, x: number, y: number, rx: number, ry: number, color: string, angle = 0) {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
  c.fill();
}

const petalColors: Record<string,[string,string,string]> = {
  // base, tip, shine
  Clover: ['#ff7fb6','#ffb3d6','#ffe3f0'],
  Cornflower: ['#4f6bff','#8fa6ff','#dce4ff'],
  Poppy: ['#ff4a3d','#ff8a5c','#ffd0b8'],
  Sunflower: ['#ffb800','#ffdb3d','#fff6b0'],
};
function flowerSprite(kind: string) {
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 432;
  const c = sprite.getContext('2d')!;
  c.scale(3,3);
  c.lineJoin = 'round'; c.lineCap = 'round';
  const x = 72, y = 72;
  const gold = kind === 'Sunflower';
  const poppy = kind === 'Poppy', blue = kind === 'Cornflower';
  const count = poppy ? 5 : blue ? 9 : gold ? 14 : 8;
  const [base,tip,shine] = petalColors[kind] ?? petalColors.Clover!;
  for (let ring = 0; ring < 2; ring++) {
    for (let i = 0; i < count; i++) {
      const a = i * Math.PI * 2 / count + ring * Math.PI / count;
      const length = (ring ? 46 : 64) * (1 + .04*Math.sin(i*7));
      const breadth = poppy ? 30 : blue ? 14 : gold ? 11 : 18;
      c.save(); c.translate(x,y); c.rotate(a);
      const fill = c.createLinearGradient(0,0,length,0);
      fill.addColorStop(0,ring ? tip : base); fill.addColorStop(1,ring ? shine : tip);
      c.beginPath(); c.moveTo(6,0);
      c.bezierCurveTo(16,-breadth,length-4,-breadth*1.05,length,0);
      c.bezierCurveTo(length-4,breadth*1.05,16,breadth,6,0);
      c.fillStyle = fill; c.fill();
      c.strokeStyle = ink; c.lineWidth = 2.4; c.stroke();
      // A glossy streak on each petal.
      c.strokeStyle = '#ffffffb0'; c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(length*.45,-breadth*.35); c.quadraticCurveTo(length*.7,-breadth*.45,length*.84,-breadth*.22); c.stroke();
      c.restore();
    }
  }
  // Big golden pollen button.
  oval(c,x,y,21,21,gold ? '#8a4b1f' : '#ffb21e');
  c.strokeStyle = ink; c.lineWidth = 2.6; c.stroke();
  oval(c,x,y+2,17,16,gold ? '#b06a2a' : '#ffd23f');
  for(let i=0;i<60;i++){
    const a=i*2.39996, d=15*Math.sqrt(i/60);
    oval(c,x+Math.cos(a)*d,y+2+Math.sin(a)*d,1.4,1.4,i%2 ? '#ffe46b' : '#ffcb2f');
  }
  oval(c,x-7,y-8,6,3.4,'#ffffffc0',-.5);
  return sprite;
}

const flowers = new Map(['Clover','Cornflower','Poppy','Sunflower'].map(name => [name,flowerSprite(name)]));
export function blossom(c: Paint, x: number, y: number, r: number, name: string) {
  const size = r * 2.4;
  c.drawImage(flowers.get(name)!, x-size/2,y-size/2,size,size);
}

export function hive(c: Paint,w: number,h: number,scale: number) {
  const r=Math.min(w*.23,h*.28)*scale;
  c.save(); c.translate(w*.5,h*.49); c.scale(r,r);
  c.lineJoin='round'; c.lineCap='round';
  const line=Math.max(.018,2.2/Math.max(1,r));
  // Place the balcony floor at the flight center, directly below the door.
  for(let i=0;i<6;i++) {
    const y=-1.52+i*.25, rx=.50+.49*Math.sin((i+.4)*Math.PI/6);
    c.beginPath(); c.ellipse(0,y,rx,.32,0,0,Math.PI*2);
    c.fillStyle=i%2 ? '#ffb627' : '#ffc94a'; c.fill();
    c.strokeStyle=ink; c.lineWidth=line; c.stroke();
    oval(c,-rx*.35,y-.14,rx*.32,.06,'#fff1b8aa');
  }
  // A dripping honey door.
  c.beginPath(); c.ellipse(0,-.52,.38,.50,0,0,Math.PI*2); c.fillStyle='#d07a2a'; c.fill();
  c.strokeStyle=ink; c.lineWidth=line; c.stroke();
  c.beginPath(); c.ellipse(0,-.49,.29,.44,0,0,Math.PI*2); c.fillStyle='#4a2a24'; c.fill();
  c.fillStyle='#ffb21e';
  c.beginPath(); c.moveTo(-.36,-.78); c.quadraticCurveTo(0,-1.12,.36,-.78);
  c.lineTo(.30,-.72); c.quadraticCurveTo(.24,-.55,.18,-.72); c.quadraticCurveTo(.05,-.6,-.05,-.74);
  c.quadraticCurveTo(-.16,-.5,-.24,-.73); c.closePath(); c.fill();
  c.strokeStyle=ink; c.lineWidth=line*.8; c.stroke();
  for(const side of [-1,1]){
    c.strokeStyle=ink; c.lineWidth=.07;
    c.beginPath(); c.moveTo(side*.27,.46); c.lineTo(side*.78,.02); c.stroke();
    c.strokeStyle='#b56a2e'; c.lineWidth=.04; c.stroke();
  }
  c.beginPath();c.roundRect(-.94,-.04,1.88,.24,.1);c.fillStyle='#b9692f';c.fill();
  c.strokeStyle=ink; c.lineWidth=line; c.stroke();
  c.beginPath(); c.ellipse(0,-.04,.94,.18,0,0,Math.PI*2); c.fillStyle='#ffd28a'; c.fill(); c.stroke();
  c.strokeStyle='#d29a5a'; c.lineWidth=.016;
  for(const seam of [-.57,-.2,.2,.57]){
    c.beginPath();c.moveTo(seam,-.17);c.lineTo(seam*1.16,.08);c.stroke();
  }
  oval(c,0,-.025,.22,.047,'#e6b06a');

  for(const side of [-1,1]){
    for(const n of [.55,.86]){
      c.strokeStyle=ink;c.lineWidth=.07;
      c.beginPath();c.moveTo(side*n,-.08);c.lineTo(side*n,-.38);c.stroke();
      c.strokeStyle='#b56a2e';c.lineWidth=.04;c.stroke();
      c.beginPath(); c.arc(side*n,-.38,.06,0,Math.PI*2); c.fillStyle='#ffd23f'; c.fill();
      c.strokeStyle=ink;c.lineWidth=line*.8;c.stroke();
    }
    c.strokeStyle=ink;c.lineWidth=.06;
    c.beginPath();c.moveTo(side*.55,-.33);c.lineTo(side*.86,-.33);c.stroke();
    c.strokeStyle='#b56a2e';c.lineWidth=.03;c.stroke();
  }
  c.restore();
}
