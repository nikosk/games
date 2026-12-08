const colors=['#ffc63d','#ff8392','#8be0d0','#bb9beb','#fff2ab','#f89d53'];
export function confetti(c:CanvasRenderingContext2D,x:number,y:number,size:number,time:number,home:boolean) {
  const bursts=home?5:2;
  for(let burst=0;burst<bursts;burst++){
    const t=time-burst*(home?.48:.23);
    if(t<0 || t>1.45) continue;
    c.save(); c.globalAlpha=Math.min(1,(1.45-t)*2.8);
    for(let i=0;i<32;i++){
      const a=i*2.39996+burst*.8;
      const speed=(.64+.62*Math.sin(i*17)**2)*size*(home?2.45:1.55);
      const px=x+Math.cos(a)*speed*t;
      const py=y-size*.1-(.85+Math.abs(Math.sin(a)))*speed*t+size*2.25*t*t;
      c.save();c.translate(px,py);c.rotate(a+t*(3+i%6));c.scale(.4+.6*Math.abs(Math.cos(t*7+a)),1);
      c.fillStyle=colors[(i+burst)%colors.length]!;
      if(i%3){c.fillRect(-size*.033,-size*.018,size*.092,size*.052);}
      else{c.beginPath();c.ellipse(0,0,size*.038,size*.023,0,0,7);c.fill();}
      c.restore();
    }
    c.restore();
  }
}
