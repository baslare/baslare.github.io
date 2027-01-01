{
const $=i=>document.getElementById(i),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const LS={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
// Colours follow the other games on the site. As an artifact, they follow the viewer's light or dark theme.
const HOST=!!self.claude||location.hostname.includes('claude'),mq=matchMedia('(prefers-color-scheme: dark)');
const theme=()=>{const t=document.documentElement.dataset.theme;setPal(LS.get('ilce-game-v1-palette')||'navy',HOST?(t?t==='dark':mq.matches):LS.get('ilce-game-v1-dark')==='1')};
theme();$('home').hidden=HOST;

// ?lang=de (or en, tr) in a link sets the language for this visit: it goes before the saved one, and stays until the tab closes or another language is picked.
const visitLang=()=>{const k='ilce-game-v1-lang-visit';try{const u=new URL(location.href),q=u.searchParams.get('lang');if(q!==null){u.searchParams.delete('lang');history.replaceState(history.state,'',u);const l=q.toLowerCase().slice(0,2);if(['tr','en','de'].includes(l))sessionStorage.setItem(k,l)}return sessionStorage.getItem(k)}catch{return null}},endVisitLang=()=>{try{sessionStorage.removeItem('ilce-game-v1-lang-visit')}catch{}};
visitLang(); // only kept for the other pages
// The three sets. Each speaks its own language.
const SETS={
us:{who:PEOPLE,step:50,lang:'en',h1:'Who is this US president?',ph:t=>`Who is this? ${t}`,since:y=>`since ${y}`,go:'Guess',next:'Next',end:'Finish',again:'New game',rand:'Random',hint:n=>n?`Hint (${n} left)`:'Show the name',
 hello:'Pick a figure with the slider, or click one, and type who it is. The clock starts with your first guess.',cont:'Picking up where you left off.',clue:'Hint',
 not:q=>`Not “${q}”. Try again, or take a hint.`,other:n=>`No, this isn't ${n}.`,near:q=>`“${q}” is very close. Check the spelling.`,yes:'Right! ',letters:m=>`The name: ${m}.`,
 sure:'Finish this game?',sureP:'You will see every name you missed, and you cannot go back to this game.',keep:'Keep playing',over:'Game over',full:'You got everyone!',res:(k,n,c,t)=>`You named ${k} of ${n} presidents in ${t}.\n${c} of them on the first try, without a hint.`,share:(k,n,c,t)=>`US presidents: ${k} of ${n} in ${t}, ${c} on the first try without a hint. How many do you recognise?`,
 see:'See the timeline',copy:'Copy result',copied:'Copied',nocopy:'Copying was blocked',after:'Names you missed are in red. Click a figure to read about them.',none:'No party',unk:'Unnamed',prev:'Previous unnamed figure',nxt:'Next unnamed figure',move:'Move through time'},
tr:{who:TR,step:20,lang:'tr',h1:'Bu cumhurbaşkanı kim?',ph:t=>`Bu kim? ${t}`,since:y=>`${y}'ten beri`,go:'Tahmin et',next:'Sıradaki',end:'Bitir',again:'Yeni oyun',rand:'Rastgele',hint:n=>n?`İpucu (${n} kaldı)`:'Adını göster',
 hello:'Kaydırıcıyla ya da tıklayarak birini seç ve kim olduğunu yaz. İlk tahmininle süre başlar.',cont:'Kaldığın yerden devam.',clue:'İpucu',
 not:q=>`“${q}” değil. Tekrar dene ya da ipucu al.`,other:n=>`Hayır, bu ${n} değil.`,near:q=>`“${q}” çok yakın, yazımını kontrol et.`,yes:'Doğru! ',letters:m=>`Adı: ${m}`,
 sure:'Oyunu bitirelim mi?',sureP:'Bilemediğin adlar gösterilir ve bu oyuna dönemezsin.',keep:'Devam et',over:'Oyun bitti',full:'Hepsini bildin!',res:(k,n,c,t)=>`${n} cumhurbaşkanından ${k} tanesini bildin. Süre ${t}.\n${c} tanesini ipucu almadan, ilk denemede.`,share:(k,n,c,t)=>`Türkiye cumhurbaşkanları: ${k} / ${n}, süre ${t}, ipucusuz ilk denemede ${c}. Sen kaçını tanırsın?`,
 see:'Zaman çizelgesine bak',copy:'Sonucu kopyala',copied:'Kopyalandı',nocopy:'Kopyalanamadı',after:'Bilemediklerin kırmızı. Bilgi için birine tıkla.',unk:'Bilinmeyen',prev:'Önceki bilinmeyen',nxt:'Sonraki bilinmeyen',move:'Zamanda gezin'},
de:{who:DE,step:10,lang:'de',h1:'Wer regierte da im Kanzleramt?',ph:t=>`Wer ist das? ${t}`,since:y=>`seit ${y}`,go:'Raten',next:'Weiter',end:'Beenden',again:'Neues Spiel',rand:'Zufall',hint:n=>n?`Tipp (noch ${n})`:'Namen zeigen',
 hello:'Wähl mit dem Regler oder per Klick eine Figur und schreib, wer es ist. Die Zeit läuft ab dem ersten Versuch.',cont:'Weiter geht es, wo du aufgehört hast.',clue:'Tipp',
 not:q=>`Nicht „${q}“. Versuch es noch einmal oder nimm einen Tipp.`,other:n=>`Nein, das ist nicht ${n}.`,near:q=>`„${q}“ ist fast richtig. Prüf die Schreibweise.`,yes:'Richtig! ',letters:m=>`Der Name: ${m}`,
 sure:'Spiel beenden?',sureP:'Alle fehlenden Namen werden gezeigt, und du kannst nicht zu diesem Spiel zurück.',keep:'Weiterspielen',over:'Spiel vorbei',full:'Alle erkannt!',res:(k,n,c,t)=>`Du hast ${k} von ${n} in ${t} erkannt.\n${c} davon beim ersten Versuch und ohne Tipp.`,share:(k,n,c,t)=>`Deutsche Kanzler: ${k} von ${n} in ${t}, ${c} beim ersten Versuch ohne Tipp. Wie viele erkennst du?`,
 see:'Zeitleiste ansehen',copy:'Ergebnis kopieren',copied:'Kopiert',nocopy:'Kopieren nicht möglich',after:'Fehlende Namen sind rot. Klick eine Figur an, um mehr zu lesen.',unk:'Unbenannt',prev:'Vorige unbenannte Figur',nxt:'Nächste unbenannte Figur',move:'Durch die Zeit bewegen'}};

// The timed games: minutes for each (keep in step with worker/games.mjs) and their texts.
const TIMED={
us:{min:5,k:'LU',m:n=>`${n} min`,w:'Timed,\u00a0',h:n=>`As many presidents as you can in ${n} minutes`,p:'Press Start to begin. The clock keeps running until the time is up, even if you close the page.',go:'Start',free:'Untimed',not:'Play untimed',up:'Time’s up!',wait:'Press Start to begin.',
 nm:'Your name',saveIt:'Save',saved:n=>`Saved. Your rank: ${n}`,heldS:'Saved. Your score will show in the list after it has been checked.',failS:'Could not save. Try again in a moment.',noH:'no hints',anon:'Finished games are added to the statistics without a name.',board:'Highscores'},
tr:{min:2,k:'LT',m:n=>`${n} dk`,w:'Süreli,\u00a0',h:n=>`${n} dakikada bulabildiğin kadar cumhurbaşkanı`,p:'Başla\'ya basınca süre işlemeye başlar. Sayfayı kapatsan da süre durmaz.',go:'Başla',free:'Süresiz',not:'Süresiz oyna',up:'Süre doldu!',wait:'Başlamak için Başla\'ya bas.',
 nm:'Adın',saveIt:'Kaydet',saved:n=>`Kaydedildi. Sıran: ${n}`,heldS:'Kaydedildi. Skorun kontrol edildikten sonra listede görünecek.',failS:'Kaydedilemedi. Biraz sonra tekrar dene.',noH:'ipucusuz',anon:'Biten oyunlar isimsiz olarak istatistiğe eklenir.',board:'Skor tablosu'},
de:{min:2,k:'LD',m:n=>`${n} Min.`,w:'Auf Zeit,\u00a0',h:n=>`So viele wie möglich in ${n} Minuten`,p:'Mit Start geht es los. Die Uhr läuft, bis die Zeit um ist, auch wenn du die Seite schließt.',go:'Start',free:'Ohne Limit',not:'Ohne Zeitlimit spielen',up:'Die Zeit ist um!',wait:'Mit Start geht es los.',
 nm:'Dein Name',saveIt:'Speichern',saved:n=>`Gespeichert. Dein Platz: ${n}`,heldS:'Gespeichert. Dein Ergebnis erscheint nach einer Prüfung in der Liste.',failS:'Speichern hat nicht geklappt. Versuch es gleich noch einmal.',noH:'ohne Tipp',anon:'Beendete Spiele zählen ohne Namen in der Statistik.',board:'Bestenliste'}};

// How to play, in the language of each game.
const HOW={
us:['How to play','Got it',[['Goal','Name all 45 US presidents from their pixel figures.'],['Guess','Pick a figure with the slider, the arrows or a click. Type the name and press Enter. The last name is enough.'],['Hints','Each figure has three: two clues, then the letters of the name. After that you can show the name, but it will not count.'],['Timed','You have 5 minutes and cannot pause. The most names win, and the faster time breaks a tie. Games without hints are marked in the highscores.'],['Untimed','Take as long as you like. Your game is saved, so you can close the page and come back. There are no highscores.']]],
tr:['Nasıl oynanır?','Anladım',[['Amaç','12 Türkiye cumhurbaşkanını piksel figürlerinden tanı.'],['Tahmin','Kaydırıcıyla, oklarla ya da tıklayarak bir figür seç. Adını yazıp Enter\'a bas. Soyadı yeterli.'],['İpuçları','Her figür için üç tane var: iki bilgi, sonra adın harfleri. Ardından adı gösterebilirsin, ama sayılmaz.'],['Süreli','2 dakikan var ve duraklatamazsın. En çok bilen kazanır, eşitlikte hızlı olan öne geçer. İpucusuz oyunlar skor tablosunda belirtilir.'],['Süresiz','Acele yok. Oyunun kaydedilir, sayfayı kapatıp sonra devam edebilirsin. Skor tablosu yoktur.']]],
de:['So geht’s','Alles klar',[['Ziel','Erkenne alle 10 Kanzler an ihren Pixelfiguren.'],['Raten','Wähl eine Figur mit dem Regler, den Pfeilen oder per Klick. Tippe den Namen ein und drück die Eingabetaste. Der Nachname reicht.'],['Tipps','Zu jeder Figur gibt es drei: zwei Hinweise, dann die Buchstaben des Namens. Danach kannst du den Namen zeigen, aber er zählt nicht.'],['Auf Zeit','Du hast 2 Minuten und kannst nicht pausieren. Wer am meisten erkennt, gewinnt, bei Gleichstand die schnellere Zeit. Spiele ohne Tipp sind in der Bestenliste markiert.'],['Ohne Limit','Lass dir Zeit. Dein Spiel wird gespeichert, du kannst die Seite schließen und später weiterspielen. Eine Bestenliste gibt es hier nicht.']]]};

// Time runs in fractional years.
const yf=s=>{const d=s?new Date(s+'T00:00Z'):new Date(),y=d.getUTCFullYear();return y+(d-Date.UTC(y,0,1))/(Date.UTC(y+1,0,1)-Date.UTC(y,0,1))};
const norm=s=>s.replace(/ı/g,'i').replace(/ß/g,'ss').normalize('NFD').toLowerCase().replace(/[^a-z]/g,'');
const lev=(a,b)=>{let r=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const n=[i];for(let j=1;j<=b.length;j++)n[j]=Math.min(r[j]+1,n[j-1]+1,r[j-1]+(a[i-1]!==b[j-1]));r=n}return r[b.length]};
for(const s of Object.values(SETS))for(const p of s.who){const w=p.n.split(' ');p.keys=new Set([p.n,p.n==='Martin Van Buren'?'Van Buren':w.at(-1),...p.a,...(p.g||[]),...(w.length>2&&/^[A-Z]\.$/.test(w[1])?[w[0]+w.at(-1)]:[])].map(norm))}
const clock=ms=>{const s=Math.floor(ms/1000),h=Math.floor(s/3600);return(h?h+':'+String(Math.floor(s/60)%60).padStart(2,'0'):Math.floor(s/60))+':'+String(s%60).padStart(2,'0')};

let ID,L,WHO,TERMS,S,timed=false,M,LIMIT,sel=null,Y0,Y1,SPAN;
const fresh=()=>({found:[],shown:[],tries:{},hints:{},ms:0,on:false,over:false,end:0,id:'',told:false,sent:false,saved:false}),KEY=(id=ID,t=timed)=>'guess-leader-v2-'+id+(t?'-time':'');
const load=()=>{S=fresh();try{let o=JSON.parse(LS.get(KEY())||'null');if(!o&&ID==='us'&&!timed)o=JSON.parse(LS.get('us-presidents-v1')||'null');const ok=a=>Array.isArray(a)?a.filter(i=>WHO[i]):[];if(o)S={...S,found:ok(o.found),shown:ok(o.shown),tries:o.tries||{},hints:o.hints||{},ms:+o.ms||0,on:!!(o.on||o.found?.length),over:!!o.over,end:+o.end||0,id:typeof o.id==='string'?o.id:'',told:!!o.told,sent:!!o.sent,saved:!!o.saved}}catch{}};
const save=()=>LS.set(KEY(),JSON.stringify(S)),has=i=>S.found.includes(i),done=i=>has(i)||S.shown.includes(i)||S.over;
const clean=()=>S.found.filter(i=>!S.tries[i]&&!S.hints[i]).length;

// The timed game runs to a moment in time, S.end, so closing the page does not stop it.
const run=()=>{if(timed&&S.on&&!S.over)S.ms=Math.max(0,Math.min(LIMIT,LIMIT-S.end+Date.now()));return S.ms},face=()=>clock(timed&&!S.over?Math.ceil((LIMIT-run())/1000)*1000:S.ms);
// The timed game comes first, unless the other one was picked last or is not finished yet.
const first=id=>{const v=LS.get('guess-leader-pick');if(v)return v!=='open';try{const o=JSON.parse(LS.get(KEY(id,false)));return !o?.on||!!o.over}catch{return true}};

// The score server, for the timed games. It is told when one starts, so that it can check the time, and gets every finished one.
const API=location.hostname==='localhost'?'http://localhost:8787':['blog.baslare.net','baslare.github.io'].includes(location.hostname)?'https://ilce-scores.baslare.workers.dev':'';
const post=async(p,b)=>{const r=await fetch(API+p,{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});if(!r.ok)throw r.status;return r.json()};
const GID=()=>'lead-'+ID+'-time';let telling=null,tried=0;
const tellServer=()=>{if(!API||!timed||!S.id||S.told||telling)return;const g=S,k=KEY();tried=Date.now();telling=post('/run',{id:g.id,game:GID(),on:true}).then(()=>{g.told=true;LS.set(k,JSON.stringify(g))}).catch(()=>{}).finally(()=>telling=null)};
const send=async name=>{if(!API||!timed||!S.found.length)return null;const g=S,k=KEY(),b={id:g.id,game:GID(),found:g.found.map(i=>M.k+String(i+1).padStart(2,'0')),ms:Math.round(g.ms),hard:!Object.keys(g.hints).length,...(name?{name}:{})};await telling;const r=await post('/games',b);g.sent=true;if(name)g.saved=true;if(g===S)LS.set(k,JSON.stringify(g));return r};
const list=top=>{$('top').replaceChildren(...top.map((g,i)=>{const li=el('li',g.id===S.id?'me':''),b=el('b','',g.name);if(g.hard)b.append(el('small','',M.noH));li.append(el('span','',i+1),b,el('span','',`${g.ilce} / ${WHO.length}`),el('span','',clock(g.ms)));return li}));$('th').textContent=M.board;$('th').hidden=$('top').hidden=!top.length};
const board=async()=>{if(!API)return;const h=$('dh').textContent;try{const r=await fetch(`${API}/games?game=${GID()}`);if(!r.ok)return;const {top}=await r.json();if($('d').open&&$('dh').textContent===h)list(top)}catch{}};

const arrow=el('div');arrow.id='arrow';let moved=false;
const open=(id,tm=first(id))=>{
 if(ID)save();ID=id;timed=tm;M=TIMED[id];LIMIT=M.min*60000;L=SETS[id];WHO=L.who;load();document.documentElement.lang=L.lang;LS.set('guess-leader-set',id);
 for(const b of document.querySelectorAll('[data-s]'))b.setAttribute('aria-pressed',b.dataset.s===id);
 {const [w,x]=$('tm').querySelectorAll('span');w.textContent=M.w;x.textContent=M.m(M.min);$('op').textContent=M.free;$('hb').title=HOW[id][0];$('hb').setAttribute('aria-label',HOW[id][0]);$('tm').setAttribute('aria-pressed',timed);$('op').setAttribute('aria-pressed',!timed)}
 $('h1').textContent=L.h1;$('N').textContent=WHO.length;$('go').textContent=L.go;$('rand').textContent=L.rand;$('pv').setAttribute('aria-label',L.prev);$('nx').setAttribute('aria-label',L.nxt);$('r').setAttribute('aria-label',L.move);
 TERMS=WHO.flatMap((p,i)=>p.t.map(([no,a,b])=>({i,no,a:yf(a),b:yf(b),txt:b?(a.slice(0,4)===b.slice(0,4)?a.slice(0,4):a.slice(0,4)+'–'+b.slice(0,4)):L.since(a.slice(0,4))}))).sort((x,y)=>x.no-y.no);
 for(const t of TERMS)t.m=(t.a+t.b)/2;Y0=TERMS[0].a-.6;Y1=yf(null)+.6;SPAN=Y1-Y0;
 $('in').replaceChildren(arrow);$('mini').replaceChildren();$('yr').replaceChildren();
 for(const t of TERMS){const b=el('button','f'),c=el('canvas');b.type='button';paint(c,WHO[t.i].s);t.lab=el('span');b.append(c,t.lab);t.el=b;b.onclick=()=>{if(!moved)go(t)};
  t.bar=el('div','term');t.mini=el('u');t.mini.style.left=(t.a-Y0)/SPAN*100+'%';t.mini.style.width=Math.max(.12,(t.b-t.a)/SPAN*100)+'%';$('in').append(t.bar,b);$('mini').append(t.mini)}
 for(let y=Math.ceil(Y0/L.step)*L.step;y<Y1-L.step*.2;y+=L.step){const s=el('span','',y);s.style.left=(y-Y0)/SPAN*100+'%';$('yr').append(s)}
 sel=null;all();size(true);const t=TERMS.find(t=>!done(t.i))||TERMS[0];sc.scrollLeft=(t.m-Y0)*PX;pick(t);tell(S.over?[`${S.found.length} / ${WHO.length}, ${clock(S.ms)}. `,L.after]:[null,timed?S.on?'':M.wait:S.on?L.cont:L.hello]);onScroll();
 const unseen=!LS.get('guess-leader-how-'+id)&&(!S.on||S.over);if(unseen)how();
 if(timed){if(!S.on){if(!unseen)intro()}else if(!S.over&&run()>=LIMIT)over();else if(S.over&&!S.sent)send().catch(()=>{});else tellServer()}};
const label=(t,now)=>{const p=WHO[t.i],ok=has(t.i),miss=!ok&&done(t.i);t.lab.replaceChildren(ok||miss?el('strong','',p.n):el('i'),el('em','',t.txt));t.el.className='f'+(miss?' miss':'')+(now?' now':'')+(t===sel?' sel':'');t.bar.className='term'+(ok?' ok':miss?' miss':'');t.mini.className=ok?'ok':miss?'miss':'';t.el.setAttribute('aria-label',(ok||miss?p.n:L.unk)+', '+t.txt)};
const all=now=>{TERMS.forEach(t=>label(t,now===t.i));$('n').textContent=S.found.length;$('t').textContent=face();$('end').textContent=S.over?L.again:L.end;controls()};
const controls=()=>{if(!sel)return;const d=done(sel.i),left=TERMS.some(t=>!done(t.i));$('go').textContent=d?L.next:L.go;$('go').disabled=d&&!left;$('hint').textContent=L.hint(3-(S.hints[sel.i]||0));$('hint').hidden=d;$('rand').hidden=!left;$('q').placeholder=d?WHO[sel.i].n:L.ph(sel.txt);$('q').setAttribute('aria-label',L.ph(sel.txt));$('q').readOnly=d};

// Hints come in order: what they did, a second clue, then the letters of the name.
const mask=n=>n.split(' ').map(w=>w.endsWith('.')?w:w[0]+'•'.repeat(w.length-1)).join(' ');
const clues=i=>[WHO[i].h,WHO[i].f,L.letters(mask(WHO[i].n))].slice(0,S.hints[i]||0);
const about=i=>[WHO[i].n,`. ${WHO[i].p?(WHO[i].p==='None'?L.none:WHO[i].p)+'. ':''}${WHO[i].h} ${WHO[i].f}`];
const pick=t=>{if(t===sel)return;const o=sel;sel=t;$('year').textContent=t.txt;$('r').setAttribute('aria-valuetext',t.txt);if(o)label(o);label(t);$('q').value='';mark();controls();const c=clues(t.i);tell(done(t.i)?about(t.i):c.length?[L.clue+': ',c.reverse().join(' ')]:[null,''])};

// Layout: figures take the largest scale that fits, and time takes the width the figures need.
const sc=$('sc'),bg=$('bg');let z=3,PX=63,Wd=0,Ht=0;
const x=y=>(y-Y0)*PX+Wd/2,mid=()=>Y0+sc.scrollLeft/PX;
const mark=()=>{if(!sel)return;const rows=sel.top??=(()=>{const c=sel.el.firstChild,d=c.getContext('2d').getImageData(0,0,SW,SH).data;for(let i=3;i<d.length;i+=4)if(d[i])return i/4/SW|0;return 0})();arrow.style.left=x(sel.m)+'px';arrow.style.bottom=66+(SH-rows)*z+5+'px'};
const size=force=>{const at=Wd&&force!==true?mid():null;Wd=sc.clientWidth;Ht=sc.clientHeight;const st=devicePixelRatio>=2?.5:1;z=Math.max(1.5,Math.min(5,Math.floor((Ht-66-20)/82/st)*st,Math.max(3,Math.floor(Wd/130/st)*st)));PX=z*21;document.documentElement.style.setProperty('--z',z);$('in').style.width=SPAN*PX+Wd+'px';
 for(const t of TERMS){t.el.style.left=x(t.m)+'px';t.bar.style.left=x(t.a)+'px';t.bar.style.width=Math.max(4,(t.b-t.a)*PX)+'px'}
 $('r').max=Math.round(SPAN*PX);if(at!=null)sc.scrollLeft=(at-Y0)*PX;mark();draw()};
const calm=matchMedia('(prefers-reduced-motion: reduce)');
let lock=0;const go=t=>{pick(t);const to=(t.m-Y0)*PX,d=Math.abs(to-sc.scrollLeft);if(d<2)return;lock=performance.now()+1500;sc.scrollTo({left:to,behavior:calm.matches||d>Wd*6?'auto':'smooth'})};
sc.addEventListener('scrollend',()=>lock=0);

// The backdrop: a skyline that grows with the years, in the same pixels as the figures.
const rnd=n=>{const v=Math.sin(n*127.1+11.7)*43758.5453;return v-Math.floor(v)};
const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
let COL={};const colours=()=>{const sh=css('--shore'),sea=dark?mix(css('--sea'),sh,.75):css('--sea');document.documentElement.style.setProperty('--sky',sea);COL=dark?{far:mix(sea,sh,.6),near:mix(sh,css('--coast'),.35),win:mix(sea,sh,.4),cloud:mix(sea,sh,.7),edge:css('--coast'),bg:css('--bg')}:{far:mix(sea,sh,.18),near:mix(sea,sh,.42),win:mix(sea,sh,.12),cloud:mix(sea,css('--card'),.55),edge:css('--shore'),bg:css('--bg')}};
// Landmarks: [year, width, how to draw it from its left edge].
const dome=(R,X,y,r,n)=>{for(let k=0;k<r;k++){const e=Math.round(Math.sqrt(r*r-k*k));R(X-e,y-k-1,2*e,1,n)}};
const MARKS={
us:[[1789.5,24,(R,X,G,T,n)=>{for(let k=0;k<5;k++)R(X+k*5,G-15,2,15,n);R(X-1,G-18,24,3,n);for(let k=0;k<5;k++)R(X+k*2,G-19-k,22-k*4,1,n)}],
 [1885.1,14,(R,X,G,T,n)=>{R(X+4,G-T*.8,4,T*.8,n);R(X+3,G-6,6,6,n);R(X+5,G-T*.8-3,2,3,n)}],
 [1969.5,24,(R,X,G,T,n,W)=>{const q=X+8,H=Math.round(T*.85);R(q,G-H*.6,8,H*.6,n);R(q+1,G-H*.85,6,H*.3,n);R(q+3,G-H,2,H*.2,n);R(q-3,G-7,14,5,n);R(q,G-H*.4,8,1,W);R(q-8,G-H*.75,3,H*.75,n);for(let y=0;y<H*.7;y+=6)R(q-5,G-y-6,5,1,n)}]],
tr:[1926,1942,1964,1997,2019].map(y=>[y,54,(R,X,G,T,n,W)=>{R(X+12,G-18,30,18,n);dome(R,X+27,G-18,13,n);R(X+26,G-34,2,4,n);dome(R,X+13,G-12,6,n);dome(R,X+41,G-12,6,n);for(const q of[X+2,X+49]){R(q,G-50,3,50,n);R(q-1,G-36,5,2,n);R(q+1,G-56,1,6,n)}for(let k=0;k<4;k++)R(X+16+k*6,G-10,3,5,W)}]).concat([
 [1953.8,52,(R,X,G,T,n)=>{R(X,G-3,52,3,n);R(X+3,G-6,46,3,n);R(X+5,G-38,42,8,n);for(let k=0;k<7;k++)R(X+6+k*6.2,G-31,3,26,n)}],
 [1973.8,84,(R,X,G,T,n)=>{const H=Math.round(T*.62);R(X,G-14,84,2,n);for(const q of[X+16,X+65]){R(q,G-H,3,H,n)}for(let k=0;k<=49;k++){const u=k/24.5-1;R(X+17+k,G-15-(H-16)*u*u,1,1,n);if(k%5===2)R(X+17+k,G-15-(H-16)*u*u,1,(H-16)*u*u+1,n)}for(let k=0;k<16;k++){R(X+16-k,G-H+k*(H-15)/16,1,2,n);R(X+67+k,G-H+k*(H-15)/16,1,2,n)}}],
 [1989.9,18,(R,X,G,T,n)=>{const H=Math.round(T*.75);R(X+6,G-H,6,H,n);R(X,G-H-2,18,6,n);R(X+3,G-H-6,12,4,n);R(X+8,G-H-14,2,8,n)}]]),
de:[[1950,40,(R,X,G,T,n,W)=>{const H=Math.round(T*.6);R(X+14,G-24,26,24,n);for(const q of[X,X+13]){R(q,G-H*.65,10,H*.65,n);for(let k=0;k<H*.35;k++){const e=Math.max(1,Math.round(5*(1-k/(H*.35))));R(q+5-e,G-H*.65-k,2*e,1,n)}}for(let k=0;k<3;k++)R(X+26+k*4,G-18,2,8,W)}],
 [1969.6,20,(R,X,G,T,n,W)=>{const H=Math.round(T*.9);R(X+9,G-H*.62,3,H*.62,n);R(X+7,G-10,7,10,n);dome(R,X+10.5,G-H*.62-3,6,n);for(let k=0;k<6;k++){const e=Math.round(Math.sqrt(36-k*k));R(X+10.5-e,G-H*.62-3+k,2*e,1,n)}R(X+5,G-H*.62-3,11,1,W);R(X+10,G-H,1,H*.32,n)}],
 [1989.8,54,(R,X,G,T,n)=>{R(X,G-26,54,7,n);R(X+14,G-30,26,4,n);for(let k=0;k<6;k++)R(X+3+k*9.2,G-19,3,19,n);R(X,G-2,54,2,n);R(X+20,G-35,14,5,n);R(X+25,G-39,4,4,n)}],
 [1999.3,56,(R,X,G,T,n,W)=>{R(X,G-20,56,20,n);R(X-1,G-26,8,26,n);R(X+49,G-26,8,26,n);R(X+20,G-24,16,4,n);dome(R,X+28,G-24,9,n);for(let k=1;k<9;k+=2)R(X+20+k/2,G-24-k,16-k,1,W);for(let k=0;k<7;k++)R(X+10+k*5.4,G-14,2,8,W)}]]};
const draw=()=>{
 const w=Math.ceil(Wd/z)+1,h=Math.ceil(Ht/z);if(!w||!h)return;if(bg.width!==w||bg.height!==h){bg.width=w;bg.height=h;bg.style.width=w*z+'px';bg.style.height=h*z+'px'}
 const c=bg.getContext('2d'),off=Math.round((sc.scrollLeft-Wd/2)/z),G=h-Math.round(66/z)-1,U=21,T=G*.92,n=COL.near,W=COL.win;c.clearRect(0,0,w,h);
 const R=(X,y,a,b,f)=>{c.fillStyle=f;const q=Math.round(X),r=Math.round(y);c.fillRect(q,r,Math.round(a),Math.round(y+b)-r)};
 const o1=Math.round(off*.3);for(let i=Math.floor(o1/70)-1;i<(o1+w)/70+1;i++){const X=i*70+rnd(i)*30-o1,y=6+rnd(i+.5)*G*.3,a=14+rnd(i+.2)*14|0;R(X,y,a,3,COL.cloud);R(X+4,y-2,a-9,2,COL.cloud)}
 const o2=Math.round(off*.55);for(let X=0;X<w;X++){const q=X+o2,t=Math.round(G*.22+Math.sin(q/41)*7+Math.sin(q/17+2)*3);R(X,G-t,1,t,COL.far)}
 const marks=MARKS[ID].map(([y,mw,f])=>[Math.round((y-Y0)*U-mw/2),mw,f]);
 for(let i=Math.floor(off/22)-3;i<(off+w)/22+2;i++){if(marks.some(([p,mw])=>i*22+20>p-2&&i*22<p+mw+2))continue;
  const X=i*22-off,yr=Y0+i*22/U,a=rnd(i+3.3),b=rnd(i+8.1);
  const tree=(q,s)=>{R(q+2*s,G-5*s,s,5*s,n);R(q,G-11*s,5*s,7*s,n);R(q+s,G-13*s,3*s,2*s,n)};
  const pine=q=>{R(q+3,G-3,1,3,n);for(let k=0;k<5;k++)R(q+3-Math.ceil(k*.8),G-15+k*2.5,1+2*Math.ceil(k*.8),3,n)};
  const house=q=>{R(q,G-11,15,11,n);for(let k=0;k<6;k++)R(q-1+k*1.4,G-12-k,17-k*2.8,1,n);R(q+11,G-20,2,6,n);R(q+2,G-8,3,3,W);R(q+9,G-8,3,3,W);R(q+6,G-5,3,5,W)};
  const tower=(q,ww,hh,st)=>{R(q,G-hh,ww,hh,n);if(st){R(q+2,G-hh-6,ww-4,6,n);R(q+ww/2-1,G-hh-14,1,8,n)}for(let y=G-hh+3;y<G-4;y+=5)for(let k=2;k<ww-2;k+=4)if(rnd(i*31+k+Math.round(G-y))>.35)R(q+k,y,2,2,W)};
  const plant=()=>{R(X,G-14,19,14,n);R(X+3,G-32-b*8,3,22+b*8,n);R(X+11,G-28,3,16,n);R(X+4,G-10,3,3,W);R(X+11,G-10,3,3,W)};
  const mill=()=>{R(X+9,G-T*.7,2,T*.7,n);const y=G-T*.7;for(let k=0;k<13;k++){R(X+9+k*.8,y+k*.5,2,1,n);R(X+9-k*.8,y+k*.5,2,1,n);R(X+9,y-k,1,1,n)}};
  if(ID!=='us'){const de=ID==='de';
   if(yr<1950)a<.5?house(X):a<.75?tree(X+b*6,1):pine(X+b*8);
   else if(yr<1975)a<.3?house(X):a<.42?tree(X+b*6,1):de&&a<.6?plant():tower(X+1,16,18+b*T*.25|0);
   else if(yr<2003)a<.18?house(X):de&&a<.3?plant():tower(X+1,15+(b*5|0),T*(.2+b*.3)|0);
   else if(a<(de?.4:.2))mill();else if(a<.5)tree(X+b*6,1);else tower(X,14+(b*7|0),T*(de?.2+b*.25:.3+b*.5)|0,!de&&b>.6)}
  else if(yr<1830){a<.45?pine(X+b*8):a<.75?house(X):tree(X+b*6,1)}
  else if(yr<1862){a<.3?pine(X+b*8):a<.75?house(X):(R(X+4,G-16,8,16,n),R(X+6,G-22,4,6,n),R(X+7,G-27,1,5,n),R(X+7,G-9,2,4,W))}
  else if(yr<1866){for(let k=0;k<10;k++)R(X+10-k*.9,G-12+k*1.2,1+k*1.8,2,n);R(X+10,G-17,1,6,n);R(X+11,G-17,4,3,n)}
  else if(yr<1885){a<.4?house(X):a<.7?(R(X,G-5,24,1,n),R(X+2,G-13,9,8,n),R(X+11,G-10,9,6,n),R(X+17,G-14,2,4,n),R(X+4,G-4,4,4,n),R(X+13,G-4,4,4,n)):tree(X+b*6,1)}
  else if(yr<1912)a<.5?plant():tower(X+2,14,18+b*T*.25|0);
  else if(yr<1946)tower(X+1,14+(b*6|0),T*(.3+a*.45)|0,a>.6);
  else if(yr<1968){a<.45?house(X+2):a<.65?(R(X+5,G-24,10,8,n),R(X+7,G-26,6,2,n),R(X+6,G-16,1,16,n),R(X+13,G-16,1,16,n)):tower(X+1,16,T*(.25+b*.3)|0)}
  else if(yr<2006)tower(X,15+(b*6|0),T*(.35+a*.55)|0,b>.75);
  else a<.3?mill():tower(X,14+(b*7|0),T*(.4+a*.5)|0,b>.6)}
 for(const[p,mw,f]of marks)if(p-off<w+4&&p-off+mw>-4)f(R,p-off,G,T,n,W);
 R(0,G,w,1,COL.edge);R(0,G+1,w,h,COL.bg)};

let raf=0,sliding=false;const onScroll=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;draw();if(!sliding)$('r').value=sc.scrollLeft;const m=mid();if(performance.now()>lock)pick(TERMS.reduce((a,b)=>Math.abs(b.m-m)<Math.abs(a.m-m)?b:a));})};
sc.addEventListener('scroll',onScroll,{passive:true});
$('r').addEventListener('pointerdown',()=>sliding=true);addEventListener('pointerup',()=>sliding=false);
$('r').addEventListener('input',()=>{lock=0;sc.scrollLeft=+$('r').value});
const step=d=>{const i=TERMS.indexOf(sel)+d;if(TERMS[i])go(TERMS[i])};
$('r').addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[e.key];if(d){e.preventDefault();step(d)}});
$('q').addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d&&!$('q').value){e.preventDefault();step(d)}});
// Drag with a mouse, or turn the wheel. Touch scrolls by itself.
let from=null;
sc.addEventListener('pointerdown',e=>{moved=false;lock=0;if(e.pointerType==='mouse'&&e.button===0)from={x:e.clientX,s:sc.scrollLeft}});
addEventListener('pointermove',e=>{if(!from)return;const d=e.clientX-from.x;if(Math.abs(d)>4){moved=true;sc.classList.add('drag')}if(moved)sc.scrollLeft=from.s-d});
addEventListener('pointerup',()=>{from=null;sc.classList.remove('drag')});
sc.addEventListener('wheel',e=>{lock=0;if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&!e.ctrlKey){e.preventDefault();sc.scrollLeft+=e.deltaY}},{passive:false});
const jump=d=>{const o=TERMS.filter(t=>!done(t.i)),l=o.length?o:TERMS,k=TERMS.indexOf(sel);go(d>0?l.find(t=>TERMS.indexOf(t)>k)||l[0]:l.findLast(t=>TERMS.indexOf(t)<k)||l.at(-1))};
$('pv').onclick=()=>jump(-1);$('nx').onclick=()=>jump(1);
const key=()=>{if(matchMedia('(hover:hover)').matches)$('q').focus({preventScroll:true})};
$('rand').onclick=()=>{const o=TERMS.filter(t=>!done(t.i)&&t!==sel);if(o.length)go(o[Math.random()*o.length|0]);key()};

