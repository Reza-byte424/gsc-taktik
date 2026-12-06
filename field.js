// ---------- Navigation ----------
const NAV={"Manöver":[["Ansehen","learn"],["Taktikbrett","board"]],"Spielfeld":[["Karte planen","map"],["3D-Kaserne","map3d"],["Planquadrat-Quiz","grid"]],"Üben":[["Quiz","quiz"],["Entscheidung","decide"],["Handzeichen","sign"],["Training","train"]],"Team":[["Aufstellung","team"],["Nachbesprechung","debrief"]]};
const groupOf=v=>Object.keys(NAV).find(k=>NAV[k].some(x=>x[1]==v));
const FIELD=["map","map3d","grid"];
function go_(v){mode=v;playing=v=="learn"||v=="quiz";if(v=="quiz")ask();ui()}
if(cat=="Alle"){cat="Formation";m=0}

// ---------- Kartendaten (Pixel der Karte, 582 x 827) ----------
const BLD=[];
const FENCE=[];
const RUBBLE=[];
const WARN=[];
const MPP=50/67; // Meter pro Kartenpixel, aus dem Maßstab geschätzt
const quad=(x,y)=>{const c=Math.floor((x-75)/34),r=Math.floor((y-69)/32.3)+1;return c>=0&&c<12&&r>=1&&r<=21?"ABCDEFGHIJKL"[c]+r:""};
const nearest=(x,y)=>["Feld",0];
const NAMES=["Rafael","Tim","Paul","Basti"],CO=["#ffb020","#ffb020","#35d0ff","#35d0ff"];

// ---------- Karte planen ----------
const mc=$("mapc"),mg=mc.getContext("2d"),img=new Image();img.src="map.jpg";
let PL=load("gsc-plan",null)||{team:[[300,775],[318,778],[336,775],[354,778]],route:[],foe:[],rally:null},tool_="team",vx=0,vy=0,vz=1,hold_=null,last_="Tippe auf die Karte.";
const savep=()=>store("gsc-plan",PL);
function drawMap(){
 mg.setTransform(1,0,0,1,0,0);mg.fillStyle="#0d1117";mg.fillRect(0,0,1164,1654);mg.setTransform(2*vz,0,0,2*vz,vx,vy);
 if(img.complete&&img.naturalWidth)mg.drawImage(img,0,0,582,827);
 const dot=(p,c,l,r=8)=>{mg.beginPath();mg.arc(p[0],p[1],r/Math.sqrt(vz),0,7);mg.fillStyle=c;mg.fill();mg.lineWidth=1.5/vz;mg.strokeStyle="#000";mg.stroke();mg.fillStyle="#000";mg.font=`bold ${9/Math.sqrt(vz)}px sans-serif`;mg.textAlign="center";mg.textBaseline="middle";mg.fillText(l,p[0],p[1])};
 if(PL.route.length){mg.beginPath();PL.route.forEach((p,i)=>i?mg.lineTo(...p):mg.moveTo(...p));mg.strokeStyle="#c6f24e";mg.lineWidth=3/vz;mg.setLineDash([8/vz,5/vz]);mg.stroke();mg.setLineDash([]);PL.route.forEach((p,i)=>dot(p,"#c6f24e",i+1,6))}
 PL.foe.forEach(p=>dot(p,"#ff5a4f","!"));if(PL.rally)dot(PL.rally,"#fff","SP",10);PL.team.forEach((p,i)=>dot(p,CO[i],NAMES[i][0]));
 const len=PL.route.reduce((s,p,i)=>i?s+Math.hypot(p[0]-PL.route[i-1][0],p[1]-PL.route[i-1][1]):0,0)*MPP;
 $("mapinfo").innerHTML=`<b>${last_}</b><br>Laufweg: ca. ${Math.round(len)} m, etwa ${Math.round(len/1.2/60*10)/10} min im Gehen`;
}
const mpos=e=>{const r=mc.getBoundingClientRect(),X=(e.clientX-r.left)*1164/r.width,Y=(e.clientY-r.top)*1654/r.height;return{X,Y,p:[(X-vx)/(2*vz),(Y-vy)/(2*vz)]}};
mc.onpointerdown=e=>{mc.setPointerCapture(e.pointerId);const q=mpos(e),[x,y]=q.p;
 const nb=nearest(x,y);last_=(quad(x,y)?"Planquadrat "+quad(x,y):"Außerhalb")+(nb[1]<45?", bei "+nb[0]:"");
 const i=PL.team.findIndex(p=>Math.hypot(p[0]-x,p[1]-y)<12/Math.sqrt(vz));
 if(tool_=="pan")hold_={pan:[q.X-vx,q.Y-vy]};else if(tool_=="team"){if(i>=0)hold_={i}}else if(tool_=="route")PL.route.push(q.p);else if(tool_=="foe")PL.foe.push(q.p);else if(tool_=="rally")PL.rally=q.p;savep();drawMap()};
