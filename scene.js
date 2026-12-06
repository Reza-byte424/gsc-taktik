// 3D-Darstellung: Flecktarn-Figuren, Landschaften, Treffer, Feuer
(()=>{
if(!window.THREE)return;
const TAU=Math.PI*2;
let seed=11;const r_=()=>(seed=(seed*16807)%2147483647)/2147483647;
const pick=a=>a[r_()*a.length|0];
const canvas=(w,h,fn)=>{const c=document.createElement("canvas");c.width=w;c.height=h;fn(c.getContext("2d"),w,h);return c};
const tex=(c,rx=1,ry=1)=>{const t_=new T.CanvasTexture(c);t_.wrapS=t_.wrapT=T.RepeatWrapping;t_.repeat.set(rx,ry);t_.anisotropy=4;return t_};

// ---------- Flecktarn: viele kleine Flecken in fünf Tönen ----------
const FLECK=canvas(256,256,(x,w)=>{
 x.fillStyle="#7c8360";x.fillRect(0,0,w,w);
 const dot=(px,py,rad)=>{for(const dx of[-w,0,w])for(const dy of[-w,0,w]){x.beginPath();x.arc(px+dx,py+dy,rad,0,TAU);x.fill()}};
 [["#a2a37c",34,11,9],["#4c6137",62,12,12],["#6e4c36",40,9,9],["#2c3d29",46,8,10],["#17180f",34,4,6]].forEach(([c,count,size,parts])=>{
  x.fillStyle=c;for(let i=0;i<count;i++){const cx=r_()*w,cy=r_()*w;for(let k=0;k<parts;k++)dot(cx+(r_()-.5)*size*2.6,cy+(r_()-.5)*size*1.8,1.4+r_()*size*.45)}})});
window.FLECKTARN=FLECK;
let saved=null;try{saved=localStorage.getItem("gsc-season")}catch(e){}
window.SEASON=saved||"winter";
const snow=()=>SEASON=="winter";
let fleckTex;
const fleck=()=>fleckTex||(fleckTex=tex(FLECK));

// ---------- Bausteine ----------
const geo={};
const G=(k,f)=>geo[k]||(geo[k]=f());
const MAT={};
const M_=(c,o)=>{const k=c+JSON.stringify(o||{});return MAT[k]||(MAT[k]=new T.MeshLambertMaterial(Object.assign({color:c},o||{})))};
const mesh=(g,m_,x,y,z,p,shadow=true)=>{const q=new T.Mesh(g,m_);q.position.set(x,y,z);q.castShadow=shadow;p&&p.add(q);return q};
const bx=(w,h,d,m_,x,y,z,p)=>mesh(G("b"+[w,h,d],()=>new T.BoxGeometry(w,h,d)),m_,x,y,z,p);
const cy=(a,b,h,m_,x,y,z,p,s=10)=>mesh(G("c"+[a,b,h,s],()=>new T.CylinderGeometry(a,b,h,s)),m_,x,y,z,p);
const ball=(rad,m_,x,y,z,p,s=12)=>mesh(G("s"+rad+s,()=>new T.SphereGeometry(rad,s,s-2)),m_,x,y,z,p);
const V=(x,y,z)=>new T.Vector3(x,y,z);

window.label=function(text,color,small){
 const c=canvas(320,80,x=>{x.font="bold 34px 'Chakra Petch',sans-serif";const w=Math.min(300,x.measureText(text).width+56),l=(320-w)/2;
  x.fillStyle="rgba(9,13,16,.82)";x.beginPath();x.moveTo(l+16,14);x.arcTo(l+w,14,l+w,66,16);x.arcTo(l+w,66,l,66,16);x.arcTo(l,66,l,14,16);x.arcTo(l,14,l+w,14,16);x.fill();
  x.fillStyle=color;x.beginPath();x.arc(l+22,40,7,0,TAU);x.fill();x.fillStyle="#fff";x.textAlign="left";x.textBaseline="middle";x.fillText(text,l+38,42,w-48)});
 const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false,transparent:true}));s.scale.set(2.7,.675,1);s.renderOrder=9;return s};

