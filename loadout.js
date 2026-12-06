// Getroffene (mehrere), Halten mit Reststärke, Statusleiste, Sektorenrad, Ablaufplan, Bewaffnung
(()=>{
const SUCC_=["Rafael","Basti","Tim","Paul","Mann 5","Mann 6","Mann 7","Mann 8","Mann 9","Mann 10"];
// null = noch nicht bekannt
const LOAD={
 Rafael:{main:7,cap:"Midcap",side:"Glock 19X GBB",sm:2},
 Tim:{main:4,cap:"Midcap 120",side:"Glock 19X GBB",sm:3},
 Paul:{main:null,cap:"",side:null,sm:null},
 Basti:{main:4,cap:"",side:"Glock 17 GBB",sm:2}};
const COLR={Rafael:"#ffb020",Tim:"#ffb020",Paul:"#35d0ff",Basti:"#35d0ff"};
const MAXR=290;

const css=document.createElement("style");
css.textContent=`.strip{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin:8px 0}
.strip button{display:block;text-align:left;padding:8px 10px;border-top:4px solid var(--c);line-height:1.35;min-width:0}
.strip button[aria-pressed=true]{background:#3a1c1e;color:var(--t);border-color:var(--e);border-top-color:var(--e);font-weight:400}
.strip b{display:block;font-family:'Chakra Petch',sans-serif;text-transform:uppercase}
.st{font-size:12px;color:var(--m)}.st.mv{color:var(--c)}.st.fi{color:#ffe45c}.st.hi{color:#ff8a80}
.rng{display:block;height:6px;background:var(--l);border-radius:3px;margin:5px 0}.rng i{display:block;height:6px;border-radius:3px;background:var(--c)}
.mags{display:flex;gap:2px;align-items:flex-end;flex-wrap:wrap;min-height:17px;font-size:11px;color:var(--m)}
.mags u{width:6px;height:16px;background:#cfd8e3;border-radius:1px 1px 3px 3px}.mags s{width:5px;height:9px;background:#7f8ea1;border-radius:1px}.mags em{width:6px}
#hitbox{border-color:var(--e)}#hitbox .big{font-size:19px;font-family:'Chakra Petch',sans-serif;text-transform:uppercase}
.tag{display:inline-block;border:1px solid var(--l);border-radius:20px;padding:2px 10px;margin:3px 4px 0 0;font-size:13px}
.plan{display:flex;gap:12px;flex-wrap:wrap;align-items:flex-start}.plan>div:first-child{flex:1 1 320px;min-width:0;overflow-x:auto}
.mx{border-collapse:separate;border-spacing:3px;width:100%;font-size:13px}.mx th{font-weight:600;text-align:left;white-space:nowrap}
.mx th button{min-height:30px;padding:2px 0;width:100%;min-width:30px}
.mx td{text-align:center;height:28px;border-radius:5px;background:#202a38;color:var(--m);border:2px solid transparent}
.mx td.mv{background:var(--c);color:#10140a}.mx td.fi{background:#5a4a12;color:#ffe45c}.mx td.now{border-color:#fff}.mx tr.out{opacity:.25}
#rose{display:block;width:150px;height:150px;aspect-ratio:1;border:0;background:none;margin:auto}
#roset{font-size:12px;text-align:center;max-width:170px;color:var(--m)}
@media(max-width:600px){.strip{grid-template-columns:repeat(2,1fr)}.plan>div:last-child{margin:auto}}`;
document.head.appendChild(css);

const wrap=el_("div",null,null);wrap.id="live";
$("playbar").after(wrap);
wrap.innerHTML=`<div class="k">Getroffen? Antippen, mehrere möglich</div><div class="strip" id="strip"></div>
<div class="card hide" id="hitbox" aria-live="polite"></div>
<div class="card plan"><div><div class="k">Ablauf: wer macht wann was</div><div id="matrix"></div><div class="st">➜ läuft · ✦ feuert · ◉ sichert · Spalte antippen zum Springen</div></div><div><div class="k" style="text-align:center">Sektoren</div><canvas id="rose" width="300" height="300" role="img" aria-label="Abgedeckte Richtungen"></canvas><div id="roset"></div></div></div>`;

const names=()=>crew().map(o=>o.name);
const outNow=()=>names().filter(x=>HIT.has(x));
const aliveIdx=()=>names().map((x,i)=>[x,i]).filter(([x])=>!HIT.has(x)).map(([,i])=>i);
const lead=()=>SUCC_.find(x=>names().includes(x)&&!HIT.has(x));

// ---------- Halten mit Reststärke ----------
let choice=null,holdS=null,hitPos={};
const frame0=frame;
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const brg=(a,b)=>Math.atan2(b[0]-a[0],a[1]-b[1])*180/Math.PI;
const wrapA=a=>((a+540)%360)-180;
const wantHold=()=>mode=="learn"&&outNow().length>0&&aliveIdx().length>0&&(choice===null?aliveIdx().length<=2:choice);
function threatOf(d,F,snap){
 if(d.move)return[400,270];
 const all_=d.fs?foeAt(d,F):d.foe||[],left=all_.filter((p,k)=>!(d.hit&&d.hit[k]<=F.i)),f=left.length?left:all_;
 if(f.length)return f.reduce((s,p)=>[s[0]+p[0]/f.length,s[1]+p[1]/f.length],[0,0]);
 return[snap.reduce((s,p)=>s+p[0]/snap.length,0),Math.min(...snap.map(p=>p[1]))-260]}
function targets(snap,alive,d,threat){
 const nm=names(),order=[...alive].sort((a,b)=>SUCC_.indexOf(nm[a])-SUCC_.indexOf(nm[b])),used=new Set(),Z={};
 order.forEach((i,k)=>{
  let p=[snap[i][0],snap[i][1]];
  const c=(d.cover||[]).map((c,j)=>[c,j]).filter(([c,j])=>!used.has(j)&&dist(c,p)<170&&dist(c,threat)<=dist(p,threat)+70&&dist(c,threat)>90).sort((a,b)=>dist(a[0],p)-dist(b[0],p))[0];
  if(c){used.add(c[1]);const v=dist(c[0],threat)||1;p=[c[0][0]+(c[0][0]-threat[0])/v*28,c[0][1]+(c[0][1]-threat[1])/v*28]}
  if(k){const L=Z[order[0]],D=dist(p,L);if(D>220)p=[L[0]+(p[0]-L[0])*150/D,L[1]+(p[1]-L[1])*150/D]}
  Object.values(Z).forEach(q=>{if(dist(p,q)<55)p=[q[0]+(k%2?-75:75),q[1]+25]});
  if(d.flag&&dist(p,d.flag)<80){const D=dist(p,d.flag);p=D>5?[d.flag[0]+(p[0]-d.flag[0])*90/D,d.flag[1]+(p[1]-d.flag[1])*90/D]:[d.flag[0],d.flag[1]+90]}
  Z[i]=[Math.max(30,Math.min(770,p[0])),Math.max(30,Math.min(530,p[1]))]});
 // Blickrichtungen: vorn teilen, einer nach hinten oder zur Seite, nie auf den eigenen Mann
 const near=[...alive].sort((a,b)=>dist(Z[a],threat)-dist(Z[b],threat)),face={};
 if(near.length==1)face[near[0]]=brg(Z[near[0]],threat);
 else if(near.length==2){const[f,r]=near,th=brg(Z[r],threat);face[f]=brg(Z[f],threat);face[r]=th+(wrapA(brg(Z[r],Z[f])-th)>0?-120:120)}
 else{const rear=near[near.length-1],front=near.slice(0,2).sort((a,b)=>Z[a][0]-Z[b][0]);
  face[front[0]]=brg(Z[front[0]],threat)-40;face[front[1]]=brg(Z[front[1]],threat)+40;face[rear]=brg(Z[rear],threat)+180;
  near.slice(2,-1).forEach((i,k)=>face[i]=brg(Z[i],threat)+(k%2?90:-90))}
 return alive.reduce((o,i)=>(o[i]=[Z[i][0],Z[i][1],face[i]],o),{})}
frame=function(){
 const F=frame0();if(mode!="learn")return F;
 const nm=names(),key=m+"/"+n;
 // Getroffene bleiben dort liegen, wo es passiert ist
 nm.forEach((x,i)=>{if(!HIT.has(x)){delete hitPos[x];return}if(!hitPos[x]||hitPos[x].key!=key)hitPos[x]={key,p:(holdS&&holdS.key.startsWith(key+"/")?holdS.cur[i]:F.u[i]).slice()}});
 if(wantHold()){
  const k=key+"/"+outNow().join();
  if(!holdS||holdS.key!=k){
   const snap=(holdS&&holdS.key.startsWith(key+"/")?holdS.cur:F.u).map((p,i)=>(HIT.has(nm[i])?hitPos[nm[i]].p:p).slice()),d=M[m];
   holdS={key:k,snap,cur:snap,t0:clock,fk:{i:F.i,j:F.j,f:F.f},to:targets(snap,aliveIdx(),d,threatOf(d,F,snap))};playing=false}
  const q=ease(Math.max(0,Math.min(1,(clock-holdS.t0)/2.6)));
  const a=holdS.snap.map(p=>p.slice()),b=a.map((p,i)=>(holdS.to[i]||p).slice());
  holdS.cur=a.map((p,i)=>[p[0]+(b[i][0]-p[0])*q,p[1]+(b[i][1]-p[1])*q,p[2]+wrapA(b[i][2]-p[2])*q]);
  HOLDING=true;
  return{i:0,j:q<1?1:0,f:q,fk:holdS.fk,a:q<1?a:holdS.cur,b:q<1?b:holdS.cur,u:holdS.cur}}
 holdS=null;HOLDING=false;
 nm.forEach((x,i)=>{if(HIT.has(x)){const p=hitPos[x].p;F.u[i]=p.slice();F.a[i]=p.slice();F.b[i]=p.slice()}});
 return F};

// ---------- Bedienung ----------
function toggle(x){frame();HIT.has(x)?HIT.delete(x):HIT.add(x);choice=null;lastKey="";refresh(true)}
["play","next","prev"].forEach(id=>$(id).addEventListener("click",()=>{if(outNow().length){choice=false;panel()}}));
$("scrub").addEventListener("input",()=>{if(outNow().length)choice=false});
$("menu").addEventListener("click",()=>choice=null);$("cats").addEventListener("click",()=>choice=null);
const panel0=panel;
panel=function(){panel0();if(mode=="learn"&&wantHold()){$("step").textContent="Reststärke";$("text").textContent=aliveIdx().length==1?"Verdeckt bleiben und beobachten.":"In die nächste Deckung, Sektoren teilen, Raum halten."}};

const RULE={4:"Voll einsatzfähig",3:"2 + 1: Raum halten, keine weite Flanke",2:"Buddy-Team: halten, Hauptzugang beobachten",1:"Versteckt beobachten, auf Welle warten"};
function hitBox(){
 const b=$("hitbox"),o=outNow();b.classList.toggle("hide",!o.length);b.textContent="";if(!o.length)return;
 const a=aliveIdx().length;
 el_("div",a?`${a} im Spiel · ${lead()} führt`:"Keiner mehr im Feld",b,"big");
 const tags=el_("div",null,b),tg=x=>el_("span",x,tags,"tag");
 tg(a?RULE[Math.min(a,4)]:"Am Spawn sammeln, gemeinsam los");
 if(o.includes("Rafael"))tg("Gasgranate fehlt");if(o.includes("Tim"))tg("Federgranate fehlt");
 if(a&&M[m].flag)tg("Flagge dreht: "+lead());
 if(o.includes("Basti"))tg("Weitblick fehlt: Paul übernimmt");
 const row=el_("div",null,b,"row"),btn=(l,on,fn)=>{const x=el_("button",l,row);x.setAttribute("aria-pressed",on);x.onclick=()=>{fn();refresh(true);panel()}};
 if(a){btn("Halten",wantHold(),()=>{choice=true;holdS=null});btn("Spielzug weiter",!wantHold(),()=>{choice=false;t=0;playing=true})}
 btn("Alle wieder da",false,()=>{HIT.clear();choice=null;lastKey="";playing=true})}

const mags=x=>{const l=LOAD[x];if(!l)return"";if(l.main==null)return`<span class="mags">Magazine offen</span>`;return`<span class="mags" title="${l.main} Magazine, ${l.sm} für die Pistole">${"<u></u>".repeat(l.main)}<em></em>${"<s></s>".repeat(l.sm)}</span>`};
let stripKey="",mxKey="",boxKey="",lastHold=false;
function buildStrip(){
 const s=$("strip");s.textContent="";
 crew().forEach((o,i)=>{const b=el_("button",null,s);b.style.setProperty("--c",col(i));b.setAttribute("aria-pressed",HIT.has(o.name));
  b.innerHTML=`<b>${o.name}</b><span class="st"></span><span class="rng" title="Reichweite, schematisch"><i style="width:${o.reach/MAXR*100}%"></i></span>${mags(o.name)}`;
  b.onclick=()=>toggle(o.name)})}
function cellOf(d,k,i){
 if(k&&dist(d.s[k-1].pos()[i],d.s[k].pos()[i])>12)return"mv";
 if(FX.fires(d,k,i)&&(d.foe||[]).length)return"fi";return""}
const ICON={mv:"➜",fi:"✦","":"◉"};
function buildMatrix(){
 const d=M[m],box=$("matrix");box.textContent="";const tb=el_("table",null,box,"mx"),h=el_("tr",null,tb);el_("th","",h);
 d.s.forEach((s,k)=>{const th=el_("th",null,h),b=el_("button",String(k+1),th);b.setAttribute("aria-label","Zu Schritt "+(k+1));b.onclick=()=>{if(outNow().length)choice=false;playing=false;t=k;panel()}});
 crew().forEach((o,i)=>{const tr=el_("tr",null,tb);if(HIT.has(o.name))tr.className="out";tr.style.setProperty("--c",col(i));el_("th",o.name,tr);
  d.s.forEach((s,k)=>{const c=cellOf(d,k,i);el_("td",ICON[c],tr,c||"se").dataset.k=k})})}
const rose=$("rose").getContext("2d");
function drawRose(F){
 const cx=150,r=112,al=aliveIdx(),seen=[];
 rose.clearRect(0,0,300,300);
 for(let a=0;a<360;a+=5){const who_=al.find(i=>Math.abs(wrapA(F.u[i][2]-(a+2.5)))<=45);seen.push(who_!==undefined);
  rose.beginPath();rose.arc(cx,cx,r,(a-90)*Math.PI/180,(a+5-90)*Math.PI/180+.004);rose.arc(cx,cx,62,(a+5-90)*Math.PI/180+.004,(a-90)*Math.PI/180,true);rose.closePath();rose.fillStyle=who_===undefined?"#5b2226":col(who_);rose.fill()}
 rose.textAlign="center";rose.textBaseline="middle";rose.fillStyle="#eef2f7";rose.font="bold 22px sans-serif";
 [["N",0,-1],["O",1,0],["S",0,1],["W",-1,0]].forEach(([l,x,y])=>rose.fillText(l,cx+x*134,cx+y*134));
 const deg=seen.filter(Boolean).length*5;rose.font="bold 38px sans-serif";rose.fillText(deg+"°",cx,cx);
 const D=["Nord","Nordost","Ost","Südost","Süd","Südwest","West","Nordwest"];
 const blind=D.filter((_,k)=>[-3,-2,-1,0,1,2].filter(o=>!seen[((k*9+o)%72+72)%72]).length>=4);
 const t_=deg==360?"Rundum gedeckt":blind.length>4?"Große Lücken: "+(8-blind.length)+" von 8 Richtungen gedeckt":blind.length?"Tot: "+blind.join(", "):"Fast rundum gedeckt";
 if($("roset").textContent!=t_)$("roset").textContent=t_}
function refresh(force){
 if(force){stripKey=mxKey=boxKey=""}
 const show=mode=="learn";wrap.classList.toggle("hide",!show);if(!show){HOLDING=false;return}
 const F=frame(),o=outNow().join(),d=M[m];
 if(stripKey!=n+o){stripKey=n+o;buildStrip()}
 if(mxKey!=m+"/"+n+o){mxKey=m+"/"+n+o;buildMatrix()}
 const bk=m+o+wantHold();if(boxKey!=bk){boxKey=bk;hitBox()}
 const shooting=FX.shots(F,FX.foeState(F)).ours.map(x=>x.i),sts=$("strip").querySelectorAll(".st");
 crew().forEach((p,i)=>{let s=["sichert",""];
  if(HIT.has(p.name))s=["getroffen","hi"];
  else if(F.i!=F.j&&F.f>.02&&F.f<.98&&dist(F.a[i],F.b[i])>10)s=["läuft","mv"];
  else if(HOLDING)s=["hält",""];
  else if(shooting.includes(i))s=["feuert","fi"];
  const e=sts[i];if(e.textContent!=s[0]){e.textContent=s[0];e.className="st "+s[1]}});
 const now=Math.max(0,Math.min(d.s.length-1,Math.ceil(t-.02)));
 $("matrix").querySelectorAll("td").forEach(c=>c.classList.toggle("now",!HOLDING&&+c.dataset.k==now));
 drawRose(F);
 if(lastHold!==HOLDING){lastHold=HOLDING;boxKey="";panel()}}
const draw0=draw;draw=function(){draw0();refresh()};

// ---------- Entscheidungen ----------
SC.push(
["Im Gang, 8 Meter vor dir ein Gegner. Deine Hauptwaffe ist leer.",["Stehen bleiben und nachladen","Auf die Pistole wechseln","Umdrehen und rennen"],1,"Auf kurze Distanz geht der Wechsel schneller als das Nachladen.","Gang vorrücken"],
["Bravo soll den Gegner binden, du bist beim letzten Magazin.",["Dauerfeuer, damit es überzeugend wirkt","Laut melden, Einzelschüsse, Partner übernimmt","Nichts sagen und aufhören"],1,"Nur wer meldet, kann ersetzt werden.","Flagge nehmen"],
["Drei von euch sind getroffen. Du liegst allein und verdeckt nahe der Flagge.",["Allein angreifen","Versteckt bleiben, beobachten, auf die Welle warten","Zum Spawn zurücklaufen"],1,"Deine Augen sind jetzt mehr wert als dein Feuer.","Flagge sichern"]);

// ---------- Teamseite: Bewaffnung ----------
const KEYS=["B","P","T","R"].map(k=>OP[k]);
const bars=print=>KEYS.map(o=>`<div style="display:flex;gap:8px;align-items:center;margin:5px 0"><b style="width:62px">${o.name}</b><span style="flex:1;height:12px;background:${print?"#e4e7ea":"var(--l)"};border-radius:6px;display:block"><span style="display:block;height:12px;border-radius:6px;width:${o.reach/MAXR*100}%;background:${print?"#16191d":COLR[o.name]}"></span></span><span style="width:130px;font-size:12px">${o.gun}</span></div>`).join("");
const FOLGT=[["Rafael: meiste Magazine","Kann Feuerschutz übernehmen oder eins abgeben. Vorher testen, ob es passt."],["Tim und Basti: je 4","Kurze Stöße. Beim Binden abwechseln, nie beide gleichzeitig leer."],["Nah und leer","Pistole ziehen statt nachladen. Danach in Deckung nachladen."],["Kälte am 19.12.","GBB-Magazine verlieren Druck. Warm am Körper tragen, vorher bei Kälte testen."]];
$("team").innerHTML=`<div class="card"><h3>Reichweite im Vergleich</h3>${bars(false)}<div class="st">Schematisch, nicht gemessen. Am besten einmal auf dem Platz ausschießen.</div></div>`+
grid(["R","T","P","B"].map(k=>{const o=OP[k],l=LOAD[o.name];return`<div class="card" style="margin:0;--c:${COLR[o.name]};border-top:4px solid ${COLR[o.name]}"><div class="k">${o.role}</div><h2>${o.name}</h2><div>${o.gun} · ${o.optic}</div>
<div class="st" style="margin-top:8px">Haupt: ${l.main==null?"Magazine noch offen":l.main+" Magazine"+(l.cap?" ("+l.cap+")":"")}</div><div class="st">Backup: ${l.side?l.side+", "+l.sm+" Magazine":"noch offen"}</div><div style="margin:6px 0">${mags(o.name)}</div><details><summary>Aufgabe</summary>${o.job}</details></div>`}))+
`<div class="card" style="margin-top:10px"><h3>Was daraus folgt</h3></div>`+grid(FOLGT.map(([a,b])=>`<div class="card" style="margin:0"><b>${a}</b><div class="st">${b}</div></div>`))+
`<div class="card" style="margin-top:10px"><b>Buddy-Paare:</b> Rafael mit Tim (Alpha), Paul mit Basti (Bravo).<br><b>Alle:</b> Flecktarn, Boonie, Augen- und Mundschutz. Noch kein Funk.<br><b>Granaten:</b> Rafael Gas, Tim Federdruck.</div>`;

// ---------- Spickzettel ----------
const sheet0=renderSheet;
renderSheet=function(){
 sheet0();const paper=$("s-sheet").querySelector(".paper");if(!paper)return;
 const box=el_("div",null,null);
 el_("h3","Bewaffnung und Magazine",box);const tb=el_("table",null,box);
 [["","Hauptwaffe","Magazine","Backup","Magazine"],...["R","T","P","B"].map(k=>{const o=OP[k],l=LOAD[o.name];return[o.name,o.gun,l.main==null?"___":l.main+(l.cap?" "+l.cap:""),l.side||"___",l.sm==null?"___":l.sm]})].forEach(r=>{const tr=el_("tr",null,tb);r.forEach(x=>el_("td",String(x),tr))});
 el_("h3","Reichweite (schematisch)",box);el_("div",null,box).innerHTML=bars(true);
 el_("h3","Munition und Backup",box);const t2=el_("table",null,box);FOLGT.forEach(r=>{const tr=el_("tr",null,t2);r.forEach(x=>el_("td",x,tr))});
 const cut=[...paper.querySelectorAll("h3")].find(h=>h.textContent.startsWith("Spielzüge"));paper.insertBefore(box,cut)};

refresh(true);ui();
})();