const tell=(parts,bad)=>{const m=$('msg');m.replaceChildren(...(parts[0]?[el('b','',parts[0])]:[]),parts[1]||'');m.scrollTop=0;m.classList.remove('shake');if(bad){void m.offsetWidth;m.classList.add('shake')}};
let last=0;setInterval(()=>{const n=performance.now(),d=n-last;last=n;if(timed){if(S.on&&!S.over){$('t').textContent=face();if(S.ms>=LIMIT)over();else if(!S.told&&Date.now()-tried>20000)tellServer()}return}if(S.over||!S.on||document.hidden||$('d').open)return;S.ms+=Math.min(d,1500);$('t').textContent=clock(S.ms)},500);
addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>document.hidden&&save());
const start=()=>{if(timed&&!S.on){intro();return false}if(timed&&run()>=LIMIT){over();return false}if(!S.on){S.on=true;last=performance.now()}return true};
// The instructions: on the first visit to each game, and from the ? button. Closing them leads on to the start of a timed game.
const how=()=>{const [h,ok,ls]=HOW[ID];LS.set('guess-leader-how-'+ID,'1');ask(h,'',[[ok,shut,1]]);$('dp').hidden=true;$('how').replaceChildren(...ls.flatMap(([a,b])=>[el('dt','',a),el('dd','',b)]));$('how').hidden=false;$('d').addEventListener('close',()=>{if(timed&&!S.on)intro();else key()},{once:true})};$('hb').onclick=()=>how();
// What opens before a timed game: the rules, the scores so far and the button that starts the clock.
const intro=()=>{ask(M.h(M.min),M.p,[[M.go,()=>{shut();S=fresh();S.on=true;S.end=Date.now()+LIMIT;S.id=crypto.randomUUID();save();tellServer();all();tell([null,'']);const t=TERMS.find(t=>!done(t.i));t===sel?controls():go(t);key()},1],[M.not,()=>{shut();turn(false)}]]);board()};