// ---------- Figuren ----------
// Glied von a nach b
const limb=(a,b,r1,r2,m_,p)=>{const d=b.clone().sub(a),l=d.length(),q=new T.Mesh(new T.CylinderGeometry(r2,r1,l,8),m_);q.position.copy(a).addScaledVector(d,.5);q.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());q.castShadow=true;p.add(q);ball(r2*1.02,m_,b.x,b.y,b.z,p,8);return q};
window.soldier=function(o,color,enemy){
 const g=new T.Group(),body=new T.Group();g.add(body);body.rotation.order="YXZ";
 const uni=enemy?M_(0x33363c):M_(0xffffff,{map:fleck()}),vest=enemy?M_(0x1c1e22):M_(0x57603f),pouch=enemy?M_(0x25272c):M_(0xffffff,{map:fleck(),color:0xb9bfa8}),
  skin=M_(0xc99a77),dark=M_(0x17191a),boot=M_(0x2c261d),steel=M_(0x33373a),red=M_(0xd8322a,{emissive:0x551008});
 const leg=sx=>{const hip=new T.Group();hip.position.set(sx,.88,0);body.add(hip);
  cy(.135,.108,.46,uni,0,-.23,0,hip);const knee=new T.Group();knee.position.y=-.46;hip.add(knee);ball(.108,uni,0,0,0,knee,8);
  cy(.108,.085,.34,uni,0,-.17,0,knee);cy(.1,.11,.18,boot,0,-.34,0,knee);bx(.19,.11,.31,boot,0,-.37,-.06,knee);return{hip,knee}};
 const L=leg(-.15),Rg=leg(.15);
 bx(.16,.3,.12,dark,.27,.62,.0,body); // Holster am Oberschenkel
 cy(.2,.21,.14,vest,0,.9,0,body,12);
 const up=new T.Group();up.position.y=.9;body.add(up);
 cy(.27,.21,.62,uni,0,.32,0,up,12).scale.z=.72;
 bx(.5,.44,.38,vest,0,.34,0,up);bx(.1,.2,.4,vest,-.17,.6,0,up);bx(.1,.2,.4,vest,.17,.6,0,up);
 [-.15,0,.15].forEach(x=>bx(.12,.2,.09,pouch,x,.24,-.23,up));
 bx(.36,.38,.17,pouch,0,.37,.27,up);bx(.12,.16,.12,dark,-.29,.2,.02,up);
 cy(.08,.09,.1,skin,0,.68,0,up,8);
 const head=ball(.165,skin,0,.84,0,up,16);
 if(enemy){const h=ball(.2,M_(0x23252a),0,.9,.01,up,14);h.scale.set(1,.8,1.08);bx(.3,.07,.1,M_(0x6a7b86),0,.87,-.17,up)}
 else{bx(.29,.1,.17,dark,0,.76,-.085,up); // Mundschutz
  bx(.31,.08,.07,M_(0x2a3a46,{emissive:0x0d1a24}),0,.87,-.15,up); // Brille
  bx(.34,.03,.2,dark,0,.87,-.03,up);
  cy(.34,.35,.03,uni,0,.945,0,up,20);cy(.17,.205,.15,uni,0,1.03,0,up,16);cy(.208,.208,.035,vest,0,.975,0,up,16)}
 // Waffe
 const gun=new T.Group();gun.position.set(.12,.42,-.34);up.add(gun);
 const name_=o&&o.name,smr=o&&o.gun=="SMR-16",hk=o&&o.gun=="HK416",barrel=smr?.62:hk?.44:enemy?.45:.32,hand=smr?.46:hk?.36:.28;
 bx(.085,.13,.36,dark,0,0,0,gun);bx(.095,.1,hand,steel,0,.005,-.18-hand/2,gun);
 cy(.022,.022,barrel,dark,0,.01,-.18-hand-barrel/4,gun,6).rotation.x=Math.PI/2;
 const mag=bx(.06,.23,.1,dark,0,-.16,-.08,gun);mag.rotation.x=-.25;bx(.055,.14,.07,dark,0,-.13,.1,gun).rotation.x=.3;
 bx(.065,.1,.2,dark,0,-.02,.3,gun);bx(.07,.14,.06,dark,0,-.03,.41,gun);
 if(o&&/Ziel/.test(o.optic||"")){cy(.045,.045,.26,dark,0,.14,-.04,gun).rotation.x=Math.PI/2;cy(.065,.05,.08,dark,0,.14,-.2,gun).rotation.x=Math.PI/2;bx(.03,.07,.05,steel,0,.09,-.04,gun)}
 else{const high=o&&/erhöht/.test(o.optic||"");if(high)bx(.05,.08,.07,steel,0,.1,-.04,gun);bx(.07,.08,.09,dark,0,high?.18:.11,-.04,gun);ball(.013,M_(0xff3322,{emissive:0xff2200}),0,high?.185:.115,.01,gun,6);
  if(name_=="Tim"||hk)cy(.04,.04,.13,dark,0,.11,.1,gun).rotation.x=Math.PI/2}
 const muzzle=new T.Object3D();muzzle.position.set(0,.01,-.18-hand-barrel/2);gun.add(muzzle);
 const flash=new T.Sprite(new T.SpriteMaterial({map:glow(),color:0xfff0a8,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));flash.scale.set(.5,.5,1);flash.visible=false;muzzle.add(flash);
 // Arme halten die Waffe
 [[-.29,V(-.27,.28,-.17),V(.06,.38,-.55)],[.29,V(.37,.24,.02),V(.15,.33,-.22)]].forEach(([sx,el,ha],k)=>{const sh=V(sx,.55,0);ball(.115,uni,sh.x,sh.y,sh.z,up,10);limb(sh,el,.095,.075,uni,up);limb(el,ha,.075,.058,uni,up);ball(.068,dark,ha.x,ha.y,ha.z,up,8);
  if(enemy||k==0){const mid=sh.clone().lerp(el,.45);const band=cy(.103,.103,.09,enemy?red:M_(new T.Color(color).getHex()),mid.x,mid.y,mid.z,up,10);band.quaternion.setFromUnitVectors(V(0,1,0),el.clone().sub(sh).normalize())}});
 const flat=(geo_,op,y)=>{const q=new T.Mesh(geo_,new T.MeshBasicMaterial({color,transparent:true,opacity:op,side:T.DoubleSide,depthWrite:false}));q.rotation.x=-Math.PI/2;q.position.y=y;g.add(q);return q};
 const disc=flat(new T.RingGeometry(.5,.62,32),.9,.045),
  cone=flat(new T.CircleGeometry(1,24,Math.PI/2-.3,.6),.11,.065),arc=flat(new T.RingGeometry(.984,1,32,1,Math.PI/2-.3,.6),.5,.09);arc.visible=false;
 let name=null,out=null;
 if(o){name=label(o.name,color);name.position.y=2.55;g.add(name);out=label("getroffen","#ff5a4f");out.position.y=1.45;out.visible=false;g.add(out)}
 return{g,body,up,L,Rg,disc,cone,arc,name,out,gun,muzzle,flash,phase:r_()*6}};
window.pose=function(f,kneel,walk,dead,fall,recoil){
 const q=fall===undefined?(dead?1:0):fall,b=q<1?q*q*(1.6-.6*q):1;
 const s=walk?Math.sin(f.phase)*.62:0,k=kneel&&!walk;
 f.body.rotation.x=b*1.48;f.body.rotation.z=b*(f.phase%2<1?.18:-.18);
 f.body.position.y=b*.17+(1-b)*(k?-.4:walk?Math.abs(Math.cos(f.phase))*.06-.02:0);
 f.up.rotation.x=(1-b)*(walk?-.2:k?-.06:0)+(recoil?.035:0);
 f.gun.rotation.x=walk?-.18:0;f.gun.position.z=-.34+(recoil?.035:0);
 const m_=1-b;
 f.L.hip.rotation.x=(k?1.5:s)*m_+b*.25;f.L.knee.rotation.x=(k?-1.45:Math.min(0,-Math.cos(f.phase)*(walk?.9:0)))*m_-b*.5;
 f.Rg.hip.rotation.x=(k?-.05:-s)*m_;f.Rg.knee.rotation.x=(k?-1.55:Math.min(0,Math.cos(f.phase)*(walk?.9:0)))*m_};

let glowT;
function glow(){return glowT||(glowT=new T.CanvasTexture(canvas(64,64,x=>{const g_=x.createRadialGradient(32,32,2,32,32,31);g_.addColorStop(0,"rgba(255,255,255,1)");g_.addColorStop(.35,"rgba(255,230,150,.7)");g_.addColorStop(1,"rgba(255,200,80,0)");x.fillStyle=g_;x.fillRect(0,0,64,64)})))}

// ---------- Pflanzen und Dinge ----------
const leafC=[0x2c4a30,0x38573a,0x243f2a,0x465c33];
const twig=(p,len,rad,m_,x,y,z,rx,rz)=>{const h=new T.Group();h.position.set(x,y,z);h.rotation.set(rx,r_()*6,rz);p.add(h);cy(rad*.35,rad,len,m_,0,len/2,0,h,5);return h};
function bare(g,s){const birch=r_()<.45,bark=M_(birch?0xd8d3c6:pick([0x4d4036,0x5b4a3b,0x3f352d]));
 const h=2.8*s+r_()*s;cy(.05*s,(birch?.12:.17)*s,h,bark,0,h/2,0,g,6);
 for(let i=0;i<7;i++){const y=h*(.35+r_()*.6),b=twig(g,(.7+r_()*.8)*s,.05*s,bark,0,y,0,(r_()<.5?-1:1)*(.5+r_()*.6),(r_()-.5)*1.2);
  if(i<4)twig(b,(.35+r_()*.35)*s,.025*s,bark,0,.45*s,0,(r_()-.5)*1.4,(r_()-.5)*1.4)}
 return g}
window.tree=function(x,z,s){const g=new T.Group();g.position.set(x,0,z);g.rotation.y=r_()*6;
 if(snow()&&r_()<.88)return bare(g,s);
 if(r_()<.22){cy(.09*s,.13*s,2.4*s,M_(0xc9c6bb),0,1.2*s,0,g,7);[0,1,2].forEach(i=>{const b=ball(.6*s,M_(0x6d7a3a),(r_()-.5)*.7*s,(2.3+i*.35)*s,(r_()-.5)*.7*s,g,7);b.scale.y=.75});return g}
 cy(.13*s,.2*s,1.2*s,M_(0x453224),0,.6*s,0,g,7);const c=M_(pick(leafC),{flatShading:true});
 [[1.15,1.5,1.6],[.92,1.35,2.35],[.68,1.2,3.05],[.42,1,3.7]].forEach(([rad,h,y])=>cy(0,rad*s,h*s,c,0,y*s,0,g,8));return g};
const bush=(x,z,s,p)=>{if(snow()){const g=new T.Group();g.position.set(x,0,z);p.add(g);const m_=M_(pick([0x6a5642,0x7a6850,0x54463a]));for(let i=0;i<9;i++)twig(g,(.4+r_()*.6)*s,.022,m_,(r_()-.5)*s*.5,0,(r_()-.5)*s*.5,(r_()-.5)*1.1,(r_()-.5)*1.1);return}for(let i=0;i<4;i++){const b=mesh(G("ico",()=>new T.IcosahedronGeometry(.45,0)),M_(pick([0x3c5530,0x4d6436,0x5c6a34]),{flatShading:true}),x+(r_()-.5)*s,.22*s,z+(r_()-.5)*s,p);b.scale.setScalar(s*(.7+r_()*.5));b.rotation.set(r_()*3,r_()*3,0)}};
const rock=(x,z,s,p,c=0x777a72)=>{if(snow()&&r_()<.55)c=0xdbe2e8;const q=mesh(G("dod",()=>new T.DodecahedronGeometry(.4,0)),M_(c,{flatShading:true}),x,.18*s,z,p);q.scale.set(s,s*.65,s);q.rotation.set(r_(),r_()*6,r_());return q};
function grass(p,count,w,d,colors,h){const g_=G("blade",()=>new T.ConeGeometry(.05,1,3));colors.forEach(c=>{const im=new T.InstancedMesh(g_,M_(c),count),o=new T.Object3D();for(let i=0;i<count;i++){const s=h*(.5+r_());o.position.set((r_()-.5)*w,s*.4,(r_()-.5)*d);o.scale.set(1,s,1);o.rotation.set((r_()-.5)*.5,r_()*6,(r_()-.5)*.5);o.updateMatrix();im.setMatrixAt(i,o.matrix)}p.add(im)})}
const brick=()=>tex(canvas(128,128,x=>{x.fillStyle="#6c5046";x.fillRect(0,0,128,128);for(let r=0;r<10;r++)for(let k=-1;k<5;k++){x.fillStyle=pick(["#8f5a47","#9a6450","#835142","#a07058"]);x.fillRect(k*32+(r%2)*16+1,r*12.8+1,30,10.8)}}),4,2);
let brickT;
const plaster=()=>tex(canvas(256,256,x=>{x.fillStyle="#b9ab8c";x.fillRect(0,0,256,256);for(let i=0;i<900;i++){x.fillStyle=pick(["#a39578","#cbbd9c","#8e806a","#c4a878"]);x.globalAlpha=.25;x.beginPath();x.ellipse(r_()*256,r_()*256,2+r_()*14,2+r_()*8,r_()*3,0,TAU);x.fill()}x.globalAlpha=1}),2,1);
let plasterT;
function barrack(x,z,w,d,h,p){const g=new T.Group();g.position.set(x,0,z);p.add(g);const wall=M_(0xffffff,{map:plasterT||(plasterT=plaster())}),red=M_(0xffffff,{map:brickT||(brickT=brick())});
 bx(w,h,d,wall,0,h/2,0,g);bx(w+.12,.9,d+.12,red,0,.45,0,g);
 bx(w+.35,.2,d+.35,M_(0x8d8576),0,h+.05,0,g);
 const roof=M_(snow()?0xe9eef2:0x4a4440);bx(w+.1,.35,d+.1,roof,0,h+.3,0,g);bx(w*.8,.3,d*.62,roof,0,h+.6,0,g);
 const long=w>d,len=long?w:d,front=(long?d:w)/2+.03;
 for(let k=-len/2+1.1;k<len/2-.7;k+=1.45)for(let y=1.5;y<h-.5;y+=1.45)for(const sd of[-1,1]){const dead=r_()<.45;
  bx(long?.6:.06,.82,long?.06:.6,M_(dead?0x0b0c0d:0x3d4d57),long?k:sd*front,y,long?sd*front:k,g);
  bx(long?.74:.1,.09,long?.1:.74,M_(0xd8d0bd),long?k:sd*front,y+.45,long?sd*front:k,g);bx(long?.74:.12,.07,long?.12:.74,M_(snow()?0xf2f5f7:0xb9b3a4),long?k:sd*front,y-.45,long?sd*front:k,g);
  if(!dead)bx(long?.05:.07,.82,long?.07:.05,M_(0xd8d0bd),long?k:sd*front,y,long?sd*front:k,g)}
 return g}
const barrel=(x,z,p,c)=>{const g=new T.Group();g.position.set(x,0,z);p.add(g);cy(.32,.32,.9,M_(c),0,.45,0,g,12);[.2,.7].forEach(y=>cy(.335,.335,.05,M_(0x2a2a2a),0,y,0,g,12))};
const tire=(x,z,y,p)=>{const q=mesh(G("tire",()=>new T.TorusGeometry(.36,.15,8,18)),M_(0x1b1c1d),x,y,z,p);q.rotation.x=Math.PI/2};
const crate=(x,z,s,p,y=0)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.y=r_()*.5-.25;p.add(g);bx(s,s,s,M_(0x8a6b40),0,s/2,0,g);[s*.08,s*.92].forEach(v=>bx(s*1.04,s*.1,s*1.04,M_(0x5f4829),0,v,0,g))};
const bags=(x,z,p)=>{const g_=G("bag",()=>new T.SphereGeometry(.4,10,8)),m_=[M_(0x9c8c60),M_(0x8a7b52)];for(let r=0;r<3;r++)for(let i=0;i<4-(r%2);i++){const q=mesh(g_,m_[(r+i)%2],x-1.1+i*.72+(r%2)*.36,.17+r*.26,z,p);q.scale.set(1,.42,.72)}};
function coverAt(env,x,z,p){
 if(env=="feld"){if(r_()<.5){const q=ball(1.1,M_(0x6d5b3c,{flatShading:true}),x,.05,z,p,9);q.scale.set(1.3,.55,.6);grass(new T.Group(),0,0,0,[],0)}
  else{[-.7,.7].forEach(o=>{const q=cy(.5,.5,1.2,M_(0xc2a555,{flatShading:true}),x+o,.5,z,p,14);q.rotation.z=Math.PI/2})}}
 else if(env=="wald"){[[.18,-.2],[.18,.2],[.5,0]].forEach(([y,o])=>{const q=cy(.2,.2,2.5,M_(0x5a4129),x,y,z+o,p,9);q.rotation.z=Math.PI/2;[-1.26,1.26].forEach(e=>{const c=cy(.18,.18,.04,M_(0xb08a58),x+e,y,z+o,p,9);c.rotation.z=Math.PI/2})})}
 else if(env=="haus"){bx(1.8,.85,.2,M_(0x6b5238),x,.45,z,p);[-.75,.75].forEach(o=>bx(.1,.1,.7,M_(0x4a3827),x+o,.8,z+.35,p));crate(x+1.15,z+.1,.6,p)}
 else bags(x,z,p);
 if(snow()&&env!="haus"){const m_=M_(0xeef2f6),y=env=="feld"?.78:env=="wald"?.72:.84;for(let i=-1;i<2;i++){const q=ball(.42,m_,x+i*.7+(r_()-.5)*.15,y,z,p,8);q.scale.set(1.05,.2,.55);q.castShadow=false}}}