mc.onpointermove=e=>{if(!hold_)return;const q=mpos(e);if(hold_.pan){vx=q.X-hold_.pan[0];vy=q.Y-hold_.pan[1]}else{PL.team[hold_.i]=q.p;last_=NAMES[hold_.i]+": "+quad(...q.p)}drawMap()};
mc.onpointerup=mc.onpointercancel=()=>{hold_=null;savep()};
const zoomBy=f=>{const z=Math.max(1,Math.min(4,vz*f)),k=z/vz;vx=582-(582-vx)*k;vy=827-(827-vy)*k;vz=z;if(z==1)vx=vy=0;drawMap()};
function mapTools(){
 const e=$("maptools");chips("maptools",[["Team ziehen","team"],["Laufweg","route"],["Gegner","foe"],["Treffpunkt","rally"],["Verschieben","pan"]],v=>v==tool_,v=>{tool_=v;mapTools()});
 [["+",()=>zoomBy(1.4)],["−",()=>zoomBy(1/1.4)],["Letzten Punkt löschen",()=>{tool_=="foe"?PL.foe.pop():tool_=="rally"?PL.rally=null:PL.route.pop();savep();drawMap()}],["Weg und Gegner leeren",()=>{PL.route=[];PL.foe=[];PL.rally=null;PL.own=[[],[],[],[]];savep();drawMap()}]].forEach(([l,f])=>{const b=document.createElement("button");b.textContent=l;b.onclick=f;e.appendChild(b)})}
img.onload=()=>{if(mode=="map"||mode=="grid")drawMap()};

