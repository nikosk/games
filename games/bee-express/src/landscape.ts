import { ink, outline } from './ink';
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
function cloud(c:CanvasRenderingContext2D,cx:number,cy:number,u:number) {
  const puffs=[[-1.25,.25,.55],[-.6,-.15,.75],[.2,-.35,.9],[1,-.05,.7],[1.55,.3,.5]] as const;
  c.beginPath();
  for(const [dx,dy,r] of puffs){c.moveTo(cx+dx*u+r*u,cy+dy*u);c.arc(cx+dx*u,cy+dy*u,r*u,0,Math.PI*2);}
  c.rect(cx-1.25*u,cy+.1*u,2.8*u,.75*u);
  c.save(); c.lineWidth=Math.max(2,u*.13); c.strokeStyle=ink; c.lineJoin='round'; c.stroke(); c.restore();
  c.fillStyle='#ffffff'; c.fill();
  c.fillStyle='#d6ecff';
  c.beginPath(); c.ellipse(cx+.15*u,cy+.62*u,1.35*u,.22*u,0,0,Math.PI*2); c.fill();
}

function sun(c:CanvasRenderingContext2D,x:number,y:number,r:number,t:number) {
  c.save(); c.translate(x,y);
  c.rotate(t*.0012);
  c.fillStyle='#fff4a8';
  for(let i=0;i<12;i++){
    c.rotate(Math.PI/6);
    c.beginPath();c.moveTo(r*1.18,-r*.16);c.lineTo(r*1.62,0);c.lineTo(r*1.18,r*.16);c.closePath();c.fill();
  }
  c.restore();
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);
  c.fillStyle='#ffd83d';c.fill();outline(c,Math.max(2,r*.09));
  c.fillStyle='#fff6b8';c.beginPath();c.arc(x-r*.35,y-r*.35,r*.28,0,Math.PI*2);c.fill();
  // A sleepy smile keeps the sky friendly.
  c.lineWidth=Math.max(1.5,r*.07);c.strokeStyle=ink;
  for(const side of [-1,1]){c.beginPath();c.arc(x+side*r*.33,y-r*.02,r*.13,Math.PI*1.1,Math.PI*1.9);c.stroke();}
  c.beginPath();c.arc(x,y+r*.18,r*.3,.15*Math.PI,.85*Math.PI);c.stroke();
  c.fillStyle='#ff9d7c88';
  for(const side of [-1,1]){c.beginPath();c.ellipse(x+side*r*.55,y+r*.22,r*.15,r*.09,0,0,Math.PI*2);c.fill();}
}