// ---------- Boden und Himmel ----------
const skies={};
const sky=(top,low)=>skies[top+low]||(skies[top+low]=new T.CanvasTexture(canvas(4,256,x=>{const g_=x.createLinearGradient(0,0,0,256);g_.addColorStop(0,top);g_.addColorStop(1,low);x.fillStyle=g_;x.fillRect(0,0,4,256)})));
const speck=(base,cols,count,size)=>canvas(512,512,x=>{x.fillStyle=base;x.fillRect(0,0,512,512);for(let i=0;i<count;i++){x.fillStyle=pick(cols);x.globalAlpha=.12+r_()*.28;x.beginPath();x.ellipse(r_()*512,r_()*512,1+r_()*size,1+r_()*size*.6,r_()*3,0,TAU);x.fill()}x.globalAlpha=1});
const planks=()=>canvas(512,512,x=>{for(let i=0;i<16;i++){x.fillStyle=pick(["#6a553c","#735c40","#5f4c36","#7a6446"]);x.fillRect(i*32,0,31,512);x.fillStyle="#332a1f";x.fillRect(i*32+31,0,1,512);x.fillRect(i*32,r_()*500,31,2)}for(let i=0;i<1200;i++){x.fillStyle=pick(["#8d8a80","#2c261e","#a29c8e"]);x.globalAlpha=.3;x.fillRect(r_()*512,r_()*512,1+r_()*4,1+r_()*3)}x.globalAlpha=1});
function ground(p,canv,rep_,hill){
 const g_=new T.PlaneGeometry(130,110,80,70),pos=g_.attributes.position;
 if(hill)for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i),e=Math.max(0,Math.max(Math.abs(x)-24,Math.abs(y)-18));pos.setZ(i,e*hill*(1+Math.sin(x*.35)*Math.cos(y*.27)))}
 g_.computeVertexNormals();const t_=tex(canv,rep_,rep_*.85),q=new T.Mesh(g_,new T.MeshLambertMaterial({map:t_}));q.rotation.x=-Math.PI/2;q.receiveShadow=true;q.userData.own=true;p.add(q);return q}
