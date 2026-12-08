import { blossom } from './garden';
import { stops } from './meadow';
import { strokePath } from './ink';
// The same filled silhouettes are used for drawing and contact at flight depth.
export function understory(w: number, h: number, row: number) {
  const side = row % 2 ? 1 : -1;
  const x = (n: number) => w*(.5+side*n);
  const y = (n: number) => h*(.49+n);
  const reach = .04+.12*Math.sin(row*1.72);
  // Branches form staggered boughs in the canopy and occasional low bush limbs.
  const lift = row%4===1 ? .35 : 1.4 + (row%5)*.37;
  const by = (n:number) => y(n-lift);
  const branch = new Path2D();
  branch.moveTo(x(.90),by(-.25));
  branch.bezierCurveTo(x(.62),by(-.31),x(.32),by(-.62),x(reach),by(-.39));
  branch.bezierCurveTo(x(.32),by(-.68),x(.61),by(-.42),x(.90),by(-.40));
  branch.closePath();
  branch.moveTo(x(.42),by(-.49)); branch.quadraticCurveTo(x(.33),by(-.58),x(.27),by(-.77));
  branch.quadraticCurveTo(x(.38),by(-.55),x(.50),by(-.48)); branch.closePath();
  const root = new Path2D();
  root.moveTo(x(-.87),y(.78));
  root.bezierCurveTo(x(-.46),y(.72),x(-.34),y(.19),x(-.03),y(.38));
  root.quadraticCurveTo(x(.06),y(.46),x(.24),y(.49));
  root.bezierCurveTo(x(-.18),y(.51),x(-.22),y(.13),x(-.53),y(.85)); root.closePath();
  const vine=new Path2D();
  vine.moveTo(x(-.90),y(.69));vine.bezierCurveTo(x(-.64),y(.41),x(-.51),y(.85),x(-.37),y(.64));
  vine.bezierCurveTo(x(-.27),y(.52),x(-.41),y(.50),x(-.40),y(.61));
  vine.bezierCurveTo(x(-.39),y(.53),x(-.30),y(.54),x(-.38),y(.63));
  vine.bezierCurveTo(x(-.52),y(.82),x(-.63),y(.40),x(-.90),y(.68));vine.closePath();
  const stalk = new Path2D();
  const stem = .23+.09*Math.sin(row);
  stalk.moveTo(x(stem),y(.92));stalk.quadraticCurveTo(x(stem-.1),y(.48),x(stem-.06),y(.27));
  stalk.quadraticCurveTo(x(stem-.11),y(.41),x(stem-.21),y(.35));
  stalk.quadraticCurveTo(x(stem-.13),y(.33),x(stem-.072),y(.38));
  stalk.quadraticCurveTo(x(stem-.08),y(.57),x(stem+.04),y(.92));stalk.closePath();
  // A shorter bough grows from the same trunk at a different height.
  const trunkX=x(.90);
  const heightOffset=h*(row%2 ? -.52 : .46);
  const branchPlacement=new DOMMatrix().translate(trunkX,heightOffset)
    .scale(.68+.08*Math.sin(row),1).translate(-trunkX,0);
  const secondBranch=new Path2D();
  secondBranch.addPath(branch,branchPlacement);
  return {branch,branchPlacement,secondBranch,root,vine,stalk,side,reach,stem,lift};
}

