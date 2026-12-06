// Gegner, Treffer, Feuer und neue Spielzüge (offenes Feld, Häuserkampf)
(()=>{
const by=n_=>M.find(x=>x.n==n_);
// hit: {Gegnernummer: Schritt, in dem er getroffen wird}
const set=(n_,o)=>{const d=by(n_);if(!d)return;if(o.fs)o.foe=o.fs[0];Object.assign(d,o)};
const rep=(a,k)=>Array(k).fill(a);

set("Überschlagen",{foe:[[200,60],[300,40],[400,75],[500,45],[610,70]],hit:{4:1,0:2,3:3,2:3}});
set("Buddy-Sprung",{foe:[[230,70],[330,45],[430,80],[540,50]],hit:{0:1,3:2}});
set("Kontaktreaktion",{foe:[[260,60],[340,40],[420,70],[500,45],[570,90]],hit:{0:2,2:2,4:2}});
set("Flankieren rechts",{foe:[[330,70],[400,55],[470,85],[420,135]],hit:{0:2,1:3,2:3,3:3}});
set("Zange",{foe:[[340,60],[410,45],[470,75],[380,115]],hit:{0:2,2:2,3:2}});
set("Granate und Zugriff",{foe:[[400,120],[345,100],[460,100],[560,70]],hit:{0:2,2:2,1:3}});
set("Ausweichen",{foe:[[300,60],[400,50],[500,60],[225,95],[570,100]],hit:{3:0,4:1}});
set("Stellung halten",{foe:[[400,45],[300,60],[690,300]],hit:{0:2,2:2}});
set("Hinterhalt",{hit:{0:2,1:2,2:2,3:2}});

set("Startlauf",{foe:[[300,60],[520,60],[410,40],[610,90]],hit:{3:1,1:2}});
set("Flagge nehmen",{fs:[...rep([[350,120],[465,125],[420,45],[535,70]],4),[[350,120],[465,125],[660,25],[535,70]]],hit:{0:2,1:2,3:3}});
set("Täuschung und Flanke",{fs:[[[350,125],[455,125],[420,45],[600,60]],[[470,150],[560,160],[430,50],[640,90]],...rep([[500,165],[560,160],[470,60],[660,90]],3)],hit:{1:1,3:3}});
set("Flagge sichern",{fs:[...rep([[330,30],[470,30],[400,25],[690,60]],2),[[330,100],[470,90],[300,45],[620,140]]],hit:{0:2,2:2}});
by("Flagge sichern").shoot={2:[0,2]};
set("Verteidigung in der Tiefe",{fs:[[[370,30],[450,30],[290,20],[530,25]],[[350,150],[460,140],[280,110],[540,100]],[[360,330],[450,320],[290,250],[560,190]]],hit:{0:2,2:2}});
by("Verteidigung in der Tiefe").s[1].fire="";
set("Falle an der Flagge",{fs:[[[400,40],[470,50],[340,30]],[[410,180],[480,190],[360,150]],[[420,320],[475,340],[355,285]]],hit:{0:2,1:2,2:2}});
set("Rückeroberung",{fs:[...rep([[330,200],[470,170],[400,140],[300,120]],3),[[330,200],[470,170],[400,140],[150,30]]],hit:{0:1,1:2,2:2}});
set("Flagge wechseln",{foe:[[700,30],[640,20],[525,40]],hit:{2:2,0:3}});

{const d=by("Türzugriff"),a=[[362,325,40],[440,325,-40],[382,362,0],[425,375,180],[290,365,180],[510,365,180]],b=[[505,255,-55],[295,255,30],...a.slice(2)],c=[b[0],b[1],[440,275,-35],[400,350,180],[290,365,-90],[510,365,90]];
 [a,b,c].forEach((p,k)=>d.s[k].pos=pos4(p))}
set("Türzugriff",{foe:[[330,120],[480,110],[400,140]],hit:{0:1,1:1,2:2}});
set("Kreuzeintritt",{foe:[[300,120],[500,120],[400,105]],hit:{0:1,1:1,2:2}});
set("Ecke klären",{foe:[[330,60],[240,120]],hit:{0:2}});
set("Gang vorrücken",{foe:[[370,60],[440,35],[400,110]],hit:{2:1,0:2}});

// ---------- neue Spielzüge ----------
const S=(text,a,fire="")=>P(text,pos4(a),fire);
const add=o=>{if(o.fs)o.foe=o.fs[0];M.push(o)};
const F_="Offenes Feld",H="Häuserkampf";

add({c:F_,env:"feld",n:"Kontakt im Feld",w:"Beschuss auf freier Fläche. Nicht stehen bleiben.",cmd:"Bravo bindet, Alpha Deckung!",e:"Alle legen sich mitten im Feld nebeneinander.",
 foe:[[240,70],[330,45],[420,75],[520,50],[610,80]],hit:{3:1,0:2,2:3,4:3},cover:[[232,312],[590,345]],s:[
 S("Anmarsch über die Fläche in versetzter Reihe.",[[380,300,0],[420,350,80],[380,400,-80],[420,450,180]]),
 S("Kontakt! Paul und Basti binden sofort auf Distanz, Tim und Rafael sprinten in Deckung.",[[205,335,15],[260,345,10],[390,400,0],[455,420,0]],"B"),
 S("Alpha wirkt aus der Deckung, jetzt springt Bravo.",[[205,335,15],[260,345,10],[560,372,-15],[620,372,-20]],"A"),
 S("Beide in Deckung. Gemeinsam wirken, dann entscheidet der Lead.",[[205,335,15],[260,345,10],[560,372,-15],[620,372,-20]],"AB")]});

add({c:F_,env:"feld",n:"Feld überwinden",w:"Ihr müsst über offenes Gelände nach vorn.",cmd:"Deckt! Gedeckt! Vor!",e:"Zu lange Sprünge ohne Feuerschutz.",
 foe:[[230,55],[350,40],[450,70],[560,45]],hit:{3:1,0:2,2:3},cover:[[270,332],[540,282],[265,182]],s:[
 S("Start an der letzten Deckung vor der Fläche.",[[260,480,0],[320,480,0],[520,480,0],[580,480,0]]),
 S("Bravo deckt mit der größeren Reichweite, Alpha springt.",[[240,352,0],[300,355,0],[520,480,0],[580,480,0]],"B"),
 S("Alpha deckt, Bravo zieht nach vorn.",[[240,352,0],[300,355,0],[510,302,-5],[575,305,-10]],"A"),
 S("Bravo deckt, Alpha springt weiter.",[[240,202,10],[300,205,5],[510,302,-5],[575,305,-10]],"B")]});

add({c:F_,env:"feld",n:"Randweg nutzen",w:"Die Mitte ist offen, am Rand gibt es Bewuchs.",cmd:"Bravo bleibt, Alpha außen!",e:"Bravo schießt weiter, während Alpha von der Seite eindringt.",
 foe:[[330,100],[420,80],[500,110],[395,160]],hit:{2:1,3:2,0:3,1:3},cover:[[515,400],[595,410],[80,200]],s:[
 S("Halt am Rand der Fläche.",[[330,490,0],[370,500,0],[520,480,0],[580,480,0]]),
 S("Bravo baut die Feuerbasis, Alpha geht an den linken Rand.",[[80,380,0],[95,430,0],[520,420,-20],[590,430,-25]],"B"),
 S("Alpha rückt im Bewuchs vor, ohne zu schießen.",[[75,160,35],[90,215,35],[520,420,-20],[590,430,-25]],"B"),
 S("Alpha greift von der Seite an. Bravo stellt das Feuer ein.",[[110,80,95],[135,135,80],[520,420,-20],[590,430,-25]],"A")]});

add({c:H,env:"haus",n:"Großer Raum",w:"Große Halle im Erdgeschoss mit einer Tür.",cmd:"Rein! Tim rechts, Rafael links!",e:"In der Tür oder mitten im Raum stehen bleiben.",
 walls:[[160,80,640,80],[160,80,160,380],[640,80,640,380],[160,380,370,380],[430,380,640,380]],
 foe:[[230,125],[570,130],[400,105],[480,215]],hit:{3:1,0:2,1:2,2:3},cover:[[285,235],[530,250],[400,160]],s:[
 S("Dicht neben der Tür sammeln, nicht davor.",[[362,402,40],[438,402,-40],[388,455,0],[420,495,180]]),
 S("Tim und Rafael gehen direkt nacheinander durch die Tür.",[[388,345,30],[414,348,-30],[388,425,0],[420,468,180]],"A"),
 S("Sofort weg von der Tür: Tim rechts, Rafael links an die Wand.",[[585,345,-45],[215,345,45],[390,420,0],[420,468,180]],"A"),
 S("Paul nimmt die Mitte, Basti hält die Tür nach hinten.",[[585,345,-45],[215,345,45],[400,345,0],[410,420,180]],"AB")]});

add({c:H,env:"haus",n:"Von Tür zu Tür",w:"Langer Flur mit Räumen links und rechts.",cmd:"Ich halte die Tür!",e:"An einer offenen Tür vorbeigehen, ohne dass sie jemand hält.",
 walls:[[330,40,330,300],[330,350,330,540],[470,40,470,180],[470,230,470,540],[200,40,200,540],[600,40,600,540],[200,40,600,40],[200,420,330,420],[200,220,330,220],[470,420,600,420],[470,120,600,120]],
 foe:[[385,65],[432,75],[540,200],[255,325]],hit:{0:2,3:2,2:3,1:3},shoot:{2:[1,2],3:[0,1]},s:[
 S("Versetzt an beiden Wänden aufstellen.",[[350,500,0],[450,505,0],[360,535,0],[440,535,180]]),
 S("Tim hält die linke Tür, Rafael deckt den Gang.",[[352,372,-30],[450,430,0],[360,470,0],[440,505,180]]),
 S("Paul schaut in den Raum und meldet frei. Rafael rückt vor.",[[360,385,0],[448,250,-8],[350,325,-90],[440,470,180]],"A"),
 S("Rafael hält die rechte Tür, Tim geht vorbei nach vorn.",[[362,180,10],[445,234,70],[355,330,0],[440,420,180]],"A")]});

add({c:H,env:"haus",n:"T-Kreuzung",w:"Der Gang endet quer. Beide Seiten sind unbekannt.",cmd:"Links und rechts, gleichzeitig!",e:"Einer schaut allein um die Ecke und zeigt den Rücken zur anderen Seite.",
 walls:[[340,250,340,540],[460,250,460,540],[40,250,340,250],[460,250,760,250],[40,130,760,130]],
 foe:[[110,190],[190,170],[690,200]],hit:{1:2,2:2,0:3},s:[
 S("Vor der Kreuzung halten.",[[370,330,0],[430,330,0],[390,420,0],[420,490,180]]),
 S("Tim an die linke Seite, Rafael an die rechte. Kurzer Blickkontakt.",[[362,275,-20],[438,275,20],[390,360,0],[420,475,180]]),
 S("Auf Zeichen gleichzeitig: Tim nach links, Rafael nach rechts.",[[366,215,-90],[434,215,90],[390,350,0],[420,470,180]],"A"),
 S("Paul rückt nach, Basti hält den Rückweg.",[[360,215,-90],[440,215,90],[400,285,0],[420,430,180]],"A")]});

// ---------- Landschaften und Kategorien ----------
M.forEach(d=>{if(d.c=="Gebäude"){d.c=H;d.env="haus"}
 if(!d.env)d.env=d.c=="Flaggen"||d.n=="Ecke klären"?"hof":["Keil","Linie","Staffel","Überschlagen","Flankieren rechts","Zange","Ausweichen","Kontaktreaktion"].includes(d.n)?"feld":d.c==H?"haus":"wald"});
SC.forEach(s=>{if(s[4]=="Türzugriff")s[4]="Großer Raum"});

// ---------- Wer schießt, wer fällt ----------
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const turn=a=>((a+540)%360)-180;
const brg=(a,b)=>Math.atan2(b[0]-a[0],a[1]-b[1])*180/Math.PI;
const side=(a,b,c)=>Math.sign((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]));
const los=(d,a,b)=>!(d.walls||[]).some(w=>{const p=[w[0],w[1]],q=[w[2],w[3]];return side(a,b,p)*side(a,b,q)<0&&side(p,q,a)*side(p,q,b)<0});
const seg=(p,a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],u=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/(x*x+y*y||1)));return dist(p,[a[0]+x*u,a[1]+y*u])};
const fires=(d,k,i)=>d.shoot&&d.shoot[k]?d.shoot[k].includes(i):d.s[k].fire.includes(isA(i)?"A":"B");
const lanes=(d,us,i,to,out)=>los(d,us[i],to)&&!us.some((q,j)=>j!=i&&!out(j)&&seg(q,us[i],to)<22);
const move=(d,x)=>[-130,-65,0,65,130].map(o=>[x+o,270+(o%130?18:0)]);
function foesNow(d,F){
 if(d.move)return move(d,Math.min(t/2,1)*400);
 if(d.fs)return foeAt(d,F);
 return d.foe||[]}
