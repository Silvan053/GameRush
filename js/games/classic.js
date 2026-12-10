function ttt(st,say){
  const b=Array(9).fill(-1),L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];let t=0,over=0;
  st.innerHTML=`<div class="grid g3">${b.map((_,i)=>`<button class="cell" data-i="${i}"></button>`).join("")}</div>`;
  say(turn(t));
  st.onclick=e=>{const c=e.target.closest(".cell");if(!c||over)return;const i=+c.dataset.i;if(b[i]>=0)return;
    b[i]=t;c.textContent=t?"O":"X";c.classList.add("p"+t);
    if(L.some(l=>l.every(k=>b[k]==t))){over=1;win(t);say(S.n[t]+" wint! 🎉")}
    else if(!b.includes(-1)){over=1;say("Gelijkspel!")}else{t^=1;say(turn(t))}};
}

function c4(st,say){
  const R=6,C=7,b=Array(R*C).fill(-1);let t=0,over=0;
  st.innerHTML=`<div class="grid g7">${b.map((_,i)=>`<button class="cell disc" data-c="${i%C}" aria-label="kolom ${i%C+1}"></button>`).join("")}</div>`;
  const cells=st.querySelectorAll(".cell");say(turn(t)+" (rood)");
  const n=(y,x,dy,dx)=>{let k=0;for(y+=dy,x+=dx;y>=0&&y<R&&x>=0&&x<C&&b[y*C+x]==t;y+=dy,x+=dx)k++;return k};
  st.onclick=e=>{const c=e.target.closest(".cell");if(!c||over)return;const x=+c.dataset.c;let y=R-1;
    while(y>=0&&b[y*C+x]>=0)y--;if(y<0)return;b[y*C+x]=t;cells[y*C+x].classList.add("p"+t);
    if([[0,1],[1,0],[1,1],[1,-1]].some(([dy,dx])=>1+n(y,x,dy,dx)+n(y,x,-dy,-dx)>=4)){over=1;win(t);say(S.n[t]+" heeft vier op een rij! 🎉")}
    else if(!b.includes(-1)){over=1;say("Bord vol – gelijkspel!")}else{t^=1;say(turn(t)+(t?" (geel)":" (rood)"))}};
}

function react(st,say){
  let go=0,over=0;
  pads(st,p=>{if(over)return;over=1;st.classList.remove("go");
    if(go){win(p);say(`⚡ ${S.n[p]} was het snelst!`)}else{win(1-p);say(`${S.n[p]} was te vroeg! Punt voor ${S.n[1-p]}`)}});
  say("Wacht tot het groen wordt…");
  tm(()=>{if(!over){go=1;st.classList.add("go");say("NU!")}},1500+Math.random()*3500);
}

function mash(st,say){
  const n=[0,0];let on=0,c=3;
  const b=pads(st,p=>{if(!on)return;n[p]++;b[p].querySelector("b").textContent=n[p]},"0");
  say("Klaar? 3");
  iv(()=>{if(--c>0)return say("Klaar? "+c);if(c==0){on=1;say("TIKKEN! 5 seconden");
    tm(()=>{on=0;if(n[0]==n[1])say(`Gelijk: ${n[0]} tikken elk!`);else{const w=n[0]>n[1]?0:1;win(w);say(`${S.n[w]} wint met ${n[w]} tegen ${n[1-w]}!`)}},5000)}},800);
}

function rps(st,say){
  const E=["✊","✋","✌️"],N=["Steen","Papier","Schaar"],pick=[];
  const ask=p=>{say(S.n[p]+", kies stiekem!");
    st.innerHTML=`<div class="rps">${E.map((e,i)=>`<button class="big p${p}" data-i="${i}">${e}<small>${N[i]}</small></button>`).join("")}</div>`;
    st.onclick=e=>{const b=e.target.closest("[data-i]");if(!b)return;pick[p]=+b.dataset.i;st.onclick=null;
      if(p==0){say("Niet spieken!");st.innerHTML=`<button class="big wide">Geef door aan ${esc(S.n[1])}<small>tik als je klaar bent</small></button>`;st.querySelector(".wide").onclick=()=>ask(1)}
      else reveal()}};
  const reveal=()=>{const[a,b]=pick,d=(a-b+3)%3;
    st.innerHTML=`<div class="rps"><div class="big p0">${E[a]}<small>${esc(S.n[0])}</small></div><div class="vs">vs</div><div class="big p1">${E[b]}<small>${esc(S.n[1])}</small></div></div>`;
    if(!d)say("Gelijk!");else{const w=d==1?0:1;win(w);say(`${N[pick[w]]} wint – punt voor ${S.n[w]}!`)}};
  ask(0);
}

