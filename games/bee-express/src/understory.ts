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
  return {branch,root,vine,stalk,side,reach,stem,lift};
}

export function paintUnderstory(c:CanvasRenderingContext2D,w:number,h:number,row:number) {
  const {branch,root,vine,stalk,side,reach,stem,lift}=understory(w,h,row);
  // Carry each bough back to a trunk outside the flight lane.
  c.save(); c.translate(w*.5,h*.49); c.scale(side*w,h);
  c.fillStyle=row%2?'#76624e':'#8c7050';
  c.beginPath();c.moveTo(.83,.74);c.bezierCurveTo(.99,-.48,.78,-lift,.85,-lift-1.42);
  c.quadraticCurveTo(.87,-lift-1.7,.97,-lift-1.73);c.quadraticCurveTo(.90,-lift-.35,1.08,.74);c.fill();
  for(let n=0;n<11;n++){
    const angle=n*2.4;
    c.fillStyle=['#639060','#79a467','#96b77b'][n%3]!;
    c.beginPath();c.ellipse(.90+Math.cos(angle)*.22,-lift-1.47+Math.sin(angle)*.18,
      .16,.16,angle,0,7);c.fill();
  }
  c.restore();
  c.fillStyle=row%3?'#685340':'#796044';c.fill(branch);
  c.fillStyle='#54804a';c.fill(vine);c.fillStyle='#885e43';c.fill(root);c.fillStyle='#538151';c.fill(stalk);
  c.save();c.translate(w*.5,h*.49);c.scale(side*w,h);
  for(let i=0;i<5;i++) {
    const x=reach+.045*i, y=-.39-.03*i-lift;
    c.fillStyle=i%2?'#729959':'#476e48';c.beginPath();
    c.moveTo(x,y);c.quadraticCurveTo(x-.047,y-.08,x-.09,y-.065);
    c.quadraticCurveTo(x-.052,y+.003,x,y);c.fill();
  }
  c.strokeStyle='#c3996c';c.lineWidth=.003;
  c.beginPath();c.moveTo(-.5,.70);c.bezierCurveTo(-.31,.45,-.27,.26,-.07,.375);c.stroke();
  c.fillStyle='#acc675';c.beginPath();c.ellipse(stem-.059,.271,.012,.021,.22,0,Math.PI*2);c.fill();
  c.restore();
}