// ---------- 3D-Kaserne ----------
let F3=null,fyaw=0,fpitch=.85,fdist=100,spin=false,last3=0,aim3=null,eye3=null,fd=null;
const fx_=x=>(x-295)/8,fz_=y=>(y-438)/8;
function init3(){
 const c=$("f3"),r=new T.WebGLRenderer({canvas:c,antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,1.6));r.shadowMap.enabled=true;
 const s=new T.Scene();s.background=new T.Color(0x0d1117);const cm=new T.PerspectiveCamera(42,1.4,.1,600);
 s.add(new T.HemisphereLight(0xbfd4ff,0x202418,.75));const sun=new T.DirectionalLight(0xffd9a0,.9);sun.position.set(-40,60,25);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-60,right:60,top:60,bottom:-60,far:200});s.add(sun);
 const sh=new T.Shape(FENCE.map(p=>new T.Vector2(fx_(p[0]),-fz_(p[1]))));const gr=new T.Mesh(new T.ShapeGeometry(sh),mat(0x34402c,{side:T.DoubleSide}));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;s.add(gr);
 const base=new T.Mesh(new T.PlaneGeometry(140,160),mat(0x161c22));base.rotation.x=-Math.PI/2;base.position.y=-.1;s.add(base);
 FENCE.forEach((a,i)=>{const b=FENCE[(i+1)%FENCE.length],dx=fx_(b[0])-fx_(a[0]),dz=fz_(b[1])-fz_(a[1]),w=box(Math.hypot(dx,dz),.5,.15,mat(0xc6f24e),(fx_(a[0])+fx_(b[0]))/2,.25,(fz_(a[1])+fz_(b[1]))/2,s);w.rotation.y=-Math.atan2(dz,dx)});
 RUBBLE.forEach(([x,y,rx,ry])=>{for(let i=0;i<rx*ry/14;i++){const a=rand()*6.28,d=Math.sqrt(rand()),px=fx_(x+Math.cos(a)*d*rx),pz=fz_(y+Math.sin(a)*d*ry);if(rand()<.3)s.add(tree(px,pz,.35+rand()*.3));else{const q=new T.Mesh(new T.DodecahedronGeometry(.15+rand()*.35),mat(rand()<.5?0x7a6a52:0x5c564a));q.position.set(px,.15,pz);q.castShadow=true;s.add(q)}}});
 BLD.forEach(([n_,x,y,w,h,rot])=>{const g=new T.Group();g.position.set(fx_(x),0,fz_(y));g.rotation.y=-rot*Math.PI/180;s.add(g);const W=w/8,D=h/8,H=["Heizhaus","Flachbau","Orga","Weißes Haus"].includes(n_)?1.6:3;
  box(W,H,D,mat(n_=="Weißes Haus"?0xd9d6cc:0x8d6a55),0,H/2,0,g);box(W+.2,.25,D+.2,mat(0x39404a),0,H+.12,0,g);
  const long=D>W,L=long?D:W;for(let k=-L/2+.7;k<L/2-.4;k+=1.1)for(let fl=.8;fl<H;fl+=1.2)[-1,1].forEach(sd=>box(long?.06:.45,.5,long?.45:.06,mat(0x14181d),long?sd*W/2:k,fl,long?k:sd*D/2,g));
  const l=label(n_,"#c6f24e");l.position.set(0,H+1.5,0);l.scale.set(6,1.5,1);g.add(l)});
 if(typeof PATHS!="undefined")PATHS.forEach(p=>p.forEach((q,i)=>{if(!i)return;const a=p[i-1],dx=fx_(q[0])-fx_(a[0]),dz=fz_(q[1])-fz_(a[1]),w=box(Math.hypot(dx,dz)+.3,.04,.8,mat(0x6b6455),(fx_(q[0])+fx_(a[0]))/2,.03,(fz_(q[1])+fz_(a[1]))/2,s);w.rotation.y=-Math.atan2(dz,dx)}));
 box(3,.05,125,mat(0x2b2f36),fx_(75),.02,0,s).rotation.y=-.14;
  
 WARN.forEach(p=>{const q=new T.Mesh(new T.ConeGeometry(.6,1.2,3),mat(0xffd23f));q.position.set(fx_(p[0]),1,fz_(p[1]));s.add(q)});
 const team=NAMES.map((n_,i)=>{const f=soldier({name:n_,gun:n_=="Basti"?"SMR-16":"MK-18",optic:""},CO[i]);f.cone.visible=false;f.g.scale.setScalar(1.3);s.add(f.g);return f});
 const plan=new T.Group();s.add(plan);
 c.onpointerdown=e=>{fd=[e.clientX,e.clientY];spin=false;c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(!fd)return;fyaw-=(e.clientX-fd[0])*.006;fpitch=Math.max(.2,Math.min(1.5,fpitch+(e.clientY-fd[1])*.005));fd=[e.clientX,e.clientY]};c.onpointerup=c.onpointercancel=()=>fd=null;
 F3={r,s,cm,c,team,plan,key:""}}