let blotT;const blot=()=>blotT||(blotT=new T.CanvasTexture(canvas(128,128,x=>{for(let i=0;i<60;i++){const a=r_()*TAU,d=r_()*34,px=64+Math.cos(a)*d,py=64+Math.sin(a)*d,rad=10+r_()*16,g_=x.createRadialGradient(px,py,1,px,py,rad);g_.addColorStop(0,"rgba(255,255,255,.35)");g_.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=g_;x.fillRect(px-rad,py-rad,rad*2,rad*2)}})));
const flatPatch=(x,z,rx,rz,c,p,y=.012)=>{const q=mesh(G("patch",()=>new T.PlaneGeometry(2.6,2.6)),new T.MeshLambertMaterial({color:c,map:blot(),transparent:true,depthWrite:false}),x,y+r_()*.01,z,p,false);q.rotation.x=-Math.PI/2;q.rotation.z=r_()*6;q.scale.set(rx,rz,1);q.receiveShadow=true};

let hemi,sun,envG,envKey="";
const LOOK={wald:["#5d7c95","#b9c6b8",0x93a593,34,80,.78,.95],feld:["#4f83b8","#d8ddc9",0xbcc6b2,48,110,.82,1.05],hof:["#5a748f","#c4c3b8",0xa6a89f,44,100,.8,1],haus:["#14181d","#242a30",0x1b2026,55,120,.95,.55]};
function environment(d){
 const key=d.env+"/"+M.indexOf(d)+SEASON;if(key==envKey)return;envKey=key;
 if(envG){scene.remove(envG);envG.traverse(q=>{if(q.isInstancedMesh)q.dispose&&q.dispose();if(q.userData.own){q.material.map.dispose();q.material.dispose();q.geometry.dispose()}})}
 envG=new T.Group();scene.add(envG);seed=100+M.indexOf(d)*7;
 window.POVG=new T.Group();POVG.visible=false;envG.add(POVG);
 const SNOW=(cols)=>speck("#dfe5ea",cols||["#c9d3dc","#f4f7f9","#b6c2cc","#d9d6cc"],4200,6);
 const WIN={wald:["#79a3cc","#e6edf2",0xd6dee5,36,86,.72,.78],feld:["#5f92c8","#eef2f4",0xdde4ea,50,115,.74,.82],hof:["#6e9ac6","#e9ecee",0xd5dbe0,46,104,.74,.8]};
 const L=(snow()&&WIN[d.env])||LOOK[d.env];
 sun.position.set(...(snow()&&d.env!="haus"?[-30,15,17]:[-18,28,14]));sun.color.set(snow()?0xffe0b0:0xffe4b8);scene.background=sky(L[0],L[1]);scene.fog=new T.Fog(L[2],L[3],L[4]);hemi.intensity=L[5];sun.intensity=L[6];
 const used=d.s.flatMap(s=>s.pos().slice(0,n)).concat(d.foe||[],(d.fs||[]).flat(),d.cover||[],d.flag?[d.flag]:[]).map(p=>[wx(p[0]),wz(p[1])]);
 for(let k=1;k<d.s.length;k++){const a=d.s[k-1].pos(),b=d.s[k].pos();for(let i=0;i<n;i++)for(let u=.2;u<1;u+=.2)used.push([wx(a[i][0]+(b[i][0]-a[i][0])*u),wz(a[i][1]+(b[i][1]-a[i][1])*u)])}
 const free=(x,z,rad)=>used.every(([a,b])=>Math.hypot(a-x,b-z)>rad)&&!(d.road&&Math.abs(z-wz(270))<2.6);
 const around=(count,inX,inZ,w,h,fn)=>{for(let i=0,done_=0;i<count*6&&done_<count;i++){const x=(r_()-.5)*w,z=(r_()-.5)*h;if(Math.abs(x)<inX&&Math.abs(z)<inZ)continue;if(z>13&&Math.abs(x)<14)continue;done_++;fn(x,z)}};
 const inside=(count,rad,fn)=>{for(let i=0,done_=0;i<count*8&&done_<count;i++){const x=(r_()-.5)*42,z=(r_()-.5)*28;if(!free(x,z,rad))continue;done_++;fn(x,z)}};
 if(d.env=="wald"){
  ground(envG,snow()?SNOW():speck("#434e2e",["#2f3b22","#57603a","#5f4d33","#394526","#6c6644"],6000,6),7,.2);
  around(210,21,14,86,72,(x,z)=>envG.add(tree(x,z,.75+r_()*.85)));
  inside(14,2.6,(x,z)=>envG.add(tree(x,z,.55+r_()*.35)));
  inside(30,1.5,(x,z)=>bush(x,z,.7+r_()*.5,envG));inside(18,1.4,(x,z)=>rock(x,z,.5+r_(),envG));
  inside(5,2,(x,z)=>{const q=cy(.22,.26,2.6,M_(0x4e3a26),x,.24,z,envG,9);q.rotation.set(0,r_()*3,Math.PI/2)});
  grass(envG,snow()?170:520,46,32,snow()?[0x8f7c55,0x6d5c42]:[0x5d6f38,0x78814a],.34)}
 else if(d.env=="feld"){
  ground(envG,snow()?SNOW():speck("#656b39",["#7d7a46","#525c2c","#8b8250","#5f5232","#6f763e"],6500,6),7,.07);
  around(120,34,24,108,92,(x,z)=>envG.add(tree(x,z,.9+r_()*.9)));
  inside(12,2,(x,z)=>flatPatch(x,z,.9+r_()*1.4,.6+r_(),snow()?0x8a7a62:0x5a4328,envG));
  inside(16,2,(x,z)=>bush(x,z,.55+r_()*.4,envG));inside(10,1.5,(x,z)=>rock(x,z,.4+r_()*.5,envG,0x8c8a7c));
  grass(envG,snow()?300:700,52,36,snow()?[0xa89468,0x7d6c48]:[0x8e8648,0x6a7436,0x9c9156],.5);
  for(let x=-30;x<=30;x+=5){cy(.07,.09,1,M_(0x5b4630),x,.5,-17.5,envG,6);bx(5,.05,.05,M_(0x6b655a),x+2.5,.75,-17.5,envG)}}
 else if(d.env=="hof"){
  ground(envG,snow()?SNOW(["#c6cfd8","#f1f4f6","#a9aca8","#d5d0c4"]):speck("#5d5c51",["#4a4a41","#6f6d5f","#4a5432","#7b7768","#594c3b"],6500,5),8,0);
  inside(16,2.2,(x,z)=>flatPatch(x,z,1.2+r_()*2.4,.8+r_()*1.6,pick(snow()?[0x9a9284,0xb8b2a4,0x8d877a]:[0x5a6236,0x4c5a30,0x76705e]),envG));
  barrack(-17,-19,15,5,5.4,envG);barrack(4,-21,17,5,6.4,envG);barrack(22,-18,11,5,4.6,envG);barrack(-29,2,5,19,5,envG);barrack(29,0,5,17,5.8,envG);
  cy(.55,.8,12,M_(0x8b5444),-26,6,-20,envG,14);
  around(44,26,19,80,66,(x,z)=>envG.add(tree(x,z,.65+r_()*.55)));
  inside(46,1.5,(x,z)=>rock(x,z,.25+r_()*.55,envG,pick([0x8d7d72,0x9a6a55,0x77766f])));
  inside(5,2,(x,z)=>barrel(x,z,envG,pick([0x4c5a3a,0x6a3b2c,0x39505c])));inside(4,2,(x,z)=>{tire(x,z,.16,envG);if(r_()<.6)tire(x+.1,z,.44,envG)});
  inside(5,2.2,(x,z)=>crate(x,z,.7+r_()*.4,envG));inside(8,1.8,(x,z)=>bush(x,z,.6,envG));
  grass(envG,snow()?120:260,44,30,[snow()?0x8f7c55:0x67743c],.3)}
 else{ // Erdgeschoss: Estrich, gelber Sockelanstrich, hohe Fenster, Schutt 
  ground(envG,speck("#24272a",["#1a1c1e","#303336","#3a3732"],2600,6),6,0);
  const xs=d.walls.flatMap(w=>[w[0],w[2]]),ys=d.walls.flatMap(w=>[w[1],w[3]]),x0=wx(Math.min(...xs)),x1=wx(Math.max(...xs)),z0=wz(Math.min(...ys)),z1=wz(Math.max(...ys));
  const south=d.iso?z1:Math.max(z1,wz(Math.max(...d.s.flatMap(s=>s.pos().slice(0,n).map(p=>p[1]))))+1.5);
  const fw=x1-x0,fd=south-z0,screed=speck("#8d8679",["#776f62","#a39c8d","#5f574b","#9a8f7a"],3800,5),fl=new T.Mesh(new T.PlaneGeometry(fw,fd),new T.MeshLambertMaterial({map:tex(screed,fw/12,fd/12)}));fl.rotation.x=-Math.PI/2;fl.position.set((x0+x1)/2,.012,(z0+south)/2);fl.receiveShadow=true;fl.userData.own=true;envG.add(fl);
  const win=(x,zz,dir)=>{bx(1.15,.8,.05,M_(0xe9f4fb,{emissive:0x8fb4cc}),x,1.18,zz,envG);[-.4,.4].forEach(dy=>bx(1.3,.07,.09,M_(0xd9d2c0),x,1.18+dy,zz+dir*.02,envG));[-.6,0,.6].forEach(dx=>bx(.06,.84,.09,M_(0xd9d2c0),x+dx,1.18,zz+dir*.02,envG));
   const light=new T.Mesh(new T.PlaneGeometry(1.15,2.3),new T.MeshBasicMaterial({color:0xfff2d0,transparent:true,opacity:.2,depthWrite:false}));light.rotation.x=-Math.PI/2;light.position.set(x+.35,.03,zz+dir*1.35);envG.add(light)};
  d.walls.filter(w=>w[1]==w[3]&&w[1]==Math.min(...ys)).forEach(w=>{const a=wx(Math.min(w[0],w[2])),b=wx(Math.max(w[0],w[2]));for(let x=a+1.1;x<b-.9;x+=2.4)win(x,wz(w[1])+.18,1)});
  (d.windows||[]).forEach(([a,b,c,e])=>{const w=Math.abs(wx(c)-wx(a)),x=(wx(a)+wx(c))/2,zz=wz(b);bx(w,.62,.34,M_(0xc29a45),x,.31,zz,envG);bx(w+.08,.07,.42,M_(0xe3ddcc),x,.66,zz,envG);[-w/2,w/2].forEach(o=>bx(.09,.9,.2,M_(0xd9d2c0),x+o,1.1,zz,envG));
   const light=new T.Mesh(new T.PlaneGeometry(w,2.4),new T.MeshBasicMaterial({color:0xfff2d0,transparent:true,opacity:.24,depthWrite:false}));light.rotation.x=-Math.PI/2;light.position.set(x+.3,.03,zz+1.4);envG.add(light);
   bx(w+.32,1.85,.32,M_(0xd9d4c4),x,2.55,zz,POVG)});
  inside(80,1,(x,z)=>{if(x<x0+.3||x>x1-.3||z<z0+.3||z>south-.3)return;const q=bx(.08+r_()*.28,.05,.07+r_()*.18,M_(pick([0xb7b0a2,0x8a5a46,0x6a645a])),x,.04,z,envG);q.rotation.y=r_()*6});
  // Decke, nur in der Helmkamera sichtbar
  const ceil=new T.Mesh(new T.PlaneGeometry(fw,fd),new T.MeshBasicMaterial({color:0x8c877a,side:T.DoubleSide}));ceil.rotation.x=Math.PI/2;ceil.position.set((x0+x1)/2,3.45,(z0+south)/2);POVG.add(ceil);
  for(let x=x0+2;x<x1-1;x+=4.2)bx(.35,.14,fd,M_(0x767064),x,3.36,(z0+south)/2,POVG)}
 (d.cover||[]).forEach(c=>coverAt(d.env,wx(c[0]),wz(c[1]),envG));
 if(d.road){const q=bx(110,.04,3.6,M_(0x6a5c44),0,.04,wz(270),envG);q.receiveShadow=true;[-1,1].forEach(s=>{for(let x=-40;x<40;x+=1.3)rock(x+r_(),wz(270)+s*2,.2+r_()*.25,envG)})}
 (d.walls||[]).forEach(([a,b,c,e])=>{
  const w=Math.abs(wx(c)-wx(a))+.32,dd=Math.abs(wz(e)-wz(b))+.32,x=(wx(a)+wx(c))/2,z=(wz(b)+wz(e))/2,haus=d.env=="haus";
  if(haus){const low=bx(w,.78,dd,M_(0xc29a45),x,.39,z,envG),top=bx(w,.74,dd,M_(0xd9d4c4),x,1.15,z,envG);low.receiveShadow=top.receiveShadow=true;bx(w+.03,.07,dd+.03,M_(0x6e5426),x,.8,z,envG);const cap=bx(w+.04,.08,dd+.04,M_(0x6b655a),x,1.55,z,envG);
   bx(w,1.9,dd,M_(0xd9d4c4),x,2.53,z,POVG);
   // rote Sprühstriche an einigen Wänden
   if(r_()<.55&&Math.max(w,dd)>2){const along=w>dd,len=Math.max(w,dd),red=M_(0xa52f25),off=(r_()-.5)*(len-1.6),side=r_()<.5?-1:1;
    for(let i=0;i<6;i++){const u=off+(i-3)*.17,q=bx(along?.06:.015,.18+r_()*.3,along?.015:.06,red,x+(along?u:side*(w/2+.012)),1.05+(r_()-.5)*.25,z+(along?side*(dd/2+.012):u),envG);if(along)q.rotation.z=(r_()-.5)*1.6;else q.rotation.x=(r_()-.5)*1.6;q.castShadow=false}}}
  else{bx(w+.1,2.2,dd+.1,M_(0xffffff,{map:brickT||(brickT=brick())}),x,1.1,z,envG);bx(w+.25,.14,dd+.25,M_(0x8e8a80),x,2.27,z,envG)}})}

