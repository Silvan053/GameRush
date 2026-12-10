// Inloggen met Google (Google Identity Services) of als gast
function setUser(u){try{localStorage.setItem("dh_user",JSON.stringify(u))}catch(e){}
  $("#login").hidden=true;if(u.name&&S.n[0]=="Speler 1"){S.n[0]=u.name;save();$("#n0").value=u.name;score()}
  $("#me").innerHTML=`${u.pic?`<img src="${esc(u.pic)}" alt="">`:"<b>👤</b>"}<span>${esc(u.name||"Gast")}</span><button id="out" title="Uitloggen">⎋</button>`;
  $("#out").onclick=()=>{try{localStorage.removeItem("dh_user")}catch(e){}if(window.google?.accounts)google.accounts.id.disableAutoSelect();location.reload()}}
function initAuth(){let u=null;try{u=JSON.parse(localStorage.getItem("dh_user"))}catch(e){}if(u)return setUser(u);
  $("#login").hidden=false;$("#guest").onclick=()=>setUser({name:"Gast"});
  if(!GOOGLE_CLIENT_ID){$("#gbtn").innerHTML='<p class="hint">Google-login staat nog uit: vul je Client-ID in <code>js/config.js</code> in.</p>';return}
  let tries=0;const go=()=>{if(!window.google?.accounts){if(++tries<50)setTimeout(go,200);return}
    google.accounts.id.initialize({client_id:GOOGLE_CLIENT_ID,callback:r=>{
      const p=JSON.parse(decodeURIComponent(escape(atob(r.credential.split(".")[1].replace(/-/g,"+").replace(/_/g,"/")))));
      setUser({name:p.given_name||p.name,pic:p.picture})}});
    google.accounts.id.renderButton($("#gbtn"),{theme:"filled_black",size:"large",shape:"pill",text:"signin_with"})};go()}
