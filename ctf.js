// Flaggen (feste Punkte), Gebäude, Positionstrainer, Spickzettel
(()=>{
// Reihenfolge je Position: Tim, Rafael, Paul, Basti. [x, y, Blickrichtung]. Eigene Basis unten, Gegner oben.
const S=(text,a,fire="")=>P(text,pos4(a),fire);
const HOME=[400,510],FLAG=[400,80],C="Flaggen";
const add=o=>{if(o.fs)o.foe=o.fs[0];M.push(o)};
// cap: ab diesem Schritt hat die Flagge unsere Farbe (0 = von Anfang an)

add({c:C,n:"Startlauf",w:"Die erste Minute: Deckungen an der nächsten Flagge vor dem Gegner besetzen.",cmd:"Flagge eins!",e:"Alle laufen dicht zusammen und niemand sichert den Lauf.",flag:[400,230],cap:2,rally:HOME,foe:[[300,60],[520,60]],cover:[[290,265],[400,285],[525,265],[600,405]],s:[
S("Start am Spawn. Jeder kennt seine Deckung.",[[360,480,0],[420,490,0],[470,500,0],[540,500,0]]),
S("Basti stoppt früh und überwacht. Die anderen drei sprinten.",[[300,380,0],[400,395,0],[500,385,0],[600,435,-15]],"B"),
S("Deckungen erreicht. Rafael dreht die Flagge und trägt die Zeit ein, die anderen sichern.",[[290,300,0],[400,250,0],[525,300,0],[600,435,-15]],"B")]});

add({c:C,n:"Flagge nehmen",w:"Die Flagge ist verteidigt. Standardangriff.",cmd:"Bravo bindet, Alpha links!",e:"Die Feuerbasis schießt dorthin, wo Alpha eindringt.",flag:FLAG,cap:3,rally:HOME,fs:[[[350,120],[465,125]],[[350,120],[465,125]],[[350,120],[465,125]],[[480,125],[550,150]],[[640,30],[720,60]]],cover:[[350,365],[540,320],[180,260],[620,345]],s:[
S("In Deckung vor der Flagge. Absprache: Wer dreht, wer deckt.",[[330,370,5],[385,385,0],[505,365,-15],[570,385,-20]]),
S("Bravo baut die Feuerbasis, Alpha geht verdeckt nach links.",[[175,295,25],[200,345,20],[525,310,-20],[610,340,-30]],"B"),
S("Alpha steht in der Flanke.",[[190,140,75],[215,185,70],[525,310,-25],[610,340,-35]],"B"),
S("Erst wenn die Flagge frei ist: Rafael dreht sie und trägt die Zeit ein, Tim sichert. Bravo verlegt das Feuer nach rechts.",[[310,105,60],[395,90,90],[525,310,0],[610,340,-10]],"B"),
S("Sofort weg von der Flagge in Deckung, jeder nimmt einen Sektor.",[[240,130,-10],[320,170,0],[480,180,20],[570,140,45]])]});

add({c:C,n:"Täuschung und Flanke",w:"Frontal kommt ihr nicht durch, der Gegner reagiert auf Lärm.",cmd:"Bravo laut, Alpha leise!",e:"Alpha schießt zu früh und verrät sich.",flag:FLAG,cap:3,rally:HOME,fs:[[[350,125],[455,125]],[[470,150],[560,160]],[[500,165],[590,160]],[[500,165],[590,160]],[[500,165],[590,160]]],cover:[[180,420],[640,320],[180,230]],s:[
S("Alle verdeckt vor der gegnerischen Hälfte.",[[200,440,0],[250,450,0],[490,430,0],[550,440,0]]),
S("Bravo macht rechts Druck und Lärm. Alpha bleibt still.",[[190,420,0],[230,440,0],[610,330,-20],[690,380,-35]],"B"),
S("Der Gegner dreht nach rechts. Alpha schleicht links vor, ohne zu schießen.",[[175,200,40],[205,245,30],[610,330,-20],[690,380,-35]],"B"),
S("Rafael dreht die Flagge und trägt die Zeit ein, Tim sichert zum Gegner.",[[310,115,80],[395,90,90],[610,330,-30],[690,380,-45]],"B"),
S("Alpha geht in Deckung, Bravo rückt nach. Die Flagge bleibt im Blick.",[[230,180,70],[300,200,60],[520,280,0],[600,300,-20]],"A")]});

add({c:C,n:"Flagge sichern",w:"Direkt nach dem Umdrehen. Auch beim Warten auf die Respawn-Welle.",cmd:"Weg von der Flagge! Sektoren!",e:"Alle bleiben an der Flagge stehen.",flag:[400,280],cap:0,fs:[[[330,30],[470,30]],[[330,30],[470,30]],[[330,100],[470,90]]],cover:[[260,200],[540,200],[260,380],[540,380]],s:[
S("Flagge ist gedreht, Zeit steht.",[[370,260,0],[400,310,0],[440,260,0],[430,320,180]]),
S("Vier Deckungen um die Flagge, jeder hat einen Sektor. Keiner bleibt am Mast.",[[250,215,-45],[250,395,-135],[550,215,45],[550,395,135]]),
S("Angriff von vorn: Tim und Paul wirken, Rafael und Basti halten den Rücken.",[[250,215,15],[250,395,-135],[550,215,-15],[550,395,135]],"A")]});

add({c:C,n:"Verteidigung in der Tiefe",w:"Eure Flagge länger halten. Nicht alle direkt an die Flagge stellen.",cmd:"Vorposten raus!",e:"Alle sitzen an der Flagge und sehen den Angriff zu spät.",flag:[400,465],cap:0,fs:[[[370,30],[450,30]],[[350,150],[460,140]],[[360,330],[450,320]]],cover:[[200,265],[610,255],[300,455],[600,405]],s:[
S("Tim und Paul als Vorposten seitlich vorn, Rafael nahe der Flagge, Basti überwacht.",[[200,285,30],[300,480,0],[610,275,-30],[600,425,-25]]),
S("Vorposten melden Richtung und Anzahl. Noch in Deckung bleiben.",[[200,285,40],[300,480,10],[610,275,-45],[600,425,-30]],"B"),
S("Tim wirkt von der Seite, Rafael von der Flagge. Paul und Basti sichern gegen Nachrücker und schießen nicht auf Tim zu.",[[200,285,100],[300,455,25],[610,275,0],[600,425,-10]],"A")]});

add({c:C,n:"Falle an der Flagge",w:"Der Gegner will eure Flagge umdrehen.",cmd:"Auf mein Feuer!",e:"Die zwei Schenkel stehen sich gegenüber und treffen sich selbst.",flag:[420,350],cap:0,fs:[[[400,40],[470,50]],[[410,180],[480,190]],[[420,320],[475,340]]],cover:[[215,330],[215,260],[420,500],[510,500]],s:[
S("L-Stellung: Alpha an der linken Seite, Bravo hinter der Flagge. Still sein.",[[200,260,90],[200,340,90],[410,500,0],[500,500,0]]),
S("Gegner nähert sich. Niemand schießt.",[[200,260,80],[200,340,90],[410,500,0],[500,500,-10]]),
S("An der Flagge: Rafael eröffnet, beide Seiten wirken. Nie auf die eigene Schenkelseite.",[[200,260,100],[200,340,90],[410,500,0],[500,500,-5]],"AB")]});

add({c:C,n:"Rückeroberung",w:"Der Gegner hält die Flagge und sitzt darum.",cmd:"Bravo vorn, Alpha von der Seite!",e:"Von zwei gegenüberliegenden Seiten angreifen.",flag:[400,200],cap:3,fs:[[[330,200],[470,170]],[[330,200],[470,170]],[[330,200],[470,170]],[[120,20],[200,20]]],cover:[[330,440],[470,440],[650,230]],s:[
S("Sammeln und beobachten: Wie viele, wo?",[[430,500,0],[470,510,0],[330,480,0],[370,510,0]]),
S("Bravo bindet von vorn, Alpha holt rechts aus.",[[660,290,-70],[640,360,-50],[330,420,0],[450,420,0]],"B"),
S("Alpha greift im rechten Winkel an.",[[570,180,-90],[560,250,-90],[330,420,0],[450,420,0]],"AB"),
S("Flagge drehen, Zeit eintragen, Bravo zieht nach.",[[500,130,-30],[400,215,0],[300,280,-30],[520,290,30]])]});

add({c:C,n:"Flagge wechseln",w:"Von einer gehaltenen Flagge zur nächsten.",cmd:"Deckt! Gedeckt! Vor!",e:"Einzeln loslaufen oder sich auf vier Flaggen verteilen.",flag:[600,100],cap:3,foe:[[700,30]],cover:[[210,440],[330,320],[450,210],[560,280]],s:[
S("Aufbruch: paarweise, nie alle gleichzeitig.",[[190,450,30],[240,470,30],[150,500,30],[200,520,210]]),
S("Alpha deckt, Bravo springt vor.",[[190,450,40],[240,470,40],[320,340,40],[370,370,40]],"A"),
S("Bravo deckt, Alpha zieht vorbei.",[[440,230,45],[490,250,45],[320,340,50],[370,370,45]],"B"),
S("Rafael dreht und trägt ein, Tim sichert, Bravo hält Sicht.",[[550,110,40],[600,120,45],[470,230,30],[560,285,10]],"B")]});

add({c:"Gebäude",n:"Kreuzeintritt",w:"Breite Tür, zwei Mann stehen links und rechts bereit.",cmd:"Kreuz! Drei, zwei, eins!",e:"Beide gehen in dieselbe Ecke.",walls:[[250,80,550,80],[250,80,250,300],[550,80,550,300],[250,300,370,300],[430,300,550,300]],foe:[[300,120],[500,120]],s:[
S("Tim links, Rafael rechts neben der Tür. Paul wartet, Basti sichert hinten.",[[345,330,45],[455,330,-45],[310,350,90],[400,420,180]]),
S("Beide kreuzen: Tim nach rechts hinein, Rafael nach links.",[[505,260,-35],[295,260,35],[360,330,20],[400,420,180]],"A"),
S("Paul folgt und sichert die Mitte. Basti hält den Rückweg.",[[505,260,-35],[295,260,35],[400,270,0],[400,350,180]],"AB")]});

add({c:"Gebäude",n:"Gang vorrücken",w:"Lange Flure mit Türen, typisch in Kasernenblöcken.",cmd:"Gang! Sektoren!",e:"Hintereinander laufen, sodass nur der Erste wirken kann.",walls:[[320,60,320,540],[480,60,480,540]],foe:[[400,40]],s:[
S("Tim und Rafael versetzt vorn, Paul nimmt Türen, Basti den Rücken.",[[360,420,0],[440,445,0],[365,490,-90],[430,520,180]]),
S("Langsam gemeinsam vor. An jeder Tür bleibt einer drauf, bis der Nächste übernimmt.",[[360,260,0],[440,285,0],[365,340,-90],[430,380,180]],"A"),
S("Weiter. Bei Kontakt: eng an die Wand und melden.",[[345,150,5],[455,175,-5],[365,240,90],[430,300,180]],"A")]});

const old=M.findIndex(x=>x.n=="Flagge erobern");if(old>=0)M.splice(old,1);

// ---------- Entscheidungen ----------
SC.push(
["Zwei aus dem Trupp sind getroffen. Ihr zwei liegt in guter Deckung mit Blick auf den Hauptweg.",["Weit nach hinten zurückfallen","Stellung halten und den Weg beobachten","Zu zweit weiter angreifen"],1,"Wer zurückfällt, schenkt Raum. Halten, bis die anderen da sind.","Verteidigung in der Tiefe"],
["Ihr habt gerade eine Flagge gedreht.",["An der Flagge stehen bleiben","Zeit eintragen, weg vom Mast in Deckung, Sektoren","Sofort einzeln zur nächsten Flagge"],1,"Am Mast steht man wie auf dem Präsentierteller.","Flagge sichern"],
["Es gibt vier Flaggen, ihr seid zu viert.",["Jeder nimmt eine Flagge","Zusammenbleiben und gezielt höchstens zwei halten","Alle am Spawn warten"],1,"Allein hält niemand lange.","Flagge wechseln"],
["Die Flagge ist gut verteidigt, links gibt es einen verdeckten Weg.",["Frontal mit allen","Bravo bindet, Alpha geht links","Nur Basti schießt, der Rest wartet"],1,"Binden und umgehen.","Flagge nehmen"],
["Ihr seid noch zu zweit, die Respawn-Welle kommt gleich.",["Zu zweit die nächste Flagge angreifen","Versteckt halten und nach der Welle gemeinsam vorgehen","Zurück zum Spawn laufen"],1,"Mit Verstärkung habt ihr die besseren Karten.","Flagge sichern"]);

// ---------- Positionstrainer ----------
const sec=el_("section",null,null,"hide");sec.id="s-spot";$("s-sheet").parentNode.insertBefore(sec,$("field"));
sec.innerHTML=`<div class="card"><div class="row"><label>Ich bin <select id="spme"></select></label><label>Bereich <select id="spcat"></select></label><button id="spnew">Neue Aufgabe</button></div><h3 id="sptitle" style="text-transform:none"></h3><p id="sptext"></p><canvas id="spc" width="800" height="560" style="width:100%;max-width:800px;display:block;margin:auto;aspect-ratio:800/560;border-radius:10px" role="img" aria-label="Tippe auf deine nächste Position"></canvas><p id="spres" aria-live="polite" style="font-size:1.2rem"></p></div>`;
const NAMES_=["Tim","Rafael","Paul","Basti"],COL=["#ffb020","#ffb020","#35d0ff","#35d0ff"];
NAMES_.forEach(x=>el_("option",x,$("spme")));$("spme").value="Rafael";
["Flaggen","Häuserkampf","Offenes Feld","Kontakt","Angriff","Alle"].forEach(x=>el_("option",x,$("spcat")));
const sg=$("spc").getContext("2d");let task_=null,right_=0,total_=0;
const dot=(p,c,t,r=15,fill=true)=>{sg.beginPath();sg.arc(p[0],p[1],r,0,7);if(fill){sg.fillStyle=c;sg.fill()}else{sg.strokeStyle=c;sg.lineWidth=3;sg.stroke()}if(t){sg.fillStyle=fill?"#10140e":c;sg.font="bold 14px sans-serif";sg.textAlign="center";sg.textBaseline="middle";sg.fillText(t,p[0],p[1])}};
const words=(t,x,y,c)=>{sg.fillStyle=c;sg.font="bold 13px sans-serif";sg.textAlign="center";sg.fillText(t,x,y)};
function drawSpot(answer){
 const{d,j,me,guess}=task_;sg.fillStyle="#161d1a";sg.fillRect(0,0,800,560);
 (d.walls||[]).forEach(w=>{sg.strokeStyle="#9b9484";sg.lineWidth=8;sg.beginPath();sg.moveTo(w[0],w[1]);sg.lineTo(w[2],w[3]);sg.stroke()});
 (d.cover||[]).forEach(c=>{sg.fillStyle="#59654a";sg.fillRect(c[0]-30,c[1]-8,60,16)});
 if(d.flag){words("FLAGGE",d.flag[0],d.flag[1]-22,"#e8e8e8");dot(d.flag,"#e8e8e8","⚑",12)}
 if(d.rally){dot(d.rally,"#8a949c",null,34,false);words("BASIS",d.rally[0],d.rally[1]+46,"#8a949c")}
 const foes=d.fs?d.fs[j-1]:d.foe||[];foes.forEach(p=>dot(p,"#e5554a","✕",12));
 const a=d.s[j-1].pos(),b=d.s[j].pos();
 a.slice(0,4).forEach((p,i)=>dot(p,COL[i],i==me?"ICH":NAMES_[i][0],i==me?19:14));
 if(guess)dot(guess,"#ffffff","?",14,false);
 if(answer)b.slice(0,4).forEach((p,i)=>{sg.setLineDash([7,6]);sg.strokeStyle=COL[i];sg.lineWidth=2;sg.beginPath();sg.moveTo(a[i][0],a[i][1]);sg.lineTo(p[0],p[1]);sg.stroke();sg.setLineDash([]);dot(p,i==me?"#ffffff":COL[i],NAMES_[i][0],i==me?22:15,false)})}
function newSpot(){
 const me=NAMES_.indexOf($("spme").value),cat_=$("spcat").value,list=[];
 const keep=n;n=4;
 M.forEach(d=>{if(cat_!="Alle"&&d.c!=cat_)return;d.s.forEach((s,j)=>{if(!j)return;const a=d.s[j-1].pos()[me],b=s.pos()[me];if(Math.hypot(a[0]-b[0],a[1]-b[1])>45)list.push({d,j})})});
 n=keep;if(!list.length){$("sptitle").textContent="Hier bewegst du dich nicht. Wähle einen anderen Bereich.";return}
 let x;do x=list[Math.random()*list.length|0];while(list.length>1&&task_&&x.d==task_.d&&x.j==task_.j);
 task_={...x,me,guess:null,done:false};
 $("sptitle").textContent=`${x.d.n}, Schritt ${x.j+1}: Wohin gehst du?`;$("sptext").textContent=x.d.s[x.j].text;$("spres").textContent=total_?`Treffer ${right_} von ${total_}`:"";
 const k=n;n=4;drawSpot(false);n=k}
$("spc").onpointerdown=e=>{if(!task_||task_.done)return;const r=$("spc").getBoundingClientRect(),q=[(e.clientX-r.left)*800/r.width,(e.clientY-r.top)*560/r.height];
 const k=n;n=4;const goal=task_.d.s[task_.j].pos()[task_.me],dist_=Math.hypot(q[0]-goal[0],q[1]-goal[1]);
 task_.guess=q;task_.done=true;total_++;if(dist_<70)right_++;drawSpot(true);n=k;
 $("spres").textContent=(dist_<70?"Richtig.":dist_<130?"Knapp daneben.":"Daneben.")+` Der weiße Ring zeigt deinen Platz. Treffer ${right_} von ${total_}.`};
$("spnew").onclick=newSpot;$("spme").onchange=newSpot;$("spcat").onchange=newSpot;

// ---------- Spickzettel zum Ausdrucken ----------
const css=document.createElement("style");
css.textContent=`.paper{background:#fff;color:#16191d;padding:18px;border-radius:6px;max-width:820px;margin:0 auto;font-size:13px;line-height:1.35}.paper *{color:#16191d}.paper h2{margin:0;font-size:20px;letter-spacing:.04em;border-bottom:3px solid #16191d;padding-bottom:6px}.paper h3{margin:16px 0 6px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;border-bottom:1px solid #16191d;padding-bottom:3px}.paper table{width:100%;border-collapse:collapse}.paper td{padding:3px 8px 3px 0;border-bottom:1px solid #d5d8dc;vertical-align:top}.paper td:first-child{font-weight:700;width:1%;white-space:nowrap;padding-right:14px}.two{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:0 22px;align-items:start}.play{break-inside:avoid;border:1px solid #c3c7cc;border-radius:4px;padding:8px;margin-top:10px}.play b{font-size:13px}.play canvas{width:100%;display:block;margin:6px 0;border:1px solid #d5d8dc}.play ol{margin:0;padding-left:16px;font-size:11px}.paper .pmap{display:block;width:100%;height:auto;max-width:600px;aspect-ratio:582/827;margin:10px auto}`;
document.head.appendChild(css);
const CTFS=()=>M.filter(x=>x.c=="Flaggen");
function diagram(c,d){
 const g_=c.getContext("2d"),COLP=["#b35c00","#b35c00","#1c5d99","#1c5d99"];g_.fillStyle="#fff";g_.fillRect(0,0,800,560);
 (d.cover||[]).forEach(q=>{g_.fillStyle="#c9ccd1";g_.fillRect(q[0]-30,q[1]-9,60,18)});
 const circ=(p,r,fill,stroke,t,tc="#fff")=>{g_.beginPath();g_.arc(p[0],p[1],r,0,7);if(fill){g_.fillStyle=fill;g_.fill()}if(stroke){g_.strokeStyle=stroke;g_.lineWidth=4;g_.stroke()}if(t){g_.fillStyle=tc;g_.font="bold 22px sans-serif";g_.textAlign="center";g_.textBaseline="middle";g_.fillText(t,p[0],p[1]+1)}};
 if(d.flag)circ(d.flag,24,null,"#16191d","⚑","#16191d");if(d.rally)circ(d.rally,40,null,"#9aa0a6");
 (d.foe||[]).forEach(p=>circ(p,17,"#b3261e",null,"✕"));
 const all_=d.s.map(s=>s.pos().slice(0,4));
 [0,1,2,3].forEach(i=>{g_.strokeStyle=COLP[i];g_.lineWidth=4;g_.setLineDash(i%2?[12,9]:[]);g_.beginPath();all_.forEach((p,k)=>k?g_.lineTo(p[i][0],p[i][1]):g_.moveTo(p[i][0],p[i][1]));g_.stroke();g_.setLineDash([]);
  circ(all_[0][i],9,"#fff",COLP[i]);circ(all_[all_.length-1][i],20,COLP[i],null,"TRPB"[i])})}
renderSheet=function(){
 const root=$("s-sheet");root.textContent="";const paper=el_("div",null,root,"paper");
 el_("h2","GSC Spickzettel · Flaggen",paper);
 const table=(parent,title,rows)=>{const w=el_("div",null,parent);el_("h3",title,w);const t=el_("table",null,w);rows.forEach(r=>{const tr=el_("tr",null,t);r.forEach(x=>el_("td",x,tr))})};
 table(paper,"Flaggen und Respawn",[["Erobern","Einer dreht die Flagge und trägt die Zeit ein, die anderen sichern"],["Danach","Weg vom Mast, in Deckung, Sektoren"],["Verteilen","Zusammenbleiben, höchstens zwei Flaggen halten"],["Respawn","Welle alle 10 oder 15 Minuten oder ab 5 im Spawn"],["Kurz vor eurer Welle","Nicht angreifen, halten"],["Nach eurer Welle","Gemeinsam angreifen"],["Mitnehmen","Uhr und Stift"]]);
 table(paper,"Ausfälle: Raum halten, nicht zurückfallen",[["4 Mann","2 + 2","Angreifen, flankieren, Flagge nehmen"],["3 Mann","2 + 1","Raum halten, nur mit klarem Vorteil weiter"],["2 Mann","Paar","Stellung halten, Hauptzugang beobachten, Gegner aufhalten"],["1 Mann","Allein","Versteckt am Platz bleiben, beobachten, melden wenn Verstärkung kommt"]]);
 const two=el_("div",null,paper,"two");
 table(two,"Führung und Rückkehr",[["Nachfolge","Rafael, Basti, Tim, Paul, dann die anderen"],["Am Spawn","Auf die Welle warten, zusammen los"],["Weg","Über die Seite, die ihr haltet"],["Ankommen","Vorher Namen rufen"]]);
 table(two,"Befehl",[["Lage","Wo ist der Gegner?"],["Auftrag","Was bis wann?"],["Durchführung","Spielzug, wer macht was"],["Versorgung","BBs, Gas, Akku, Wasser"],["Führung","Nachfolge, Zeichen"]]);
 table(two,"Feindmeldung",[["Wie viele","2 Gegner"],["Richtung","2 Uhr"],["Entfernung","30 Meter"],["Wo","Hausecke"],["Was","kommt näher"]]);
 table(two,"Handzeichen",SG.map(x=>[x[0],x[1]]));
 table(paper,"Welcher Spielzug wann?",CTFS().map(d=>[d.n,d.w]));
 el_("h3","Spielzüge (Kreis offen: Start, gefüllt: Ende. T Tim, R Rafael, P Paul, B Basti)",paper).style.breakBefore="page";
 const grid_=el_("div",null,paper,"two");const keep=n;n=4;
 CTFS().forEach(d=>{const box_=el_("div",null,grid_,"play");el_("b",d.n+" · „"+d.cmd+"“",box_);const c=el_("canvas",null,box_);c.width=800;c.height=560;diagram(c,d);const ol=el_("ol",null,box_);d.s.forEach(s=>el_("li",s.text,ol))});
 n=keep;
 el_("h3","Spielfeld",paper).style.breakBefore="page";
 const m_=el_("canvas",null,paper,"pmap");m_.width=582;m_.height=827;const x=m_.getContext("2d");vector(x);
 const im=x.getImageData(0,0,582,827),px=im.data;for(let i=0;i<px.length;i+=4){const v=Math.max(0,Math.min(255,262-(px[i]*.3+px[i+1]*.59+px[i+2]*.11)*1.15));px[i]=px[i+1]=px[i+2]=v}x.putImageData(im,0,0);if(window.drawFlags)window.drawFlags(x,true)};

// ---------- Navigation ----------
NAV["Üben"].splice(1,0,["Positionstrainer","spot"]);
const ui5=ui;
ui=function(){ui5();if(mode=="spot"){$("field").classList.add("hide")}$("s-spot").classList.toggle("hide",mode!="spot");if(mode=="spot"&&!task_)newSpot()};
cat="Flaggen";m=M.findIndex(x=>x.n=="Startlauf");t=0;ui();
})();

