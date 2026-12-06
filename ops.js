// Einsatz: Ausfall und Rückkehr, Befehl, Meldungen
(()=>{
const MEN=["Rafael","Tim","Paul","Basti"],SUCC=[0,3,1,2]; // Nachfolge: Rafael, Basti, Tim, Paul
const STR={4:["2 + 2","Angreifen, flankieren, Gebäude nehmen","Nichts, voll einsatzfähig"],3:["2 + 1 Sicherung","Raum halten, nur mit klarem Vorteil weiter vor","Weite Flanke, Zurückfallen"],2:["Buddy-Team","Stellung halten, Hauptzugang beobachten, Gegner aufhalten","Gebäude stürmen, Zurückfallen"],1:["Allein","Versteckt am Platz bleiben und beobachten, bis Verstärkung kommt","Gefechte suchen, Weglaufen"],0:["Keiner im Feld","Am Spawn gemeinsam los, Raum neu nehmen","Einzeln loslaufen"]};
const host=$("s-sheet").parentNode;
const sec=id=>{const s=el_("section",null,null,"hide");s.id="s-"+id;host.insertBefore(s,$("field"));return s};

// ---------- Ausfall und Rückkehr ----------
const OUT={};MEN.forEach((x,i)=>Object.defineProperty(OUT,i,{get:()=>HIT.has(x),set:v=>{v?HIT.add(x):HIT.delete(x)}})); // gemeinsam mit den Spielzügen
let SPAWN=[345,745],HOLD=[300,420],setP="hold",sim=null,wave="10",scen=null;
const alive=()=>MEN.map((_,i)=>i).filter(i=>!OUT[i]);
function roles(){
 const a=SUCC.filter(i=>!OUT[i]);if(!a.length)return[];
 const job=a.length==4?["Squad-Leader 1, Alpha","Stellvertreter, Überwachung","Alpha, Spitze","Bravo"]:null;
 return a.map((i,k)=>{if(job)return[i,job[i]];
  let t=k==0?"Lead":"Folgt dem Lead";
  if(a.length==3)t=k==0?"Lead, im Zweierteam":i==3?"Sicherung und Überwachung":a.includes(3)?"Zweierteam mit dem Lead":k==1?"Zweierteam mit dem Lead":"Sicherung nach hinten";
  if(a.length==2)t=k==0?"Lead, Blick nach vorn":"Sicherung zur Seite und nach hinten";
  if(a.length==1)t="Versteckt am Platz beobachten";
  return[i,t]})}
const cas=sec("casualty");
cas.innerHTML=`<div class="card"><b>Wer ist getroffen?</b><div class="row" id="outbtn"></div><div id="strength"></div></div>
<div class="card"><b>Rückkehr durchspielen</b><p style="color:var(--m)">Wer noch steht, hält den Raum. Die Rückkehrer kommen nach vorn.</p><div class="row" id="simtools"></div><p id="simtext" aria-live="polite"></p><canvas id="simc" width="582" height="827" style="width:100%;max-width:460px;display:block;margin:auto;aspect-ratio:582/827" role="img" aria-label="Karte mit Spawn und gehaltener Stellung"></canvas></div>
<div class="card"><b>Lage trainieren</b><div id="scen"></div></div>`;
function renderCas(){
 chips("outbtn",MEN.map((n_,i)=>[n_,i]),i=>OUT[i],i=>{OUT[i]=!OUT[i];sim=null;renderCas()});
 const box_=$("strength");box_.textContent="";const a=alive(),s=STR[a.length];
 el_("div",`${a.length} im Spiel · ${s[0]}`,box_,"big");el_("p","Auftrag: "+s[1],box_);el_("p","Nicht mehr: "+s[2],box_);
 roles().forEach(([i,t])=>el_("div",MEN[i]+": "+t,box_));
 if(OUT[0])el_("p","Gasgranate fehlt (Rafael).",box_);if(OUT[1])el_("p","Federdruckgranate fehlt (Tim).",box_);
 const t_=$("simtools");t_.textContent="";
 const btn=(l,on,fn)=>{const b=el_("button",l,t_);b.setAttribute("aria-pressed",on);b.onclick=fn};
 btn("Stellung setzen",setP=="hold",()=>{setP="hold";renderCas()});btn("Spawn setzen",setP=="spawn",()=>{setP="spawn";renderCas()});
 const lb=el_("label","Respawn ",t_),sl=el_("select",null,lb);[["Welle alle 10 Minuten","10"],["Welle alle 15 Minuten","15"],["Sobald 5 im Spawn sind","5er"]].forEach(([l,v])=>el_("option",l,sl).value=v);sl.value=wave;sl.onchange=()=>{wave=sl.value;sim=null};
 btn("▶ Rückkehr abspielen",false,()=>{if(alive().length==4)return alert_("Markiere zuerst, wer getroffen ist.");sim={t:0,last:performance.now()}});
 if(!sim)$("simtext").textContent="Tippe auf die Karte, um den gewählten Punkt zu setzen."}
const simc=$("simc"),sg=simc.getContext("2d"),bg=document.createElement("canvas");bg.width=582;bg.height=827;let bgOk=false;
simc.addEventListener("pointerdown",e=>{const r=simc.getBoundingClientRect(),q=[(e.clientX-r.left)*582/r.width,(e.clientY-r.top)*827/r.height];setP=="hold"?HOLD=q:SPAWN=q;sim=null;renderCas()});
const mix=(a,b,f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];
const clamp=v=>Math.max(0,Math.min(1,v));
function simLoop(){
 requestAnimationFrame(simLoop);if(mode!="casualty")return;
 if(!bgOk){vector(bg.getContext("2d"));bgOk=true}
 sg.drawImage(bg,0,0);
 const mark=(p,c,t_)=>{sg.strokeStyle=c;sg.lineWidth=3;sg.beginPath();sg.arc(p[0],p[1],24,0,7);sg.stroke();sg.fillStyle=c;sg.font="bold 13px sans-serif";sg.textAlign="center";sg.fillText(t_,p[0],p[1]-30)};
 mark(SPAWN,"#ff5a4f","Spawn");mark(HOLD,"#ffffff","Stellung");
 let t=0;const T1=3,T2=13,T3=T2+6,T4=T3+3; // lange Wartezeiten werden gerafft
 if(sim){const now=performance.now();sim.t+=Math.min(.1,(now-sim.last)/1000);sim.last=now;t=sim.t;
  const txt=t<T1?"1. Wer noch steht, rückt in die nächste Deckung und erweitert die Sektoren. Nicht zurück.":t<T2?"2. Stellung halten. Getroffene warten am Spawn "+(wave=="5er"?"bis 5 Leute da sind.":`auf die Welle, bis zu ${wave} Minuten.`)+" Versteckt bleiben, nicht verbrauchen.":t<T3?"3. Rückkehrer kommen gemeinsam und rufen vor dem Ankommen ihre Namen.":t<T4?"4. Anschließen, Status abfragen, gemeinsam angreifen.":"Trupp ist wieder vollständig.";
  if($("simtext").textContent!=txt)$("simtext").textContent=txt}
 const up=alive();
 MEN.forEach((n_,i)=>{const o=[(i%2)*30-15,(i>>1)*30-15],h=[HOLD[0]+o[0],HOLD[1]+o[1]],s=[SPAWN[0]+o[0],SPAWN[1]+o[1]];
  let p=h,dead=OUT[i];const spread=[HOLD[0]+(i%2?34:-34),HOLD[1]+(i>>1?24:-24)];
  if(sim){if(!OUT[i]){p=mix(h,spread,clamp(t/T1));if(t>T3)p=mix(spread,h,clamp((t-T3)/(T4-T3)))}
   else if(t<T2)p=mix(h,s,clamp(t/6));else{p=mix(s,h,clamp((t-T2)/(T3-T2)));dead=t<T3}}
  if(!OUT[i]&&up.length<4){const k=up.indexOf(i),a=-Math.PI/2+(up.length>1?(k/(up.length-1)-.5)*2.4:0);sg.beginPath();sg.moveTo(p[0],p[1]);sg.arc(p[0],p[1],70,a-(up.length==1?1:.55),a+(up.length==1?1:.55));sg.closePath();sg.fillStyle=CO[i]+"40";sg.fill()}
  sg.beginPath();sg.arc(p[0],p[1],10,0,7);sg.fillStyle=dead?"#777":CO[i];sg.fill();sg.fillStyle="#000";sg.font="bold 11px sans-serif";sg.textAlign="center";sg.fillText(n_[0],p[0],p[1]+4)})}
function newScen(){
 const me=Math.random()*4|0,others=[0,1,2,3].filter(i=>i!=me).sort(()=>Math.random()-.5),out=others.slice(0,1+(Math.random()*3|0));
 const box_=$("scen");box_.textContent="";const left=4-out.length,lead=SUCC.find(i=>!out.includes(i));
 el_("p",`${out.map(i=>MEN[i]).join(" und ")} getroffen. Du bist ${MEN[me]}. Wer führt, und was macht ihr?`,box_);
 const sol=el_("p",`${lead==me?"Du führst":MEN[lead]+" führt"}. ${STR[left][0]}: ${STR[left][1]}.`,box_,"hide");
 el_("button","Lösung zeigen",box_).onclick=()=>sol.classList.remove("hide");el_("button","Neue Lage",box_).onclick=newScen}

// ---------- Befehl ----------
const ORD=[["lage","Lage","Wo ist der Gegner? Was machen andere Teams?"],["auftrag","Auftrag","Ein Satz: Was bis wann?"],["durch","Durchführung","Spielzug, Weg, Aufgaben je Zweierteam"],["vers","Versorgung","BBs, Gas, Akkus, Wasser"],["fuehr","Führung und Verbindung","Wer führt, wer rückt nach, welche Zeichen"]];
const ord=sec("order"),od=load("gsc-order",{fuehr:"Führung: Rafael, dann Basti, Tim, Paul. Verbindung: Zuruf und Handzeichen."});
el_("p","Befehl in fünf Punkten, vor jeder Runde in unter zwei Minuten vorlesen.",ord);
const oc=el_("div",null,ord,"card");
ORD.forEach(([k,l,h])=>{const lb=el_("label",l,oc,"opsl"),t=el_("textarea",null,lb);t.rows=2;t.placeholder=h;t.value=od[k]||"";t.oninput=()=>{od[k]=t.value;store("gsc-order",od)}});
const orow=el_("div",null,oc,"row"),full=el_("div",null,ord,"card hide");full.style.cssText="font-size:1.3rem;white-space:pre-wrap";
const otext=()=>ORD.map(([k,l],i)=>`${i+1}. ${l}: ${od[k]||"entfällt"}`).join("\n\n");
el_("button","Briefing groß anzeigen",orow).onclick=()=>{full.textContent=otext()+"\n\nFragen?";full.classList.remove("hide");full.scrollIntoView({behavior:"smooth"})};
el_("button","Text kopieren (für WhatsApp)",orow).onclick=()=>navigator.clipboard.writeText(otext()).then(()=>alert_("Kopiert."),()=>{full.textContent=otext();full.classList.remove("hide");alert_("Bitte den Text unten markieren und kopieren.")});

// ---------- Meldungen ----------
const rep=sec("reports");
rep.innerHTML=`<div class="card"><b>Feindmeldung bauen</b><div class="row" id="rsel"></div><p class="big" id="rtext"></p></div><div class="card"><b>Status nach dem Gefecht</b><p>Der Lead fragt: "Status!" Jeder antwortet reihum mit drei Worten: Munition, Zustand, Ausrüstung.</p><div id="status"></div><p class="big" id="ssum"></p></div>`;
const REP={n:"1 Gegner",d:"12 Uhr",e:"20 Meter",o:"am Fenster",a:"steht"};
[["n",["1 Gegner","2 Gegner","3 Gegner","Viele Gegner"]],["d",[12,1,2,3,4,5,6,7,8,9,10,11].map(h=>h+" Uhr")],["e",["10 Meter","20 Meter","30 Meter","50 Meter"]],["o",["am Fenster","an der Hausecke","hinter Trümmern","im Gebüsch","an der Tür"]],["a",["steht","bewegt sich nach links","bewegt sich nach rechts","kommt näher","zieht ab"]]].forEach(([k,v],j)=>{const s=el_("select",null,$("rsel"));s.setAttribute("aria-label",["Anzahl","Richtung","Entfernung","Ort","Verhalten"][j]);v.forEach(x=>el_("option",x,s));s.value=REP[k];s.onchange=()=>{REP[k]=s.value;rtext()}});
function rtext(){$("rtext").textContent=`"Kontakt! ${REP.n}, ${REP.d}, ${REP.e}, ${REP.o}, ${REP.a}!"`}rtext();
const ST=MEN.map(()=>[0,0,0]),STL=[["Munition gut","Munition halb","Munition knapp"],["fit","getroffen"],["Ausrüstung klar","Defekt"]];
MEN.forEach((n_,i)=>{const row=el_("div",null,$("status"),"row");el_("b",n_,row);STL.forEach((l,k)=>{const b=el_("button",l[0],row);b.onclick=()=>{ST[i][k]=(ST[i][k]+1)%l.length;b.textContent=l[ST[i][k]];ssum()}})});
function ssum(){const f=(k,v)=>MEN.filter((_,i)=>ST[i][k]==v);const p=[`${4-f(1,1).length} von 4 fit`];if(f(0,2).length)p.push("Munition knapp: "+f(0,2).join(", "));if(f(2,1).length)p.push("Defekt: "+f(2,1).join(", "));$("ssum").textContent=p.join(" · ")}ssum();

// ---------- Navigation ----------
const OPSM=["casualty","order","reports"];
NAV["Einsatz"]=[["Ausfall und Rückkehr","casualty"],["Befehl","order"],["Meldungen","reports"]];
const ui4=ui;
ui=function(){ui4();if(OPSM.includes(mode)){$("field").classList.add("hide")}for(const x of OPSM)$("s-"+x).classList.toggle("hide",mode!=x);if(mode=="casualty"){renderCas();if(!$("scen").textContent)newScen()}};
ui();simLoop();
})();