export function landscape(c:CanvasRenderingContext2D,w:number,h:number,eye:number,distance:number,x:number) {
  const horizon = h*.49;
  const sky=c.createLinearGradient(0,0,0,horizon);
  sky.addColorStop(0,'#3fb7f0'); sky.addColorStop(.7,'#9fe0ff'); sky.addColorStop(1,'#e4f8ff');
  c.fillStyle=sky; c.fillRect(0,0,w,horizon+1);
  sun(c,w*.82,h*.14,h*.06,distance*60);
  for(let i=0;i<5;i++){
    const cx=((i*.24+.07+distance*.0008)%1.2-.08)*w, cy=h*(.10+(i%3)*.09);
    cloud(c,cx,cy,h*(.034+(i%2)*.01));
  }
  const hills=[['#9fd98a','#7fc36d'],['#6cc25a','#4fa847']];
  for(let layer=0;layer<2;layer++){
    c.beginPath();c.moveTo(-4,horizon+2);
    for(let i=0;i<=70;i++){
      const u=i/70;
      c.lineTo(u*w,horizon+h*(.013*layer-.055-.035*Math.sin(u*(layer?11:7)+layer+distance*.008)-.017*Math.cos(u*(layer?17:13)+layer)+Math.min(.044,eye*.008)));
    }
    c.lineTo(w+4,horizon+2);c.closePath();
    c.fillStyle=hills[layer]![0]!;c.fill();
    outline(c,Math.max(1.5,h*.003));
    // Little lollipop trees dot the far hills.
    if(layer===0) for(let i=0;i<9;i++){
      const u=((i*.131+.05+distance*.0011)%1.1)-.05;
      const ty=horizon+h*(-.055-.035*Math.sin(u*7+distance*.008)-.017*Math.cos(u*13)+Math.min(.044,eye*.008));
      const tx=u*w, tr=h*.014;
      c.fillStyle='#8a5a3b';c.fillRect(tx-tr*.18,ty-tr*1.4,tr*.36,tr*1.4);
      c.beginPath();c.arc(tx,ty-tr*1.6,tr,0,Math.PI*2);c.fillStyle=i%3?'#58b548':'#3e9c43';c.fill();
      outline(c,Math.max(1,h*.002));
    }
  }
  const ground=c.createLinearGradient(0,horizon,0,h);
  const rise=Math.max(0,Math.min(1,(eye-1)/5));
  ground.addColorStop(0,`hsl(${100-rise*10} 55% 58%)`);
  ground.addColorStop(.3,`hsl(${96-rise*14} 52% 50%)`);
  ground.addColorStop(1,`hsl(${92-rise*16} 50% 38%)`);
  c.fillStyle=ground;c.fillRect(0,horizon,w,h-horizon);
  const height=Math.max(.16,eye-soilHeight);
  // Clover patches, fallen petals and pebbles give the meadow floor a readable plane.
  for(let i=0;i<145;i++){
    const depth=(i*.729-distance*.62+1000)%23;
    const s=1/(.32+depth), gy=horizon+h*.31*height*s;
    const gx=w*(.5+(Math.sin(i*17.27)*3.3-x*.32)*s);
    const r=h*(.10+.065*Math.sin(i*7.9))*s*(1+rise*2.7);
    if(gy>h+r || gx < -r*2 || gx>w+r*2) continue;
    const lw=Math.max(.8,r*.06);
    c.save();c.translate(gx,gy);c.scale(r,r*.34);
    if(i%3){
      c.beginPath();c.moveTo(-1.5,0);
      c.bezierCurveTo(-1.8,-.6,-.65,-1.1,-.28,-.85);
      c.bezierCurveTo(.36,-1.24,1.58,-.50,1.4,.15);
      c.bezierCurveTo(1.33,.68,.34,1,-.12,.73);
      c.bezierCurveTo(-.74,1.03,-1.62,.55,-1.5,0);
      c.fillStyle=i%2?'#3f9a3d':'#4aa845';c.fill();
      c.restore(); c.save(); c.translate(gx,gy);
      // Tiny daisies sprinkled on some patches.
      if(i%4===1 || i%4===2){
        for(let k=0;k<3;k++){
          const dx=(k-1)*r*.7, dy=-r*.12*(k%2);
          c.fillStyle='#fffdf4';
          for(let p=0;p<5;p++){c.beginPath();c.ellipse(dx+Math.cos(p*1.257)*r*.11,dy+Math.sin(p*1.257)*r*.05,r*.08,r*.04,p*1.257,0,Math.PI*2);c.fill();}
          c.fillStyle='#ffc53a';c.beginPath();c.ellipse(dx,dy,r*.06,r*.035,0,0,Math.PI*2);c.fill();
        }
      }
    } else {
      c.rotate(Math.sin(i)*.45);
      c.beginPath();c.moveTo(-1,0);c.quadraticCurveTo(-.1,-1.3,1,.05);c.quadraticCurveTo(.1,1,-1,0);
      c.fillStyle=i%2?'#ff8fa8':'#ffb34a';c.fill();
      c.restore(); c.save(); c.translate(gx,gy); c.rotate(Math.sin(i)*.45); c.scale(r,r*.34);
      c.beginPath();c.moveTo(-1,0);c.quadraticCurveTo(-.1,-1.3,1,.05);c.quadraticCurveTo(.1,1,-1,0);
      c.resetTransform(); c.restore(); c.save();
      c.lineWidth=lw; c.strokeStyle=ink; c.stroke();
    }
    c.restore();
  }
  for(let i=0;i<140;i++){
    const depth=(i*.397-distance*.62+1000)%20;
    const s=1/(.3+depth);
    const gy=horizon+h*.31*height*s;
    if(gy>h+30) continue;
    const gx=w*(.5+(Math.sin(i*76.3)*2.5-x*.32)*s);
    const r=h*(.006+.005*(i%4))*s;
    c.beginPath();c.ellipse(gx,gy,r*1.6,r*.7,-.2*Math.sin(i),0,7);
    c.fillStyle=['#c9b8a6','#e8dcc4','#b4a596','#d9c9b0'][i%4]!;c.fill();
    if(r>1.2) outline(c,Math.max(.7,r*.22));
    c.fillStyle='#ffffffaa';c.beginPath();c.ellipse(gx-r*.5,gy-r*.25,r*.5,r*.16,0,0,7);c.fill();
  }
}