// ---------- Szene ----------
window.init=function(){
 R=new T.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(Math.min(devicePixelRatio,1.6));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
 scene=new T.Scene();cam=new T.PerspectiveCamera(42,800/560,.5,260);
 hemi=new T.HemisphereLight(0xe8f0f4,0x45402c,.8);scene.add(hemi);
 sun=new T.DirectionalLight(0xffe4b8,1);sun.position.set(-18,28,14);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0008;Object.assign(sun.shadow.camera,{left:-28,right:28,top:24,bottom:-24});scene.add(sun)};
let foeKey="",flagCloth,tracers,fallAt={},foeFallen={};
window.build=function(){
 const key=m+"/"+n;if(key==built)return;built=key;const d=M[m];
 environment(d);
 if(dyn)scene.remove(dyn);dyn=new T.Group();scene.add(dyn);smoke=[];fx=[];fallAt={};foeFallen={};foeKey="";
 figs=crew().map((o,i)=>{const f=soldier(o,col(i));f.g.scale.setScalar(1.22);dyn.add(f.g);return f});
 const count=d.move?5:Math.max((d.foe||[]).length,...(d.fs||[[]]).map(a=>a.length));
 foes=[...Array(count)].map(()=>{const f=soldier(null,"#ff5a4f",true);f.g.scale.setScalar(1.22);f.cone.visible=false;f.mark=label("Treffer","#ffd23f");f.mark.visible=false;dyn.add(f.mark);dyn.add(f.g);return f});
 const ring=(x,y,c,rad=1.4)=>{const q=new T.Mesh(new T.TorusGeometry(rad,.07,8,48),new T.MeshBasicMaterial({color:c}));q.rotation.x=Math.PI/2;q.position.set(wx(x),.09,wz(y));dyn.add(q);return q};
 flagM=null;if(d.flag){ring(...d.flag,0xffd23f);flagM=new T.Group();flagM.position.set(wx(d.flag[0]),0,wz(d.flag[1]));cy(.06,.07,3.4,M_(0xdddddd),0,1.7,0,flagM);ball(.11,M_(0xd9b84a),0,3.45,0,flagM);
  const g_=new T.PlaneGeometry(1.5,.9,12,3);flagCloth=new T.Mesh(g_,new T.MeshLambertMaterial({color:0xef6450,side:T.DoubleSide}));flagCloth.position.set(.78,2.9,0);flagCloth.castShadow=true;flagM.add(flagCloth);dyn.add(flagM)}
 if(d.bomb){ring(...d.bomb,0xef6450);crate(wx(d.bomb[0]),wz(d.bomb[1]),.8,dyn);ball(.08,M_(0xff3322,{emissive:0xff2200}),wx(d.bomb[0]),.9,wz(d.bomb[1]),dyn)}
 if(d.rally)ring(...d.rally,0xaab8a0,1.8);
 vipM=null;if(d.vip){vipM=soldier({name:"VIP",gun:"",optic:""},"#ffffff");vipM.g.scale.setScalar(1.22);dyn.add(vipM.g)}
 nadeM=ball(.2,M_(0xffffff,{emissive:0x333333}),0,-5,0,dyn);
 tracers=new T.Group();dyn.add(tracers)};

