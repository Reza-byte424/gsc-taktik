// ---------- gemeinsamer Speicher (Datenbank der Seite, sonst nur dieses Gerät) ----------
const DATA={brief:{},gear:{},rep:{},plans:{},days:{},rsvp:{},aar:{},bld:{},photos:{},res:{},flags:{}};let onData=()=>{},dayExtra=()=>{},DB=null,state_="Verbinde …";
function changed(){const b=$("syncstate");if(b)b.textContent=state_;if(mode=="plans")renderPlans();if(mode=="days")renderDays();if(mode=="debrief")debrief();onData()}
const localAll=()=>{for(const c in DATA)DATA[c]=load("gsc-s-"+c,{})};
async function connect(){
 try{DB=window.claude&&await window.claude.use("db")}catch(e){DB=null}
 if(!DB){localAll();state_="Nicht verbunden: Einträge bleiben nur auf diesem Gerät.";return changed()}
 state_="Verbunden: Einträge sind für das Team sichtbar.";
 Object.keys(DATA).forEach(c=>DB.collection(c).onSnapshot(s=>{DATA[c]={};s.docs.forEach(d=>DATA[c][d.id]=d.data());changed()},e=>{state_="Verbindung zur Teamdatenbank verloren ("+e.code+").";changed()}));
 changed()}
async function put(c,id,v){
 try{if(DB){v===null?await DB.collection(c).doc(id).delete():await DB.collection(c).doc(id).set(v)}else{v===null?delete DATA[c][id]:DATA[c][id]=v;store("gsc-s-"+c,DATA[c]);changed()}return true}
 catch(e){alert_("Nicht gespeichert. Vermutlich hast du nur Leserechte ("+(e.code||"Fehler")+").");return false}}
function alert_(t){const a=$("toast");a.textContent=t;a.classList.remove("hide");setTimeout(()=>a.classList.add("hide"),5000)}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const el_=(tag,text,parent,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;parent&&parent.appendChild(e);return e};
const sure=(label_,parent,fn)=>{const b=el_("button",label_,parent);b.onclick=()=>{if(b.dataset.s)fn();else{b.dataset.s=1;b.textContent="Wirklich?"}}};

// ---------- Pläne ----------
const num=p=>Array.isArray(p)&&isFinite(p[0])&&isFinite(p[1]);
function applyPlan(v){
 if(!v||!Array.isArray(v.team)||v.team.length!=4||!v.team.every(num))return false;
 PL={team:v.team.map(p=>[+p[0],+p[1]]),route:(v.route||[]).filter(num).slice(0,60).map(p=>[+p[0],+p[1],String(p[2]||"")]),foe:(v.foe||[]).filter(num).slice(0,30),rally:num(v.rally)?v.rally:null};
 PL.own=[0,1,2,3].map(i=>((v.own||[])[i]||[]).filter(num).slice(0,30));savep();walk=null;return true}
const planData=()=>({own:(PL.own||[[],[],[],[]]).map(r=>r.map(p=>({x:p[0],y:p[1]}))),team:PL.team,route:PL.route.map(p=>({x:p[0],y:p[1],c:p[2]||""})),foe:PL.foe.map(p=>({x:p[0],y:p[1]})),rally:PL.rally?{x:PL.rally[0],y:PL.rally[1]}:null});
const unpack=d=>({own:[0,1,2,3].map(i=>((d.own||{})["p"+i]||[]).map(p=>[p.x,p.y])),team:(d.tm||[]).map(p=>[p.x,p.y]),route:(d.route||[]).map(p=>[p.x,p.y,p.c]),foe:(d.foe||[]).map(p=>[p.x,p.y]),rally:d.rally?[d.rally.x,d.rally.y]:null});
const pack=()=>{const d=planData();return{own:Object.fromEntries(d.own.map((r,i)=>["p"+i,r])),tm:d.team.map(p=>({x:p[0],y:p[1]})),route:d.route,foe:d.foe,rally:d.rally}};
function renderPlans(){
 const box_=$("planlist");box_.textContent="";
 const L=Object.entries(DATA.plans).sort((a,b)=>(b[1].at||0)-(a[1].at||0));
 if(!L.length)el_("p","Noch keine Pläne. Zeichne unter \"Karte planen\" und speichere hier.",box_);
 L.forEach(([id,d])=>{const c=el_("div",null,box_,"card");el_("h3",String(d.name||"Ohne Namen"),c);el_("p",String(d.note||""),c);const r=el_("div",null,c,"row");
  el_("button","Laden",r).onclick=()=>{if(applyPlan(unpack(d)))go_("map")};
  el_("button","In 3D abspielen",r).onclick=()=>{if(applyPlan(unpack(d))){go_("map3d");startWalk()}};
  sure("Löschen",r,()=>put("plans",id,null))})}
