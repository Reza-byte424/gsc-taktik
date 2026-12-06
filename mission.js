// Spieltag: Briefing, Ausrüstung, Auswertung, Reaktionstrainer
(()=>{
const host=$("s-sheet").parentNode,sec=id=>{const s=el_("section",null,null,"hide");s.id="s-"+id;host.insertBefore(s,$("field"));return s};
const CORE=["Rafael","Basti","Tim","Paul"];
const css=document.createElement("style");css.textContent=`.ms label{display:block;margin:6px 0}.ms input[type=text],.ms input[type=date],.ms textarea,.ms select{width:100%}
.poster{width:100%;max-width:520px;display:block;margin:10px auto;border-radius:10px;border:1px solid var(--l)}
.gt{border-collapse:separate;border-spacing:3px;font-size:13px}.gt th{text-align:left;white-space:nowrap;font-weight:600}.gt td button{width:100%;min-width:52px;min-height:34px;padding:2px}
.gt button.ok{background:#1e5b2a;color:#d8ffd8}.gt button.no{background:#7a1f1a;color:#ffd9d5}
.tags{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}.tags button[data-v="1"]{background:#5a4a12;color:#ffe45c}.tags button[data-v="2"]{background:#8a4a10;color:#fff}.tags button[data-v="3"]{background:#8a1f1a;color:#fff}
.bar_{display:grid;grid-template-columns:150px 1fr 54px;gap:8px;align-items:center;margin:5px 0;font-size:13px}.bar_ i{display:block;height:14px;border-radius:7px;background:linear-gradient(90deg,#ffb020,#ff3b30)}
.fix{border-left:5px solid var(--e)}.fix .num{font:700 30px 'Chakra Petch',sans-serif;color:var(--e);float:right}
#acv{width:100%;max-width:800px;display:block;margin:8px auto;aspect-ratio:800/560;border-radius:10px;touch-action:manipulation}#atime{height:10px;background:var(--l);border-radius:5px}#atime i{display:block;height:10px;border-radius:5px;background:var(--a);width:100%}`;
document.head.appendChild(css);
const de=d=>String(d||"").split("-").reverse().join(".");
const nextDate=()=>{const L=Object.values(DATA.days).map(d=>d.date).filter(Boolean).sort();const now=new Date().toISOString().slice(0,10);return L.find(d=>d>=now)||"2026-12-19"};
const mapImg=new Image();mapImg.src=window.MAPDATA||"map.jpg";
const extra=()=>((DATA.gear.names||{}).list||[]).filter(Boolean);
const people=()=>CORE.concat(extra()).slice(0,10);

// ---------- Auswertungskategorien ----------
const T_=[
["komm","Kommunikation",/komm|ansage|ruf|zeichen|abspra|funk/i,"Keine oder späte Ansagen","Jede Meldung: Anzahl, Richtung, Entfernung. Nebenmann wiederholt.","10 Minuten Zurufe: einer zeigt, alle melden reihum.","Kontaktreaktion"],
["dicht","Zu dicht gestanden",/dicht|zusammen|haufen|knubbel/i,"Ein Gegner erwischt mehrere","Mindestens 5 Meter Abstand, jeder eigene Deckung.","Keil und Linie mit festen Abständen ablaufen.","Keil"],
["ruecken","Rücken oder Flanke offen",/rücken|hinten|flanke|seite|überrascht/i,"Gegner kam unbemerkt","Der Letzte in der Reihe sichert hinten. Sektoren laut ansagen.","Reaktionstrainer und Rundumsicherung.","Rundumsicherung"],
["einzel","Einzeln losgelaufen",/einzeln|allein|solo|vorgeprescht|losgerannt/i,"Niemand gab Feuerschutz","Los erst nach \"Gedeckt!\". Immer als Paar.","Buddy-Sprung dreimal draußen.","Buddy-Sprung"],
["muni","Munition leer",/muni|magazin|leer|bbs|nachlad/i,"Feuerschutz fiel aus","Kurze Stöße, \"Ich lade!\" rufen, nach jeder Runde Magazine füllen.","Wechsel auf Pistole und Nachladen in Deckung üben.","Überschlagen"],
["spawn","Respawn schlecht genutzt",/respawn|spawn|welle|tropf/i,"Einzeln zurückgekommen","Wellenzeit auf die Uhr. Gemeinsam los, vorher Namen rufen.","Ausfall und Rückkehr durchspielen.","Verteidigung in der Tiefe"],
["flagge","Flagge zu spät oder verloren",/flagge|erobert|verloren|zeit/i,"Punkte an den Gegner","Ein Mann dreht, drei sichern. Danach weg vom Mast.","Flagge nehmen und Flagge sichern ablaufen.","Flagge nehmen"],
["luecke","Verteidigung hatte Lücken",/verteid|lücke|durchgebrochen|überrannt|halten/i,"Gegner kam durch","Bei Ausfall sofort ins Dreieck drehen und ansagen.","Lücke schließen mit wechselndem Ausfall.","Lücke schließen"],
["lauf","Eigene Leute in der Schusslinie",/schusslinie|eigen|friendly|beschossen/i,"Gefahr für das eigene Team","Vor dem Bewegen rufen. Angriff höchstens im rechten Winkel.","Kreuzfeuer langsam mit Zeigen der Schusslinien.","Kreuzfeuer"],
["gear","Ausrüstung ausgefallen",/defekt|kaputt|akku|gas|klemm|brille|beschlag|kalt/i,"Einer war nicht einsatzfähig","Vorabend: Funktionstest. GBB-Magazine warm tragen, Ersatzakku dabei.","Ausrüstungsliste vor jedem Spieltag abhaken.",null]];
const TK=Object.fromEntries(T_.map(t=>[t[0],t]));
function score(r){const s={};T_.forEach(([k,,rx])=>{let v=+((r.tags||{})[k]||0);if(!v&&rx.test((r.bad||"")))v=1;if(v)s[k]=v});return s}
const reports=()=>{const L=Object.values(DATA.rep).slice();Object.values(DATA.aar).forEach(a=>{const v=a.v||[];L.push({date:v[0],good:v[1],bad:v[2],tags:{},at:a.at})});return L.sort((a,b)=>(b.at||0)-(a.at||0))};
const focus=()=>{const r=reports()[0];return r?Object.entries(score(r)).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>TK[x[0]]):[]};
const open_=n_=>{mode="learn";cat="Alle";m=Math.max(0,M.findIndex(x=>x.n==n_));t=0;playing=true;ui();scrollTo({top:0,behavior:"smooth"})};

function wrapText(x,s,px,py,w,lh,max=6){let line="",lines=0;String(s||"").split(/\s+/).forEach(word=>{const tryL=line?line+" "+word:word;if(x.measureText(tryL).width>w&&line){if(lines<max){x.fillText(line,px,py+lines*lh);lines++}line=word}else line=tryL});if(line&&lines<max){x.fillText(line,px,py+lines*lh);lines++}return lines*lh}
function mapWithPins(x,px,py,w,pins,link){const h=w*827/582,k=w/582;if(mapImg.complete&&mapImg.naturalWidth)x.drawImage(mapImg,px,py,w,h);else{x.fillStyle="#18241c";x.fillRect(px,py,w,h)}
 const q=pins.map(p=>[px+p.x*k,py+p.y*k]);
 if(link&&q.length>1){x.beginPath();q.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.setLineDash([14,10]);x.lineWidth=6;x.strokeStyle="#c6f24e";x.stroke();x.setLineDash([])}
 q.forEach((p,i)=>{x.beginPath();x.arc(p[0],p[1],19,0,7);x.fillStyle=pins[i].c||"#c6f24e";x.fill();x.lineWidth=3;x.strokeStyle="#000";x.stroke();x.fillStyle="#000";x.font="bold 22px sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText(pins[i].l!=null?pins[i].l:i+1,p[0],p[1]+1)});x.textAlign="left";x.textBaseline="alphabetic";return h}

// ---------- Briefing ----------
const bs=sec("brief");bs.classList.add("ms");
let B=null,bPick=0;
const blank=d=>({date:d,goal:"Zwei Flaggen nehmen und halten.",meet:"",ph:[{play:"Startlauf",note:"Erste Flagge sichern"},{play:"Flagge nehmen",note:""},{play:"Verteidigung in der Tiefe",note:""}]});
function renderBrief(){
 if(!B){const d=nextDate();B=JSON.parse(JSON.stringify(DATA.brief[d]||blank(d)))}
 bs.textContent="";const c=el_("div",null,bs,"card");el_("h3","Spieltag-Briefing bauen",c);
 const field=(l,key,type="text")=>{const lb=el_("label",l,c),i=el_("input",null,lb);i.type=type;i.value=B[key]||"";i.onchange=()=>{if(key=="date"){B=JSON.parse(JSON.stringify(DATA.brief[i.value]||{...blank(i.value),goal:B.goal}));renderBrief()}else B[key]=i.value}};
 field("Datum","date","date");field("Auftrag in einem Satz","goal");field("Treffpunkt und Uhrzeit","meet");
 el_("div","Phasen: Spielzug wählen, dann Ort auf der Karte antippen",c,"k");
 B.ph.forEach((p,i)=>{const r=el_("div",null,c,"card");const head=el_("div",null,r,"row");const b=el_("button",`Phase ${i+1}${p.x!=null?" ✓ Ort gesetzt":" · Ort fehlt"}`,head);b.setAttribute("aria-pressed",bPick==i);b.onclick=()=>{bPick=i;renderBrief()};
  if(B.ph.length>1)el_("button","Entfernen",head).onclick=()=>{B.ph.splice(i,1);bPick=0;renderBrief()};
  const s=el_("select",null,r);s.setAttribute("aria-label","Spielzug Phase "+(i+1));M.forEach(d=>{const o=el_("option",d.c+": "+d.n,s);o.value=d.n});s.value=p.play;s.onchange=()=>p.play=s.value;
  const t_=el_("input",null,r);t_.type="text";t_.placeholder="Kurze Notiz, z. B. Paul und Basti über links";t_.value=p.note||"";t_.onchange=()=>p.note=t_.value});
 if(B.ph.length<4)el_("button","+ Phase",c).onclick=()=>{B.ph.push({play:"Flagge sichern",note:""});bPick=B.ph.length-1;renderBrief()};
 const mc_=el_("canvas",null,c,"poster");mc_.width=582;mc_.height=827;mc_.setAttribute("aria-label","Karte: Ort der gewählten Phase antippen");
 const draw_=()=>mapWithPins(mc_.getContext("2d"),0,0,582,B.ph.map((p,i)=>({...p,l:i+1})).filter(p=>p.x!=null),true);
 mapImg.complete?draw_():mapImg.addEventListener("load",draw_,{once:true});
 mc_.onclick=e=>{const r=mc_.getBoundingClientRect();Object.assign(B.ph[bPick],{x:Math.round((e.clientX-r.left)*582/r.width),y:Math.round((e.clientY-r.top)*827/r.height)});if(bPick<B.ph.length-1)bPick++;const y=scrollY;renderBrief();scrollTo(0,y)};
 const row=el_("div",null,c,"row"),out=el_("div",null,bs);
 el_("button","Speichern für das Team",row).onclick=async()=>{if(await put("brief",B.date,B))alert_("Briefing gespeichert.")};
 el_("button","Briefing-Bild erzeugen",row).onclick=()=>{poster(out);out.scrollIntoView({behavior:"smooth"})}}
function poster(out){
 const W=1080,c=document.createElement("canvas"),x=c.getContext("2d");c.width=W;c.height=4200;
 x.fillStyle="#0c130f";x.fillRect(0,0,W,4200);let y=0;
 const head=s=>{y+=56;x.fillStyle="#c6f24e";x.fillRect(40,y-30,10,36);x.fillStyle="#fff";x.font="bold 36px 'Chakra Petch',sans-serif";x.fillText(s.toUpperCase(),64,y);y+=26};
 x.fillStyle="#18241c";x.fillRect(0,0,W,230);x.fillStyle="#c6f24e";x.fillRect(0,224,W,6);
 x.fillStyle="#9fb0a4";x.font="bold 30px 'Chakra Petch',sans-serif";x.fillText("GSC · EINSATZBRIEFING",40,62);
 x.fillStyle="#fff";x.font="bold 88px 'Chakra Petch',sans-serif";x.fillText(de(B.date),40,158);
 x.fillStyle="#c6f24e";x.font="26px sans-serif";x.fillText((B.meet||"Treffpunkt: ______")+"",40,202);y=230;
 head("Auftrag");x.fillStyle="#fff";x.font="bold 40px sans-serif";y+=30+wrapText(x,B.goal,40,y+30,W-80,50,3);
 head("Plan auf der Karte");const pins=B.ph.map((p,i)=>({...p,l:i+1})).filter(p=>p.x!=null);y+=mapWithPins(x,190,y,700,pins,true);
 const keep=n;n=4;
 head("Phasen");
 B.ph.forEach((p,i)=>{const d=M.find(q=>q.n==p.play);if(!d)return;x.fillStyle="#16211a";x.fillRect(40,y,W-80,330);
  const t_=document.createElement("canvas");t_.width=800;t_.height=560;tacmap(t_.getContext("2d"),d,{tt:9},{card:true});x.drawImage(t_,56,y+16,426,298);
  x.fillStyle="#c6f24e";x.font="bold 30px 'Chakra Petch',sans-serif";x.fillText("PHASE "+(i+1),510,y+52);
  x.fillStyle="#fff";x.font="bold 36px 'Chakra Petch',sans-serif";let h=wrapText(x,d.n.toUpperCase(),510,y+98,520,42,2);
  x.fillStyle="#ffd23f";x.font="bold 28px sans-serif";h+=wrapText(x,"„"+d.cmd+"“",510,y+98+h+8,520,34,2);
  x.fillStyle="#d5ded7";x.font="25px sans-serif";h+=wrapText(x,p.note||d.w,510,y+116+h+8,520,32,3);y+=346});
 n=keep;
 head("Führung");const rank=people();CORE.forEach((nm,i)=>{const bx=40+i*255;x.fillStyle=i?"#16211a":"#c6f24e";x.fillRect(bx,y,235,110);x.fillStyle=i?"#fff":"#000";x.font="bold 46px 'Chakra Petch',sans-serif";x.fillText(i+1,bx+16,y+52);x.font="bold 32px 'Chakra Petch',sans-serif";x.fillText(nm.toUpperCase(),bx+16,y+94)});y+=126;
 if(rank.length>4){x.fillStyle="#d5ded7";x.font="26px sans-serif";y+=wrapText(x,"Danach: "+rank.slice(4).join(", "),40,y+24,W-80,34,2)+10}
 const day=Object.entries(DATA.days).find(([,d])=>d.date==B.date);
 if(day){const yes=people().filter(p=>(DATA.rsvp[day[0]+"_"+p]||{}).a=="Dabei");x.fillStyle="#d5ded7";x.font="26px sans-serif";y+=wrapText(x,"Zugesagt: "+(yes.join(", ")||"noch niemand"),40,y+30,W-80,34,3)+10}
 const f=focus();head("Daran arbeiten wir");
 if(!f.length){x.fillStyle="#9fb0a4";x.font="26px sans-serif";x.fillText("Noch keine Auswertung vorhanden.",40,y+28);y+=44}
 f.forEach(t_=>{x.fillStyle="#3a1b17";x.fillRect(40,y,W-80,120);x.fillStyle="#ff8a80";x.font="bold 30px 'Chakra Petch',sans-serif";x.fillText(t_[1].toUpperCase(),60,y+42);x.fillStyle="#fff";x.font="25px sans-serif";wrapText(x,t_[4],60,y+78,W-130,30,2);y+=132});
 head("Mitnehmen");x.fillStyle="#d5ded7";x.font="27px sans-serif";y+=wrapText(x,"Augen- und Mundschutz, geladene Akkus, Gas, BBs, volle Magazine, Wasser, warme Schichten, Uhr und Stift für die Flaggenzeit.",40,y+30,W-80,38,4)+30;
 const miss=missing(B.date);if(miss.length){x.fillStyle="#ff8a80";y+=wrapText(x,"Noch offen: "+miss.join(" · "),40,y+24,W-80,36,6)+20}
 y+=40;const fin=document.createElement("canvas");fin.width=W;fin.height=Math.min(y,4200);fin.getContext("2d").drawImage(c,0,0);
 out.textContent="";el_("p","Bild lange drücken oder rechts klicken zum Speichern, dann in die Gruppe schicken oder ausdrucken.",out);
 const im=el_("img",null,out,"poster");im.alt="Briefing "+de(B.date);im.src=fin.toDataURL("image/jpeg",.9)}

// ---------- Ausrüstung ----------
const gs=sec("gear");gs.classList.add("ms");
const ITEMS=["Augen- und Mundschutz","Primärwaffe getestet","Magazine gefüllt","Akku geladen","Backup und Gas","BBs","Warme Kleidung, Handschuhe","Wasser und Essen"];
const TEAM=["Uhr und Stift für Flaggenzeit","Erste-Hilfe-Set","Ersatzbrille","Werkzeug und Ersatzakku","Reserve-BBs und Gas","Granaten (Gas und Feder)"];
let gDate=null;
const gv=(d,p)=>((DATA.gear[d+"_"+p]||{}).s)||{},gt=d=>((DATA.gear[d+"_team"]||{}).who)||{};
function missing(d){const out=[];people().forEach(p=>{const bad=ITEMS.filter((_,i)=>gv(d,p)["i"+i]=="no");if(bad.length)out.push(p+": "+bad.join(", "))});TEAM.forEach((t_,i)=>{if(!gt(d)["t"+i])out.push(t_+" (niemand)")});return out}
function renderGear(){
 gDate=gDate||nextDate();gs.textContent="";const c=el_("div",null,gs,"card");el_("h3","Ausrüstung für den "+de(gDate),c);
 const dl=el_("label","Spieltag",c),di=el_("input",null,dl);di.type="date";di.value=gDate;di.onchange=()=>{gDate=di.value;renderGear()};
 const P_=people(),bars=el_("div",null,c);
 P_.forEach(p=>{const v=gv(gDate,p),ok=ITEMS.filter((_,i)=>v["i"+i]=="ok").length,r=el_("div",null,bars,"bar_");el_("b",p,r);const w=el_("span",null,r),b=el_("i",null,w);b.style.width=ok/ITEMS.length*100+"%";b.style.background=ok==ITEMS.length?"#4cc45f":"#ffb020";el_("span",ok+"/"+ITEMS.length,r)});
 el_("p","Antippen: offen → dabei → fehlt",c,"st");
 const sc=el_("div",null,c);sc.style.overflowX="auto";const tb=el_("table",null,sc,"gt"),h=el_("tr",null,tb);el_("th","",h);P_.forEach(p=>el_("th",p,h));
 ITEMS.forEach((it,i)=>{const tr=el_("tr",null,tb);el_("th",it,tr);P_.forEach(p=>{const v=gv(gDate,p)["i"+i]||"",b=el_("button",v=="ok"?"✓":v=="no"?"✕":"–",el_("td",null,tr),v);b.setAttribute("aria-label",p+": "+it);
  b.onclick=()=>put("gear",gDate+"_"+p,{s:{...gv(gDate,p),["i"+i]:v==""?"ok":v=="ok"?"no":""}})})});
 const tc=el_("div",null,gs,"card");el_("h3","Wer bringt was fürs Team?",tc);
 TEAM.forEach((t_,i)=>{const lb=el_("label",t_,tc),s=el_("select",null,lb);["",...P_].forEach(p=>{const o=el_("option",p||"niemand",s);o.value=p});s.value=gt(gDate)["t"+i]||"";s.onchange=()=>put("gear",gDate+"_team",{who:{...gt(gDate),["t"+i]:s.value}})});
 const nc=el_("div",null,gs,"card");el_("h3","Weitere Spieler (bis zu 6)",nc);
 const ta=el_("input",null,nc);ta.type="text";ta.placeholder="Namen mit Komma trennen";ta.value=extra().join(", ");
 el_("button","Namen speichern",nc).onclick=()=>put("gear","names",{list:ta.value.split(",").map(s=>s.trim().slice(0,20)).filter(s=>s&&!CORE.includes(s)&&s!="team").slice(0,6)})}

// ---------- Auswertung ----------
let R0={date:null,res:"",tags:{},pins:[],good:"",bad:""},pinK=null;
function renderRep(){
 const root=$("debrief");root.textContent="";root.classList.add("ms");R0.date=R0.date||new Date().toISOString().slice(0,10);
 const c=el_("div",null,root,"card");el_("h3","Spieltag auswerten",c);
 const dl=el_("label","Datum",c),di=el_("input",null,dl);di.type="date";di.value=R0.date;di.onchange=()=>R0.date=di.value;
 const rr=el_("div",null,c,"row");["Gewonnen","Ausgeglichen","Verloren"].forEach(v=>{const b=el_("button",v,rr);b.setAttribute("aria-pressed",R0.res==v);b.onclick=()=>{R0.res=v;keep_()}});
 el_("div","Was lief falsch? Mehrfach antippen = schwerer",c,"k");const tg=el_("div",null,c,"tags");
 T_.forEach(([k,l])=>{const v=R0.tags[k]||0,b=el_("button",l+(v?" "+"●".repeat(v):""),tg);b.dataset.v=v;b.onclick=()=>{const nv=(v+1)%4;nv?R0.tags[k]=nv:delete R0.tags[k];pinK=nv?k:null;keep_()}});
 const ch=Object.keys(R0.tags);
 if(ch.length){el_("p","Optional: Fehler wählen und auf der Karte antippen, wo er passiert ist.",c,"st");const pr=el_("div",null,c,"row");ch.forEach(k=>{const b=el_("button",TK[k][1],pr);b.setAttribute("aria-pressed",pinK==k);b.onclick=()=>{pinK=k;keep_()}});
  const mc_=el_("canvas",null,c,"poster");mc_.width=582;mc_.height=827;pinMap(mc_,R0.pins);
  mc_.onclick=e=>{if(!pinK||!R0.tags[pinK])return alert_("Erst oben einen Fehler wählen.");const r=mc_.getBoundingClientRect();R0.pins.push({k:pinK,x:Math.round((e.clientX-r.left)*582/r.width),y:Math.round((e.clientY-r.top)*827/r.height)});keep_()};
  if(R0.pins.length)el_("button","Letzte Markierung löschen",c).onclick=()=>{R0.pins.pop();keep_()}}
 [["Was lief gut?","good"],["Was lief schlecht? (Freitext wird mit ausgewertet)","bad"]].forEach(([l,k])=>{const lb=el_("label",l,c),t_=el_("textarea",null,lb);t_.rows=2;t_.value=R0[k];t_.oninput=()=>R0[k]=t_.value});
 el_("button","Auswerten und speichern",c).onclick=async()=>{if(!Object.keys(score(R0)).length&&!R0.good)return alert_("Bitte mindestens einen Punkt wählen.");
  if(await put("rep",uid(),{...R0,at:Date.now()})){R0={date:null,res:"",tags:{},pins:[],good:"",bad:""};pinK=null;renderRep();alert_("Gespeichert. Der Fokus steht jetzt im nächsten Briefing.")}};
 analysis(root)}
const keep_=()=>{const y=scrollY;renderRep();scrollTo(0,y)};
function pinMap(cv_,pins){const go=()=>mapWithPins(cv_.getContext("2d"),0,0,582,(pins||[]).map(p=>({x:p.x,y:p.y,l:Object.keys(TK).indexOf(p.k)+1,c:"#ff6a55"})),false);mapImg.complete?go():mapImg.addEventListener("load",go,{once:true})}
function analysis(root){
 const L=reports();if(!L.length){el_("p","Noch keine Auswertung. Nach dem ersten Spieltag erscheinen hier Schwerpunkte, Karte und Trainingsplan.",root);return}
 const r=L[0],s=Object.entries(score(r)).sort((a,b)=>b[1]-a[1]),prev=L[1]?score(L[1]):null;
 const c=el_("div",null,root,"card");el_("h3","Auswertung "+de(r.date)+(r.res?" · "+r.res:""),c);
 s.forEach(([k,v])=>{const row=el_("div",null,c,"bar_");el_("b",TK[k][1],row);const w=el_("span",null,row);el_("i",null,w).style.width=v/3*100+"%";el_("span",prev?(prev[k]==null?"neu":v>prev[k]?"▲":v<prev[k]?"▼":"gleich"):"",row)});
 if(prev){const gone_=Object.keys(prev).filter(k=>!score(r)[k]);if(gone_.length)el_("p","Behoben seit letztem Mal: "+gone_.map(k=>TK[k][1]).join(", "),c)}
 if(r.good)el_("p","Gut: "+r.good,c);
 if((r.pins||[]).length){el_("div","Wo es passiert ist (Nummer = Reihenfolge der Fehlerliste)",c,"k");const mc_=el_("canvas",null,c,"poster");mc_.width=582;mc_.height=827;pinMap(mc_,r.pins);el_("p",[...new Set(r.pins.map(p=>p.k))].map(k=>(Object.keys(TK).indexOf(k)+1)+" "+TK[k][1]).join(" · "),c,"st")}
 s.slice(0,3).forEach(([k],i)=>{const t_=TK[k],f=el_("div",null,root,"card fix");el_("span",i+1,f,"num");el_("h3",t_[1],f);el_("p","Folge: "+t_[3],f);el_("p","So besser: "+t_[4],f);el_("p","Training: "+t_[5],f);
  const d=t_[6]&&M.find(q=>q.n==t_[6]);if(d){const cv_=el_("canvas",null,f,"poster");cv_.width=800;cv_.height=560;const kn=n;n=4;tacmap(cv_.getContext("2d"),d,{tt:9},{card:true});n=kn;el_("button","Spielzug ansehen: "+d.n,f).onclick=()=>open_(d.n)}});
 const sum={};L.forEach(q=>Object.entries(score(q)).forEach(([k,v])=>sum[k]=(sum[k]||0)+v));
 if(L.length>1){const a=el_("div",null,root,"card");el_("h3",`Dauerbaustellen aus ${L.length} Spieltagen`,a);const max=Math.max(1,...Object.values(sum));Object.entries(sum).sort((a_,b)=>b[1]-a_[1]).slice(0,5).forEach(([k,v])=>{const row=el_("div",null,a,"bar_");el_("b",TK[k][1],row);el_("i",null,el_("span",null,row)).style.width=v/max*100+"%";el_("span",v,row)})}
 const del=el_("div",null,root,"card");el_("h3","Gespeicherte Auswertungen",del);Object.entries(DATA.rep).sort((a,b)=>(b[1].at||0)-(a[1].at||0)).forEach(([id,q])=>{const row=el_("div",null,del,"row");el_("span",de(q.date)+" "+(q.res||""),row);sure("Löschen",row,()=>put("rep",id,null))})}
debrief=renderRep;

// ---------- Reaktionstrainer ----------
const as=sec("alarm");as.innerHTML=`<div class="card"><div class="row"><label>Tempo <select id="alv"><option value="7">Ruhig (7 s)</option><option value="4.5" selected>Zügig (4,5 s)</option><option value="2.8">Hart (2,8 s)</option></select></label><button id="ago">▶ Start: 10 Lagen</button></div>
<h3 id="aq" style="text-transform:none">Ihr haltet die Flagge. Gegner kommen aus zufälliger Richtung.</h3><div id="atime"><i></i></div><canvas id="acv" width="800" height="560" role="img" aria-label="Lagebild, Spieler antippen"></canvas><div class="row" id="aopts"></div><p id="afb" aria-live="polite"></p><p id="astat" class="st"></p></div>`;
const ag=$("acv").getContext("2d"),CX=400,CY=285;
const DIRS=["Nord","Nordost","Ost","Südost","Süd","Südwest","West","Nordwest"];
const diff=(a,b)=>Math.abs(((a-b+540)%360)-180);
const pt=(a,r)=>[CX+r*Math.sin(a*Math.PI/180),CY-r*Math.cos(a*Math.PI/180)];
let Q=null,round=0,pts=0,times=[],timer=null;
let best=0;try{best=+localStorage.getItem("gsc-alarm")||0}catch(e){}
function unit_(a){const names=["Rafael","Basti","Tim","Paul"],hd=[-45,45,135,-135];return{name:names[a],h:hd[a],p:pt(hd[a],80)}}
function make(){
 const type=["one","one","two","gap","rest"][Math.random()*5|0];let U=[0,1,2,3].map(unit_);
 const rnd=()=>{let a;do a=Math.random()*360|0;while(U.some(u=>Math.abs(diff(a,u.h)-45)<14));return a};
 const nearest_=a=>U.reduce((b,u)=>diff(a,u.h)<diff(a,b.h)?u:b).name;
 const dirName=a=>DIRS[Math.round(a/45)%8];
 if(type=="one"){const a=rnd();return{type,U,foes:[a],q:`Kontakt aus ${dirName(a)}! Wer wirkt? Figur antippen.`,want:[nearest_(a)],why:"Wessen Sektor es ist, der wirkt. Die anderen halten."}}
 if(type=="two"){const a=rnd();let b;do b=rnd();while(nearest_(b)==nearest_(a));return{type,U,foes:[a,b],q:`Zwei Richtungen: ${dirName(a)} und ${dirName(b)}. Beide Zuständigen antippen.`,want:[nearest_(a),nearest_(b)],why:"Jeder nimmt seinen Gegner. Die zwei anderen halten ihre Seiten."}}
 if(type=="gap"){const i=Math.random()*4|0,out=U[i];U=U.filter((_,k)=>k!=i);const wrong=[out.h+90,out.h+180,out.h-90].map(h=>dirName((h+360)%360));
  return{type,U,out,foes:[],q:`${out.name} ist getroffen. Welche Richtung ist jetzt offen?`,opts:[dirName((out.h+360)%360),...wrong.slice(0,2)].sort(()=>Math.random()-.5),want:dirName((out.h+360)%360),why:"Jetzt ins Dreieck drehen und die Lücke ansagen."}}
 const a=rnd(),far=Math.random()<.5;return{type,U,foes:[a],far,mark:nearest_(a),q:`${nearest_(a)} hat Kontakt aus ${dirName(a)}${far?", weit entfernt":""}. Was machst du als Nachbar?`,opts:["Meinen Sektor halten","Auch dorthin drehen","Zurück zum Spawn"],want:"Meinen Sektor halten",why:"Der Kontakt kann eine Ablenkung sein. Drehen erst auf Befehl von Rafael."}}
function paint(done){
 const x=ag;x.fillStyle="#101913";x.fillRect(0,0,800,560);x.strokeStyle="#ffffff18";x.lineWidth=1;[90,170,250].forEach(r=>{x.beginPath();x.arc(CX,CY,r,0,7);x.stroke()});
 x.fillStyle="#9fb0a4";x.font="bold 20px 'Chakra Petch',sans-serif";x.textAlign="center";x.textBaseline="middle";[["N",0],["O",90],["S",180],["W",270]].forEach(([l,a])=>x.fillText(l,...pt(a,265)));
 x.strokeStyle="#fff";x.lineWidth=4;x.beginPath();x.moveTo(CX-8,CY+22);x.lineTo(CX-8,CY-22);x.stroke();x.fillStyle="#2d6bff";x.fillRect(CX-6,CY-22,30,18);
 if(!Q)return;
 Q.U.forEach(u=>{const col_=u.name=="Rafael"||u.name=="Tim"?"#ffb020":"#35d0ff",a=(u.h-90)*Math.PI/180;x.beginPath();x.moveTo(...u.p);x.arc(u.p[0],u.p[1],150,a-.78,a+.78);x.closePath();x.fillStyle=col_+"22";x.fill();
  face(x,u.p[0],u.p[1],28,done&&[].concat(Q.want).includes(u.name)?"#7dff6b":Q.sel&&Q.sel.includes(u.name)?"#fff":col_);x.fillStyle="#fff";x.font="bold 15px 'Chakra Petch',sans-serif";x.fillText(u.name.toUpperCase()+(Q.mark==u.name?" !":""),u.p[0],u.p[1]+42)});
 if(Q.out){x.globalAlpha=.4;face(x,Q.out.p[0],Q.out.p[1],24,"#ff3b30");x.globalAlpha=1;x.fillStyle="#ff8a80";x.font="bold 14px sans-serif";x.fillText(Q.out.name+" raus",Q.out.p[0],Q.out.p[1]+36)}
 const age=(performance.now()-Q.start)/1000;
 Q.foes.forEach(a=>{const p=pt(a,Q.far?245:230-Math.min(30,age*8));x.beginPath();x.arc(p[0],p[1],26+5*Math.sin(age*9),0,7);x.strokeStyle="#ff3b30";x.lineWidth=3;x.stroke();face(x,p[0],p[1],20,"#ff3b30",{foe:true})})}
function next(){
 clearInterval(timer);
 if(round>=10){Q=null;paint();const avg=times.length?(times.reduce((a,b)=>a+b,0)/times.length).toFixed(1):"-";if(pts>best){best=pts;try{localStorage.setItem("gsc-alarm",best)}catch(e){}}
  $("aq").textContent=`Fertig: ${pts} von 10 richtig, Ø ${String(avg).replace(".",",")} s`;$("aopts").textContent="";$("afb").textContent="";$("astat").textContent="Bestwert auf diesem Gerät: "+best+" von 10";return}
 round++;Q=make();Q.start=performance.now();Q.sel=[];const limit=+$("alv").value;
 $("aq").textContent=Q.q;$("afb").textContent="";$("astat").textContent=`Lage ${round} von 10 · ${pts} richtig`;
 const o=$("aopts");o.textContent="";(Q.opts||[]).forEach(v=>el_("button",v,o).onclick=()=>finish(v==Q.want));
 timer=setInterval(()=>{if(mode!="alarm"){clearInterval(timer);return}const left=1-(performance.now()-Q.start)/1000/limit;$("atime").firstChild.style.width=Math.max(0,left)*100+"%";paint();if(left<=0)finish(false,true)},60)}
function finish(ok,late){
 if(!Q||Q.done)return;Q.done=true;clearInterval(timer);if(ok){pts++;times.push((performance.now()-Q.start)/1000)}paint(true);
 $("afb").textContent=(ok?"Richtig. ":late?"Zu langsam. ":"Falsch. ")+"Lösung: "+[].concat(Q.want).join(" und ")+". "+Q.why;
 const o=$("aopts");o.textContent="";el_("button",round>=10?"Ergebnis":"Nächste Lage",o).onclick=next}
$("acv").addEventListener("pointerdown",e=>{if(!Q||Q.done||Q.opts)return;const r=$("acv").getBoundingClientRect(),p=[(e.clientX-r.left)*800/r.width,(e.clientY-r.top)*560/r.height];
 const u=Q.U.find(u_=>Math.hypot(u_.p[0]-p[0],u_.p[1]-p[1])<42);if(!u||Q.sel.includes(u.name))return;Q.sel.push(u.name);
 if(!Q.want.includes(u.name))finish(false);else if(Q.sel.length==Q.want.length)finish(true);else paint()});
$("ago").onclick=()=>{round=0;pts=0;times=[];next()};

// ---------- Navigation ----------
NAV["Team"]=NAV["Team"].filter(x=>x[1]!="debrief"&&x[1]!="days");
NAV["Spieltag"]=[["Termine","days"],["Briefing","brief"],["Ausrüstung","gear"],["Auswertung","debrief"]];
NAV["Üben"].unshift(["Reaktion","alarm"]);
const NEW=["brief","gear","alarm"];
const ui9=ui;ui=function(){ui9();if(NEW.includes(mode))$("field").classList.add("hide");NEW.forEach(x=>$("s-"+x).classList.toggle("hide",mode!=x));
 if(mode=="brief")renderBrief();if(mode=="gear")renderGear();if(mode=="debrief")renderRep();if(mode=="alarm")paint()};
const od=onData;onData=()=>{od();if(mode=="gear"&&!(document.activeElement&&gs.contains(document.activeElement)&&document.activeElement.type=="text")){const y=scrollY;renderGear();scrollTo(0,y)}};
NAV["Spielfeld"]=NAV["Spielfeld"].filter(x=>!["map3d","grid","info_"].includes(x[1]));
ui();
})();

(()=>{const h=()=>document.querySelectorAll("#s-map button").forEach(b=>{if(["Originalkarte","Gebäude-Info"].includes(b.textContent.trim()))b.style.display="none"});h();document.addEventListener("click",()=>setTimeout(h,0))})();
