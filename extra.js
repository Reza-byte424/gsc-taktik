// ---------- neue Manöver: Gebäude und Missionen ----------
const pos4=(a)=>()=>all(i=>{const q=slot(i),p=a[q%a.length],r=Math.floor(q/a.length);return[Math.max(30,Math.min(770,p[0]+(r?(q%2?1:-1)*28*r:0))),Math.min(540,p[1]+38*r),p[2]]});
const HOUSE=[[250,80,550,80],[250,80,250,300],[550,80,550,300],[250,300,370,300],[430,300,550,300]];
M.push(
{c:"Gebäude",n:"Türzugriff",w:"Betreten eines Raums mit nur einem Eingang.",cmd:"Bereit? Rein!",e:"In der Tür stehen bleiben.",walls:HOUSE,foe:[[330,120]],s:[
P("Neben der Tür aufstellen, nicht davor.",pos4([[350,330,40],[320,345,40],[450,330,-40],[480,345,-40],[290,365,180],[510,365,180]])),
P("Die ersten zwei gehen nacheinander rein und weichen in entgegengesetzte Ecken aus.",pos4([[505,255,-55],[295,255,30],[450,330,-40],[480,345,-40],[290,365,180],[510,365,180]]),"A"),
P("Die nächsten folgen und sichern den Rest. Draußen bleibt Rückensicherung.",pos4([[505,255,-55],[295,255,30],[455,275,-35],[400,345,180],[290,365,-90],[510,365,90]]),"A")]},
{c:"Gebäude",n:"Ecke klären",w:"An Hausecken und Wallenden.",cmd:"Ecke! Ich schaue!",e:"Zu nah an der Ecke stehen und die Replica ragt vor.",walls:[[420,150,420,380],[420,150,640,150]],foe:[[330,60]],s:[
P("Vor der Ecke halten. Abstand zur Wand.",pos4([[450,430,0],[470,475,90],[490,520,180],[450,520,180],[530,500,90],[530,540,180]])),
P("Der Erste schneidet die Ecke in kleinen Schritten an, im weiten Bogen.",pos4([[390,425,-10],[470,475,-45],[490,520,180],[450,520,180],[530,500,90],[530,540,180]])),
P("Frei oder Kontakt melden. Erst dann rücken alle nach.",pos4([[360,250,-8],[385,320,-35],[420,425,0],[460,470,180],[500,500,90],[500,540,180]]),"A")]},
{c:"Mission",n:"Flagge erobern",w:"Flaggenmodus.",cmd:"Bravo deckt, Alpha holt!",e:"Alle stürmen zur Flagge und niemand deckt den Rückweg.",flag:[400,150],foe:FRONT.map(p=>[p[0],p[1]+20]),cover:[[200,330],[600,330]],s:[
P("Aufteilen und in Deckung.",()=>two(200,370,10,600,370,-10)),P("Bravo bindet, Alpha stößt zur Flagge vor.",()=>two(360,180,0,600,370,-25),"B"),P("Alpha bringt die Flagge zurück, Bravo deckt.",()=>two(300,480,0,600,370,-20),"B")]},
{c:"Mission",n:"VIP-Eskorte",w:"Eine Person muss ans Ziel.",cmd:"Kasten um den VIP!",e:"Die Eskorte klebt am VIP und sieht nichts.",vip:1,s:[
P("VIP in die Mitte, jeder nimmt eine Richtung.",()=>ring(400,420,80)),P("Gemeinsam und in gleichem Tempo bewegen.",()=>ring(400,280,95)),P("Am Ziel Rundumsicherung.",()=>ring(400,130,90))]},
{c:"Mission",n:"Bombe entschärfen",w:"Missionsziel mit Zeitaufwand.",cmd:"Einer arbeitet, Rest sichert!",e:"Alle schauen beim Entschärfen zu.",bomb:[400,280],foe:[[400,40]],s:[
P("Ziel anlaufen.",()=>column(340,40)),P("Weiter Ring um das Ziel.",()=>ring(400,280,150)),P("Der Zweite geht ans Gerät, alle anderen halten ihren Sektor.",()=>ring(400,280,150).map((p,i)=>i==1?[415,300,-30]:p),"B")]});