function puff(x,y,z,c,s,life,vx=0,vy=.4,vz=0){const p=new T.Mesh(G("puff",()=>new T.SphereGeometry(1,7,6)),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.45,depthWrite:false}));p.position.set(x,y,z);p.scale.setScalar(s);dyn.add(p);smoke.push({p,life,max:life,v:[vx,vy,vz]})}
function clearFx(){fx.forEach(o=>{o.parent&&o.parent.remove(o);o.geometry&&o.geometry.dispose();o.material&&o.material.dispose()});fx=[]}
// Laufweg als flache, wandernde Pfeile
function path_(a,b,c){const d=b.clone().sub(a),l=d.length(),g=new T.Group();g.position.copy(a);g.rotation.y=-Math.atan2(d.z,d.x);dyn.add(g);fx.push(g);
 const add_=(geo_,op,x)=>{const q=new T.Mesh(geo_,new T.MeshBasicMaterial({color:c,transparent:true,opacity:op,depthWrite:false,side:T.DoubleSide}));q.position.x=x;q.rotation.x=-Math.PI/2;g.add(q);fx.push(q);return q};
 const chev=()=>{const s=new T.Shape();[[.24,0],[-.12,.3],[-.24,.2],[.0,0],[-.24,-.2],[-.12,-.3]].forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));return new T.ShapeGeometry(s)};
 const count=Math.max(2,Math.floor(l/1.1));for(let k=0;k<count;k++){const u=((k+clock*.8)%count)/count;add_(chev(),.25+.65*u,u*l)}
 add_(new T.RingGeometry(.4,.52,28),.8,l)}