const foeStep=(d,k)=>d.move?move(d,Math.min(k/2,1)*400):d.fs?d.fs[Math.min(k,d.fs.length-1)]:d.foe||[];
// Fällt Gegner f? Jeder Schütze schafft pro Schritt höchstens einen, mit freier Bahn (Granate ausgenommen)
function canFall(d,f,k,out){
 if(k>=d.s.length)return false;
 const us=d.s[k].pos(),to=foeStep(d,k),list=Object.keys(d.hit||{}).map(Number).filter(x=>d.hit[x]==k&&to[x]),owner={},done=new Set();
 const can=(x,i)=>!out(i)&&fires(d,k,i)&&Math.abs(turn(brg(us[i],to[x])-us[i][2]))<=110&&lanes(d,us,i,to[x],out);
 const find=(x,seen)=>us.some((p,i)=>{if(seen.has(i)||!can(x,i))return false;seen.add(i);if(owner[i]===undefined||find(owner[i],seen)){owner[i]=x;return true}return false});
 list.forEach(x=>{if(d.nade&&k==2&&dist(to[x],d.nade[1])<90||find(x,new Set()))done.add(x)});
 return done.has(f)}
let since={},sKey="";
function foeState(F){
 const d=M[m],out=i=>!HOLDING&&gone(i),key=m+"/"+n+"/"+(HOLDING?"h":[...HIT].join());
 if(key!=sKey){if(!HOLDING)since={};sKey=key}
 const now=foesNow(d,F),upto=HOLDING?(F.fk?F.fk.i:0):t;
 return now.map((p,f)=>{
  const k=d.hit?d.hit[f]:undefined;
  if(k===undefined||upto<k-.001||!canFall(d,f,k,out)){delete since[f];return{p,down:0,k}}
  if(since[f]===undefined)since[f]=t>k+.08||HOLDING?clock-9:clock;
  const down=Math.max(0,Math.min(1,(clock-since[f]-.9)/.55));
  return{p:foeStep(d,k)[f],down,k}})}
