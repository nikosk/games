const TAU=Math.PI*2;
export function paintBee(canvas: HTMLCanvasElement, time: number, settled: number, bank: number) {
  const c=canvas.getContext('2d')!;
  c.setTransform(2,0,0,2,0,0); c.clearRect(0,0,100,100);
  c.translate(50,50);
  // Feet reach below the abdomen before the wings fold over the bee's back.
  c.strokeStyle='#4a332a'; c.lineCap='round'; c.lineWidth=2;
  for(const side of [-1,1]) for(let i=0;i<3;i++){
    const y=-9+i*9;
    c.beginPath(); c.moveTo(side*8,y); c.lineTo(side*(14+settled*3),y+3);
    c.lineTo(side*(13+settled*8),y+7+settled*3); c.stroke();
  }
  c.save();
  c.beginPath(); c.ellipse(0,8,13,22,0,0,TAU); c.clip();
  const gold=c.createLinearGradient(-14,0,15,0);
  gold.addColorStop(0,'#a36622');gold.addColorStop(.4,'#ffcb52');gold.addColorStop(1,'#c18424');
  c.fillStyle=gold;c.fillRect(-15,-16,30,50);
  c.strokeStyle='#40332c'; c.lineWidth=6;
  for(const y of [2,13,24]){c.beginPath();c.moveTo(-15,y);c.quadraticCurveTo(0,y+7,15,y-1);c.stroke();}
  c.restore();
  c.fillStyle='#594330'; c.beginPath();c.ellipse(0,-14,12,10,0,0,TAU);c.fill();
  c.strokeStyle='#3c3428';c.lineWidth=1.7;
  for(const side of [-1,1]){
    c.beginPath();c.moveTo(side*5,-21);c.quadraticCurveTo(side*6,-30,side*12,-32);c.stroke();
  }
  c.fillStyle='#c69244';c.beginPath();c.ellipse(0,-5,14,12,0,0,TAU);c.fill();
  for(let i=0;i<32;i++){
    const angle=i*2.4,r=Math.sqrt(i/32);
    c.strokeStyle=i%3?'#edba65':'#836040';c.lineWidth=1.3;
    const px=Math.cos(angle)*r*13,py=-5+Math.sin(angle)*r*11;
    c.beginPath();c.moveTo(px,py);c.lineTo(px+Math.cos(angle)*2,py+2.2);c.stroke();
  }
  for(const side of [-1,1]){
    c.save();c.translate(side*7,-7);c.scale(side,1);
    const beat=Math.sin(time*71+bank*.35);
    c.rotate((.15+beat*.38)*(1-settled)+1.21*settled);
    c.scale(1-.17*settled,.85+.15*beat*(1-settled));
    c.fillStyle='rgba(232,250,231,.81)';c.strokeStyle='#90b7a3';c.lineWidth=.9;
    c.beginPath();c.moveTo(0,0);c.bezierCurveTo(12,-10,38,-15,37,-3);
    c.bezierCurveTo(34,8,10,8,0,0);c.fill();c.stroke();
    c.beginPath();c.moveTo(2,0);c.quadraticCurveTo(18,-2,34,-5);
    c.moveTo(14,-1);c.lineTo(22,4);c.moveTo(19,-2);c.lineTo(24,-9);c.stroke();
    c.restore();
  }
}
