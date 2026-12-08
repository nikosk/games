import { strokePath } from './ink';
// One cross section every 1.6 seconds of unobstructed flight. The sixth sits
// at the blossom, and the next leg continues from that same point in the grass.
export const spacing = 1.6;
export const legLength = spacing * 6;
import { stops } from './meadow';

function pattern(row: number, blade: number, side: number) {
  return Math.sin(row*13.47 + blade*5.31 + side*8.15);
}
export function gap(row: number) {
  if (row > 0 && row % 6 === 0) return stops[row/6-1]?.x ?? 0;
  return .62*Math.sin(row*1.73+.2);
}
export function hasGrass(row:number,side:number) { return row%4===0 || side===(row%2 ? 1 : -1); }
export function grassBlade(w: number,h: number,row: number,index: number,side: number,scale: number) {
  const noise = pattern(row,index,side);
  const mid = gap(row) + side*(.49 + index*.43 + noise*.055);
  const base = w*(.5+mid*.4*scale);
  const root = h*(.49+.729*scale);
  const tip = h*(.49-(.66+.39*noise)*scale);
  const reach = side*(.025 + .16*noise)*w*scale;
  const breadth = w*(.050+.016*noise)*scale;
  const bend = base + reach*.38 + side*w*.052*scale*Math.sin(row*1.63+index);
  const waist = h*(.49-.08*scale);
  const end = base+reach;
  const outline = new Path2D();
  outline.moveTo(base-breadth,root);
  outline.quadraticCurveTo(bend-breadth*.78,waist,end,tip);
  outline.quadraticCurveTo(bend+breadth*.74,waist,base+breadth,root);
  outline.closePath();
  return {outline,base,root,tip,end,bend,waist,breadth,noise};
}

export function grassRow(c: CanvasRenderingContext2D,w: number,h: number,row: number,scale: number) {
  for(const side of [-1,1]) for(let i=3;i>=0;i--){
    if (!hasGrass(row,side)) continue;
    const b=grassBlade(w,h,row,i,side,scale);
    if(Math.max(b.base,b.end)+b.breadth<0 || Math.min(b.base,b.end)-b.breadth>w) continue;
    const hue=98+Math.round(b.noise*14);
    const light=42+Math.round(b.noise*6)+Math.min(12,3/scale);
    c.fillStyle='#1f4a1a40';
    c.beginPath(); c.ellipse(b.base,b.root,b.breadth*1.9,b.breadth*.4,0,0,7); c.fill();
    // Cartoon cel shading: a flat body, a darker fold and a bright rim.
    c.fillStyle=`hsl(${hue} 62% ${light}%)`; c.fill(b.outline);
    c.fillStyle=`hsl(${hue+4} 58% ${light-11}%)`;
    c.beginPath(); c.moveTo(b.base-b.breadth,b.root);
    c.quadraticCurveTo(b.bend-b.breadth*.78,b.waist,b.end,b.tip);
    c.quadraticCurveTo(b.bend-b.breadth*.2,b.waist,b.base-b.breadth*.25,b.root); c.fill();
    c.strokeStyle=`hsl(${hue-12} 80% ${Math.min(82,light+26)}%)`;
    c.lineWidth=Math.max(1,b.breadth*.16); c.lineCap='round';
    c.beginPath(); c.moveTo(b.base+b.breadth*.45,b.root);
    c.quadraticCurveTo(b.bend+b.breadth*.38,b.waist,b.end+(b.base-b.end)*.12,b.tip+(b.root-b.tip)*.12); c.stroke();
    const edge=new Path2D();
    edge.moveTo(b.base-b.breadth,b.root);
    edge.quadraticCurveTo(b.bend-b.breadth*.78,b.waist,b.end,b.tip);
    edge.quadraticCurveTo(b.bend+b.breadth*.74,b.waist,b.base+b.breadth,b.root);
    strokePath(c,edge,Math.max(1.2,4.2*scale));
    if(i===0 && b.noise>.1){
      const t=.52, u=1-t;
      const dx=u*u*b.base+2*u*t*b.bend+t*t*b.end, dy=u*u*b.root+2*u*t*b.waist+t*t*b.tip;
      const r=h*.014*scale;
      c.fillStyle='#bdf3ffcc'; c.beginPath(); c.ellipse(dx,dy,r*.8,r,0,0,7); c.fill();
      c.lineWidth=Math.max(.8,r*.18); c.strokeStyle='#2c1e2f'; c.stroke();
      c.fillStyle='#ffffff'; c.beginPath(); c.arc(dx-r*.25,dy-r*.35,r*.25,0,7); c.fill();
    }
  }
}