$("psave").onclick=async()=>{const n_=$("pname").value.trim();if(!n_)return alert_("Bitte zuerst einen Namen eingeben.");if(await put("plans",uid(),Object.assign(pack(),{name:n_,note:$("pnote").value,at:Date.now()}))){$("pname").value=$("pnote").value="";alert_("Plan gespeichert.")}};

// ---------- Spieltage ----------
function renderDays(){
 const box_=$("daylist");box_.textContent="";
 const L=Object.entries(DATA.days).sort((a,b)=>String(a[1].date).localeCompare(String(b[1].date)));
 if(!L.length)el_("p","Noch kein Termin eingetragen.",box_);
 L.forEach(([id,d])=>{const c=el_("div",null,box_,"card");el_("h3",String(d.date||"").split("-").reverse().join(".")+" · "+String(d.title||""),c);el_("p",d.meet?"Treffpunkt: "+d.meet:"",c);
  let yes=0;NAMES.forEach(n_=>{const v=(DATA.rsvp[id+"_"+n_]||{}).a||"",r=el_("div",null,c,"row");if(v=="Dabei")yes++;el_("b",n_,r).style.width="80px";
   ["Dabei","Unsicher","Raus"].forEach(a=>{const b=el_("button",a,r);b.setAttribute("aria-pressed",v==a);b.onclick=()=>put("rsvp",id+"_"+n_,{a})})});
  el_("p",yes+" von 4 dabei",c);dayExtra(c,id,d);sure("Termin löschen",c,async()=>{if(await put("days",id,null))for(const n_ of NAMES)if(DATA.rsvp[id+"_"+n_])await put("rsvp",id+"_"+n_,null)})})}
$("dsave").onclick=async()=>{const date=$("ddate").value;if(!date)return alert_("Bitte ein Datum wählen.");if(await put("days",uid(),{date,title:$("dtitle").value||"Spieltag",meet:$("dmeet").value}))$("dtitle").value=$("dmeet").value=""};

// ---------- gemeinsame Nachbesprechung ----------
debrief=function(){
 const root=$("debrief");
 if(!root.dataset.built){root.dataset.built=1;root.textContent="";const f=el_("div",null,root,"card");el_("h3","Spieltag nachbesprechen",f);
  const inp=["Datum und Feld","Was lief gut?","Was lief schlecht?","Was üben wir?"].map(l=>{const lb=el_("label",l,f);lb.style.display="block";const t_=el_("textarea",null,lb);t_.rows=2;return t_});
  el_("button","Speichern",f).onclick=async()=>{if(await put("aar",uid(),{v:inp.map(i=>i.value),at:Date.now()}))inp.forEach(i=>i.value="")};el_("div",null,root).id="aarlist"}
 const box_=$("aarlist");box_.textContent="";
 Object.entries(DATA.aar).sort((a,b)=>(b[1].at||0)-(a[1].at||0)).forEach(([id,d])=>{const c=el_("div",null,box_,"card"),v=Array.isArray(d.v)?d.v:[];el_("h3",String(v[0]||"Ohne Datum"),c);["Gut","Schlecht","Üben"].forEach((l,i)=>el_("p",l+": "+(v[i+1]||""),c));sure("Löschen",c,()=>put("aar",id,null))})};

