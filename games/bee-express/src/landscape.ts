export const soilHeight = -2.35;
const routeHeights = [-1.55,-1.4,7.4,0,9,0];

export function routeHeight(leg: number, fraction: number) {
  const start = routeHeights[leg] ?? 0;
  const end = routeHeights[leg+1] ?? 0;
  const t = Math.max(0,Math.min(1,fraction));
  return start+(end-start)*t*t*(3-2*t);
}

// Perspective shrinks features toward the horizon. The camera's distance
// above the soil determines how much ground passes under the bee.
export function landscape(c:CanvasRenderingContext2D,w:number,h:number,eye:number,distance:number,x:number) {
  const horizon = h*.49;
  const sky=c.createLinearGradient(0,0,0,horizon);
  sky.addColorStop(0,'#83cde8'); sky.addColorStop(1,'#e7f2db');
  c.fillStyle=sky; c.fillRect(0,0,w,horizon+1);
  c.fillStyle='#ffedb5'; c.beginPath();c.arc(w*.79,h*.15,h*.057,0,7);c.fill();
  for(let i=0;i<5;i++){
    const cx=((i*.24+.07+distance*.0008)%1.2-.08)*w, cy=h*(.12+(i%3)*.10);
    c.fillStyle='#fff9e8';
    for(let j=-1;j<2;j++){c.beginPath();c.ellipse(cx+j*h*.046,cy+Math.abs(j)*h*.009,h*.063,h*(.018+(1-Math.abs(j))*.012),0,0,7);c.fill();}
  }
  for(let layer=0;layer<2;layer++){
    c.fillStyle=layer?'#80a77b':'#abc8a3';
    c.beginPath();c.moveTo(0,horizon);
    for(let i=0;i<=70;i++){
      const u=i/70;
      c.lineTo(u*w,horizon+h*(.013*layer-.055-.035*Math.sin(u*19+layer+distance*.008)-.017*Math.cos(u*32+layer)+Math.min(.044,eye*.008)));
    }
    c.lineTo(w,horizon+1);c.lineTo(0,horizon+1);c.fill();
  }
  const ground=c.createLinearGradient(0,horizon,0,h);
  const rise=Math.max(0,Math.min(1,(eye-1)/5));
  ground.addColorStop(0,'#a8b87b');
  ground.addColorStop(.24,`hsl(${45+rise*32} 26% 55%)`);
  ground.addColorStop(.65,`hsl(${32+rise*32} 32% 51%)`);
  ground.addColorStop(1,`hsl(${27+rise*25} 32% 40%)`);
  c.fillStyle=ground;c.fillRect(0,horizon,w,h-horizon);
  const height=Math.max(.16,eye-soilHeight);
  // Moss islands, split leaves and pebble shadows give the soil a readable plane.
  for(let i=0;i<100;i++){
    const depth=(i*.729-distance*.62+1000)%23;
    const s=1/(.32+depth), gy=horizon+h*.31*height*s;
    const gx=w*(.5+(Math.sin(i*17.27)*3.3-x*.32)*s);
    const r=h*(.10+.065*Math.sin(i*7.9))*s*(1+rise*2.7);
    if(gy>h+r || gx < -r*2 || gx>w+r*2) continue;
    c.save();c.translate(gx,gy);c.scale(r,r*.34);
    if(i%3){
      c.fillStyle=i%2?'#8f9560':'#929d66';
      c.beginPath();c.moveTo(-1.5,0);
      c.bezierCurveTo(-1.8,-.6,-.65,-1.1,-.28,-.85);
      c.bezierCurveTo(.36,-1.24,1.58,-.50,1.4,.15);
      c.bezierCurveTo(1.33,.68,.34,1,-.12,.73);
      c.bezierCurveTo(-.74,1.03,-1.62,.55,-1.5,0);c.fill();
      c.fillStyle='#b2b782'; c.beginPath();c.ellipse(-.40,-.39,.60,.12,-.15,0,7);c.fill();
    } else {
      c.rotate(Math.sin(i)*.45);c.fillStyle=i%2?'#b47748':'#c99854';
      c.beginPath();c.moveTo(-1,0);c.quadraticCurveTo(-.1,-1.3,1,.05);c.quadraticCurveTo(.1,1,-1,0);c.fill();
      c.strokeStyle='#e2b676';c.lineWidth=.055;c.beginPath();c.moveTo(-1.15,.06);c.lineTo(.84,-.04);c.stroke();
    }
    c.restore();
  }
  for(let i=0;i<140;i++){
    const depth=(i*.397-distance*.62+1000)%20;
    const s=1/(.3+depth);
    const gy=horizon+h*.31*height*s;
    if(gy>h+30) continue;
    const gx=w*(.5+(Math.sin(i*76.3)*2.5-x*.32)*s);
    const r=h*(.009+.011*(i%4))*s;
    c.fillStyle=['#7b6648','#b9ac74','#a16e47','#83905b'][i%4]!;
    c.beginPath();c.ellipse(gx,gy,r*2,r*.46,-.2*Math.sin(i),0,7);c.fill();
    c.fillStyle='#e2c89b';c.beginPath();c.ellipse(gx-r*.3,gy-r*.23,r*.83,r*.15,0,0,7);c.fill();
  }
}