const moving=(F,i)=>F.i!=F.j&&F.f>.02&&F.f<.98&&dist(F.a[i],F.b[i])>10;
function shots(F,foes){
 const d=M[m],s=HOLDING?0:(F.f>.02?F.j:F.i),ours=[],theirs=[];
 if(!HOLDING){const taken=new Set();
  F.u.forEach((p,i)=>{if(gone(i)||!fires(d,s,i)||moving(F,i))return;
   let best=null,bs=1e9;foes.forEach((f,k)=>{if(f.down>.5||!lanes(d,F.u,i,f.p,gone))return;
    const off=Math.abs(turn(brg(p,f.p)-p[2]));if(off>110)return;
    const score=dist(p,f.p)*(f.k===s?.3:1)*(taken.has(k)?1.8:1)*(1+off/180);if(score<bs){bs=score;best=k}});
   if(best!==null){taken.add(best);ours.push({i,k:best,from:p,to:foes[best].p})}})}
 const hot=HOLDING||d.s[s].fire!=="";
 if(hot)foes.forEach((f,k)=>{if(f.down>0)return;if((k+Math.floor(clock*.8))%3)return;
  let best=null;F.u.forEach((p,i)=>{if(!gone(i)&&los(d,f.p,p)&&(best===null||dist(f.p,p)<dist(f.p,F.u[best])))best=i});
  if(best!==null)theirs.push({k,from:f.p,to:[F.u[best][0]+((k%2)?26:-26),F.u[best][1]-10]})});
 return{ours,theirs}}