// ---------- Plan abspielen ----------
let walk=null,follow=false;
const CMDS=["","Halt","Sichern","Sammeln","Überschlagen","Weg queren","Rundum","Zugriff"];
const pathPts=()=>PL.route;
function along(d){const p=pathPts();for(let i=1;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(d<=l){const f=l?d/l:0;return{p:[p[i-1][0]+(p[i][0]-p[i-1][0])*f,p[i-1][1]+(p[i][1]-p[i-1][1])*f],i,a:Math.atan2(p[i][0]-p[i-1][0],-(p[i][1]-p[i-1][1]))}}d-=l}
 const e=p[p.length-1];return{p:e,i:p.length,a:0}}
const pathLen=()=>PL.route.reduce((s,p,i)=>i?s+Math.hypot(p[0]-PL.route[i-1][0],p[1]-PL.route[i-1][1]):0,0);
const ORDER_=[1,0,2,3]; // Marschfolge: Tim, Rafael, Paul, Basti
function startWalk(){if(PL.route.length<2)return alert_("Zeichne zuerst einen Laufweg mit mindestens zwei Punkten.");walk={d:0,last:performance.now(),hold:0,done:{}}}
function walker(i){if(!walk)return null;return along(Math.max(0,walk.d-ORDER_.indexOf(i)*9))}
function stepWalk(){
 if(!walk)return;const now=performance.now(),dt=Math.min(.1,(now-walk.last)/1000);walk.last=now;
 if(walk.hold>0){walk.hold-=dt;return}
 const before=along(walk.d).i;walk.d+=dt*28;const a=along(walk.d),idx=Math.min(a.i-1,PL.route.length-1);
 if(a.i!=before&&PL.route[idx][2]){walk.hold=2;walk.say=PL.route[idx][2]}
 if(walk.d>pathLen()+40)walk=null}
const say=()=>{const t_=walk?(walk.say?"Kommando: "+walk.say:"Unterwegs …"):"";$("say2").textContent=$("say3").textContent=t_};

// ---------- Karte in eigener Gestaltung ----------
let original=false;
const PATHS=[];
function vector(g_){
 g_.fillStyle="#10161f";g_.fillRect(0,0,582,827);
 for(let i=0;i<=12;i++){g_.fillStyle="#ffffff18";g_.fillRect(75+34*i,69,1,678)}for(let i=0;i<=21;i++)g_.fillRect(75,69+32.3*i,408,1);
 g_.font="600 15px sans-serif";g_.textAlign="center";g_.textBaseline="middle";g_.fillStyle="#c6f24e";[..."ABCDEFGHIJKL"].forEach((c,i)=>g_.fillText(c,92+34*i,55));for(let r=1;r<=21;r++)g_.fillText(r,62,85+32.3*(r-1));
 g_.fillStyle="#fff";g_.fillText("GSC PLANUNGSRASTER",291,24)}
