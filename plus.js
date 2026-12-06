// ---------- 1. eigene Laufwege je Person ----------
let wspeed=1,route4=-1; // -1 = ganzes Team
const own=()=>PL.own||(PL.own=[[],[],[],[]]);
const pathOf=i=>own()[i].length?[PL.team[i],...own()[i]]:PL.route;
const lenOf=p=>p.reduce((s,q,k)=>k?s+Math.hypot(q[0]-p[k-1][0],q[1]-p[k-1][1]):0,0);
function posOn(p,d){for(let k=1;k<p.length;k++){const a=p[k-1],b=p[k],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d<=l){const f=l?d/l:0;return{p:[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f],a:Math.atan2(b[0]-a[0],-(b[1]-a[1])),k}}d-=l}return{p:p[p.length-1],a:0,k:p.length}}
const offset=i=>own()[i].length?0:ORDER_.indexOf(i)*16;
startWalk=function(){if(PL.route.length<2&&!own().some(r=>r.length))return alert_("Zeichne zuerst einen Laufweg.");walk={d:0,last:performance.now(),hold:0,k:1}};
walker=function(i){if(!walk)return null;const p=pathOf(i);return p.length<2?null:posOn(p,Math.max(0,walk.d-offset(i)))};
stepWalk=function(){
 if(!walk)return;const now=performance.now(),dt=Math.min(.1,(now-walk.last)/1000);walk.last=now;
 if(walk.hold>0){walk.hold-=dt;return}
 walk.d+=dt*9*wspeed;
 if(PL.route.length>1){const k=posOn(PL.route,walk.d).k;if(k!=walk.k){const c=PL.route[Math.min(k,PL.route.length)-1][2];walk.k=k;if(c){walk.hold=3;walk.say=c}}}
 if(walk.d>Math.max(...[0,1,2,3].map(i=>lenOf(pathOf(i))+offset(i))))walk=null};

mc.addEventListener("pointerdown",e=>{
 const q=mpos(e).p;
 if(tool_=="own"&&route4>=0){own()[route4].push(q);savep();drawMap()}
 if(tool_=="bld"){const b=BLD.map((x,i)=>[i,Math.hypot(x[1]-q[0],x[2]-q[1])]).sort((a,b)=>a[1]-b[1])[0];if(b[1]<45){openB=b[0];renderB();$("bpanel").scrollIntoView({behavior:"smooth",block:"nearest"})}}});
const draw0=drawMap;
drawMap=function(){
 draw0();
 own().forEach((r,i)=>{if(!r.length)return;const p=[PL.team[i],...r];mg.beginPath();p.forEach((q,k)=>k?mg.lineTo(q[0],q[1]):mg.moveTo(q[0],q[1]));mg.strokeStyle=["#ffb020","#ffe08a","#35d0ff","#b9ecff"][i];mg.lineWidth=2.5/vz;mg.setLineDash([6/vz,4/vz]);mg.stroke();mg.setLineDash([]);
  const e=p[p.length-1];mg.fillStyle="#fff";mg.font=`bold ${10/Math.sqrt(vz)}px sans-serif`;mg.textAlign="left";mg.fillText(NAMES[i],e[0]+6,e[1])});
 NAMES.forEach((n_,i)=>{const w=walker(i),q=w?w.p:PL.team[i];mg.beginPath();mg.arc(q[0],q[1],8/Math.sqrt(vz),0,7);mg.fillStyle=CO[i];mg.fill();mg.fillStyle="#000";mg.font=`bold ${9/Math.sqrt(vz)}px sans-serif`;mg.textAlign="center";mg.fillText(n_[0],q[0],q[1])})};
const tools0=mapTools;
mapTools=function(){
 tools0();const e=$("maptools");
 const b=el_("button","Gebäude-Info",e);b.setAttribute("aria-pressed",tool_=="bld");b.onclick=()=>{tool_="bld";mapTools()};
 const s=el_("select",null,e);s.setAttribute("aria-label","Eigenen Laufweg zeichnen für");
 ["Eigener Weg für …",...NAMES].forEach((n_,i)=>{const o=el_("option",n_,s);o.value=i-1});s.value=tool_=="own"?route4:-1;
 s.onchange=()=>{route4=+s.value;tool_=route4<0?"route":"own";mapTools()};
 el_("button","Eigene Wege leeren",e).onclick=()=>{PL.own=[[],[],[],[]];walk=null;savep();drawMap()}};

// ---------- 2. Gebäude: Notizen und Fotos ----------
let openB=null;
function renderB(){
 const root=$("bpanel");if(openB===null)return;const name=BLD[openB][0],id="b"+openB,d=DATA.bld[id]||{};
 if(root.dataset.b!=id){root.dataset.b=id;root.textContent="";const c=el_("div",null,root,"card");el_("h3",name+" · "+quad(BLD[openB][1],BLD[openB][2]),c);
  const f=(l,key)=>{const lb=el_("label",l,c);lb.style.display="block";const t_=el_("textarea",null,lb);t_.rows=2;t_.maxLength=800;t_.id="b_"+key;t_.value=d[key]||""};
  f("Eingänge und Treppen","in");f("Erfahrungen und Notizen","note");
  el_("button","Für das Team speichern",c).onclick=async()=>{if(await put("bld",id,{in:$("b_in").value,note:$("b_note").value}))alert_("Gespeichert.")};
  const lb=el_("label","Foto hinzufügen (höchstens 3, ohne erkennbare fremde Personen) ",c);lb.style.display="block";const inp=el_("input",null,lb);inp.type="file";inp.accept="image/*";
  inp.onchange=()=>{addPhoto(id,inp.files[0]);inp.value=""};el_("div",null,c).id="bphotos"}
 else for(const k of["in","note"]){const t_=$("b_"+k);if(t_&&!t_.value)t_.value=d[k]||""}
 const box_=$("bphotos");box_.textContent="";
 [0,1,2].forEach(k=>{const v=DATA.photos[id+"_"+k];if(!v||!String(v.src).startsWith("data:image/jpeg;base64,"))return;const w=el_("div",null,box_);const im=el_("img",null,w);im.src=v.src;im.alt="Foto "+name;im.style.cssText="max-width:100%;border-radius:8px;margin-top:8px";sure("Foto löschen",w,()=>put("photos",id+"_"+k,null))})}