// ---------- Zustand ----------
let focus_=true,camP=null,camL=null,camKey="",view="3D",yaw=.0,pitch=.8,dist=29,who="",cine=false,zoom=1,fieldImg=null;
const ORDER=()=>crew();
const idxOf=name=>crew().findIndex(o=>o.name==name);

// ---------- 3D ----------
const T=window.THREE;let R=null,scene,cam,dyn,figs=[],foes=[],fx=[],props,built="",trace=[],smoke=[],flagM,vipM,nadeM,ringM;
const gl=$("gl");
const wx=x=>(x-400)/20,wz=y=>(y-280)/20;
const mat=(c,o={})=>new T.MeshLambertMaterial(Object.assign({color:c},o));
const box=(w,h,d,m,x=0,y=0,z=0,p)=>{const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=true;p&&p.add(b);return b};
const cyl=(a,b,h,m,x,y,z,p,s=10)=>{const c=new T.Mesh(new T.CylinderGeometry(a,b,h,s),m);c.position.set(x,y,z);c.castShadow=true;p.add(c);return c};
let rnd=7;const rand=()=>(rnd=(rnd*16807)%2147483647)/2147483647;
const egoI=()=>Math.max(0,idxOf(who||"Rafael"));

// ---------- HUD und Aufgabe ----------
let lastKey="";
function task(F){
 const i=idxOf(who);if(i<0)return"";const d=M[m],j=Math.min(d.s.length-1,Math.ceil(t-.02)),s=d.s[j],a=d.s[Math.max(0,j-1)].pos()[i],b=s.pos()[i];
 const move=Math.hypot(a[0]-b[0],a[1]-b[1])>10,dirs=["Norden","Nordosten","Osten","Südosten","Süden","Südwesten","Westen","Nordwesten"],dir=dirs[((Math.round(b[2]/45)%8)+8)%8];
 return who+": "+(move?"Du verlegst, Blick nach "+dir+".":s.fire.includes(isA(i)?"A":"B")?"Du gibst Feuerschutz nach "+dir+".":"Du sicherst nach "+dir+".")}
function hud(){
 const d=M[m],j=Math.min(d.s.length-1,Math.ceil(t-.02));
 const heading=view=="Ego"?frame().u[egoI()][2]:view=="Oben"?-yaw*57.3:-yaw*57.3;
 const h=((Math.round(heading)%360)+360)%360;
 $("hComp").textContent="KURS "+String(h).padStart(3,"0")+"°";
 $("hClock").textContent="T+"+(t*8).toFixed(1).padStart(4,"0")+" s";
 $("hTask").textContent=mode=="learn"&&who&&HIT.has(who)?who+": getroffen. Zum Spawn.":task();
 $("hTask").style.display=$("hTask").textContent&&mode!="quiz"?"block":"none";
 const key=m+"-"+j;if(key!=lastKey){lastKey=key;$("hLog").innerHTML=mode=="quiz"?"":d.s.slice(0,j+1).slice(-2).map((s,k,a)=>`<div style="opacity:${k==a.length-1?1:.5}">› ${s.text.split(".")[0]}</div>`).join("")}
 $("hCmd").textContent=mode=="quiz"?"???":"„"+d.cmd+"“";
 $("hSight").style.display=view=="Ego"&&zoom>1.5?"block":"none"}