function draw3(){
 if(!F3)init3();const{r,s,cm,c,team,plan}=F3,w=c.clientWidth,h=c.clientHeight;if(!w)return;
 if(c.width!=Math.floor(w*r.getPixelRatio())){r.setSize(w,h,false);cm.aspect=w/h}
 const now3=performance.now(),dt=Math.min(.1,(now3-last3)/1000);last3=now3;
 team.forEach((f,i)=>{const w_=walker(i),q=w_?w_.p:PL.team[i];f.g.position.set(fx_(q[0]),0,fz_(q[1]));const ta=w_?-w_.a:0;f.body.rotation.y+=Math.atan2(Math.sin(ta-f.body.rotation.y),Math.cos(ta-f.body.rotation.y))*(1-Math.exp(-dt*6));pose(f,!!(w_&&walk.hold>0),!!(w_&&walk.hold<=0),false)});
 const key=JSON.stringify([PL.route,PL.foe,PL.rally]);if(key!=F3.key){F3.key=key;while(plan.children.length)plan.remove(plan.children[0]);
  PL.route.forEach((p,i)=>{box(.5,.5,.5,mat(0xc6f24e),fx_(p[0]),.4,fz_(p[1]),plan);if(i){const a=PL.route[i-1],dx=fx_(p[0])-fx_(a[0]),dz=fz_(p[1])-fz_(a[1]),b=box(Math.hypot(dx,dz),.1,.25,mat(0xc6f24e),(fx_(p[0])+fx_(a[0]))/2,.25,(fz_(p[1])+fz_(a[1]))/2,plan);b.rotation.y=-Math.atan2(dz,dx)}});
  PL.foe.forEach(p=>cyl(0,.8,2,mat(0xff5a4f),fx_(p[0]),1.2,fz_(p[1]),plan,4));if(PL.rally)cyl(.1,.1,5,mat(0xffffff),fx_(PL.rally[0]),2.5,fz_(PL.rally[1]),plan)}
 if(spin)fyaw+=dt*.06;let d=fdist*(cm.aspect<1?1.4:1),mid=new T.Vector3(0,0,0),pi=fpitch;
 if(follow&&walk){team.forEach(f=>mid.add(f.g.position));mid.multiplyScalar(.25);d=Math.max(18,fdist*.3);pi=Math.max(.6,fpitch)}
 const want=new T.Vector3(mid.x+Math.sin(fyaw)*Math.cos(pi)*d,Math.sin(pi)*d,mid.z+Math.cos(fyaw)*Math.cos(pi)*d),k=fd?1:1-Math.exp(-dt*2);
 if(!eye3){eye3=want.clone();aim3=mid.clone()}eye3.lerp(want,k);aim3.lerp(mid,k);cm.position.copy(eye3);cm.lookAt(aim3);
 clock+=0;cm.updateProjectionMatrix();r.render(s,cm)}
(function tick(){if(mode=="map3d"&&T){try{draw3()}catch(e){console.error(e)}}requestAnimationFrame(tick)})();
$("f3in").onclick=()=>fdist=Math.max(35,fdist-12);$("f3out").onclick=()=>fdist=Math.min(150,fdist+12);$("f3spin").onclick=()=>spin=!spin;

// ---------- Planquadrat-Quiz ----------
let goal=null,gr_=0,gn=0;
function gridAsk(){goal=BLD[Math.floor(Math.random()*BLD.length)];$("gq").textContent=`In welchem Planquadrat liegt ${goal[0]}?`;
 const right_=quad(goal[1],goal[2]),set=new Set([right_]);while(set.size<4){const b=BLD[Math.floor(Math.random()*BLD.length)];set.add(quad(b[1],b[2]))}
 $("gf").textContent=`Treffer ${gr_} von ${gn}`;let done_=false;
 chips("ga",[...set].sort(()=>Math.random()-.5).map(x=>[x,x]),()=>false,v=>{if(done_)return;done_=true;gn++;if(v==right_)gr_++;$("gf").textContent=(v==right_?"Richtig. ":"Falsch, "+goal[0]+" liegt in "+right_+". ")+`Treffer ${gr_} von ${gn}`})}
$("gn").onclick=gridAsk;

// ---------- Oberfläche ----------
const ui1=ui;
ui=function(){
 const isF=FIELD.includes(mode);
 ui1();
 const grp=groupOf(mode);
 chips("nav",Object.keys(NAV).map(k=>[k,k]),v=>v==grp,v=>go_(NAV[v][0][1]));
 chips("sub",NAV[grp],v=>v==mode,go_);
 $("modes").classList.add("hide");
 const all_=[...$("cats").querySelectorAll("button")].find(b=>b.textContent=="Alle");if(all_)all_.remove();
 if(isF)$("field").classList.add("hide");
 for(const x of FIELD)$("s-"+x).classList.toggle("hide",mode!=x);
 $("opts_").classList.toggle("hide",mode=="board");
 if(mode=="map"){mapTools();drawMap()}if(mode=="grid")gridAsk();
};
ui();
