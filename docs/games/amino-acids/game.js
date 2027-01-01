{
const $=i=>document.getElementById(i),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const LS={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const SITE='ilce-game-v1',KEY='amino-acids-v1',LIMIT=600000,GAME='amino'; // SITE: language, palette and dark mode are shared with the other games

// id (the three letter code): [one letter code, English, German, Turkish, other accepted names]
const AA={
gly:['G','Glycine','Glycin','Glisin'],ala:['A','Alanine','Alanin','Alanin'],val:['V','Valine','Valin','Valin'],
leu:['L','Leucine','Leucin','Lösin','leusin'],ile:['I','Isoleucine','Isoleucin','İzolösin','izoleusin','isolösin'],
met:['M','Methionine','Methionin','Metiyonin','metionin'],pro:['P','Proline','Prolin','Prolin'],
phe:['F','Phenylalanine','Phenylalanin','Fenilalanin'],tyr:['Y','Tyrosine','Tyrosin','Tirozin','tirosin'],trp:['W','Tryptophan','Tryptophan','Triptofan','tryptophane'],
ser:['S','Serine','Serin','Serin'],thr:['T','Threonine','Threonin','Treonin'],cys:['C','Cysteine','Cystein','Sistein','zystein'],
asn:['N','Asparagine','Asparagin','Asparajin'],gln:['Q','Glutamine','Glutamin','Glutamin'],
asp:['D','Aspartic acid','Asparaginsäure','Aspartik asit','aspartate','aspartat','aspartic','aspartik','asparaginsaeure','aspartinsäure'],
glu:['E','Glutamic acid','Glutaminsäure','Glutamik asit','glutamate','glutamat','glutamic','glutamik','glutaminsaeure'],
lys:['K','Lysine','Lysin','Lizin','lisin'],arg:['R','Arginine','Arginin','Arjinin'],his:['H','Histidine','Histidin','Histidin']};
const IDS=Object.keys(AA),AT={en:1,de:2,tr:3};

const TX={
en:{h:'Name the 20 amino acids',ph:'Name an amino acid',go:'Enter',hint:'Hint: first letter',end:'Finish',again:'New game',home:'All games',lang:'Language',dark:'Dark mode',
 hello:'Every molecule here is an amino acid. The grey part is the same in all of them, except for the ring in one. The 10 minutes start with your first answer or hint.',going:'The clock is still running.',
 yes:'Right! ',dup:n=>`You already have ${n}.`,near:q=>`“${q}” is very close. Check the spelling.`,not:q=>`“${q}” is not one of the 20.`,letter:'Hint: ',starts:l=>`the marked molecule starts with ${l}.`,unk:'Unnamed molecule',withL:l=>`Starts with ${l}`,
 sure:'Finish this game?',sureP:'You will see every name you missed, and you cannot go back to this game.',keep:'Keep playing',full:'All 20!',up:'Time is up',over:'Game over',
 res:(k,t,h)=>`You named ${k} of 20 in ${t}, with ${h===1?'1 hint':h+' hints'}.`,share:(k,t,h)=>`Amino acids: ${k} of 20 in ${t}, with ${h===1?'1 hint':h+' hints'}. How many can you name?`,see:'See the molecules',board:'Highscores',nm:'Your name',saveIt:'Save',saved:n=>`Saved. Your rank: ${n}`,heldS:'Saved. Your score will show in the list after it has been checked.',failS:'Could not save. Try again in a moment.',failB:'Could not reach the highscores.',none:'No scores yet. Be the first.',noH:'no hints',anon:'Finished games are added to the statistics without a name.',order:'Most names first, then the fastest.',close:'Close',copy:'Copy result',copied:'Copied',nocopy:'Copying was blocked',after:'Names you missed are in red.'},
de:{h:'Nenne die 20 Aminosäuren',ph:'Name einer Aminosäure',go:'Eingeben',hint:'Tipp',hintT:'Zeigt den Anfangsbuchstaben',end:'Beenden',again:'Neues Spiel',home:'Alle Spiele',lang:'Sprache',dark:'Dunkler Modus',
 hello:'Jedes Molekül hier ist eine Aminosäure. Der graue Teil ist bei allen gleich, bis auf den Ring bei einer. Ein Tipp zeigt einen Anfangsbuchstaben. Die 10 Minuten laufen ab der ersten Antwort oder dem ersten Tipp.',going:'Die Zeit läuft weiter.',
 yes:'Richtig! ',dup:n=>`${n} hast du schon.`,near:q=>`„${q}“ ist fast richtig. Prüf die Schreibweise.`,not:q=>`„${q}“ gehört nicht zu den 20.`,letter:'Tipp: ',starts:l=>`Das markierte Molekül beginnt mit ${l}.`,unk:'Unbenanntes Molekül',withL:l=>`Beginnt mit ${l}`,
 sure:'Spiel beenden?',sureP:'Alle fehlenden Namen werden gezeigt, und du kannst nicht zu diesem Spiel zurück.',keep:'Weiterspielen',full:'Alle 20!',up:'Die Zeit ist um',over:'Spiel vorbei',
 res:(k,t,h)=>`Du hast ${k} von 20 in ${t} genannt, mit ${h===1?'1 Tipp':h+' Tipps'}.`,share:(k,t,h)=>`Aminosäuren: ${k} von 20 in ${t}, mit ${h===1?'1 Tipp':h+' Tipps'}. Wie viele kennst du?`,see:'Moleküle ansehen',board:'Bestenliste',nm:'Dein Name',saveIt:'Speichern',saved:n=>`Gespeichert. Dein Platz: ${n}`,heldS:'Gespeichert. Dein Ergebnis erscheint nach einer Prüfung in der Liste.',failS:'Speichern hat nicht geklappt. Versuch es gleich noch einmal.',failB:'Die Bestenliste ist gerade nicht erreichbar.',none:'Noch keine Ergebnisse. Sei die erste Person.',noH:'ohne Tipp',anon:'Beendete Spiele zählen ohne Namen in der Statistik.',order:'Die meisten Namen zuerst, dann die schnellste Zeit.',close:'Schließen',copy:'Ergebnis kopieren',copied:'Kopiert',nocopy:'Kopieren nicht möglich',after:'Fehlende Namen sind rot.'},
tr:{h:'20 amino asidi say',ph:'Bir amino asit yaz',go:'Gir',hint:'İpucu: ilk harf',end:'Bitir',again:'Yeni oyun',home:'Tüm oyunlar',lang:'Dil',dark:'Koyu mod',
 hello:'Buradaki her molekül bir amino asit. Gri kısım, birindeki halka dışında, hepsinde aynı. 10 dakika ilk cevabın ya da ipucunla başlar.',going:'Süre işlemeye devam ediyor.',
 yes:'Doğru! ',dup:n=>`${n} zaten var.`,near:q=>`“${q}” çok yakın, yazımını kontrol et.`,not:q=>`“${q}” bu 20 taneden biri değil.`,letter:'İpucu: ',starts:l=>`İşaretli molekülün ilk harfi ${l}.`,unk:'Adsız molekül',withL:l=>`İlk harfi ${l}`,
 sure:'Oyunu bitirelim mi?',sureP:'Bilemediğin adlar gösterilir ve bu oyuna dönemezsin.',keep:'Devam et',full:'20\'de 20!',up:'Süre doldu',over:'Oyun bitti',
 res:(k,t,h)=>`20 amino asitten ${k} tanesini bildin. Süre ${t}, ipucu ${h}.`,share:(k,t,h)=>`Amino asitler: ${k} / 20, süre ${t}, ipucu ${h}. Sen kaçını sayabilirsin?`,see:'Moleküllere bak',board:'Skor tablosu',nm:'Adın',saveIt:'Kaydet',saved:n=>`Kaydedildi. Sıran: ${n}`,heldS:'Kaydedildi. Skorun kontrol edildikten sonra listede görünecek.',failS:'Kaydedilemedi. Biraz sonra tekrar dene.',failB:'Skor tablosuna ulaşılamadı.',none:'Henüz skor yok. İlk sen ol.',noH:'ipucusuz',anon:'Biten oyunlar isimsiz olarak istatistiğe eklenir.',order:'Önce en çok bilen, sonra en hızlı olan.',close:'Kapat',copy:'Sonucu kopyala',copied:'Kopyalandı',nocopy:'Kopyalanamadı',after:'Bilemediklerin kırmızı.'}};
// ?lang=de (or en, tr) in a link sets the language for this visit: it goes before the saved one, and stays until the tab closes or another language is picked.
const visitLang=()=>{const k='ilce-game-v1-lang-visit';try{const u=new URL(location.href),q=u.searchParams.get('lang');if(q!==null){u.searchParams.delete('lang');history.replaceState(history.state,'',u);const l=q.toLowerCase().slice(0,2);if(['tr','en','de'].includes(l))sessionStorage.setItem(k,l)}return sessionStorage.getItem(k)}catch{return null}},endVisitLang=()=>{try{sessionStorage.removeItem('ilce-game-v1-lang-visit')}catch{}};
let lang=visitLang()||LS.get(SITE+'-lang');if(!Object.hasOwn(TX,lang||''))lang='en';
const X=()=>TX[lang],name=i=>AA[i][AT[lang]],first=i=>name(i)[0],codes=i=>`${i[0].toUpperCase()+i.slice(1)}, ${AA[i][0]}`;

// Colours follow the other games. As an artifact, they follow the viewer's light or dark theme.
const HOST=!!self.claude||location.hostname.includes('claude'),mq=matchMedia('(prefers-color-scheme: dark)'),root=document.documentElement;
let own=null;const theme=()=>{const t=root.dataset.theme;setPal(LS.get(SITE+'-palette')||'navy',own??(HOST?(t?t==='dark':mq.matches):LS.get(SITE+'-dark')==='1'));root.toggleAttribute('data-dark',dark);$('dark').ariaChecked=String(dark);fit()};

const norm=s=>s.replace(/ı/g,'i').replace(/ß/g,'ss').normalize('NFD').toLowerCase().replace(/[^a-z]/g,'').replace(/^l(?=(alanin|valin|leucin|serin|prolin|arginin)e?$)/,'');
const lev=(a,b)=>{let r=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const n=[i];for(let j=1;j<=b.length;j++)n[j]=Math.min(r[j]+1,n[j-1]+1,r[j-1]+(a[i-1]!==b[j-1]));r=n}return r[b.length]};
const NAMES=new Map(IDS.flatMap(i=>AA[i].slice(1).map(n=>[norm(n),i])));
const clock=ms=>{const s=Math.max(0,ms/1000|0);return(s/60|0)+':'+String(s%60).padStart(2,'0')};

// The figures. The first five atoms are what all amino acids share, so their bonds are grey.
const figure=id=>{const {a,b}=MOL[id],svg=[],near=a.map(()=>[]);for(const [i,j] of b){near[i].push(j);near[j].push(i)}
 const cut=i=>a[i][0]==='C'?0:.34,xs=a.map(p=>p[2]),ys=a.map(p=>p[3]);
 for(const [i,j,o,c] of b){const [,,x,y]=a[i],[,,X,Y]=a[j],l=Math.hypot(X-x,Y-y),u=(X-x)/l,v=(Y-y)/l,k=i<5&&j<5?' class="bb"':'';
  const line=(d,s)=>{const p=cut(i)||s,q=cut(j)||s;svg.push(`<line${k} x1="${(x+u*p-v*d).toFixed(2)}" y1="${(y+v*p+u*d).toFixed(2)}" x2="${(X-u*q-v*d).toFixed(2)}" y2="${(Y-v*q+u*d).toFixed(2)}"/>`)};
  if(o===1)line(0,0);else if(c){line(0,0);line(((c[0]-x)*-v+(c[1]-y)*u>0?1:-1)*.17,.16)}else{line(.085,0);line(-.085,0)}}
 a.forEach(([e,h,x,y],i)=>{if(e==='C')return;const m=near[i],dx=m.reduce((s,j)=>s+a[j][2]-x,0)/m.length,dy=m.reduce((s,j)=>s+a[j][3]-y,0)/m.length,t=(X,Y,s,k='')=>`<text class="${e}" x="${X.toFixed(2)}" y="${(Y+.18).toFixed(2)}"${k}>${s}</text>`;
  svg.push(t(x,y,e));if(!h)return;const s='H'+(h>1?`<tspan dy=".1" font-size=".36">${h}</tspan>`:'');
  if(m.length>1&&Math.abs(dx)<.3){svg.push(t(x,y+(dy>0?-.44:.44),s));ys.push(y+(dy>0?-.6:.6))}
  else if(dx>.1){svg.push(t(x-.17,y,s,' style="text-anchor:end"'));xs.push(x-.7)}else{svg.push(t(x+.17,y,s,' style="text-anchor:start"'));xs.push(x+.7)}});
 const x0=Math.min(...xs)-.3,x1=Math.max(...xs)+.3,y0=Math.min(...ys)-.3,y1=Math.max(...ys)+.3,w=Math.max(x1-x0,4.4),h=Math.max(y1-y0,4.4);
 return `<svg viewBox="${((x0+x1-w)/2).toFixed(2)} ${((y0+y1-h)/2).toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)}" aria-hidden="true">${svg.join('')}</svg>`};

// S: order of the figures, names found, hints taken, when the time ends, how long the game took. id, told, sent, saved: what the score server knows.
const mix=a=>{for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const fresh=()=>({order:mix([...IDS]),found:[],hints:[],end:0,ms:0,over:false,id:'',told:false,sent:false,saved:false});
let S=fresh(),sel=null;const cells={};
try{const o=JSON.parse(LS.get(KEY)||'null'),ok=a=>Array.isArray(a)?[...new Set(a)].filter(i=>Object.hasOwn(AA,i)):[];if(o&&ok(o.order).length===20)S={order:ok(o.order),found:ok(o.found),hints:ok(o.hints),end:+o.end||0,ms:+o.ms||0,over:!!o.over,id:typeof o.id==='string'?o.id:'',told:!!o.told,sent:!!o.sent,saved:!!o.saved}}catch{}
const save=()=>LS.set(KEY,JSON.stringify(S)),has=i=>S.found.includes(i),left=()=>S.over?LIMIT-S.ms:S.end?S.end-Date.now():LIMIT;
const start=()=>{if(!S.end){S.end=Date.now()+LIMIT;S.id=crypto.randomUUID();tellServer()}};

// The score server. It is told when a game starts, so that it can check the time, and gets every finished game.
const API=location.hostname==='localhost'?'http://localhost:8787':['blog.baslare.net','baslare.github.io'].includes(location.hostname)?'https://ilce-scores.baslare.workers.dev':'';
const post=async(p,b)=>{const r=await fetch(API+p,{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});if(!r.ok)throw r.status;return r.json()};
let telling=null,tried=0;const tellServer=()=>{if(!API||!S.id||S.told||telling)return;const g=S;tried=Date.now();telling=post('/run',{id:g.id,game:GAME,on:true}).then(()=>{g.told=true;if(g===S)save()}).catch(()=>{}).finally(()=>telling=null)};
const send=async name=>{if(!API||!S.found.length)return null;const g=S;g.id||=crypto.randomUUID();await telling;const r=await post('/games',{id:g.id,game:GAME,found:g.found,ms:Math.round(g.ms),hard:!g.hints.length,...(name?{name}:{})});g.sent=true;if(name)g.saved=true;if(g===S)save();return r};

const show=(i,now)=>{const c=cells[i],ok=has(i),miss=!ok&&S.over,h=S.hints.includes(i);c.className='m'+(ok?' ok':miss?' miss':'')+(i===sel?' sel':'')+(now?' now':'');
 c.lastChild.replaceChildren(ok||miss?name(i):h?first(i)+' …':el('i'));c.title=ok||miss?`${name(i)} (${codes(i)})`:'';c.setAttribute('aria-pressed',i===sel);c.setAttribute('aria-label',`${S.order.indexOf(i)+1}. `+(ok||miss?name(i):h?X().withL(first(i)):X().unk))};
const tick=()=>{const l=left();$('t').textContent=clock(l+(S.over||!S.end?0:999));$('t').classList.toggle('low',!!S.end&&!S.over&&l<60000);if(S.end&&!S.over&&l<=0)finish();if(S.end&&!S.over&&!S.told&&Date.now()-tried>20000)tellServer()};
const all=()=>{IDS.forEach(i=>show(i));$('n').textContent=S.found.length;$('end').textContent=S.over?X().again:X().end;$('q').disabled=$('go').disabled=S.over;$('hint').disabled=S.over||!IDS.some(i=>!has(i)&&!S.hints.includes(i));tick()};
const deal=()=>{$('g').replaceChildren(...S.order.map(i=>{const b=cells[i]=el('button','m');b.type='button';b.dataset.id=i;b.innerHTML=figure(i)+'<span></span>';b.onclick=()=>{if(S.over||has(i)){tell([name(i),` (${codes(i)})`]);return}const o=sel;sel=o===i?null:i;if(o)show(o);show(i);key()};return b}));all()};
const tell=(p,bad)=>{const m=$('msg');m.replaceChildren(...(p[0]?[el('b','',p[0])]:[]),p[1]||'');m.scrollTop=0;m.classList.remove('shake');if(bad){void m.offsetWidth;m.classList.add('shake')}};
const key=()=>{if(matchMedia('(hover:hover)').matches&&!S.over)$('q').focus({preventScroll:true})};
const into=i=>cells[i].scrollIntoView({block:'nearest'});

const ask=(h,p,bs)=>{$('dh').textContent=h;$('dp').textContent=p;$('db').replaceChildren(...bs.map(([x,f,pri])=>{const b=el('button',pri?'pri':'',x);b.type='button';b.onclick=()=>f(b);return b}));for(const i of['sf','sm','top','an','how'])$(i).hidden=true;$('dp').hidden=false;if(!$('d').open)$('d').showModal()},shut=()=>$('d').close();
const finish=()=>{if(S.over)return;const up=S.end&&S.end<=Date.now();S.ms=S.end?Math.min(LIMIT,LIMIT-(S.end-Date.now())):0;S.over=true;sel=null;save();all();const k=S.found.length,t=clock(S.ms),h=S.hints.length;tell([`${k} / 20, ${t}. `,k<20?X().after:'']);
 ask(k===20?X().full:up?X().up:X().over,X().res(k,t,h),[[X().see,shut,1],[X().copy,b=>navigator.clipboard?.writeText(X().share(k,t,h)).then(()=>b.textContent=X().copied,()=>b.textContent=X().nocopy)],[X().again,again],...(API?[[X().board,scores]]:[])]);
 if(API&&k){$('sf').hidden=$('an').hidden=false;send().catch(()=>{})}};
const again=()=>{if($('d').open)shut();S=fresh();sel=null;save();deal();$('q').value='';$('main').scrollTop=0;tell([null,X().hello]);key()};
$('sf').onsubmit=async e=>{e.preventDefault();const n=$('nm').value.trim();if(!n){$('nm').focus();return}$('sv').disabled=true;let t;try{const r=await send(n);LS.set(SITE+'-name',n);$('sf').hidden=true;t=r.held?X().heldS:X().saved(r.rank);list(r.top)}catch{t=X().failS}$('sm').textContent=t;$('sm').hidden=false;$('sv').disabled=false};
const list=top=>{$('top').replaceChildren(...top.map((g,i)=>{const li=el('li',g.id===S.id?'me':''),b=el('b','',g.name);if(g.hard)b.append(el('small','',X().noH));li.append(el('span','',i+1),b,el('span','',`${g.ilce} / 20`),el('span','',clock(g.ms)));return li}));$('top').hidden=!top.length};
const scores=async()=>{const own=S.over&&S.found.length&&!S.saved;ask(X().board,'…',[[X().close,shut,1]]);$('sf').hidden=!own;try{const r=await fetch(`${API}/games?game=${GAME}`);if(!r.ok)throw r.status;const {top}=await r.json();if($('dh').textContent!==X().board)return;$('dp').textContent=top.length?X().order:X().none;list(top)}catch{$('dp').textContent=X().failB}};
$('hs').onclick=scores;$('hs').hidden=!API;$('nm').value=LS.get(SITE+'-name')||'';
$('end').onclick=()=>S.over?again():ask(X().sure,X().sureP,[[X().keep,shut],[X().end,()=>{shut();finish()},1]]);

// A hint gives the first letter of the marked molecule, or of the next one without a letter.
$('hint').onclick=()=>{const open=i=>!has(i)&&!S.hints.includes(i),i=sel&&open(sel)?sel:S.order.find(open);if(!i||S.over)return;start();S.hints.push(i);sel=i;save();all();into(i);tell([X().letter,X().starts(first(i))]);key()};
$('f').onsubmit=e=>{e.preventDefault();tick();if(S.over)return;const raw=$('q').value.trim(),k=norm(raw);if(!k)return;start();save();const i=NAMES.get(k);
 if(i&&!has(i)){S.found.push(i);if(sel===i)sel=null;save();$('q').value='';all();show(i,1);into(i);tell([X().yes+name(i),` (${codes(i)})`]);if(S.found.length===20)finish();return}
 if(i)tell([null,X().dup(name(i))],1);else{const d=k.length>7?2:k.length>3?1:0;tell([null,(d&&[...NAMES.keys()].some(n=>lev(k,n)<=d)?X().near:X().not)(raw)],1)}tick();$('q').select()};

// As many columns as give the largest figures. Small screens scroll instead of shrinking them.
const fit=()=>{const vv=self.visualViewport;if(vv&&vv.scale===1)root.style.setProperty('--vh',vv.height+'px');const m=$('main'),s=getComputedStyle(m),W=m.clientWidth-2*parseFloat(s.paddingLeft),H=m.clientHeight-2*parseFloat(s.paddingTop);let best=[0,3,0];
 for(const c of[3,4,5,7,10]){const r=Math.ceil(20/c),h=(H-8*(r-1))/r,z=Math.min((W-8*(c-1))/c,h-34);if(z>best[0])best=[z,c,h]}
 if(best[0]<105){const c=Math.max(3,Math.min(5,W/150|0));best=[0,c,Math.min((W-8*(c-1))/c+34,220)]}
 root.style.setProperty('--c',best[1]);root.style.setProperty('--rh',Math.floor(best[2])+'px')};
const HOW={
en:['How to play','Got it',[['Goal','Name the 20 amino acids from drawings of their molecules.'],['Guess','Type a name and press Enter, in any order. English, German and Turkish names all work. A right answer appears under its molecule.'],['Hints','Click a molecule, then the hint button, to see its first letter. Without a click, the hint is for any open molecule.'],['Time','You have 10 minutes from your first answer or hint. The clock cannot be paused and keeps running if you close the page.'],['Scores','The most names win, and the faster time breaks a tie. Games without hints are marked in the highscores.']]],
de:['So geht’s','Alles klar',[['Ziel','Erkenne die 20 Aminosäuren an ihren Molekülen.'],['Raten','Tippe einen Namen ein und drück die Eingabetaste, in beliebiger Reihenfolge. Deutsche, englische und türkische Namen gelten. Richtige Antworten stehen dann unter dem Molekül.'],['Tipps','Klick ein Molekül an und dann auf Tipp, um den Anfangsbuchstaben zu sehen. Ohne Auswahl gilt der Tipp für irgendein offenes Molekül.'],['Zeit','Du hast 10 Minuten ab der ersten Antwort oder dem ersten Tipp. Pausieren geht nicht, und die Uhr läuft auch bei geschlossener Seite.'],['Punkte','Wer am meisten nennt, gewinnt, bei Gleichstand die schnellere Zeit. Spiele ohne Tipp sind in der Bestenliste markiert.']]],
tr:['Nasıl oynanır?','Anladım',[['Amaç','20 amino asidi molekül çizimlerinden tanı.'],['Tahmin','Bir ad yazıp Enter\'a bas, sıra önemli değil. Türkçe, İngilizce ve Almanca adlar geçerli. Doğru cevap molekülünün altında görünür.'],['İpuçları','Bir moleküle, sonra ipucu düğmesine tıkla: ilk harfi görünür. Seçim yapmazsan ipucu açık moleküllerden birine verilir.'],['Süre','İlk cevabından ya da ipucundan sonra 10 dakikan var. Duraklatamazsın ve sayfayı kapatsan da süre işler.'],['Skor','En çok bilen kazanır, eşitlikte hızlı olan öne geçer. İpucusuz oyunlar skor tablosunda belirtilir.']]]};
// The instructions: on the first visit, and from the ? button.
const how=()=>{const [h,ok,ls]=HOW[lang];LS.set(KEY+'-how','1');ask(h,'',[[ok,()=>{shut();key()},1]]);$('dp').hidden=true;$('how').replaceChildren(...ls.flatMap(([a,b])=>[el('dt','',a),el('dd','',b)]));$('how').hidden=false};$('hb').onclick=how;
const words=()=>{$('hb').title=$('hb').ariaLabel=HOW[lang][0];root.lang=lang;document.title=$('h').textContent=X().h;$('q').placeholder=X().ph;$('q').ariaLabel=X().ph;$('go').textContent=X().go;$('hint').textContent=X().hint;$('hint').title=X().hintT||'';$('lang').value=lang;$('lang').ariaLabel=X().lang;$('dark').ariaLabel=$('dark').title=X().dark;$('home').ariaLabel=X().home;$('hs').textContent=$('hs').ariaLabel=$('hs').title=X().board;$('nm').placeholder=$('nm').ariaLabel=X().nm;$('sv').textContent=X().saveIt;$('an').textContent=X().anon};
$('lang').onchange=()=>{lang=$('lang').value;endVisitLang();LS.set(SITE+'-lang',lang);words();all();tell([null,S.over?X().after:S.end?'':X().hello]);fit()};
$('dark').onclick=()=>{own=!dark;if(!HOST)LS.set(SITE+'-dark',own?'1':'0');theme()};
new MutationObserver(()=>{own=null;theme()}).observe(root,{attributes:true,attributeFilter:['data-theme']});mq.addEventListener('change',theme);
self.visualViewport?.addEventListener('resize',fit);new ResizeObserver(fit).observe($('main'));

$('home').hidden=HOST;words();deal();theme();tell([null,S.over?X().after:S.end?X().going:X().hello]);setInterval(tick,250);tick();key();if(!LS.get(KEY+'-how')&&(!S.end||S.over))how();if(S.over&&!S.sent)send().catch(()=>{});
}