const ask=(h,p,bs)=>{$('dh').textContent=h;$('dp').textContent=p;$('db').replaceChildren(...bs.map(([x,f,pri])=>{const b=el('button',pri?'pri':'',x);b.onclick=()=>f(b);return b}));for(const i of['sf','sm','top','th','an','how'])$(i).hidden=true;$('dp').hidden=false;if(!$('d').open)$('d').showModal()},shut=()=>$('d').close();
const over=()=>{if(S.over)return;run();S.over=true;save();all();const k=S.found.length,n=WHO.length,t=clock(S.ms),c=clean();tell([`${k} / ${n}, ${t}. `,L.after]);
 ask(k===n?L.full:timed&&S.ms>=LIMIT?M.up:L.over,L.res(k,n,c,t),[[L.see,shut,1],[L.copy,b=>navigator.clipboard?.writeText(L.share(k,n,c,t)+(timed?` (${M.w}${M.m(M.min)})`:'')+(HOST?'':`\n${location.origin}${location.pathname}#${ID}${timed?'-timed':'-open'}`)).then(()=>b.textContent=L.copied,()=>b.textContent=L.nocopy)],[L.again,again]]);
 if(timed&&API){if(k){$('nm').placeholder=M.nm;$('nm').setAttribute('aria-label',M.nm);$('nm').value=LS.get('ilce-game-v1-name')||'';$('sv').textContent=M.saveIt;$('an').textContent=M.anon;$('sf').hidden=$('an').hidden=false}send().catch(()=>{}).finally(board)}};
