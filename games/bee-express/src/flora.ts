import { blossom } from './garden';
import { stops } from './meadow';
import { ink } from './ink';
// Small botanical illustrations shared by the plants along each stretch.
function sprig(patch: number) {
  const sprite = document.createElement('canvas');
  sprite.width = 160; sprite.height = 270;
  const c=sprite.getContext('2d')!;
  c.translate(78,265);
  c.lineCap='round';
  function leaf(x:number,y:number,a:number,length:number,width:number,color:string) {
    c.save();c.translate(x,y);c.rotate(a);
    c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(length*.46,-width,length,0);
    c.quadraticCurveTo(length*.5,width,0,0);c.fillStyle=color;c.fill();
    c.strokeStyle='#1d5a2a';c.lineWidth=1;c.lineJoin='round';c.stroke();c.restore();
  }
  c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-15,-108,12,-243);
  c.strokeStyle=ink;c.lineWidth=8;c.stroke();
  c.strokeStyle=['#2f9a3c','#3fa84a','#6a9a2c','#5e9a32'][patch]!;c.lineWidth=4.5;c.stroke();
  for(let i=0;i<10;i++){
    const side=i%2 ? 1 : -1;
    const y=-20-i*22, x=-5+(i/10)**2*17;
    c.save();c.translate(x,y);c.scale(side,1);
    if(patch===0) {
      // Fern pinnae have paired leaflets tapering toward each tip.
      const length=65-i*4;
      for(let j=0;j<7;j++){
        leaf(j*length/8,-j*3,-.93,19-j*1.9,5,'#3fae4f');
        leaf(j*length/8,-j*3,.16,17-j*1.7,4,'#7fd65c');
      }
    } else if(patch===1 && i>2) {
      c.strokeStyle='#2f9a3c';c.lineWidth=2;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(23,-17,30,-5);c.stroke();
      c.fillStyle='#a37cff';c.beginPath();c.moveTo(24,-6);
      c.bezierCurveTo(30,-16,39,-4,40,9);c.lineTo(45,15);c.quadraticCurveTo(33,22,22,11);c.fill();c.strokeStyle=ink;c.lineWidth=1.6;c.stroke();
      leaf(28,0,.98,14,2,'#efe2ff');
    } else if(patch===2 && i>3) {
      for(let j=0;j<5;j++)leaf(j*4,-j*2,-.8,20-j,5,j%2?'#ffc94a':'#ff9b3d');
    } else if(patch===3 && i>3) {
      for(let j=0;j<7;j++){
        const px=j*4,py=-j*2+Math.sin(j*3)*6;
        c.fillStyle=j%2?'#ff6f91':'#ffd84d';c.beginPath();c.arc(px,py,4+j%3,0,7);c.fill();c.strokeStyle=ink;c.lineWidth=1.4;c.stroke();
      }
    } else leaf(0,0,-.52,46-i*2,9,'#4dbb4f');
    c.restore();
  }
  return sprite;
}
const patches=[0,1,2,3].map(sprig);
export function drawFlora(c:CanvasRenderingContext2D,w:number,h:number,row:number,scale:number,gap:number) {
  const patch=Math.min(3,Math.max(0,Math.floor(row/6)));
  const side=row%2 ? -1 : 1;
  const size=h*(.59+.14*Math.sin(row*7))*scale;
  const x=w*(.5+(gap+side*.88)*.4*scale);
  const y=h*(.49+.58*scale);
  // Smaller flowering sprigs flank the tall plant and leave the middle open.
  for (const flank of [-1,1]) {
    const sizeRatio=.42+.14*Math.sin(row*3.1+flank);
    const sprigHeight=size*sizeRatio;
    const px=w*(.5+(gap+flank*(1.12+.17*Math.sin(row+flank)))*.4*scale);
    const base=y+h*.12*scale;
    c.drawImage(patches[patch]!,px-sprigHeight*.29,base-sprigHeight,sprigHeight*.59,sprigHeight);
    blossom(c,px+sprigHeight*.026,base-sprigHeight*.91,sprigHeight*.13,stops[patch]!.name);
  }
  c.drawImage(patches[patch]!,x-size*.29,y-size,size*.59,size);
}
