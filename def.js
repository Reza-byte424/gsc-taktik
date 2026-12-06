// Verteidigung: neue Spielzüge, Sektoren, Feuerzone, Rundumdeckung
(()=>{
const C="Verteidigung",S=(t_,a,f="")=>P(t_,pos4(a),f);
const add=o=>{if(o.fs)o.foe=o.fs[0];o.c=C;M.push(o)};
const rep=(a,k)=>Array(k).fill(a);

add({n:"Kreuzfeuer",w:"Ihr haltet eine Flagge und wisst, woher der Angriff kommt.",cmd:"Zone vorn! Auf mein Feuer!",e:"Einzeln zu früh schießen. Dann geht der Gegner nie in die Zone.",
 flag:[400,380],cap:0,def:{c:[400,380],r:120,zone:[400,180,75,48]},cover:[[275,288],[380,325],[570,308],[455,462]],
 fs:[[[350,35],[450,45],[400,20]],[[360,105],[450,110],[400,80]],[[370,185],[440,190],[400,158]]],hit:{0:2,1:2,2:2},s:[
 S("Sammeln an der Flagge. Rafael zeigt die Feuerzone.",[[370,370,0],[400,410,0],[440,370,0],[430,430,0]]),
 S("Tim und Paul weit nach außen, Basti nach hinten. Alle schauen in dieselbe Zone.",[[275,265,54],[380,300,8],[570,285,-58],[455,440,-12]]),
 S("Gegner in der Zone. Rafael eröffnet, alle wirken von drei Seiten.",[[275,265,54],[380,300,8],[570,285,-58],[455,440,-12]],"AB")]});

add({n:"Lücke schließen",w:"Einer ist getroffen und sein Sektor ist offen.",cmd:"Mann raus! Dreieck!",e:"Niemand dreht mit und eine Seite bleibt blind.",
 flag:[400,290],cap:0,def:{c:[400,290],r:125},out:{2:1},cover:[[340,215],[330,362],[468,345],[400,205]],
 fs:[...rep([[650,60],[690,120]],2),[[610,100],[640,150]],[[530,168],[525,190]]],hit:{0:3},shoot:{3:[0]},s:[
 S("Vier Mann, vier Sektoren.",[[340,230,-45],[340,350,-135],[460,230,45],[460,350,135]]),
 S("Paul ist getroffen und geht zum Spawn. Nordost ist offen.",[[340,230,-45],[340,350,-135],[600,520,150],[460,350,135]]),
 S("Die drei drehen ins Dreieck: Tim Nord, Basti Südost, Rafael Südwest.",[[400,225,0],[338,330,-120],[640,540,150],[465,330,120]]),
 S("Angriff in die alte Lücke: nur Tim schwenkt und wirkt. Die anderen halten ihre Seite.",[[400,225,66],[338,330,-120],[640,540,150],[465,330,120]],"A")]});

add({n:"Gegenstoß",w:"Der Gegner ist an eurer Flagge, bevor ihr ihn stoppen konntet.",cmd:"Alpha binden, Bravo rechts rum!",e:"Alle stürmen von vorn auf die Flagge.",
 flag:[400,320],cap:0,def:{c:[400,320],r:130,zone:[405,322,62,42]},cover:[[325,448],[398,460],[570,335],[580,430]],
 fs:[[[360,90],[450,80]],[[375,320],[435,310]],[[375,320],[435,310]]],hit:{0:2,1:2},s:[
 S("Alle hinter der Flagge in Deckung.",[[330,470,0],[395,480,0],[465,470,0],[500,500,0]]),
 S("Alpha hält vorn fest. Paul und Basti gehen außen herum.",[[325,470,22],[398,480,0],[610,340,-85],[610,440,-62]],"A"),
 S("Von zwei Seiten im rechten Winkel. Erst wenn alle liegen, zur Flagge.",[[325,470,22],[398,480,0],[590,330,-91],[600,425,-62]],"AB")]});

add({n:"Fläche sperren",env:"feld",w:"Der Gegner muss über freies Gelände zu euch.",cmd:"Warten bis zur Mitte!",e:"Schon am Rand schießen, wo er sofort zurück in Deckung kann.",
 def:{c:[400,400],r:130,zone:[400,230,90,55]},cover:[[260,282],[340,322],[560,332],[420,468]],
 fs:[[[300,30],[380,20],[460,35],[520,25]],[[330,120],[390,110],[440,125],[500,115]],[[355,230],[395,215],[430,240],[465,225]]],hit:{0:2,1:2,2:2,3:2},s:[
 S("Ankommen hinter der Fläche.",[[350,440,0],[390,470,0],[450,440,0],[420,500,0]]),
 S("Breit aufstellen. Basti hinten mit Überblick, Paul rechts, Tim links.",[[258,302,64],[340,342,28],[560,352,-53],[420,490,-5]]),
 S("Gegner mitten auf der Fläche. Alle gleichzeitig.",[[258,302,64],[340,342,28],[560,352,-53],[420,490,-5]],"AB")]});

add({n:"Gang sperren",env:"haus",w:"Langer Flur, der Gegner muss hindurch.",cmd:"Gang zu! Paul Rücken!",e:"Alle schauen in den Gang und niemand hält den Rücken.",
 walls:[[320,40,320,380],[320,440,320,540],[480,40,480,540],[200,330,320,330],[200,490,320,490],[200,330,200,490]],
 def:{c:[400,380],r:110,zone:[400,190,62,48]},
 fs:[[[370,60],[430,90],[400,40]],[[370,120],[430,140],[400,95]],[[370,205],[430,212],[398,225]]],hit:{0:2,1:2},shoot:{2:[0,3]},s:[
 S("Im Gang versetzt aufstellen.",[[350,430,0],[420,420,0],[380,490,0],[450,480,0]]),
 S("Tim vorn links, Basti hinten rechts. Rafael hält die Seitentür, Paul den Rücken.",[[345,330,10],[345,415,-90],[400,515,180],[455,455,-9]]),
 S("Tim und Basti wirken versetzt, ohne sich in der Schusslinie zu stehen.",[[345,330,14],[345,415,-90],[400,515,180],[455,455,-11]],"AB")]});

add({n:"Raum halten",env:"haus",w:"Ihr haltet einen großen Raum mit zwei Türen.",cmd:"Weg von der Türachse!",e:"Direkt gegenüber der Tür stehen.",
 walls:[[160,140,370,140],[430,140,640,140],[160,140,160,440],[640,140,640,440],[160,440,370,440],[430,440,640,440]],
 def:{c:[400,300],r:115,zone:[400,175,48,32]},cover:[[280,218],[545,244],[505,372]],
 fs:[[[385,45],[430,60]],[[392,105],[408,70]],[[390,170],[415,180]]],hit:{0:2,1:2},shoot:{2:[0,2]},s:[
 S("Raum betreten, Türen benennen.",[[370,300,0],[390,350,0],[430,300,0],[420,380,180]]),
 S("Tim und Paul schräg zur vorderen Tür, Rafael zur hinteren.",[[280,238,50],[320,375,130],[545,265,-49],[510,390,-24]]),
 S("Wer durch die Tür kommt, wird von beiden Seiten gefasst.",[[280,238,50],[320,375,130],[545,265,-52],[510,390,-27]],"AB")]});

const set=(n_,def)=>{const d=M.find(x=>x.n==n_);if(d)d.def=def};
set("Stellung halten",{c:[400,300],r:170});
set("Flagge sichern",{c:[400,280],r:130});
set("Verteidigung in der Tiefe",{c:[400,465],r:120});
set("Falle an der Flagge",{c:[420,350],r:120,zone:[420,325,60,45]});

SC.push(
["Einer ist getroffen, ihr haltet die Flagge zu dritt.",["Stehen bleiben wie vorher","Zur Flagge zusammenrücken","Ins Dreieck drehen und die offene Seite schließen"],2,"Drei Sektoren zu je 120 Grad statt einer offenen Seite.","Lücke schließen"],
["Der Gegner läuft auf eure Feuerzone zu, ist aber noch am Rand.",["Sofort schießen","Warten, bis er mitten in der Zone ist","Ihm entgegen gehen"],1,"In der Mitte hat er keine Deckung mehr.","Kreuzfeuer"]);

// ---------- Geometrie ----------
const HALF=.6,rad=a=>(a-90)*Math.PI/180;
function cut(ax,ay,bx,by,w){const rx=bx-ax,ry=by-ay,sx=w[2]-w[0],sy=w[3]-w[1],q=rx*sy-ry*sx;if(!q)return 1;
 const t_=((w[0]-ax)*sy-(w[1]-ay)*sx)/q,u=((w[0]-ax)*ry-(w[1]-ay)*rx)/q;return t_>0&&t_<1&&u>=0&&u<=1?t_:1}
const free=(d,ax,ay,bx,by)=>(d.walls||[]).reduce((m_,w)=>Math.min(m_,cut(ax,ay,bx,by,w)),1);
const onZone=(d,u,tt)=>{const z=d.def.zone;const live=u.map((p,i)=>({p,i})).filter(o=>!down(d,o.i,tt));const n_=live.filter(({p,i})=>{const dx=z[0]-p[0],dy=z[1]-p[1],a=Math.atan2(dy,dx)-rad(p[2]);return Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<=HALF&&Math.hypot(dx,dy)<=crew()[i].reach+Math.max(z[2],z[3])&&free(d,p[0],p[1],z[0],z[1])==1}).length;return{n:n_,of:live.length}};
const down=(d,i,tt)=>gone(i)||(d.out&&d.out[i]!=null&&tt>=d.out[i]-.5);
function fan(d,p,reach){const HALF=d.def.zone?.6:1.05,a=rad(p[2]),pts=[[p[0],p[1]]];for(let k=0;k<=24;k++){const an=a-HALF+k*HALF/12,bx=p[0]+reach*Math.cos(an),by=p[1]+reach*Math.sin(an),f=free(d,p[0],p[1],bx,by);pts.push([p[0]+(bx-p[0])*f,p[1]+(by-p[1])*f])}return pts}
function ring(d,u,tt){const{c,r}=d.def,N=72,out=[];for(let k=0;k<N;k++){const an=rad(k*360/N+2.5),x=c[0]+r*Math.cos(an),y=c[1]+r*Math.sin(an);
 out.push(u.some((p,i)=>{if(down(d,i,tt))return false;const dx=x-p[0],dy=y-p[1],diff=Math.abs(Math.atan2(Math.sin(Math.atan2(dy,dx)-rad(p[2])),Math.cos(Math.atan2(dy,dx)-rad(p[2]))));
  return diff<=1.05&&Math.hypot(dx,dy)<=crew()[i].reach&&free(d,p[0],p[1],x,y)==1}))}return out}
const DIR=["Nord","Nordost","Ost","Südost","Süd","Südwest","West","Nordwest"];
function info(cov){const N=cov.length,pct=Math.round(cov.filter(Boolean).length/N*100);let best=0,at=0,run=0;
 for(let k=0;k<N*2;k++){if(!cov[k%N]){run++;if(run>best&&run<=N){best=run;at=(k-run/2+.5)%N}}else run=0}
 return{pct,gap:best?DIR[Math.round(at/N*8)%8]:""}}
layers.Sektoren=1;
const active=d=>mode=="learn"&&d.def&&layers.Sektoren;

// ---------- Taktikkarte ----------
function draw2d(x,d,state,o){
 if(!d.def||!layers.Sektoren)return;const print=o.print,u=o.card?d.s[d.s.length-1].pos().slice(0,4):state.u,tt=o.card?d.s.length-1:state.tt;
 x.save();
 u.forEach((p,i)=>{if(down(d,i,tt))return;const c=print?(i%2||i==1?"#b35c00":"#1c5d99"):col(i),pts=fan(d,p,crew()[i].reach);x.beginPath();pts.forEach((q,k)=>k?x.lineTo(...q):x.moveTo(...q));x.closePath();x.fillStyle=c+(print?"14":"26");x.fill();x.strokeStyle=c+(print?"55":"99");x.lineWidth=1.5;x.stroke()});
 const z=d.def.zone;if(z){x.beginPath();x.ellipse(z[0],z[1],z[2],z[3],0,0,7);x.fillStyle="#ff3b3030";x.fill();x.setLineDash([9,7]);x.strokeStyle="#ff3b30";x.lineWidth=3;x.stroke();x.setLineDash([]);
  x.font="bold 13px 'Chakra Petch',sans-serif";x.textAlign="center";x.fillStyle=print?"#b3261e":"#ff8a80";x.fillText("FEUERZONE",z[0],z[1]-z[3]-7)}
 const cov=z?[]:ring(d,u,tt),{c,r}=d.def,step=Math.PI*2/cov.length;
 cov.forEach((on,k)=>{const a=-Math.PI/2+k*step;x.beginPath();x.arc(c[0],c[1],r,a+.008,a+step-.008);x.strokeStyle=on?(print?"#2e7d32":"#7dff6b"):(print?"#c62828":"#ff3b30");x.lineWidth=on?3:6;x.stroke()});
 if(!o.card&&z){const q=onZone(d,u,tt);x.fillStyle="#000c";x.fillRect(560,10,230,34);x.textAlign="left";x.textBaseline="middle";x.font="bold 14px 'Chakra Petch',sans-serif";x.fillStyle="#ff8a80";x.fillText(`AUF DER ZONE: ${q.n} VON ${q.of}`,572,27)}
 if(!o.card&&!z){const s=info(cov);x.fillStyle="#000c";x.fillRect(560,10,230,44);x.textAlign="left";x.textBaseline="middle";x.font="bold 15px 'Chakra Petch',sans-serif";x.fillStyle="#7dff6b";x.fillText("GEDECKT "+s.pct+" %",572,24);x.fillStyle=s.gap?"#ff8a80":"#7dff6b";x.font="bold 12px 'Chakra Petch',sans-serif";x.fillText(s.gap?"GRÖSSTE LÜCKE: "+s.gap.toUpperCase():"KEINE LÜCKE",572,42)}
 x.restore()}

// ---------- 3D ----------
const G_=new T.Group();let fans=[],segs=[],zoneM,badge;window.DEFG=G_;
const mat=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,side:T.DoubleSide});
function setup(){
 fans=[0,1,2,3,4,5].map(()=>{const g_=new T.BufferGeometry();g_.setAttribute("position",new T.BufferAttribute(new Float32Array(25*9),3));const q=new T.Mesh(g_,mat(0xffffff,.17));q.frustumCulled=false;G_.add(q);return q});
 segs=[...Array(72)].map(()=>{const q=new T.Mesh(new T.BoxGeometry(1,.05,.16),mat(0x7dff6b,.85));G_.add(q);return q});
 zoneM=new T.Mesh(new T.CircleGeometry(1,40),mat(0xff3b30,.33));zoneM.rotation.x=-Math.PI/2;G_.add(zoneM)}