// ---------- Flaggenplan: feste Flaggenorte, Wege, Prioritäten ----------
(()=>{
const sec=el_("section",null,null,"hide");sec.id="s-flags";$("s-sheet").parentNode.insertBefore(sec,$("field"));
sec.innerHTML=`<div class="card"><p>Tragt die festen Flaggenorte eures Spiels ein (höchstens 5) und legt fest, was ihr mit jeder macht.</p><div class="row" id="fltools"></div><canvas id="flc" width="582" height="827" style="width:100%;max-width:480px;display:block;margin:auto;aspect-ratio:582/827" role="img" aria-label="Karte zum Setzen der Flaggen"></canvas></div><div class="card" id="fllist"></div>`;
const PRIO=["Zuerst nehmen","Danach","Halten","Auslassen"];let mode_="flag";
const get=()=>DATA.flags.plan||{f:[],s:null};
const save=v=>put("flags","plan",v);
const base=document.createElement("canvas");base.width=582;base.height=827;let ready=false;
window.drawFlags=(x,print)=>{const d=get(),mark=(p,t_,c)=>{x.beginPath();x.arc(p.x,p.y,13,0,7);x.fillStyle=c;x.fill();x.lineWidth=2;x.strokeStyle=print?"#fff":"#000";x.stroke();x.fillStyle=print?"#fff":"#000";x.font="bold 12px sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText(t_,p.x,p.y);x.textBaseline="alphabetic"};
 d.f.forEach((p,i)=>mark(p,"F"+(i+1),print?"#16191d":"#ffffff"));if(d.s)mark(d.s,"S",print?"#b3261e":"#ff5a4f")};
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)*MPP;
const mins=m_=>Math.max(1,Math.round(m_*1.3/.8/60)); // Umwege um Gebäude (x1,3), vorsichtiges Vorgehen 0,8 m/s
function render(){
 if(!ready){vector(base.getContext("2d"));ready=true}
 const x=$("flc").getContext("2d");x.drawImage(base,0,0);drawFlags(x);const d=get();
 const t_=$("fltools");t_.textContent="";
 const btn=(l,on,fn)=>{const b=el_("button",l,t_);b.setAttribute("aria-pressed",on);b.onclick=fn};
 btn("Flagge setzen",mode_=="flag",()=>{mode_="flag";render()});btn("Spawn setzen",mode_=="spawn",()=>{mode_="spawn";render()});
 btn("Letzte Flagge löschen",false,()=>save({f:d.f.slice(0,-1),s:d.s}));
 const L=$("fllist");L.textContent="";
 if(!d.f.length){el_("p","Noch keine Flagge gesetzt. Tippt auf die Karte.",L);return}
 d.f.forEach((p,i)=>{const row=el_("div",null,L,"row");el_("b","F"+(i+1)+" · "+quad(p.x,p.y),row);
  const near=d.f.map((q,k)=>[k,dist(p,q)]).filter(([k])=>k!=i).sort((a,b)=>a[1]-b[1])[0];
  el_("span",(d.s?`vom Spawn ca. ${mins(dist(d.s,p))} min`:"Spawn noch nicht gesetzt")+(near?`, nächste: F${near[0]+1} (${mins(near[1])} min)`:""),row);
  const s=el_("select",null,row);s.setAttribute("aria-label","Plan für F"+(i+1));PRIO.forEach(v=>el_("option",v,s));s.value=p.p||"Danach";
  s.onchange=()=>save({f:d.f.map((q,k)=>k==i?{x:q.x,y:q.y,p:s.value}:q),s:d.s})});
 el_("p","Zeiten sind grob geschätzt. Geht sie einmal ab, wenn ihr vor Ort seid.",L)}
$("flc").onpointerdown=e=>{const r=$("flc").getBoundingClientRect(),q={x:Math.round((e.clientX-r.left)*582/r.width),y:Math.round((e.clientY-r.top)*827/r.height)},d=get();
 if(mode_=="spawn")return save({f:d.f,s:q});
 if(d.f.length>=5)return alert_("Höchstens 5 Flaggen. Lösche zuerst eine.");save({f:[...d.f,{...q,p:"Danach"}],s:d.s})};
NAV["Spielfeld"].splice(1,0,["Flaggenplan","flags"]);
const od=onData;onData=()=>{od();if(mode=="flags")render()};
const ui6=ui;ui=function(){ui6();if(mode=="flags")$("field").classList.add("hide");$("s-flags").classList.toggle("hide",mode!="flags");if(mode=="flags")render()};
ui();
})();
