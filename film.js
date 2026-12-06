// Video: Helmkameras, Regie, Taktikkarte
(()=>{
const TAU=Math.PI*2,H="Häuserkampf";


// ---------- Spielerporträt: Boonie, Brille, Mundschutz, Flecktarn ----------
function face(x,cx,cy,r,ring,o={}){
 x.save();x.translate(cx,cy);x.beginPath();x.arc(0,0,r,0,TAU);x.fillStyle=o.foe?"#3a1513":"#1b2420";x.fill();x.clip();
 const k=r/20;x.scale(k,k);
 const camo=o.foe?"#33363c":window.FLECKTARN?x.createPattern(FLECKTARN,"repeat"):"#5a6240";
 x.fillStyle=camo;x.beginPath();x.moveTo(-18,20);x.quadraticCurveTo(-14,6,0,7);x.quadraticCurveTo(14,6,18,20);x.fill();
 x.fillStyle="#caa07f";x.beginPath();x.ellipse(0,-1,8,9.5,0,0,TAU);x.fill();
 x.fillStyle=o.foe?"#23252a":"#2a2e26";x.beginPath();x.moveTo(-8.5,1);x.lineTo(8.5,1);x.lineTo(6,10);x.lineTo(-6,10);x.fill();
 x.fillStyle="#15191c";x.fillRect(-9,-5.5,18,5);x.fillStyle="#7fb4cc";x.fillRect(-7.5,-4.5,6.5,2.6);x.fillRect(1,-4.5,6.5,2.6);
 x.fillStyle=o.foe?"#8f2a22":camo;x.beginPath();x.ellipse(0,-7,13.5,3.4,0,0,TAU);x.fill();x.beginPath();x.moveTo(-9,-7);x.quadraticCurveTo(-8,-18,0,-17);x.quadraticCurveTo(8,-18,9,-7);x.fill();
 x.restore();x.beginPath();x.arc(cx,cy,r,0,TAU);x.lineWidth=Math.max(2,r*.16);x.strokeStyle=ring;x.stroke()}

// ---------- Taktikkarte Draufsicht ----------
const bgs={};
let sd=3;const rnd_=()=>(sd=(sd*16807)%2147483647)/2147483647;
function background(d,print){
 const key=M.indexOf(d)+(print?"p":"s");if(bgs[key])return bgs[key];
 const c=document.createElement("canvas");c.width=800;c.height=560;const x=c.getContext("2d");sd=7+M.indexOf(d)*13;
 const line=print?"#16191d":"#f2f6f3",soft=print?"#9aa0a6":"#ffffff55";
 x.fillStyle=print?"#ffffff":"#101913";x.fillRect(0,0,800,560);
 if(!print){const trees=d.env=="wald"?900:d.env=="feld"?220:420;
  for(let i=0;i<trees;i++){const px=rnd_()*800,py=rnd_()*560;if(d.env=="feld"&&px>120&&px<680&&py>90&&py<480)continue;
   x.fillStyle=["#17251a","#1d2e1f","#132016","#223423","#0d1610"][rnd_()*5|0];x.beginPath();x.arc(px,py,3+rnd_()*13,0,TAU);x.fill()}}
 const glow=on=>{x.shadowColor="#ffffff";x.shadowBlur=on&&!print?9:0};
 const hatch=pts=>{x.save();x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.fillStyle=print?"#f4f4f4":"#ffffff10";x.fill();x.clip();x.strokeStyle=print?"#d3d6da":"#ffffff3a";x.lineWidth=2;for(let i=-600;i<900;i+=14){x.beginPath();x.moveTo(i,560);x.lineTo(i+300,0);x.stroke()}x.restore()};
 const path=pts=>{x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.setLineDash([13,9]);x.strokeStyle=soft;x.lineWidth=2;x.stroke();x.setLineDash([])};
 const house=(a,b,w,h,label)=>{x.fillStyle=print?"#ececec":"#ffffff12";x.fillRect(a,b,w,h);glow(1);x.strokeStyle=line;x.lineWidth=4;x.strokeRect(a,b,w,h);glow(0);
  x.fillStyle=line;x.font="bold 15px 'Chakra Petch',sans-serif";x.textAlign="center";x.textBaseline="middle";if(label){x.save();x.translate(a+w/2,b+h/2);if(h>w)x.rotate(-Math.PI/2);x.fillText(label,0,1);x.restore()}};
 if(d.env=="feld"){hatch([[130,130],[250,95],[420,115],[600,90],[690,160],[660,300],[700,420],[540,470],[330,440],[160,470],[110,330],[170,230]]);path([[0,60],[200,40],[800,55]]);path([[40,560],[70,300],[40,0]])}
 else if(d.env=="hof"){house(24,70,60,190,"KASERNE");house(716,90,60,200,"KASERNE");house(40,470,150,56,"GEBÄUDE");house(600,478,150,52,"GEBÄUDE");path([[0,300],[200,285],[430,300],[800,280]]);path([[150,0],[135,200],[150,560]])}
 else if(d.env=="wald"){hatch([[40,380],[90,360],[130,420],[100,500],[50,470]]);hatch([[660,80],[730,60],[760,150],[700,190]]);path([[110,560],[170,380],[130,200],[190,0]]);path([[700,560],[650,350],[690,180],[640,0]])}
 if(d.road){x.fillStyle=print?"#eee":"#00000055";x.fillRect(0,236,800,68);path([[0,236],[800,236]]);path([[0,304],[800,304]])}
 const W=d.walls||[];
 if(d.env=="haus"&&W.length){const xs=W.flatMap(w=>[w[0],w[2]]),ys=W.flatMap(w=>[w[1],w[3]]);x.fillStyle=print?"#f3f3f3":"#18241c";x.fillRect(Math.min(...xs),Math.min(...ys),Math.max(...xs)-Math.min(...xs),(d.iso?Math.max(...ys):Math.max(...ys,440))-Math.min(...ys))}
 glow(1);x.strokeStyle=line;x.lineCap="round";x.lineWidth=d.iso?4:7;W.forEach(w=>{x.beginPath();x.moveTo(w[0],w[1]);x.lineTo(w[2],w[3]);x.stroke()});glow(0);
 (d.windows||[]).forEach(w=>{x.setLineDash([7,5]);x.strokeStyle=print?"#1c5d99":"#7fd0ff";x.lineWidth=4;x.beginPath();x.moveTo(w[0],w[1]);x.lineTo(w[2],w[3]);x.stroke();x.setLineDash([])});
 (d.doors||[]).forEach(([px,py,a])=>{x.save();x.translate(px,py);x.rotate(a*Math.PI/180);x.strokeStyle=line;x.lineWidth=2;[-1,1].forEach(s=>{x.beginPath();x.moveTo(s*17,-2);x.lineTo(s*17,-17);x.quadraticCurveTo(s*3,-15,s*2,-2);x.stroke()});x.restore()});
 (d.cover||[]).forEach(q=>{x.fillStyle=print?"#c9ccd1":"#ffffff2a";x.fillRect(q[0]-30,q[1]-8,60,16);x.strokeStyle=line;x.lineWidth=2;x.strokeRect(q[0]-30,q[1]-8,60,16)});
 if(d.iso&&!print){x.fillStyle="#ffffff99";x.font="bold 13px 'Chakra Petch',sans-serif";x.textAlign="center";}
 return bgs[key]=c}
document.fonts&&document.fonts.ready.then(()=>{for(const k in bgs)delete bgs[k]});

function flagIcon(x,p,color,line){x.save();x.translate(p[0],p[1]);x.strokeStyle=line;x.lineWidth=3;x.beginPath();x.moveTo(-10,22);x.lineTo(-10,-24);x.stroke();x.fillStyle=color;x.fillRect(-9,-24,30,19);x.restore()}
const posAt=(d,tt)=>{const S=d.s,i=Math.min(Math.floor(tt),S.length-1),j=Math.min(i+1,S.length-1),f=ease(tt-i),a=S[i].pos(),b=S[j].pos();return a.map((p,k)=>[p[0]+(b[k][0]-p[0])*f,p[1]+(b[k][1]-p[1])*f,p[2]+(((b[k][2]-p[2]+540)%360)-180)*f])};
const nameAt=i=>crew()[i].name;

// state: {u, enemies, a, b, shots, tt}
function tacmap(x,d,state,o={}){
 const print=!!o.print,line=print?"#16191d":"#f2f6f3",COL=print?["#b35c00","#b35c00","#1c5d99","#1c5d99","#b35c00","#1c5d99"]:null,colr=i=>print?COL[i]:col(i);
 x.save();x.lineCap="round";x.lineJoin="round";x.drawImage(background(d,print),0,0);
 const poly=(pts,c,w,dash=[],off=0)=>{x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.strokeStyle=c;x.lineWidth=w;x.setLineDash(dash);x.lineDashOffset=off;x.stroke();x.setLineDash([]);x.lineDashOffset=0};
 const head=(a,b,c)=>{const an=Math.atan2(b[1]-a[1],b[0]-a[0]);x.fillStyle=c;x.beginPath();x.moveTo(b[0],b[1]);x.lineTo(b[0]-13*Math.cos(an-.45),b[1]-13*Math.sin(an-.45));x.lineTo(b[0]-13*Math.cos(an+.45),b[1]-13*Math.sin(an+.45));x.fill()};
 const label=(s,px,py,c,sz=12)=>{x.font=`bold ${sz}px 'Chakra Petch',sans-serif`;x.textAlign="center";x.textBaseline="middle";if(!print){x.lineWidth=3;x.strokeStyle="#000c";x.strokeText(s,px,py)}x.fillStyle=c;x.fillText(s,px,py)};
 if(d.rally){x.beginPath();x.arc(d.rally[0],d.rally[1],46,0,TAU);x.setLineDash([6,6]);x.strokeStyle=line;x.lineWidth=2;x.stroke();x.setLineDash([])}
 if(d.flag)flagIcon(x,d.flag,d.cap!=null&&state.tt>=d.cap-.05?"#2d6bff":"#e23b2e",line);
 if(d.bomb)label("◎ ZIEL",d.bomb[0],d.bomb[1],"#ffb020",15);
 if(o.card){window.DEF&&DEF.draw2d(x,d,state,o);const all_=d.s.map(s=>s.pos().slice(0,4));
  [0,1,2,3].forEach(i=>{const pts=all_.map(p=>p[i]);poly(pts,colr(i),3.5,i%2?[11,8]:[]);const k=pts.length-1;let j=k-1;while(j>0&&Math.hypot(pts[j][0]-pts[k][0],pts[j][1]-pts[k][1])<8)j--;
   if(j>=0&&Math.hypot(pts[j][0]-pts[k][0],pts[j][1]-pts[k][1])>22){const an=Math.atan2(pts[k][1]-pts[j][1],pts[k][0]-pts[j][0]);head(pts[j],[pts[k][0]-17*Math.cos(an),pts[k][1]-17*Math.sin(an)],colr(i))}
   x.beginPath();x.arc(pts[0][0],pts[0][1],6,0,TAU);x.fillStyle="#fff";x.fill();x.strokeStyle=colr(i);x.lineWidth=3;x.stroke()});
  (d.foe||[]).forEach(p=>face(x,p[0],p[1],14,"#b3261e",{foe:true}));
  all_[all_.length-1].forEach((p,i)=>{face(x,p[0],p[1],17,colr(i));x.beginPath();x.arc(p[0]+13,p[1]+13,9,0,TAU);x.fillStyle=colr(i);x.fill();x.fillStyle="#fff";x.font="bold 12px sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText("TRPB"[i],p[0]+13,p[1]+14)});
  x.restore();return}
 window.DEF&&DEF.draw2d(x,d,state,o);
 const u=state.u,L=layers;
 u.forEach((p,i)=>{if(gone(i))return;const a=(p[2]-90)*Math.PI/180;
  if(L.Sichtfelder){const g_=x.createRadialGradient(p[0],p[1],10,p[0],p[1],105);g_.addColorStop(0,colr(i)+"4d");g_.addColorStop(1,colr(i)+"00");x.fillStyle=g_;x.beginPath();x.moveTo(p[0],p[1]);x.arc(p[0],p[1],105,a-.5,a+.5);x.fill()}
  if(L.Reichweiten&&d.env!="haus"&&crew()[i].reach){x.beginPath();x.arc(p[0],p[1],crew()[i].reach,a-.16,a+.16);x.strokeStyle=colr(i)+"aa";x.lineWidth=3;x.stroke()}});
 if(L.Laufwege&&state.a&&state.b)state.a.forEach((p,i)=>{const q=state.b[i];if(gone(i)||Math.hypot(q[0]-p[0],q[1]-p[1])<8)return;poly([p,q],"#ffffffcc",2.5,[9,7],-clock*24);head(p,q,colr(i))});
 if(L.Feuerlinien&&state.shots){state.shots.ours.forEach(s=>poly([s.from,s.to],"#ffe35a",2.5,[4,16],-clock*220));state.shots.theirs.forEach(s=>poly([s.from,s.to],"#ff5a4f99",2,[3,18],-clock*190))}
 state.enemies.forEach(e=>{const dn=e.down>=.5;x.globalAlpha=dn?.4:1;face(x,e.p[0],e.p[1],14,dn?"#888":"#ff5a4f",{foe:true});x.globalAlpha=1;
  if(dn){poly([[e.p[0]-10,e.p[1]-10],[e.p[0]+10,e.p[1]+10]],"#ffd23f",3.5);poly([[e.p[0]+10,e.p[1]-10],[e.p[0]-10,e.p[1]+10]],"#ffd23f",3.5)}});
 u.forEach((p,i)=>{const out=gone(i);x.globalAlpha=out?.45:who&&nameAt(i)!=who?.5:1;face(x,p[0],p[1],18,out?"#ff5a4f":colr(i));x.globalAlpha=1;
  if(!out){const a=(p[2]-90)*Math.PI/180;head([p[0],p[1]],[p[0]+31*Math.cos(a),p[1]+31*Math.sin(a)],colr(i))}
  if(i==sel){x.beginPath();x.arc(p[0],p[1],23,0,TAU);x.strokeStyle="#fff";x.lineWidth=2;x.stroke()}
  if(out){x.fillStyle="#d92d22";x.fillRect(p[0]-34,p[1]+3,68,13);x.font="bold 10px sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillStyle="#fff";x.fillText("GETROFFEN",p[0],p[1]+10)}
  if(L.Namen)label(nameAt(i).toUpperCase(),p[0],p[1]+29,line)});
 if(d.nade&&state.tt>1&&state.tt<=2.01){const[a,b]=d.nade,q=Math.min(1,state.tt-1);x.beginPath();x.arc(a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q-Math.sin(q*Math.PI)*70,7,0,TAU);x.fillStyle="#fff";x.fill()}
 if(o.header){const w=Math.max(220,x.measureText(d.n.toUpperCase()).width+190);x.fillStyle="#000b";x.fillRect(10,10,Math.min(420,w),52);x.fillStyle="#c6f24e";x.fillRect(10,10,4,52);
  x.textAlign="left";x.textBaseline="middle";x.fillStyle="#9fb0a4";x.font="bold 11px 'Chakra Petch',sans-serif";x.fillText("TAKTIKKARTE · "+d.c.toUpperCase(),24,24);x.fillStyle="#fff";x.font="bold 21px 'Chakra Petch',sans-serif";x.fillText(d.n.toUpperCase(),24,45,380)}
 x.restore()}
window.tacmap=tacmap;window.face=face;

// ---------- Oberfläche ----------
const css=document.createElement("style");css.textContent=`
#vbar{display:flex;gap:6px;overflow-x:auto;margin:0 0 8px}#vbar button{white-space:nowrap;flex:1;font-family:'Chakra Petch',sans-serif;text-transform:uppercase;letter-spacing:.5px;padding:7px 10px}
#fPov{position:absolute;right:8px;bottom:8px;display:flex;flex-direction:column;align-items:flex-end;gap:3px;pointer-events:auto}
#fPov button{display:flex;align-items:center;gap:7px;background:#05080acc;border:1px solid #ffffff22;border-radius:8px;min-height:0;padding:2px 3px 2px 9px;font-family:'Chakra Petch',sans-serif;text-transform:uppercase;font-size:13px;letter-spacing:1px;color:#fff}
#fPov canvas{width:30px;height:30px;aspect-ratio:1;border:0;background:none;border-radius:50%}
#fPov button.on{border-color:#ffd23f;color:#ffd23f;font-size:17px}#fPov button.on canvas{width:42px;height:42px}
#fPov button.hit{border-color:#ff3b30;background:#7a0f0acc}#fPov button.hit span:after{content:" · raus";color:#ffb4ae}
#fCap{position:absolute;left:8px;bottom:8px;max-width:62%;background:#000b;border-left:4px solid var(--a);border-radius:6px;padding:7px 11px;font-size:14px;line-height:1.35}
#fCap b{display:block;font-family:'Chakra Petch',sans-serif;color:var(--a);font-size:11px;letter-spacing:2px;text-transform:uppercase}
#fCard{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#05080ad9;text-align:center;font-family:'Chakra Petch',sans-serif;text-transform:uppercase}
#fCard small{color:#9fb0a4;letter-spacing:5px}#fCard strong{font-size:clamp(26px,5.5vw,52px);letter-spacing:3px;line-height:1.1;margin:6px 12px}#fCard em{font-style:normal;color:var(--a);font-size:clamp(14px,2.4vw,22px)}
#fMap{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;aspect-ratio:auto;border:0;background:#0b120d}
#fCut{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none}
#fQuad{position:absolute;inset:0;display:grid;grid-template:1fr 1fr/1fr 1fr;gap:2px}
#fQuad div{position:relative}#fQuad span{position:absolute;left:6px;bottom:6px;background:#000b;border-radius:6px;padding:2px 9px;font:700 13px 'Chakra Petch',sans-serif;text-transform:uppercase;letter-spacing:1px;border-left:4px solid var(--c)}
#fQuad div.hit{box-shadow:inset 0 0 0 3px #ff3b30;background:#7a0f0a40}
#hud.film #hTask{display:none!important}#hud.cut #hLog,#hud.cut #hCmd,#hud.cut #hClock{visibility:hidden}#hud.cut .hb{border-color:transparent;background:none}#hud.cut .hb .k{visibility:hidden}
@media(max-width:600px){#fPov button{font-size:10px;padding:1px 2px 1px 6px}#fPov canvas{width:22px;height:22px}#fPov button.on{font-size:12px}#fPov button.on canvas{width:28px;height:28px}#fCap{font-size:12px;max-width:66%;padding:5px 8px}#fQuad span{font-size:10px}#hud.film #hLog{display:none!important}#vbar button{flex:0 0 auto}}`;
document.head.appendChild(css);

const stageBox=cv.parentElement,vbar=el_("div",null,null);vbar.id="vbar";stageBox.parentNode.insertBefore(vbar,stageBox);
const hud_=$("hud");
const mk=(tag,id)=>{const e=document.createElement(tag);e.id=id;e.className="hide";hud_.appendChild(e);return e};
const elQuad=mk("div","fQuad"),elCap=mk("div","fCap"),elPov=mk("div","fPov"),elCut=mk("div","fCut"),elCard=mk("div","fCard"),elMap=mk("canvas","fMap");
elMap.width=800;elMap.height=560;elCut.classList.remove("hide");
const VIEWS=[["Regie","Regie"],["3D","3D"],["Oben","Oben"],["Ego","Helmkamera"],["Quad","4 Kameras"],["2D","Taktikkarte"]];
let speak=false;
function bar(){
 vbar.textContent="";
 VIEWS.forEach(([v,l])=>{const b=el_("button",l,vbar);b.setAttribute("aria-pressed",view==v);b.onclick=()=>{view=v;zoom=1;if(v=="Regie"){cine=false;t=0;hold=0;playing=true;speed=.7;$("speed").value="0.7";film.key=""}camUI();panel()}})}
const camUI0=camUI;
camUI=function(){
 camUI0();const e=$("views");
 e.querySelectorAll("button").forEach(b=>{if(["3D","Oben","Ego","2D"].includes(b.textContent))b.remove()});
 const add=(l,on,fn)=>{const b=el_("button",l,e);b.setAttribute("aria-pressed",on);b.onclick=()=>{fn();camUI()}};
 add("Winter",SEASON=="winter",()=>{SEASON=SEASON=="winter"?"sommer":"winter";try{localStorage.setItem("gsc-season",SEASON)}catch(x){}built=""});
 if(window.speechSynthesis)add("Sprecher",speak,()=>{speak=!speak;said="";if(!speak)speechSynthesis.cancel()});
 bar()};

// ---------- Kameras ----------
let povName="Rafael",pc,vcam,vScene,shotCam={key:"",p:null};const vms={};
const V=(x,y,z)=>new T.Vector3(x,y,z);
const povI=()=>Math.max(0,idxOf(who||povName));
const moving_=(F,i)=>!gone(i)&&FX.moving(F,i);
function viewmodel(i){
 const o=crew()[i];if(vms[o.name])return vms[o.name];
 const grp=new T.Group(),f=soldier(o,col(i)),gun=f.gun;gun.position.set(0,0,0);gun.rotation.set(0,0,0);grp.add(gun);
 const camo=new T.CanvasTexture(FLECKTARN),sleeve=new T.MeshLambertMaterial({map:camo}),glove=new T.MeshLambertMaterial({color:0x1d1f1e});
 const limb=(a,b,r1,r2)=>{const d_=b.clone().sub(a),q=new T.Mesh(new T.CylinderGeometry(r2,r1,d_.length(),9),sleeve);q.position.copy(a).addScaledVector(d_,.5);q.quaternion.setFromUnitVectors(V(0,1,0),d_.normalize());grp.add(q)};
 const hand=p=>{const q=new T.Mesh(new T.SphereGeometry(.062,10,8),glove);q.position.copy(p);q.scale.set(1,.85,1.15);grp.add(q)};
 limb(V(.2,-.34,.52),V(.03,-.13,.16),.1,.055);hand(V(.005,-.11,.11));limb(V(-.46,-.38,.16),V(-.08,-.08,-.3),.1,.055);hand(V(-.035,-.055,-.34));
 return vms[o.name]={grp,flash:f.flash,x:.19,y:-.25,rx:0}}
function drawWeapon(i,F,S,dt){
 if(gone(i)||zoom>1)return;
 const v=viewmodel(i),mv=moving_(F,i),shot=S.ours.find(s=>s.i===i),burst=!!shot&&((clock*1.4+i*.37)%1)<.62,k=1-Math.exp(-dt*9);
 const want=mv?[.26,-.37,-.38]:shot?[.13,-.25,0]:[.23,-.3,0];
 v.x+=(want[0]-v.x)*k;v.y+=(want[1]-v.y)*k;v.rx+=(want[2]-v.rx)*k;
 const bob=mv?Math.sin(figs[i].phase*2)*.012:Math.sin(clock*1.7)*.003;
 v.grp.scale.setScalar(.82);v.grp.position.set(v.x+(mv?Math.sin(figs[i].phase)*.01:0),v.y+bob,-.7+(burst&&(clock*11%1)<.5?.025:0));
 v.grp.rotation.set(v.rx,shot?.02:.07,mv?.12:0);v.flash.visible=burst&&(clock*11%1)<.4;
 vScene.add(v.grp);R.autoClear=false;R.clearDepth();R.render(vScene,vcam);R.autoClear=true;vScene.remove(v.grp)}
function povPass(i,F,enemies,aspect,S,dt){
 const f=figs[i],d=M[m],ry=f.ry||0,dir=V(-Math.sin(ry),0,-Math.cos(ry)),p=f.g.position,mv=moving_(F,i),out=gone(i);
 const y=out?.6:!mv&&enemies.length&&d.env!="haus"?1.68:2.08;
 pc.position.set(p.x+dir.x*.18,y+(mv?Math.abs(Math.sin(f.phase))*.05:0),p.z+dir.z*.18);
 pc.lookAt(p.x+dir.x*10,out?3.5:y-.62,p.z+dir.z*10);if(out)pc.rotateZ(.28);
 pc.aspect=aspect;pc.fov=(aspect<1?84:66)/zoom;pc.updateProjectionMatrix();
 const undo=[],hide=o=>{if(o&&o.visible){o.visible=false;undo.push(()=>o.visible=true)}};
 figs.forEach((q,k)=>{hide(q.disc);hide(q.cone);hide(q.arc);if(k!=i&&!q.g.visible){q.g.visible=true;undo.push(()=>q.g.visible=false)}
  if(q.name){if(!layers.Namen||q.g.position.distanceTo(p)<3.5)hide(q.name);else{const s=q.name.scale.clone();q.name.scale.multiplyScalar(.55);undo.push(()=>q.name.scale.copy(s))}}hide(q.out)});
 hide(window.DEFG);hide(f.g);foes.forEach(q=>{hide(q.disc);if(q.mark.visible){const s=q.mark.scale.clone();q.mark.scale.multiplyScalar(.45);undo.push(()=>q.mark.scale.copy(s))}});fx.forEach(hide);
 if(window.POVG){POVG.visible=true;undo.push(()=>POVG.visible=false)}
 R.render(scene,pc);undo.reverse().forEach(u=>u());drawWeapon(i,F,S,dt)}

window.FILM={render(F,enemies,S,dt){
 if(!pc){pc=new T.PerspectiveCamera(66,1,.08,260);vcam=new T.PerspectiveCamera(52,1,.02,10);vScene=new T.Scene();vScene.add(new T.HemisphereLight(0xeef4fa,0x4a4234,.95));const l=new T.DirectionalLight(0xffe4b8,.7);l.position.set(-1,2,1);vScene.add(l)}
 const w=gl.clientWidth,h=gl.clientHeight;
 if(view=="Quad"){
  vcam.aspect=w/h;vcam.updateProjectionMatrix();R.setScissorTest(true);
  [0,1,2,3].forEach(q=>{const i=idxOf(["Rafael","Tim","Paul","Basti"][q]),x=(q%2)*w/2,y=q<2?h/2:0;R.setViewport(x+(q%2),y,w/2-1,h/2-1);R.setScissor(x+(q%2),y,w/2-1,h/2-1);
   R.shadowMap.autoUpdate=q==0;povPass(i,F,enemies,w/h,S,q==0?dt:dt)});
  R.shadowMap.autoUpdate=true;R.setScissorTest(false);R.setViewport(0,0,w,h);return true}
 let shot=null,i=povI();
 if(view=="Ego")shot="pov";else if(view=="Regie"&&film.shot!="total"&&!film.intro){shot=film.shot;i=film.who}
 if(!shot||!figs[i])return false;
 vcam.aspect=w/h;vcam.updateProjectionMatrix();
 if(shot=="pov"){povPass(i,F,enemies,w/h,S,dt);return true}
 // Über die Schulter
 const f=figs[i],ry=f.ry||0,dir=V(-Math.sin(ry),0,-Math.cos(ry)),side=V(-dir.z,0,dir.x),p=f.g.position,house=M[m].env=="haus";
 const want=p.clone().addScaledVector(dir,house?-3:-4.2).addScaledVector(side,1.3);want.y=house?4.6:3.7;
 const aim=p.clone().addScaledVector(dir,3.5);aim.y=1;
 const key=film.cut+"/"+built;if(shotCam.key!=key){shotCam={key,p:want.clone(),a:aim.clone()}}
 const k=1-Math.exp(-dt*3);shotCam.p.lerp(want,k);shotCam.a.lerp(aim,k);
 pc.position.copy(shotCam.p);pc.lookAt(shotCam.a);pc.aspect=w/h;pc.fov=w<h?66:50;pc.updateProjectionMatrix();R.render(scene,pc);return true}};

// ---------- Regie: Titel, Taktikkarte, Schnitte, Untertitel ----------
const film={key:"",t0:0,last:0,intro:false,shot:"total",who:0,cut:0,sig:""};
let said="",povKey="",quadKey="",capKey="",cardKey="";
const INTRO_T=2.1,INTRO=5.4;
const show=(e,on)=>e.classList.toggle("hide",!on);
function before(){
 if(view!="Regie"||mode!="learn"){film.intro=false;film.key="";return}
 const key=m+"/"+n;
 if(film.key!=key||(t<.01&&film.last>.8)){film.key=key;film.t0=clock;film.shot="total";film.sig=""}
 film.intro=playing&&t<.4&&clock-film.t0<INTRO&&!HIT.size;
 if(film.intro){t=0;hold=0}
 film.last=t}
function direct(F){
 const d=M[m];if(film.intro)return;
 const moving=F.i!=F.j&&F.f>.04&&F.f<.96,k=moving?F.i:Math.min(d.s.length-1,Math.round(t));
 const sig=k+(moving?"m":"h")+(HOLDING?"x":"");if(sig==film.sig)return;film.sig=sig;
 let shot="total";
 if(!HOLDING&&playing){if(moving)shot=k%2?"schulter":"total";else if(k>0)shot=k%2?"total":"pov";if(!moving&&k==d.s.length-1)shot="pov"}
 const alive=crew().map((_,i)=>i).filter(i=>!gone(i));if(!alive.length)shot="total";
 let w=alive[0]||0;
 if(shot=="schulter"){let best=0;alive.forEach(i=>{const l=Math.hypot(F.b[i][0]-F.a[i][0],F.b[i][1]-F.a[i][1]);if(l>best){best=l;w=i}});if(best<10)shot="total"}
 if(shot=="pov"){const s=FX.shots(F,FX.foeState(F)).ours.find(x=>!gone(x.i));w=s?s.i:alive.includes(povI())?povI():alive[0]}
 if(shot!=film.shot||w!=film.who){film.cut++;elCut.style.transition="none";elCut.style.opacity=.6;requestAnimationFrame(()=>{elCut.style.transition="opacity .35s";elCut.style.opacity=0})}
 film.shot=shot;film.who=w}
function after(){
 const three=!$("gl").classList.contains("hide"),learn=mode=="learn",d=M[m];
 // Taktikkarte in der Draufsicht
 if(!three&&(mode=="learn"||mode=="quiz")){const F=frame(),en=FX.foeState(F);tacmap(g,d,{u:F.u,a:F.a,b:F.b,tt:t,enemies:en,shots:F.i!=null?FX.shots(F,en):null},{header:mode=="learn"})}
 const regie=three&&view=="Regie"&&learn,ego=three&&view=="Ego",quad=three&&view=="Quad";
 hud_.classList.toggle("film",regie||ego||quad);hud_.classList.toggle("cut",regie||quad);
 const F=frame();
 if(regie)direct(F);
 const el=clock-film.t0,intro=regie&&film.intro;
 show(elCard,intro&&el<INTRO_T);show(elMap,intro&&el>=INTRO_T);
 if(intro){
  if(cardKey!=film.key){cardKey=film.key;elCard.textContent="";el_("small","Spielzug · "+d.c,elCard);el_("strong",d.n,elCard);el_("em","„"+d.cmd+"“",elCard)}
  if(el>=INTRO_T){const tt=Math.min(1,(el-INTRO_T)/(INTRO-INTRO_T-.5))*(d.s.length-1),i=Math.min(Math.floor(tt),d.s.length-1),j=Math.min(i+1,d.s.length-1);
   tacmap(elMap.getContext("2d"),d,{u:posAt(d,tt),a:d.s[i].pos().slice(0,n),b:d.s[j].pos().slice(0,n),tt,enemies:(d.fs?d.fs[0]:d.foe||[]).map(p=>({p,down:0})),shots:null},{header:true})}}
 // Spielerleiste
 const showPov=(regie&&!intro)||ego;show(elPov,showPov);
 if(showPov){const active=regie?(film.shot=="total"?-1:film.who):povI(),key=n+"/"+active+"/"+[...HIT].join();
  if(key!=povKey){povKey=key;elPov.textContent="";crew().forEach((o,i)=>{const b=el_("button",null,elPov);b.className=(i==active?"on ":"")+(gone(i)?"hit":"");el_("span",o.name,b);const c=el_("canvas",null,b);c.width=c.height=84;face(c.getContext("2d"),42,42,38,gone(i)?"#ff3b30":col(i));
    b.setAttribute("aria-label","Helmkamera "+o.name);b.onpointerdown=e=>e.stopPropagation();b.onclick=()=>{povName=o.name;if(view=="Regie"){film.shot="pov";film.who=i;film.cut++}else{who="";$("who").value=""}povKey=""}})}}
 // Untertitel
 show(elCap,regie&&!intro);
 const k=Math.max(0,Math.min(d.s.length-1,Math.ceil(t-.02)));
 if(regie){const shotName={total:"Übersicht",pov:"Helmkamera "+nameAt(film.who),schulter:"Über die Schulter: "+nameAt(film.who)}[film.shot],text=HOLDING?"Reststärke: Deckung, Sektoren, Raum halten.":d.s[k].text,key=m+shotName+text;
  if(key!=capKey){capKey=key;elCap.textContent="";el_("b",shotName+" · "+(k+1)+"/"+d.s.length,elCap);el_("span",text,elCap)}}
 // Vier Kameras
 show(elQuad,quad);
 if(quad){const names=["Rafael","Tim","Paul","Basti"],S=FX.shots(F,FX.foeState(F));
  if(quadKey!="x"){quadKey="x";elQuad.textContent="";names.forEach(()=>el_("span",null,el_("div",null,elQuad)))}
  [...elQuad.children].forEach((box,q)=>{const i=idxOf(names[q]),st=gone(i)?"getroffen":moving_(F,i)?"läuft":S.ours.some(s=>s.i===i)?"feuert":"sichert",s=box.firstChild,tx=names[q]+" · "+st;box.className=gone(i)?"hit":"";s.style.setProperty("--c",col(i));if(s.textContent!=tx)s.textContent=tx})}
 // Sprecher
 if(speak&&learn&&!intro&&window.speechSynthesis){const key=m+"/"+k;if(key!=said){said=key;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance((k==0?d.n+". ":"")+d.s[k].text);u.lang="de-DE";u.rate=1.05;speechSynthesis.speak(u)}catch(e){}}}
 else if(speak&&!learn&&said){said="";speechSynthesis.cancel()}}
const draw1=draw;draw=function(){before();draw1();after()};

// ---------- Spickzettel: Karten im neuen Stil ----------
const sheet1=renderSheet;
renderSheet=function(){
 sheet1();const paper=$("s-sheet").querySelector(".paper");if(!paper)return;const keep=n;n=4;
 const draw_=(c,d)=>tacmap(c.getContext("2d"),d,{tt:0,enemies:[]},{print:true,card:true});
 paper.querySelectorAll(".play").forEach(box=>{const d=M.find(x=>box.querySelector("b").textContent.startsWith(x.n+" ·"));if(d)draw_(box.querySelector("canvas"),d)});
 n=keep};

view="Regie";camUI();ui();
})();