function update3d(){
 const d=M[m],on=active(d)&&typeof dyn!="undefined"&&dyn;
 if(badge)badge.style.display=on&&view!="2D"&&view!="Quad"&&view!="Ego"?"block":"none";
 G_.visible=!!on;if(!on)return;
 if(!fans.length)setup();if(G_.parent!==dyn)dyn.add(G_);
 const F=frame(),k=wx(1)-wx(0);
 fans.forEach((q,i)=>{const p=F.u[i];q.visible=!!p&&!down(d,i,t);if(!q.visible)return;q.material.color.set(col(i));const pts=fan(d,p,crew()[i].reach),a=q.geometry.attributes.position.array;
  for(let j=1;j<pts.length-1;j++){[pts[0],pts[j],pts[j+1]].forEach((v,n_)=>a.set([wx(v[0]),.07+i*.004,wz(v[1])],(j-1)*9+n_*3))}q.geometry.attributes.position.needsUpdate=true});
 const{c,r,zone}=d.def,cov=zone?[]:ring(d,F.u,t);segs.forEach(q=>q.visible=!zone);
 segs.forEach((q,j)=>{if(zone)return;const an=rad(j*5+2.5);q.position.set(wx(c[0]+r*Math.cos(an)),.12,wz(c[1]+r*Math.sin(an)));q.rotation.y=-an-Math.PI/2;q.scale.set(r*.08*k,cov[j]?1:2,cov[j]?1:1.8);q.material.color.set(cov[j]?0x7dff6b:0xff3b30)});
 zoneM.visible=!!zone;if(zone){zoneM.position.set(wx(zone[0]),.1,wz(zone[1]));zoneM.scale.set(zone[2]*k,zone[3]*k,1);zoneM.material.opacity=.24+.12*Math.sin(clock*3)}
 if(zone){const q=onZone(d,F.u,t);badge.innerHTML=`<b>Auf der Zone</b><span>${q.n} von ${q.of}</span>`;badge.classList.remove("gap");return}
 const s=info(cov);badge.innerHTML=`<b>Gedeckt ${s.pct} %</b><span>${s.gap?"Lücke: "+s.gap:"keine Lücke"}</span>`;badge.classList.toggle("gap",s.pct<60)}
const css=document.createElement("style");css.textContent="#fDef{position:absolute;right:8px;top:64px;background:#000b;border-radius:6px;border-right:4px solid #7dff6b;padding:5px 10px;text-align:right;font:700 13px 'Chakra Petch',sans-serif;text-transform:uppercase;letter-spacing:1px;pointer-events:none}#fDef b{display:block;color:#7dff6b}#fDef span{color:#ffb4ae;font-size:11px}#fDef.gap{border-color:#ff3b30}@media(max-width:600px){#fDef{top:76px;font-size:10px}#fDef span{font-size:9px}}";
document.head.appendChild(css);
badge=document.createElement("div");badge.id="fDef";badge.style.display="none";$("hud").appendChild(badge);
const r0=window.render3d;window.render3d=function(){update3d();return r0.apply(this,arguments)};
window.DEF={draw2d};
})();