$('sf').onsubmit=async e=>{e.preventDefault();const n=$('nm').value.trim();if(!n){$('nm').focus();return}$('sv').disabled=true;const g=S;let t;try{const r=await send(n);LS.set('ilce-game-v1-name',n);if(g!==S)return;$('sf').hidden=true;t=r.held?M.heldS:M.saved(r.rank);list(r.top)}catch{t=M.failS}finally{$('sv').disabled=false}$('sm').textContent=t;$('sm').hidden=false};
const again=()=>{if(timed)return intro();shut();S=fresh();save();open(ID,false);key()};
const turn=t=>{LS.set('guess-leader-pick',t?'time':'open');if(t!==timed)open(ID,t);if(timed&&S.over)intro();key()};$('tm').onclick=()=>!timed||S.over||!S.on?turn(true):key();$('op').onclick=()=>timed&&turn(false);
$('end').onclick=()=>S.over?again():ask(L.sure,L.sureP,[[L.keep,shut],[L.end,()=>{shut();over()},1]]);
const settle=()=>{if(WHO.every((p,i)=>done(i))){const id=ID;setTimeout(()=>{if(ID===id)over()},timed?0:1800)}};

$('hint').onclick=()=>{const i=sel.i;if(done(i)||!start())return;const n=S.hints[i]||0;
 if(n<3){S.hints[i]=n+1;save();const c=clues(i);tell([L.clue+': ',c.reverse().join(' ')]);controls()}
 else{S.shown.push(i);save();all();tell(about(i));settle()}key()};