function mem(st,say){
  const E=["🍕","🚀","🐙","🎸","🌵","🍩","🦊","⚽"],d=[...E,...E].sort(()=>Math.random()-.5),sc=[0,0];let t=0,open=[],lock=0;
  st.innerHTML=`<div class="grid g4">${d.map((e,i)=>`<button class="cell card" data-i="${i}"><span>${e}</span></button>`).join("")}</div>`;
  const cs=st.querySelectorAll(".card"),upd=()=>say(`${turn(t)} · paren ${sc[0]} – ${sc[1]}`);upd();
  st.onclick=e=>{const c=e.target.closest(".card");if(!c||lock||c.classList.contains("up"))return;
    c.classList.add("up");open.push(+c.dataset.i);if(open.length<2)return;const[a,b]=open;open=[];
    if(d[a]==d[b]){sc[t]++;cs[a].classList.add("p"+t);cs[b].classList.add("p"+t);
      if(sc[0]+sc[1]==E.length){if(sc[0]==sc[1])say("Gelijkspel!");else{const w=sc[0]>sc[1]?0:1;win(w);say(`${S.n[w]} wint met ${sc[w]} paren!`)}}else upd()}
    else{lock=1;tm(()=>{cs[a].classList.remove("up");cs[b].classList.remove("up");lock=0;t^=1;upd()},900)}};
}

function sum(st,say){
  const P=[0,0];let ok=0,live=0,r=0;
  const b=pads(st,p=>{if(!live)return;live=0;const w=ok?p:1-p;P[w]++;say((ok?"Goed! ":`Fout, die klopte niet! `)+`Punt voor ${S.n[w]} (${P[0]}–${P[1]})`);next()},"?");
  const q=()=>{const my=++r,a=2+Math.random()*9|0,c=2+Math.random()*9|0,x=Math.random()<.5?"+":"×",res=x=="+"?a+c:a*c;ok=Math.random()<.5;
    const sh=ok?res:res+(Math.random()<.5?-1:1)*(1+Math.random()*3|0);b.forEach(e=>e.querySelector("b").textContent=`${a}${x}${c}=${sh}`);
    live=1;say("Klopt het? Druk alleen als het goed is!");
    tm(()=>{if(my==r&&live){live=0;say(ok?"Niemand drukte – hij klopte wél!":"Goed opgelet, die klopte niet.");next()}},3000)};
  const next=()=>{if(Math.max(...P)>=5){const w=P[0]>=5?0:1;win(w);say(`${S.n[w]} wint het rekenduel ${P[w]}–${P[1-w]}! 🧮`);return}tm(q,1600)};
  say("Eerste tot 5 punten");next();
}

function pong(st,say){
  const my=gen,W=800,H=450,ph=90,y=[H/2,H/2],P=[0,0],k={};let bx,by,vx,vy;
  st.innerHTML=`<canvas width="${W}" height="${H}" class="cv"></canvas>`;const cv=st.firstChild,x=cv.getContext("2d");
  const serve=d=>{bx=W/2;by=H/2;vx=5*d;vy=Math.random()*4-2};serve(Math.random()<.5?1:-1);
  document.onkeydown=e=>{k[e.key.toLowerCase()]=1;if(e.key.startsWith("Arrow"))e.preventDefault()};
  document.onkeyup=e=>{k[e.key.toLowerCase()]=0};
  cv.addEventListener("pointermove",e=>{const r=cv.getBoundingClientRect();y[e.clientX-r.left<r.width/2?0:1]=(e.clientY-r.top)/r.height*H});
  cv.addEventListener("pointerdown",e=>cv.setPointerCapture&&cv.releasePointerCapture(e.pointerId));
  const draw=()=>{x.fillStyle="#0D1322";x.fillRect(0,0,W,H);x.fillStyle="rgba(255,255,255,.12)";for(let i=0;i<H;i+=30)x.fillRect(W/2-2,i,4,16);
    x.font="900 64px Archivo,sans-serif";x.textAlign="center";x.fillText(P[0],W/4,80);x.fillText(P[1],W*3/4,80);
    x.fillStyle="#FF5A7A";x.fillRect(20,y[0]-ph/2,12,ph);x.fillStyle="#3F7BFF";x.fillRect(W-32,y[1]-ph/2,12,ph);
    x.fillStyle="#fff";x.beginPath();x.arc(bx,by,8,0,7);x.fill()};
  const loop=()=>{if(my!=gen)return;
    if(k.w)y[0]-=7;if(k.s)y[0]+=7;if(k.arrowup)y[1]-=7;if(k.arrowdown)y[1]+=7;for(const i of[0,1])y[i]=Math.max(ph/2,Math.min(H-ph/2,y[i]));
    bx+=vx;by+=vy;if(by<8||by>H-8){vy=-vy;by=Math.max(8,Math.min(H-8,by))}
    const hit=(px,i)=>Math.abs(bx-px)<14&&Math.abs(by-y[i])<ph/2+8;
    if(vx<0&&hit(26,0)||vx>0&&hit(W-26,1)){const i=vx<0?0:1;vx=-Math.sign(vx)*Math.min(Math.abs(vx)*1.07,15);vy+=(by-y[i])/12}
    if(bx<0||bx>W){const w=bx<0?1:0;P[w]++;if(P[w]>=5){win(w);say(`${S.n[w]} wint Pong ${P[w]}–${P[1-w]}! 🏓`);draw();return}serve(w?1:-1)}
    draw();requestAnimationFrame(loop)};
  say("Eerste tot 5 · W/S tegen ↑/↓, of sleep op je eigen helft");loop();
}