// ---------- Zeichnen umschalten ----------
const draw2d=draw;
draw=function(){
 const three=T&&mode!="board"&&view!="2D";gl.classList.toggle("hide",!three);$("hud").classList.toggle("hide",!three);cv.classList.toggle("hide",three);
 if(three&&!window.render3d)return;
 if(three){try{render3d();return}catch(e){console.error(e);view="2D"}}
 if(mode=="board"&&fieldImg){g.drawImage(fieldImg,0,0,800,560);board.cover.forEach(cover);board.lines.forEach(l=>ln(l,"#ffffff",4,[10,6]));board.foe.forEach(p=>foe(p,0));board.u.forEach(unit);return}
 draw2d();
 if(mode!="board"){(M[m].walls||[]).forEach(w=>ln([[w[0],w[1]],[w[2],w[3]]],"#b3a994",8));for(const[k,l]of[["flag","FLAGGE"],["bomb","ZIEL"]])if(M[m][k])txt("◎ "+l,...M[m][k],k=="flag"?(M[m].cap!=null&&t>=M[m].cap-.05?"#35d0ff":"#ef6450"):"#ffb020",14)}};

// ---------- Bedienung ----------
function camUI(){
 chips("views",["3D","Oben","Ego","2D"].map(x=>[x,x]),v=>v==view,v=>{view=v;zoom=1;camUI()});
 const e=$("views");const add=(l,on,fn)=>{const b=document.createElement("button");b.textContent=l;b.setAttribute("aria-pressed",on);b.onclick=()=>{fn();camUI()};e.appendChild(b)};
 add("Kamerafahrt",cine,()=>{cine=!cine;if(cine){view="3D";playing=true;speed=.4;$("speed").value="0.4"}else{speed=.7;$("speed").value="0.7"}});
 add("Auto-Fokus",focus_,()=>focus_=!focus_);add("Schritt für Schritt",stepwise,()=>{stepwise=!stepwise;if(stepwise)playing=false});
 if(view=="Ego"){[1,3,6].forEach(z=>add(z+"x",zoom==z,()=>zoom=z))}else{add("Zoom +",false,()=>dist=Math.max(14,dist-4));add("Zoom −",false,()=>dist=Math.min(52,dist+4))}}
function selects(){
 const names=["Rafael","Tim","Paul","Basti"];
 const fill=(id,first)=>$(id).innerHTML=`<option value="">${first}</option>`+names.map(x=>`<option>${x}</option>`).join("");
 fill("who","Alle anzeigen");
 $("who").onchange=e=>who=e.target.value}
let pd=null;
gl.onpointerdown=e=>{pd=[e.clientX,e.clientY];gl.setPointerCapture(e.pointerId)};
gl.onpointermove=e=>{if(!pd||view=="Ego")return;yaw-=(e.clientX-pd[0])*.006;if(view=="3D")pitch=Math.max(.25,Math.min(1.45,pitch+(e.clientY-pd[1])*.005));pd=[e.clientX,e.clientY]};
gl.onpointerup=gl.onpointercancel=()=>pd=null;
$("img").onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>fieldImg=i;i.src=r.result};r.readAsDataURL(f)};