function addPhoto(id,file){
 if(!file)return;const k=[0,1,2].find(k=>!DATA.photos[id+"_"+k]);if(k===undefined)return alert_("Schon 3 Fotos vorhanden.");
 const url=URL.createObjectURL(file),im=new Image();
 im.onerror=()=>alert_("Dieses Bildformat kann nicht gelesen werden.");
 im.onload=async()=>{let size=1000,src;do{const s=Math.min(1,size/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=im.width*s;c.height=im.height*s;c.getContext("2d").drawImage(im,0,0,c.width,c.height);src=c.toDataURL("image/jpeg",.7);size*=.8}while(src.length>180000);
  URL.revokeObjectURL(url);if(await put("photos",id+"_"+k,{src}))alert_("Foto gespeichert.")};
 im.src=url}

// ---------- 3 und 4. Plan am Spieltag und Statistik ----------
const RES=["Hat geklappt","Teilweise","Nicht geklappt","Nicht genutzt"];
dayExtra=function(c,id,d){
 const lb=el_("label","Plan für diesen Tag ",c),s=el_("select",null,lb);el_("option","Keiner",s).value="";
 Object.entries(DATA.plans).forEach(([k,p])=>el_("option",String(p.name||"Ohne Namen"),s).value=k);
 s.value=DATA.plans[d.plan]?d.plan:"";s.onchange=()=>put("days",id,Object.assign({},d,{plan:s.value}));
 if(!DATA.plans[d.plan])return;
 el_("button","Plan ansehen",c).onclick=()=>{if(applyPlan(unpack(DATA.plans[d.plan])))go_("map")};
 const r=el_("div",null,c,"row");el_("span","Ergebnis:",r);
 RES.forEach(a=>{const b=el_("button",a,r);b.setAttribute("aria-pressed",(DATA.res[id]||{}).r==a);b.onclick=()=>put("res",id,{plan:d.plan,r:a,name:String(DATA.plans[d.plan].name||"")})})};
function renderStats(){
 const box_=$("statlist");box_.textContent="";const S={};
 Object.values(DATA.res).forEach(v=>{if(v.r=="Nicht genutzt")return;const s=S[v.plan]||(S[v.plan]={name:v.name,n:0,p:0});s.n++;s.p+=v.r=="Hat geklappt"?1:v.r=="Teilweise"?.5:0});
 const days=Object.keys(DATA.days);el_("p","Eingetragene Termine: "+days.length,box_);
 NAMES.forEach(n_=>{const y=days.filter(d=>(DATA.rsvp[d+"_"+n_]||{}).a=="Dabei").length;bar(box_,n_+": "+y+" Zusagen",days.length?y/days.length:0)});
 el_("h3","Erfolg der Pläne",box_);
 if(!Object.keys(S).length)el_("p","Noch keine Ergebnisse. Hänge bei \"Spieltage\" einen Plan an und trage das Ergebnis ein.",box_);
 Object.values(S).forEach(s=>bar(box_,`${s.name}: ${Math.round(s.p/s.n*100)} % (Einsätze: ${s.n})`,s.p/s.n))}
function bar(p,text,v){const c=el_("div",null,p,"card");el_("div",text,c);const o=el_("div",null,c);o.style.cssText="height:10px;background:var(--l);border-radius:5px";el_("div",null,o).style.cssText=`height:10px;border-radius:5px;background:var(--a);width:${Math.round(v*100)}%`}

// ---------- 5. Spickzettel ----------
let sheetDone=false;
function renderSheet(){
 if(sheetDone)return;sheetDone=true;
 const cv_=$("sheetmap");vector(cv_.getContext("2d"));
 const list=(id,rows)=>rows.forEach(([a,b])=>{const li=el_("li",null,$(id));el_("b",a+": ",li);li.appendChild(document.createTextNode(b))});
 list("sheetsigns",SG.map(x=>[x[0],x[1]]));
 list("sheetcmd",M.filter(x=>["Kontaktreaktion","Überschlagen","Flankieren rechts","Ausweichen","Rundumsicherung","Weg queren","Granate und Zugriff"].includes(x.n)).map(x=>[x.n,x.cmd]))}

// ---------- Navigation ----------
const ws=el_("select",null,$("f3play").parentNode);ws.setAttribute("aria-label","Lauftempo");
[["Gemütlich",.6],["Normal",1],["Zügig",2]].forEach(([l,v])=>el_("option",l,ws).value=v);ws.value=1;ws.onchange=()=>wspeed=+ws.value;
NAV["Team"].splice(2,0,["Statistik","stats"]);NAV["Team"].push(["Spickzettel","sheet"]);
const ui3=ui;
ui=function(){
 ui3();const mine=["stats","sheet"];
 if(mine.includes(mode))$("field").classList.add("hide");
 for(const x of mine)$("s-"+x).classList.toggle("hide",mode!=x);
 $("bpanel").classList.toggle("hide",mode!="map");
 if(mode=="stats")renderStats();if(mode=="sheet")renderSheet()};
onData=()=>{if(mode=="map")renderB();if(mode=="stats")renderStats()};
ui();