drawMap=function(){
 mg.setTransform(1,0,0,1,0,0);mg.fillStyle="#10161f";mg.fillRect(0,0,1164,1654);mg.setTransform(2*vz,0,0,2*vz,vx,vy);
 if(original&&img.complete&&img.naturalWidth)mg.drawImage(img,0,0,582,827);else vector(mg);
 const dot=(p,c,l,r=8)=>{mg.beginPath();mg.arc(p[0],p[1],r/Math.sqrt(vz),0,7);mg.fillStyle=c;mg.fill();mg.lineWidth=1.5/vz;mg.strokeStyle="#000";mg.stroke();mg.fillStyle="#000";mg.font=`bold ${9/Math.sqrt(vz)}px sans-serif`;mg.textAlign="center";mg.textBaseline="middle";mg.fillText(l,p[0],p[1])};
 if(PL.route.length){mg.beginPath();PL.route.forEach((p,i)=>i?mg.lineTo(p[0],p[1]):mg.moveTo(p[0],p[1]));mg.strokeStyle="#c6f24e";mg.lineWidth=3/vz;mg.setLineDash([8/vz,5/vz]);mg.lineDashOffset=-performance.now()/60;mg.stroke();mg.setLineDash([]);
  PL.route.forEach((p,i)=>{dot(p,"#c6f24e",i+1,6);if(p[2]){mg.fillStyle="#fff";mg.font=`bold ${10/Math.sqrt(vz)}px sans-serif`;mg.textAlign="left";mg.fillText(p[2],p[0]+9,p[1]-8)}})}
 PL.foe.forEach(p=>dot(p,"#ff5a4f","!"));if(PL.rally)dot(PL.rally,"#fff","SP",10);PL.team.forEach((p,i)=>{const w=walker(i);dot(w?w.p:p,CO[i],NAMES[i][0])});
 const m_=pathLen()*MPP;$("mapinfo").textContent=last_+" · Laufweg ca. "+Math.round(m_)+" m, etwa "+Math.round(m_/72*10)/10+" min im Gehen";
};

// ---------- zusätzliche Bedienung ----------
const mapTools0=mapTools;
mapTools=function(){
 $("maptools").querySelectorAll("select").forEach(x=>x.remove());mapTools0();const e=$("maptools");
 el_("button",walk?"Stopp":"▶ Abspielen",e).onclick=()=>{if(walk)walk=null;else startWalk();mapTools()};
 el_("button",original?"Neue Karte":"Originalkarte",e).onclick=()=>{original=!original;mapTools();drawMap()};
 const s=el_("select",null,e);s.setAttribute("aria-label","Kommando am letzten Wegpunkt");
 CMDS.forEach(c=>{const o=el_("option",c||"Kommando am letzten Punkt",s);o.value=c});
 s.onchange=()=>{const p=PL.route[PL.route.length-1];if(!p)return alert_("Zuerst einen Wegpunkt setzen.");p[2]=s.value;savep();drawMap()}};
$("f3play").onclick=()=>startWalk();
$("f3follow").onclick=e=>{follow=!follow;e.target.setAttribute("aria-pressed",follow)};
$("code_out").onclick=()=>{$("code").value=JSON.stringify(planData());$("code").select();navigator.clipboard?.writeText($("code").value).catch(()=>{})};
$("code_in").onclick=()=>{try{const d=JSON.parse($("code").value);if(applyPlan({own:(d.own||[]).map(r=>r.map(p=>[p.x,p.y])),team:d.team,route:(d.route||[]).map(p=>[p.x,p.y,p.c]),foe:(d.foe||[]).map(p=>[p.x,p.y]),rally:d.rally?[d.rally.x,d.rally.y]:null}))return go_("map")}catch(e){}alert_("Der Code ist ungültig.")};
let wasWalking=false;
(function anim_(){stepWalk();say();if(mode=="map"&&(walk||wasWalking||PL.route.length>1))drawMap();if(wasWalking&&!walk&&mode=="map")mapTools();wasWalking=!!walk;requestAnimationFrame(anim_)})();

// ---------- Navigation ----------
NAV["Spielfeld"].splice(2,0,["Teampläne","plans"]);NAV["Spielfeld"].push(["Feld-Info","info_"]);NAV["Team"].splice(1,0,["Spieltage","days"]);
const ui2=ui;
ui=function(){
 ui2();const mine=["plans","days","info_"];
 if(mine.includes(mode))$("field").classList.add("hide");
 for(const x of mine)$("s-"+x).classList.toggle("hide",mode!=x);
 $("syncstate").classList.toggle("hide",!["plans","days","debrief"].includes(mode));
 if(mode=="plans")renderPlans();if(mode=="days")renderDays();if(mode=="debrief")debrief();
};
ui();connect();
