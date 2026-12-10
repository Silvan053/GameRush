const GAMES=[
  {t:"Blaster Arena",e:"🔫",c:"#FF5A7A",k:"Snel",d:"Schietduel in een arena. Kogels stuiteren één keer. Vijf levens.",f:blaster},
  {t:"Pong",e:"🏓",c:"#8DB0FF",k:"Snel",d:"Het arcade-origineel. Eerste tot vijf wint.",f:pong},
  {t:"Reactieduel",e:"⚡",c:"#FFC25A",k:"Snel",d:"Wacht op groen en druk als eerste. Te vroeg = verloren.",f:react},
  {t:"Tikrace",e:"👆",c:"#FF5A7A",k:"Snel",d:"Vijf seconden zo vaak mogelijk tikken.",f:mash},
  {t:"Rekenduel",e:"🧮",c:"#7DEBC6",k:"Party",d:"Klopt de som? Druk snel – maar alleen als hij goed is.",f:sum},
  {t:"Vier op een rij",e:"🔴",c:"#FF5A7A",k:"Bord",d:"Laat schijven vallen en maak er vier op een rij.",f:c4},
  {t:"Boter, kaas & eieren",e:"❌",c:"#C4B4FF",k:"Bord",d:"De klassieker: drie op een rij wint.",f:ttt},
  {t:"Steen, papier, schaar",e:"✌️",c:"#43C88A",k:"Party",d:"Om de beurt stiekem kiezen, dan onthullen.",f:rps},
  {t:"Memory-duel",e:"🧠",c:"#C4B4FF",k:"Party",d:"Vind de meeste paren. Raak = nog een beurt.",f:mem}
];
const CATS=[["","🏠 Alles"],["Snel","⚡ Snel & actie"],["Bord","♟️ Bordspellen"],["Party","🎉 Party"]];
let cur,cat="",hi=0;
function start(g){stop();cur=g;showLoad(g,()=>{if(cur==g)run(g)})}
function run(g){$("#home").hidden=true;$("#game").hidden=false;$("#gt").textContent=g.e+" "+g.t;scrollTo(0,0);
  const st=document.createElement("div");st.id="stage";st.className="stage";$("#stage").replaceWith(st);score();g.f(st,x=>$("#status").textContent=x)}
function home(){stop();$("#game").hidden=true;$("#home").hidden=false;score()}
const card=g=>`<button class="gc" style="--c:${g.c}" data-g="${GAMES.indexOf(g)}"><div class="art" style="background-image:url(${cover(g)})">${g.e}</div><div class="in"><h4>${g.t}</h4><p>${g.d}</p><span class="chip">👥 2 spelers</span></div></button>`;
function rows(){const q=$("#q").value.trim().toLowerCase(),list=GAMES.filter(g=>(!cat||g.k==cat)&&(!q||(g.t+" "+g.d).toLowerCase().includes(q)));
  $("#hero").hidden=!!(q||cat);
  $("#rows").innerHTML=!list.length?`<h3>Niets gevonden voor “${esc(q)}”</h3>`:(q||cat)?`<h3>${q?"Resultaten":CATS.find(c=>c[0]==cat)[1]}</h3><div class="cards">${list.map(card).join("")}</div>`:
    CATS.slice(1).map(([k,n])=>`<h3>${n}</h3><div class="cards">${GAMES.filter(g=>g.k==k).map(card).join("")}</div>`).join("")}
function hero(i){hi=(i+GAMES.length)%GAMES.length;const g=GAMES[hi],h=$("#hero");h.style.setProperty("--c",g.c);
  h.innerHTML=`<div class="bg" style="background-image:url(${cover(g)})"></div><div class="big-e">${g.e}</div><span class="tag">UITGELICHT</span><h1>${g.t}</h1><p>${g.d}</p><div class="row"><button class="btn" data-g="${hi}">▶ Speel nu</button><span class="chip" style="--c:#fff">👥 2 spelers · gratis</span><div class="dots">${GAMES.map((_,j)=>`<i class="${j==hi?"on":""}" data-d="${j}"></i>`).join("")}</div></div>`}
$("#nav").innerHTML=CATS.map(([k,n])=>`<button data-k="${k}" class="${k?"":"on"}">${n}</button>`).join("");
$("#nav").onclick=e=>{const b=e.target.closest("[data-k]");if(!b)return;cat=b.dataset.k;$("#nav").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x==b));home();rows()};
$("#home").onclick=e=>{const d=e.target.closest("[data-d]");if(d)return hero(+d.dataset.d);const c=e.target.closest("[data-g]");if(c)start(GAMES[c.dataset.g])};
$("#q").oninput=rows;
setInterval(()=>{if(!$("#home").hidden&&!$("#hero").matches(":hover"))hero(hi+1)},7000);
hero(0);rows();
$("#back").onclick=home;$("#again").onclick=()=>start(cur);
$("#reset").onclick=()=>{S.w=[0,0];save();score()};
[0,1].forEach(p=>{const i=$("#n"+p);i.value=S.n[p];i.oninput=()=>{S.n[p]=i.value.trim()||"Speler "+(p+1);save();score()}});
score();
// Opstartscherm, daarna inloggen
setTimeout(()=>{$("#loader").classList.add("out");setTimeout(()=>{$("#loader").hidden=true;initAuth()},300)},1600);
