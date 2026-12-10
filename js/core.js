
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let S={n:["Speler 1","Speler 2"],w:[0,0]};
try{const s=JSON.parse(localStorage.getItem("duelhuis"));if(s&&s.n&&s.w)S=s}catch(e){}
const save=()=>{try{localStorage.setItem("duelhuis",JSON.stringify(S))}catch(e){}};
const score=()=>{const h=`<span class="a">${esc(S.n[0])} ${S.w[0]}</span> – <span class="b">${S.w[1]} ${esc(S.n[1])}</span>`;$("#sc0").innerHTML=`<span class="a">${S.w[0]}</span> – <span class="b">${S.w[1]}</span>`;$("#sc1").innerHTML=h};
const win=p=>{S.w[p]++;save();score()};
const turn=t=>`${S.n[t]} is aan de beurt`;
const T=[];const tm=(f,ms)=>T.push(setTimeout(f,ms));const iv=(f,ms)=>T.push(setInterval(f,ms));
let gen=0;
function stop(){gen++;document.onkeyup=null;T.forEach(id=>{clearTimeout(id);clearInterval(id)});T.length=0;document.onkeydown=null}

// Twee grote knoppen + toetsen A en L
function pads(st,hit,label){
  st.innerHTML=`<div class="pads">${[0,1].map(p=>`<button class="pad p${p}" data-p="${p}"><span>${esc(S.n[p])}</span><b>${label||"●"}</b><small>tik of druk ${p?"L":"A"}</small></button>`).join("")}</div>`;
  const b=st.querySelectorAll(".pad");
  b.forEach(el=>el.addEventListener("pointerdown",e=>{e.preventDefault();hit(+el.dataset.p)}));
  document.onkeydown=e=>{if(e.repeat)return;const k=e.key.toLowerCase();if(k=="a")hit(0);if(k=="l")hit(1)};
  return b;
}

const slug=t=>t.toLowerCase().normalize("NFD").replace(/[^a-z]+/g,"-").replace(/^-|-$/g,"");
const cover=g=>`assets/covers/${slug(g.t)}.webp`;
const TIPS=["Tip: te vroeg drukken bij Reactieduel kost je het punt!","Tip: in Blaster Arena stuiteren kogels één keer tegen de muur.","Tip: bij Memory krijg je nog een beurt als je een paar vindt.","Tip: raak de bal in Pong met de rand van je batje voor een schuine bal."];
function showLoad(g,cb){const L=$("#loader");L.className="";L.style.setProperty("--img",`url(${cover(g)})`);
  L.querySelector(".le").textContent=g.e;L.querySelector(".lt").textContent=g.t;L.querySelector(".tip").textContent=TIPS[Math.random()*TIPS.length|0];
  const i=L.querySelector(".lb i");i.style.animation="none";i.offsetWidth;i.style.animation="";L.hidden=false;
  setTimeout(()=>{L.classList.add("out");setTimeout(()=>{L.hidden=true;cb()},300)},1300)}
