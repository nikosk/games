type Paint = CanvasRenderingContext2D;

function oval(c: Paint, x: number, y: number, rx: number, ry: number, color: string, angle = 0) {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
  c.fill();
}

function flowerSprite(kind: string) {
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 432;
  const c = sprite.getContext('2d')!;
  c.scale(3,3);
  const x = 72, y = 72, r = 60;
  const gold = kind === 'Sunflower';
  const poppy = kind === 'Poppy', blue = kind === 'Cornflower';
  const count = poppy ? 5 : blue ? 15 : gold ? 19 : 11;
  for (let ring = 0; ring < 2; ring++) {
    for (let i = 0; i < count; i++) {
      const a = i * Math.PI * 2 / count + ring * .19;
      const length = (ring ? 45 : 60) * (1 + .06*Math.sin(i*7));
      const breadth = poppy ? 29 : blue ? 7 : gold ? 10 : 14;
      c.save(); c.translate(x,y); c.rotate(a);
      const ink = c.createLinearGradient(0,0,length,0);
      ink.addColorStop(0,poppy ? '#76223b' : blue ? '#3d397f' : gold ? '#b76219' : '#aa536a');
      ink.addColorStop(.58,poppy ? '#f05a43' : blue ? '#7179da' : gold ? '#f5ae32' : '#e98c9e');
      ink.addColorStop(1,poppy ? '#ffa384' : blue ? '#c1cbff' : gold ? '#fff29b' : '#ffe0cc');
      c.fillStyle = ink;
      c.beginPath(); c.moveTo(6,0);
      c.bezierCurveTo(20,-breadth,length-9,-breadth,length, -2);
      c.bezierCurveTo(length-3, breadth, 20,breadth,6,0);
      c.fill();
      c.strokeStyle = gold ? '#ffe49b' : '#fbc4b9'; c.lineWidth=.65;
      c.beginPath(); c.moveTo(14,0); c.quadraticCurveTo(length*.74,-3,length-4,-2); c.stroke();
      c.restore();
    }
  }
  oval(c,x,y,18,18,gold ? '#945622' : '#c4822b');
  for(let i=0;i<176;i++){
    const a=i*2.39996, d=17*Math.sqrt(i/176);
    oval(c,x+Math.cos(a)*d,y+Math.sin(a)*d,.9,1.3,i%3 ? '#ffcf65' : '#ffe69a',a);
  }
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
  // Place the balcony floor at the flight center, directly below the door.
  for(let i=0;i<6;i++) {
    const y=-1.52+i*.25, rx=.50+.49*Math.sin((i+.4)*Math.PI/6);
    oval(c,0,y,rx,.32,'#99572c');
    oval(c,0,y-.045,rx*.97,.28,i%2 ? '#f1b34d' : '#f7c665');
  }
  oval(c,0,-.52,.38,.50,'#ac6e36');
  oval(c,0,-.49,.30,.45,'#56392c');
  for(const side of [-1,1]){
    c.strokeStyle='#714d35'; c.lineWidth=.07;
    c.beginPath(); c.moveTo(side*.27,.46); c.lineTo(side*.78,.02); c.stroke();
  }
  c.fillStyle='#956036';c.beginPath();c.roundRect(-.94,-.04,1.88,.24,.1);c.fill();
  oval(c,0,-.04,.94,.18,'#e6b778');
  c.strokeStyle='#c48c52'; c.lineWidth=.016;
  for(const seam of [-.57,-.2,.2,.57]){
    c.beginPath();c.moveTo(seam,-.17);c.lineTo(seam*1.16,.08);c.stroke();
  }
  oval(c,0,-.025,.22,.047,'#bd8c55');

  for(const side of [-1,1]){
    c.strokeStyle='#835b3c';c.lineWidth=.045;
    for(const n of [.55,.86]){
      c.beginPath();c.moveTo(side*n,-.08);c.lineTo(side*n,-.38);c.stroke();
      oval(c,side*n,-.38,.05,.05,'#ffc866');
    }
    c.beginPath();c.moveTo(side*.55,-.33);c.lineTo(side*.86,-.33);c.stroke();
  }
  c.restore();
}
