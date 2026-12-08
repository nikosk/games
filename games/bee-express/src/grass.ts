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
    const hue=92+Math.round(b.noise*12);
    const light=33+Math.round(b.noise*6)+Math.min(15,4/scale);
    const shade=c.createLinearGradient(b.base-b.breadth,0,b.base+b.breadth,0);
    shade.addColorStop(0,`hsl(${hue} 31% ${light-8}%)`);
    shade.addColorStop(.48,`hsl(${hue} 39% ${light+4}%)`);
    shade.addColorStop(.67,`hsl(${hue-7} 39% ${light+17}%)`);
    shade.addColorStop(1,`hsl(${hue} 34% ${light}%)`);
    c.fillStyle=shade; c.fill(b.outline);
    // A folded blade catches light on one curved face.
    c.fillStyle = 'rgba(230,239,153,.13)';
    c.beginPath(); c.moveTo(b.base,b.root);
    c.quadraticCurveTo(b.bend,b.waist,b.end,b.tip);
    c.quadraticCurveTo(b.bend+b.breadth*.74,b.waist,b.base+b.breadth,b.root); c.fill();
    for(const vein of [-.54,0,.53]){
      c.strokeStyle=vein===0?'#d4df8c99':'#b8cd833b'; c.lineWidth=Math.max(.6,scale*(vein===0?1.8:1));
      c.beginPath(); c.moveTo(b.base+b.breadth*vein,b.root);
      c.quadraticCurveTo(b.bend+b.breadth*.69*vein,b.waist,b.end,b.tip); c.stroke();
    }
    if(i===0 && b.noise>.1){
      const t=.52, u=1-t;
      const dx=u*u*b.base+2*u*t*b.bend+t*t*b.end, dy=u*u*b.root+2*u*t*b.waist+t*t*b.tip;
      const r=h*.013*scale;
      c.fillStyle='#cee6bb98'; c.beginPath(); c.ellipse(dx,dy,r*.8,r,0,0,7); c.fill();
      c.fillStyle='#f6fff0'; c.beginPath(); c.arc(dx-r*.25,dy-r*.35,r*.23,0,7); c.fill();
    }
  }
}