$('f').onsubmit=e=>{e.preventDefault();const i=sel.i;if(done(i)){if(TERMS.some(t=>!done(t.i)))jump(1);return}
 const raw=$('q').value.trim(),k=norm(raw),p=WHO[i];if(!k||!start())return;
 if(p.keys.has(k)){S.found.push(i);save();$('q').value='';all(i);tell([L.yes+p.n,`. ${p.f}`]);settle();return}
 const d=k.length>7?2:k.length>3?1:0,o=WHO.find(q=>q!==p&&q.keys.has(k));
 if(!o&&d&&[...p.keys].some(q=>q.length>3&&lev(k,q)<=d)){tell([null,L.near(raw)],1);return}
 S.tries[i]=(S.tries[i]||0)+1;save();tell([null,o?L.other(o.n):L.not(raw)],1);$('q').select()};

for(const b of document.querySelectorAll('[data-s]'))b.onclick=()=>{if(b.dataset.s!==ID){open(b.dataset.s);history.replaceState(null,'','#'+ID)}};
const vv=self.visualViewport,fit=()=>{if(vv&&vv.scale===1)document.documentElement.style.setProperty('--vh',vv.height+'px')};vv?.addEventListener('resize',fit);
const paintAll=()=>{theme();fit();colours();document.documentElement.style.setProperty('--z',z);draw()};
new MutationObserver(paintAll).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});mq.addEventListener('change',paintAll);
const hash=()=>{const h=location.hash.slice(1);const [id,t]=h.split('-');return Object.hasOwn(SETS,id)?[id,{timed:true,open:false}[t]]:null};
fit();colours();open(...hash()||[(Object.hasOwn(SETS,LS.get('guess-leader-set')||'')?LS.get('guess-leader-set'):'us')]);
addEventListener('hashchange',()=>{const h=hash();if(h&&(h[0]!==ID||h[1]!=null&&h[1]!==timed))open(...h)});
const ro=new ResizeObserver(()=>size());ro.observe($('stage'));key();
}
