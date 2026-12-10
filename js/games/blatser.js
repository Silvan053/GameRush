// Blaster Arena: speler 1 = WASD + F, speler 2 = pijltjes + Enter
function blaster(st,say){
  const my=gen,W=900,H=520,k={},walls=[[200,110,30,170],[670,240,30,170],[400,60,100,30],[400,430,100,30],[425,225,50,70]];
  st.innerHTML=`<canvas width="${W}" height="${H}" class="cv"></canvas>`;const x=st.firstChild.getContext("2d");
  const P=[{x:70,y:H/2,dx:1,dy:0,hp:5,cd:0,hit:0,c:"#FF5A7A"},{x:W-70,y:H/2,dx:-1,dy:0,hp:5,cd:0,hit:0,c:"#3F7BFF"}],B=[];
  const K=[["w","s","a","d","f"],["arrowup","arrowdown","arrowleft","arrowright","enter"]];
  document.onkeydown=e=>{k[e.key.toLowerCase()]=1;if(e.key.startsWith("Arrow")||e.key=="Enter")e.preventDefault()};
  document.onkeyup=e=>{k[e.key.toLowerCase()]=0};
  const solid=(px,py,r)=>px<r||py<r||px>W-r||py>H-r||walls.some(([a,b,w,h])=>px>a-r&&px<a+w+r&&py>b-r&&py<b+h+r);
  const draw=()=>{x.fillStyle="#0D1322";x.fillRect(0,0,W,H);x.strokeStyle="rgba(141,176,255,.07)";
    for(let i=0;i<W;i+=40){x.beginPath();x.moveTo(i,0);x.lineTo(i,H);x.stroke()}for(let i=0;i<H;i+=40){x.beginPath();x.moveTo(0,i);x.lineTo(W,i);x.stroke()}
    x.fillStyle="#24304f";walls.forEach(w=>x.fillRect(...w));
    B.forEach(b=>{x.fillStyle=P[b.o].c;x.shadowColor=P[b.o].c;x.shadowBlur=12;x.beginPath();x.arc(b.x,b.y,5,0,7);x.fill()});x.shadowBlur=0;
    P.forEach((p,i)=>{x.save();x.translate(p.x,p.y);x.strokeStyle=p.c;x.lineWidth=9;x.beginPath();x.moveTo(0,0);x.lineTo(p.dx*28,p.dy*28);x.stroke();
      x.fillStyle=p.hit>0?"#fff":p.c;if(p.hit>0)p.hit--;x.beginPath();x.arc(0,0,17,0,7);x.fill();x.restore();
      x.fillStyle=p.c;x.font="800 18px Archivo,sans-serif";x.textAlign=i?"right":"left";x.fillText(S.n[i]+"  "+"♥".repeat(p.hp),i?W-16:16,30)})};
  const loop=()=>{if(my!=gen)return;
    P.forEach((p,i)=>{const[u,d,l,r,f]=K[i],mx=(k[r]?1:0)-(k[l]?1:0),my2=(k[d]?1:0)-(k[u]?1:0);
      if(mx||my2){const n=Math.hypot(mx,my2);p.dx=mx/n;p.dy=my2/n;const nx=p.x+p.dx*3.6,ny=p.y+p.dy*3.6;if(!solid(nx,p.y,17))p.x=nx;if(!solid(p.x,ny,17))p.y=ny}
      if(p.cd>0)p.cd--;if(k[f]&&!p.cd){p.cd=16;B.push({x:p.x+p.dx*24,y:p.y+p.dy*24,vx:p.dx*9,vy:p.dy*9,o:i,b:1})}});
    for(let j=B.length-1;j>=0;j--){const b=B[j];
      b.x+=b.vx;if(solid(b.x,b.y,4)){if(b.b--){b.vx=-b.vx;b.x+=b.vx}else{B.splice(j,1);continue}}
      b.y+=b.vy;if(solid(b.x,b.y,4)){if(b.b--){b.vy=-b.vy;b.y+=b.vy}else{B.splice(j,1);continue}}
      const t=P[1-b.o];if(Math.hypot(b.x-t.x,b.y-t.y)<20){B.splice(j,1);t.hp--;t.hit=8;
        if(t.hp<=0){win(b.o);say(`💥 ${S.n[b.o]} wint de Blaster Arena!`);draw();return}}}
    draw();requestAnimationFrame(loop)};
  say("Speler 1: WASD + F · Speler 2: pijltjes + Enter");loop();
}