window.FX={foeState,shots,fires,moving,canFall,los,seg,brg,turn,dist};

// ---------- Text unten links ----------
const DIR=["Norden","Nordosten","Osten","Südosten","Süden","Südwesten","Westen","Nordwesten"];
const SUC=["Rafael","Basti","Tim","Paul","Mann 5","Mann 6","Mann 7","Mann 8","Mann 9","Mann 10"];
let hudTxt="";
const hud0=hud;
hud=function(){
 hud0.apply(this,arguments);
 const box_=$("hLog"),names=crew().map(o=>o.name),out=names.filter(x=>HIT.has(x));
 if(mode!="learn"||!out.length){if(hudTxt){hudTxt="";lastKey="";box_.classList.remove("hit")}return}
 const F=frame(),d=M[m],lead=SUC.find(x=>names.includes(x)&&!HIT.has(x)),lines=[];
 lines.push(["✕ "+(out.length==names.length?"Alle":out.join(", "))+" getroffen","#ff8a80"]);
 if(!lead)lines.push(["Am Spawn sammeln, gemeinsam los.",""]);
 else{
  lines.push([lead+" führt. "+(HOLDING?"Halten.":"Spielzug läuft weiter."),"#c6f24e"]);
  const sh=HOLDING?[]:shots(F,foeState(F)).ours.map(x=>x.i);
  names.forEach((x,i)=>{if(HIT.has(x))return;
   const what=moving(F,i)?"läuft":sh.includes(i)?"feuert":(HOLDING?"hält, Blick ":"sichert, Blick ")+DIR[((Math.round(F.u[i][2]/45)%8)+8)%8];
   lines.push(["› "+x+" "+what,""])});
  if(d.flag&&HIT.has("Rafael"))lines.push(["Flagge dreht jetzt "+lead+".",""]);
  if(!HOLDING){const lost=Object.entries(d.hit||{}).filter(([f,k])=>k<=t+.001&&!canFall(d,+f,k,gone)&&canFall(d,+f,k,()=>false)).length;
   if(lost)lines.push([lost==1?"1 Gegner bleibt dadurch stehen!":lost+" Gegner bleiben dadurch stehen!","#ffb020"])}}
 const html=lines.map(([s,c])=>`<div${c?` style="color:${c}"`:""}>${s}</div>`).join("");
 box_.classList.add("hit");if(html!=hudTxt||box_.innerHTML.indexOf("✕")<0){hudTxt=html;box_.innerHTML=html}};
})();