function tracer(a,b,c,u){const d=b.clone().sub(a),len=Math.min(1.5,d.length()*.18),dir=d.clone().normalize(),at=a.clone().lerp(b,u);
 const q=new T.Mesh(G("tr",()=>new T.CylinderGeometry(.028,.028,1,5)),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.95,blending:T.AdditiveBlending,depthWrite:false}));q.position.copy(at);q.scale.y=len;q.quaternion.setFromUnitVectors(V(0,1,0),dir);tracers.add(q);
 const h=new T.Sprite(new T.SpriteMaterial({map:glow(),color:c,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));h.position.copy(at).addScaledVector(dir,len/2);h.scale.set(.34,.34,1);tracers.add(h)}

let lastC=0,look=null;
window.render3d=function(){
 if(!R)init();const w=gl.clientWidth,h=gl.clientHeight;if(!w)return;
 if(gl.width!=Math.floor(w*R.getPixelRatio())||gl.height!=Math.floor(h*R.getPixelRatio())){R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
 build();const dt=Math.min(.1,Math.max(0,clock-lastC));lastC=clock;
 const d=M[m],F=frame(),enemies=FX.foeState(F),S=FX.shots(F,enemies),moving=i=>FX.moving(F,i);
 clearFx();while(tracers.children.length){const c=tracers.children.pop();c.material.dispose();c.parent=null}
 const turnTo=(f,target)=>{if(f.ry==null)f.ry=target;else f.ry+=Math.atan2(Math.sin(target-f.ry),Math.cos(target-f.ry))*(1-Math.exp(-dt*8));f.body.rotation.y=f.ry};
 // Gegner
 foes.forEach((f,k)=>{const e=enemies[k];f.g.visible=!!e;f.mark.visible=false;if(!e)return;
  const x=wx(e.p[0]),z=wz(e.p[1]),walk=d.move&&t<2&&!e.down||(f.px!=null&&Math.hypot(x-f.px,z-f.pz)>.012&&!e.down);f.px=x;f.pz=z;f.g.position.set(x,0,z);
  const shot=S.ours.find(s=>s.k===k),en=S.theirs.find(s=>s.k===k);
  const near=en?en.to:F.u.reduce((b,p,i)=>!gone(i)&&(!b||FX.dist(p,e.p)<FX.dist(b,e.p))?p:b,null)||[e.p[0],e.p[1]+100];
  if(!e.down)turnTo(f,d.move?-Math.PI/2:-FX.brg(e.p,near)*Math.PI/180);
  if(walk)f.phase+=dt*8;
  pose(f,!walk&&!!shot,walk,false,e.down,!!en&&(clock*9%1)<.5);
  f.flash.visible=!!en&&(clock*7%1)<.35;f.disc.material.opacity=e.down>=1?.3:.85;f.disc.material.color.set(e.down>=1?"#777777":"#ff5a4f");
  if(e.down>0){if(!foeFallen[k]){foeFallen[k]=clock}
   const age=clock-foeFallen[k];if(age<1.6){f.mark.visible=true;f.mark.position.set(x,2.2+age*.8,z);f.mark.material.opacity=Math.max(0,1-age/1.6)}
   if(e.down>.85&&!f.dust){f.dust=true;for(let i=0;i<6;i++)puff(x+(Math.random()-.5)*1.2,.15,z+(Math.random()-.5)*1.2,snow()?0xffffff:0xc9b894,.18,1,0,.35,0)}}
  else{delete foeFallen[k];f.dust=false}});
 // Eigene
 F.u.forEach((p,i)=>{const f=figs[i],o=crew()[i],dead=gone(i),mv=!dead&&moving(i),x=wx(p[0]),z=wz(p[1]),shot=S.ours.find(s=>s.i===i);
  f.g.position.set(x,0,z);
  if(dead){if(fallAt[o.name]===undefined){fallAt[o.name]=clock;f.dust=false}}else delete fallAt[o.name];
  const fall=dead?Math.min(1,(clock-fallAt[o.name])/.6):0;
  const ry=-(shot?FX.brg(p,shot.to):mv&&view!="Ego"?FX.brg(F.a[i],F.b[i]):p[2])*Math.PI/180;
  if(!dead)turnTo(f,ry);
  if(mv)f.phase+=dt*9;
  const burst=!!shot&&((clock*1.4+i*.37)%1)<.62;
  pose(f,!mv&&enemies.length>0&&d.env!="haus",mv,dead,fall,burst&&(clock*11%1)<.5);
  f.flash.visible=burst&&(clock*11%1)<.4;
  const dim=who&&o.name!=who;f.disc.material.opacity=dim?.2:.9;f.disc.scale.setScalar(o.name==who||i==sel?1.35+.1*Math.sin(clock*5):1);f.disc.material.color.set(dead?"#ff5a4f":col(i));
  f.out.visible=dead;
  const face=-p[2]*Math.PI/180;
  f.cone.visible=!!layers.Sichtfelder&&!dead&&!dim;f.cone.rotation.z=face;f.cone.scale.setScalar(4.2);
  f.arc.visible=!!layers.Reichweiten&&!!o.reach&&!dead&&!dim&&d.env!="haus";f.arc.rotation.z=face;f.arc.scale.setScalar((o.reach||1)/22);
  f.name.visible=!!layers.Namen&&!(view=="Ego"&&i==egoI());f.g.visible=!(view=="Ego"&&i==egoI());
  if(mv&&Math.random()<dt*5&&d.env!="haus")puff(x,.1,z,snow()?0xffffff:0xcbbd96,.12+Math.random()*.1,.8,0,.25,0);
  if(layers.Laufwege&&F.i!=F.j&&!dead&&FX.dist(F.a[i],F.b[i])>8&&F.f<.98)path_(V(x,.14,z),V(wx(F.b[i][0]),.14,wz(F.b[i][1])),col(i));
  if(layers.Feuerlinien&&shot&&burst){const a=V(0,0,0);f.g.updateMatrixWorld(true);f.muzzle.getWorldPosition(a);const b=V(wx(shot.to[0]),1.05,wz(shot.to[1]));
   for(let k=0;k<3;k++)tracer(a,b,0xffe35a,(clock*1.5+k/3+i*.13)%1);
   if(Math.random()<dt*6)puff(b.x+(Math.random()-.5)*.6,.7+Math.random()*.7,b.z+(Math.random()-.5)*.6,0xfff2b0,.09,.35)}});
 if(layers.Feuerlinien)S.theirs.forEach(s=>{const a=V(wx(s.from[0]),1.2,wz(s.from[1])),b=V(wx(s.to[0]),.6,wz(s.to[1]));for(let k=0;k<2;k++)tracer(a,b,0xff6a4a,(clock*1.2+k/2+s.k*.2)%1)});
 if(vipM){const c=F.u.reduce((s,p)=>[s[0]+p[0]/n,s[1]+p[1]/n],[0,0]);vipM.g.position.set(wx(c[0]),0,wz(c[1]));vipM.cone.visible=false;const mv=F.i!=F.j&&F.f>.02&&F.f<.98;if(mv)vipM.phase+=dt*8;pose(vipM,false,mv,false,0)}
 if(flagM){const ours=d.cap!=null&&t>=d.cap-.05;flagCloth.material.color.set(ours?0x35d0ff:0xef6450);const pos=flagCloth.geometry.attributes.position;
  for(let i=0;i<pos.count;i++){const u=(pos.getX(i)+.75)/1.5;pos.setZ(i,Math.sin(u*6-clock*5)*.16*u)}pos.needsUpdate=true;flagCloth.geometry.computeVertexNormals()}
 nadeM.visible=false;if(d.nade&&!HOLDING&&t>1&&t<=2.4){const[a,b]=d.nade,q=Math.min(1,t-1);nadeM.visible=q<1;nadeM.position.set(wx(a[0]+(b[0]-a[0])*q),1+Math.sin(q*Math.PI)*5,wz(a[1]+(b[1]-a[1])*q));
  if(q>=1&&Math.random()<.5)puff(wx(b[0])+(Math.random()-.5)*3,Math.random()*1.6,wz(b[1])+(Math.random()-.5)*3,Math.random()<.2?0xffc457:0xdfe2d8,.3+Math.random()*.45,1.6)}
 smoke=smoke.filter(s=>{s.life-=dt;s.p.scale.multiplyScalar(1+dt*.9);s.p.position.x+=s.v[0]*dt;s.p.position.y+=s.v[1]*dt;s.p.position.z+=s.v[2]*dt;s.p.material.opacity=.45*Math.max(0,s.life/s.max);if(s.life<=0){dyn.remove(s.p);s.p.material.dispose();return false}return true});
 if(window.FILM&&FILM.render(F,enemies,S,dt)){hud(F);return}
 // Kamera folgt dem Geschehen, gedämpft
 if(view=="Ego"){const i=egoI(),p=figs[i].g.position,a=F.u[i][2]*Math.PI/180,y=moving(i)?2.15:enemies.length&&d.env!="haus"?1.65:2;
  cam.position.set(p.x,gone(i)?.5:y,p.z);cam.lookAt(p.x+Math.sin(a)*10,y-.7,p.z-Math.cos(a)*10);cam.fov=62/zoom}
 else{
  if(cine)yaw+=dt*.09;
  const house=d.env=="haus",pi=view=="Oben"?1.54:house?Math.max(pitch,1.02):pitch*.88;
  let pts;
  if(!focus_)pts=[[40,40],[760,520]];
  else if(house)pts=d.s.flatMap(s=>s.pos().slice(0,n)).concat(d.foe||[]);
  else{const i=HOLDING?0:F.i,j=HOLDING?0:Math.min(F.i+1,d.s.length-1);
   pts=HOLDING?F.u.slice():d.s[i].pos().slice(0,n).concat(d.s[j].pos().slice(0,n));pts=pts.concat(enemies.map(e=>e.p),d.flag?[d.flag]:[])}
  const xs=pts.map(p=>wx(p[0])),zs=pts.map(p=>wz(p[1])),mid=V((Math.min(...xs)+Math.max(...xs))/2,.4,(Math.min(...zs)+Math.max(...zs))/2+.6);
  const sx=Math.max(...xs)-Math.min(...xs),sz=Math.max(...zs)-Math.min(...zs);
  const need=Math.max((sx+(house?4:9))/(.68*cam.aspect),(sz*Math.sin(pi)+(house?4:8.5))/.72);
  const ds=Math.max(18,Math.min(52,need))*dist/29;
  const want=V(mid.x+Math.sin(yaw)*Math.cos(pi)*ds,Math.sin(pi)*ds,mid.z+Math.cos(yaw)*Math.cos(pi)*ds),k=pd?1:1-Math.exp(-dt*1.5);
  if(!camP||camKey!=built){camP=want.clone();look=mid.clone();camKey=built}camP.lerp(want,k);look.lerp(mid,k);camL=look;cam.position.copy(camP);cam.lookAt(look);cam.fov=42}
 cam.updateProjectionMatrix();R.render(scene,cam);hud(F)};
})();