// ---------- Entscheidungstraining ----------
const SC=[
["Plötzlich Beschuss von vorn, ihr steht in der Reihe auf offenem Weg.",["Kontakt melden, auseinander, Deckung","Rundumsicherung auf dem Weg","Alle gemeinsam nach vorn stürmen"],0,"Erst raus aus der offenen Fläche, dann entscheiden.","Kontaktreaktion"],
["Zwei Gegner sitzen hinter einem Wall und lassen sich nicht vertreiben. Rechts ist dichter Bewuchs.",["Alle schießen weiter von vorn","Alpha bindet, Bravo flankiert rechts","Sofort zurückziehen"],1,"Binden und umgehen nutzt das Gelände.","Flankieren rechts"],
["Ihr müsst einen breiten Waldweg überqueren.",["Zügig alle gleichzeitig","Posten links und rechts, dann der Rest","Den ganzen Weg entlanggehen"],1,"Erst sichern, dann queren.","Weg queren"],
["Munition fast leer, von zwei Seiten kommt Druck.",["Stellung um jeden Preis halten","Paarweise in die nächste Deckung lösen","Jeder rennt für sich"],1,"Einer deckt, einer bewegt sich.","Ausweichen"],
["Ihr habt die Orientierung verloren und hört Schritte aus unbekannter Richtung.",["Rundumsicherung und still sein","Linie bilden","Laut diskutieren"],0,"Nach allen Seiten sichern und lauschen.","Rundumsicherung"],
["Ein Raum mit einer Tür, drinnen ist jemand.",["In der Tür stehen bleiben und schauen","Neben der Tür sammeln, dann zügig in beide Ecken","Allein hineingehen"],1,"Die Tür ist der gefährlichste Platz.","Türzugriff"]];
let si=0,sr=0,sn=0,timer=0,left=0;
function scene_(){
 clearInterval(timer);const[q,o,c,why,mv]=SC[si%SC.length];left=12;
 const order=[0,1,2].sort(()=>Math.random()-.5);
 $("decide").innerHTML=`<div class="card"><div class="k">Du bist Squad-Lead · Treffer ${sr} von ${sn}</div><h3 style="text-transform:none;margin:10px 0">${q}</h3><div class="hd" id="cd" style="font-size:34px;color:var(--a)">12</div><div class="row" id="opts"></div><div id="res" aria-live="polite"></div></div>`;
 const end=v=>{if(left<0)return;left=-1;clearInterval(timer);sn++;if(v==c)sr++;$("res").innerHTML=`<p><b>${v==c?"Richtig.":v<0?"Zeit abgelaufen.":"Nicht ideal."}</b> Empfehlung: ${o[c]}. ${why}</p><div class="row"><button id="see">In 3D ansehen</button><button id="nxt">Nächste Lage</button></div>`;
  $("nxt").onclick=()=>{si++;scene_()};$("see").onclick=()=>{mode="learn";cat="Alle";m=M.findIndex(x=>x.n==mv);t=0;playing=true;ui()}};
 order.forEach(i=>{const b=document.createElement("button");b.textContent=o[i];b.onclick=()=>end(i);$("opts").appendChild(b)});
 timer=setInterval(()=>{if(mode!="decide"){clearInterval(timer);return}left--;$("cd").textContent=left;if(left<=0){left=0;end(-1)}},1000)}

// ---------- Nachbesprechung ----------
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function debrief(){
 const L=load("gsc-aar",[]);const f=(id,l)=>`<label style="display:block;margin:8px 0">${l}<textarea id="${id}" rows="2" style="width:100%;box-sizing:border-box;background:var(--bg);color:var(--t);border:1px solid var(--l);font:inherit"></textarea></label>`;
 $("debrief").innerHTML=`<div class="card"><h3>Spieltag nachbesprechen</h3><p style="color:var(--m)">Wird nur auf diesem Gerät gespeichert.</p>${f("d1","Datum und Feld")}${f("d2","Was lief gut?")}${f("d3","Was lief schlecht?")}${f("d4","Was üben wir?")}<button id="sv">Speichern</button></div>`+L.map((e,i)=>`<div class="card"><h3>${esc(e[0]||"Ohne Datum")}</h3><b>Gut:</b> ${esc(e[1])}<br><b>Schlecht:</b> ${esc(e[2])}<br><b>Üben:</b> ${esc(e[3])}<div><button data-del="${i}">Eintrag löschen</button></div></div>`).join("");
 $("sv").onclick=()=>{L.unshift(["d1","d2","d3","d4"].map(i=>$(i).value));store("gsc-aar",L);debrief()};
 $("debrief").querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{if(b.dataset.sure){L.splice(+b.dataset.del,1);store("gsc-aar",L);debrief()}else{b.dataset.sure=1;b.textContent="Wirklich löschen?"}})}
const ui0=ui;
ui=function(){
 ui0();const page=["team","sign","train","decide","debrief"].includes(mode);$("field").classList.toggle("hide",page);
 for(const x of["decide","debrief"])$(x).classList.toggle("hide",mode!=x);
 $("views").classList.toggle("hide",mode=="board");$("filters").classList.toggle("hide",mode!="learn");$("imgrow").classList.toggle("hide",mode!="board");
 if(mode!="learn"){who="";$("who").value=""}
 if(mode=="decide")scene_();if(mode=="debrief")debrief();lastKey=""};
selects();camUI();if(!T)view="2D";ui();