export function paintUnderstory(c:CanvasRenderingContext2D,w:number,h:number,row:number) {
  const {branch,branchPlacement,secondBranch,root,vine,stalk,side,reach,stem,lift}=understory(w,h,row);
  // The caller scales the context by depth; keep ink weight steady on screen.
  const unit=Math.max(.02,Math.abs(c.getTransform().a)/Math.min(2,window.devicePixelRatio||1));
  const line=Math.max(1.2,4.2*unit)/unit;
  const m=new DOMMatrix().translate(w*.5,h*.49).scale(side*w,h);
  // Carry each bough back to a trunk outside the flight lane.
  c.save(); c.translate(w*.5,h*.49); c.scale(side*w,h);
  const trunk=new Path2D();
  trunk.moveTo(.83,.74);trunk.bezierCurveTo(.99,-.48,.78,-lift,.85,-lift-1.42);
  trunk.quadraticCurveTo(.87,-lift-1.7,.97,-lift-1.73);trunk.quadraticCurveTo(.90,-lift-.35,1.08,.74);
  c.restore();
  const world=new Path2D(); world.addPath(trunk,m);
  c.fillStyle=row%2?'#a0643a':'#b5733f';c.fill(world);
  strokePath(c,world,line);
  c.save(); c.translate(w*.5,h*.49); c.scale(side*w,h);
  // Bark stripes.
  c.strokeStyle='#7a4526'; c.lineWidth=.006;
  for(let k=0;k<5;k++){const ky=-lift-1.3+k*.4; c.beginPath();c.moveTo(.88,ky);c.quadraticCurveTo(.92,ky-.05,.95,ky+.02);c.stroke();}
  c.restore();
  paintCanopy(c,m,line,.90,-lift-1.47);
  c.fillStyle=row%3?'#a5683c':'#b97a44';c.fill(secondBranch);strokePath(c,secondBranch,line);c.fill(branch);strokePath(c,branch,line);
  c.fillStyle='#38a24b';c.fill(vine);strokePath(c,vine,line*.8);
  c.fillStyle='#c27a46';c.fill(root);strokePath(c,root,line);
  c.fillStyle='#3fae4f';c.fill(stalk);strokePath(c,stalk,line*.8);
  for(let i=0;i<5;i++) {
    const x=reach+.045*i, y=-.39-.03*i-lift;
    const leaf=new Path2D();
    leaf.moveTo(x,y);leaf.quadraticCurveTo(x-.047,y-.08,x-.09,y-.065);
    leaf.quadraticCurveTo(x-.052,y+.003,x,y);
    const lq=new Path2D(); lq.addPath(leaf,m);
    const secondLeaf=new Path2D();secondLeaf.addPath(lq,branchPlacement);
    c.fillStyle=i%2?'#6ccf55':'#35a046';c.fill(secondLeaf);strokePath(c,secondLeaf,line*.7);
    c.fill(lq);strokePath(c,lq,line*.7);
  }
  if (row%3!==0) {
    const kind=stops[Math.min(stops.length-1,Math.floor(row/6))]!.name;
    const twigTips=[[reach,-.39],[.27,-.77]] as const;
    for (const [tx,ty] of twigTips) {
      const tip=branchPlacement.transformPoint({x:w*(.5+side*tx), y:h*(.49+ty-lift)});
      blossom(c,tip.x,tip.y,h*.036,kind);
    }
  }
  c.save();c.translate(w*.5,h*.49);c.scale(side*w,h);
  c.strokeStyle='#f0b27a';c.lineWidth=.004;
  c.beginPath();c.moveTo(-.5,.70);c.bezierCurveTo(-.31,.45,-.27,.26,-.07,.375);c.stroke();
  c.restore();
  const bud=new Path2D(); bud.ellipse(stem-.059,.271,.014,.024,.22,0,Math.PI*2);
  const bq=new Path2D(); bq.addPath(bud,m);
  c.fillStyle='#ff7aa2';c.fill(bq);strokePath(c,bq,line*.7);
}

export function paintCanopy(c:CanvasRenderingContext2D,m:DOMMatrix,line:number,centerX:number,centerY:number) {
  // Puffy canopy: dark back puffs, bright front puffs, each outlined.
  for(let n=0;n<11;n++){
    const angle=n*2.4;
    const p=new Path2D();
    const cx=centerX+Math.cos(angle)*.22, cy=centerY+Math.sin(angle)*.18;
    p.ellipse(cx,cy,.16,.16,angle,0,7);
    const q=new Path2D(); q.addPath(p,m);
    c.fillStyle=['#2f9a3c','#45b44a','#6ccf55'][n%3]!; c.fill(q);
    strokePath(c,q,line);
    const shine=new Path2D(); shine.ellipse(cx-.04,cy-.07,.06,.035,-.3,0,7);
    const sq=new Path2D(); sq.addPath(shine,m);
    c.fillStyle='#ffffff40'; c.fill(sq);
  }
}
