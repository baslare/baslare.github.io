{
const $=i=>document.getElementById(i),D=document,KEY='region-map:v1',SITE=self.claude?null:'ilce-game-v1'; // SITE: settings shared with the games
const TX={en:{title:'Europe region painter',click:'Click',brush:'Brush',erase:'Erase',area:'District',prov:'Province',ctry:'Country',maps:'Maps',add:'New region',exp:'Export',oN:'Region names',oI:'Lines inside regions',oU:'District lines',oC:'Country borders',src:'Borders:',find:'Find a district, province or country',load:'Loading the map…',fail:'The map could not be loaded. Reload the page.',n:n=>n===1?'1 district':n.toLocaleString('en')+' districts',reg:n=>'Region '+n,zoom:'Show on map',del:'Delete',merge:'Merge into…',clear:'Empty it',more:'Colour and more',own:'Own',addB:'Add',none:'Nothing found.',map:n=>'Map '+n,newMap:'New empty map',dup:'Copy this map',delMap:'Delete this map',openF:'Open a saved map file',openFs:'A .json file you exported here',cur:'open now',regs:n=>n===1?'1 region':n+' regions',png:'Picture of the current view',pngs:'PNG, with the region names listed',pngF:'Picture of my regions',pngFs:'PNG, cropped to what you painted',svg:'Drawing of my regions',svgs:'SVG, for Illustrator, Inkscape or Figma',geo:'Map data',geos:'GeoJSON, one joined shape per region, for QGIS and similar',csv:'List of districts',csvs:'CSV, which district is in which region',file:'Map file',files:'JSON, to open here again on any device',close:'Close',empty:'Paint something first.',saved:'Exported.',notSaved:'The file was not saved.',bad:'That file is not a map from this tool.',opened:'Map opened.',gone:n=>n+' districts from this map are not in the current border data.',ex:'This is an example. Edit it, or start your own under Maps.',exT:'Example: Lake Constance',exA:'Around the lake',exB:'Upper Rhine',nostore:'This browser is not keeping your map. Export the map file before you leave.',sure:'Delete it? This cannot be undone.',yes:'Delete map',undo:'Undo',redo:'Redo',reset:'Reset',wiped:'All regions removed. Undo brings them back.',gone1:n=>`“${n}” deleted. Undo brings it back.`,home:'Games',dark:'Dark mode',share:'Share',shareP:'Anyone with this link sees the map as it is now. Changes you make later need a new link.',copy:'Copy link',copied:'Link copied.',send:'Send…',noCopy:'Select the link and copy it.',badL:'This map link is incomplete or damaged.',view:'You are looking at a shared map. If you change it, your own copy is saved under Maps.'},
tr:{title:'Avrupa bölge boyama',click:'Tıkla',brush:'Fırça',erase:'Sil',area:'İlçe',prov:'İl',ctry:'Ülke',maps:'Haritalar',add:'Yeni bölge',exp:'Dışa aktar',oN:'Bölge adları',oI:'Bölge içi çizgiler',oU:'İlçe çizgileri',oC:'Ülke sınırları',src:'Sınırlar:',find:'İlçe, il veya ülke ara',load:'Harita yükleniyor…',fail:'Harita yüklenemedi. Sayfayı yenile.',n:n=>n.toLocaleString('tr')+' ilçe',reg:n=>'Bölge '+n,zoom:'Haritada göster',del:'Sil',merge:'Şununla birleştir…',clear:'Boşalt',more:'Renk ve diğerleri',own:'Özel',addB:'Ekle',none:'Sonuç yok.',map:n=>'Harita '+n,newMap:'Yeni boş harita',dup:'Bu haritayı kopyala',delMap:'Bu haritayı sil',openF:'Kayıtlı harita dosyası aç',openFs:'Buradan dışa aktardığın .json dosyası',cur:'şu an açık',regs:n=>n+' bölge',png:'Şu anki görünümün resmi',pngs:'PNG, bölge adları listesiyle',pngF:'Bölgelerimin resmi',pngFs:'PNG, boyadığın yerlere göre kırpılmış',svg:'Bölgelerimin çizimi',svgs:'SVG; Illustrator, Inkscape veya Figma için',geo:'Harita verisi',geos:'GeoJSON, her bölge tek şekil; QGIS ve benzerleri için',csv:'İlçe listesi',csvs:'CSV, hangi ilçe hangi bölgede',file:'Harita dosyası',files:'JSON, başka bir cihazda yeniden açmak için',close:'Kapat',empty:'Önce bir yer boya.',saved:'Dışa aktarıldı.',notSaved:'Dosya kaydedilmedi.',bad:'Bu dosya bu aracın haritası değil.',opened:'Harita açıldı.',gone:n=>`Bu haritadaki ${n} ilçe güncel sınır verisinde yok.`,ex:'Bu bir örnek. Değiştirebilir ya da Haritalar altından kendi haritanı başlatabilirsin.',exT:'Örnek: Konstanz Gölü',exA:'Gölün çevresi',exB:'Yukarı Ren',nostore:'Bu tarayıcı haritanı saklamıyor. Çıkmadan önce harita dosyasını dışa aktar.',sure:'Silinsin mi? Bu geri alınamaz.',yes:'Haritayı sil',undo:'Geri al',redo:'Yinele',reset:'Sıfırla',wiped:'Bütün bölgeler silindi. Geri al ile geri gelir.',gone1:n=>`“${n}” silindi. Geri al ile geri gelir.`,home:'Oyunlar',dark:'Koyu mod',share:'Paylaş',shareP:'Bu linki açan herkes haritanın şu anki halini görür. Sonraki değişiklikler için yeni link gerekir.',copy:'Linki kopyala',copied:'Link kopyalandı.',send:'Gönder…',noCopy:'Linki seçip kopyala.',badL:'Bu harita linki eksik veya bozuk.',view:'Paylaşılan bir haritaya bakıyorsun. Değiştirirsen kendi kopyan Haritalar altına kaydedilir.'},
de:{title:'Europas Regionen malen',click:'Klicken',brush:'Pinsel',erase:'Radieren',area:'Kreis',prov:'Provinz',ctry:'Land',maps:'Karten',add:'Neue Region',exp:'Exportieren',oN:'Namen der Regionen',oI:'Linien in Regionen',oU:'Kreisgrenzen',oC:'Landesgrenzen',src:'Grenzen:',find:'Kreis, Provinz oder Land suchen',load:'Karte wird geladen…',fail:'Die Karte konnte nicht geladen werden. Lade die Seite neu.',n:n=>n===1?'1 Kreis':n.toLocaleString('de')+' Kreise',reg:n=>'Region '+n,zoom:'Zeigen',del:'Löschen',merge:'Verbinden mit…',clear:'Leeren',more:'Farbe und mehr',own:'Eigene',addB:'Dazu',none:'Nichts gefunden.',map:n=>'Karte '+n,newMap:'Neue leere Karte',dup:'Diese Karte kopieren',delMap:'Diese Karte löschen',openF:'Gespeicherte Kartendatei öffnen',openFs:'Eine .json-Datei, die du hier exportiert hast',cur:'gerade offen',regs:n=>n===1?'1 Region':n+' Regionen',png:'Bild der aktuellen Ansicht',pngs:'PNG, mit Liste der Regionen',pngF:'Bild meiner Regionen',pngFs:'PNG, zugeschnitten auf das Bemalte',svg:'Zeichnung meiner Regionen',svgs:'SVG, für Illustrator, Inkscape oder Figma',geo:'Kartendaten',geos:'GeoJSON, eine Fläche pro Region, für QGIS und Ähnliches',csv:'Liste der Kreise',csvs:'CSV, welcher Kreis in welcher Region liegt',file:'Kartendatei',files:'JSON, zum Öffnen auf jedem Gerät',close:'Schließen',empty:'Male zuerst etwas an.',saved:'Exportiert.',notSaved:'Die Datei wurde nicht gespeichert.',bad:'Diese Datei ist keine Karte aus diesem Werkzeug.',opened:'Karte geöffnet.',gone:n=>n+' Kreise dieser Karte fehlen in den aktuellen Grenzdaten.',ex:'Das ist ein Beispiel. Ändere es oder starte unter Karten deine eigene.',exT:'Beispiel: Bodensee',exA:'Rund um den See',exB:'Oberrhein',nostore:'Dieser Browser speichert deine Karte nicht. Exportiere die Kartendatei, bevor du gehst.',sure:'Löschen? Das lässt sich nicht rückgängig machen.',yes:'Karte löschen',undo:'Zurück',redo:'Vor',reset:'Leeren',wiped:'Alle Regionen gelöscht. Mit „Zurück“ kommen sie wieder.',gone1:n=>`„${n}“ gelöscht. Mit „Zurück“ kommt die Region wieder.`,home:'Spiele',dark:'Dunkler Modus',share:'Teilen',shareP:'Wer diesen Link öffnet, sieht die Karte, wie sie jetzt ist. Für spätere Änderungen brauchst du einen neuen Link.',copy:'Link kopieren',copied:'Link kopiert.',send:'Senden…',noCopy:'Markiere den Link und kopiere ihn.',badL:'Dieser Kartenlink ist unvollständig oder beschädigt.',view:'Du siehst eine geteilte Karte. Wenn du sie änderst, wird deine eigene Kopie unter Karten gespeichert.'}};
const PAL=['#d1495b','#edae49','#00798c','#6a4c93','#66a182','#f08a4b','#2e6fab','#c777a8','#8d6b4f','#9bbf3d','#3f4f8f','#4fb8b0','#b23a2e'];
const el=(t,p={},...k)=>{const e=D.createElement(t);for(const a in p)a in e&&a!=='list'?e[a]=p[a]:e.setAttribute(a,p[a]);e.append(...k);return e};
const css=v=>{const p=el('span');p.style.cssText='display:none;color:var('+v+')';D.body.append(p);const c=getComputedStyle(p).color;p.remove();return c};
let S={maps:[],cur:0,lang:'en',tool:'click',size:0,oN:true,oI:true,oU:true,oC:true},stored=true;
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&Array.isArray(s.maps))S={...S,...s}}catch{stored=false}
// ?lang=de (or en, tr) in a link sets the language for this visit: it goes before the saved one, and stays until the tab closes or another language is picked.
const visitLang=()=>{const k='ilce-game-v1-lang-visit';try{const u=new URL(location.href),q=u.searchParams.get('lang');if(q!==null){u.searchParams.delete('lang');history.replaceState(history.state,'',u);const l=q.toLowerCase().slice(0,2);if(['tr','en','de'].includes(l))sessionStorage.setItem(k,l)}return sessionStorage.getItem(k)}catch{return null}},endVisitLang=()=>{try{sessionStorage.removeItem('ilce-game-v1-lang-visit')}catch{}};
if(SITE)try{S.lang=visitLang()||localStorage.getItem(SITE+'-lang')||S.lang}catch{}if(!TX[S.lang])S.lang='en';
const isDark=()=>D.documentElement.dataset.theme==='dark';
let T=TX[S.lang],U=[],P=[],A=[],own,regs=[],act=0,openR=-1,past=[],next=[],ids=new Map(),missing=[];
let CN;const setCN=()=>{try{CN=new Intl.DisplayNames([S.lang],{type:'region'})}catch{CN=null}};
const cname=c=>{try{return CN.of(c)}catch{return c}};
const nm=a=>S.lang==='tr'?(a[2]||a[1]||a[0]):(a[1]||a[0]);
const uname=u=>nm(u.nm),pname=p=>nm(P[p]);
const fold=s=>s.toLowerCase().replace(/ı/g,'i').replace(/ß/g,'ss').replace(/ø/g,'o').replace(/ł/g,'l').replace(/đ/g,'d').replace(/æ/g,'ae').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const km=a=>Math.round(a).toLocaleString(S.lang)+' km²';

/* ---------- map data ---------- */
let chains={},countries=[],pmem=[],cmem={},ctxP,lakeP,aL,aR,LV;
const TOL=[0,1.2,4];           // km between kept points, per level of detail
function decode(d){
 const [sx,sy,tx,ty]=d.t;                    // metres; the page works in km with y down
 const dec=a=>{const o=new Float64Array(a.length);let x=0,y=0;for(let i=0;i<a.length;i+=2){x+=a[i];y+=a[i+1];o[i]=(x*sx+tx)/1000;o[i+1]=-(y*sy+ty)/1000}return o};
 A=d.arcs.map(dec);P=d.parents;
 LV=[A,...TOL.slice(1).map(t=>A.map(a=>thin(a,t)))];
 aL=new Int32Array(A.length).fill(-1);aR=new Int32Array(A.length).fill(-1);
 U=d.units.map((r,i)=>{
  const u={id:r[0],c:r[1],p:r[2],nm:[r[3],r[4],r[5]],a:r[6],g:r[7],b:[1e9,1e9,-1e9,-1e9]};ids.set(u.id,i);
  let best=-1;
  for(const poly of u.g)poly.forEach((ring,k)=>{let s=0,cx=0,cy=0,x0,y0,fx,fy;
   for(const j of ring){const a=A[j<0?~j:j];if(aL[j<0?~j:j]<0)aL[j<0?~j:j]=i;else if(aL[j<0?~j:j]!==i)aR[j<0?~j:j]=i;
    const n=a.length/2;for(let q=0;q<n;q++){const w=j<0?n-1-q:q,x=a[2*w],y=a[2*w+1];
     if(x<u.b[0])u.b[0]=x;if(y<u.b[1])u.b[1]=y;if(x>u.b[2])u.b[2]=x;if(y>u.b[3])u.b[3]=y;
     if(fx===undefined){fx=x;fy=y}else{const c=(x0-fx)*(y-fy)-(x-fx)*(y0-fy);s+=c;cx+=c*(x0+x-2*fx);cy+=c*(y0+y-2*fy)}x0=x;y0=y}}
   if(!k&&Math.abs(s)>best){best=Math.abs(s);u.x=s?fx+cx/(3*s):fx;u.y=s?fy+cy/(3*s):fy}});
  (cmem[u.c]=cmem[u.c]||[]).push(i);if(u.p>=0)(pmem[u.p]=pmem[u.p]||[]).push(i);return u});
 countries=Object.keys(cmem);
 ctxP=LV.map(l=>{const p=new Path2D();for(const poly of d.ctx)for(const r of poly)ring(p,l,r);return p});
 const L=d.lakes.map(dec);lakeP=TOL.map(t=>{const p=new Path2D();for(const a of L)trace(p,t?thin(a,t):a,false,true),p.closePath();return p});
}
function thin(a,t){const n=a.length;if(n<=4)return a;const o=[a[0],a[1]];let x=a[0],y=a[1];for(let i=2;i<n-2;i+=2){const dx=a[i]-x,dy=a[i+1]-y;if(dx*dx+dy*dy>=t*t){x=a[i];y=a[i+1];o.push(x,y)}}o.push(a[n-2],a[n-1]);return Float64Array.from(o)}
function trace(p,a,rev,move){const n=a.length/2;for(let q=0;q<n;q++){const w=rev?n-1-q:q;if(!q){if(move)p.moveTo(a[2*w],a[2*w+1])}else p.lineTo(a[2*w],a[2*w+1])}}
function ring(p,l,r){r.forEach((j,k)=>trace(p,l[j<0?~j:j],j<0,!k));p.closePath()}
// Outer rings of a set of districts: arcs used by exactly one side, chained end to end.
function outline(list){
 const seen=new Map();for(const i of list)for(const poly of U[i].g)for(const r of poly)for(const j of r){const k=j<0?~j:j;if(seen.has(k))seen.set(k,null);else seen.set(k,j)}
 const start=new Map(),key=(a,e)=>e?a[a.length-2]+','+a[a.length-1]:a[0]+','+a[1],use=[];
 for(const j of seen.values())if(j!==null){use.push(j);const s=key(A[j<0?~j:j],j<0);(start.get(s)||start.set(s,[]).get(s)).push(j)}
 const done=new Set(),rings=[];
 for(const f of use){if(done.has(f))continue;const r=[];let j=f;const home=key(A[f<0?~f:f],f<0);
  while(j!==undefined&&!done.has(j)){done.add(j);r.push(j);const e=key(A[j<0?~j:j],j>=0);if(e===home)break;j=(start.get(e)||[]).find(x=>!done.has(x))}
  rings.push(r)}
 return rings}
const pathOf=(rings,l)=>{const p=new Path2D();for(const r of rings)ring(p,LV[l],r);return p};
let land,lineU,lineP,lineC,coast;
function base(){
 land=countries.map(c=>{const r=outline(cmem[c]),b=[1e9,1e9,-1e9,-1e9];for(const i of cmem[c]){const u=U[i].b;b[0]=Math.min(b[0],u[0]);b[1]=Math.min(b[1],u[1]);b[2]=Math.max(b[2],u[2]);b[3]=Math.max(b[3],u[3])}return{c,b,p:LV.map((_,l)=>pathOf(r,l))}});
 // lines are cut into tiles so that a zoomed-in view only strokes what is near it
 const mk=()=>LV.map(()=>new Map());lineU=mk();lineP=mk();lineC=mk();coast=mk();
 for(let k=0;k<A.length;k++){const a=aL[k],b=aR[k];if(a<0)continue;
  const g=b<0?coast:U[a].c!==U[b].c?lineC:U[a].p!==U[b].p&&U[a].p>=0?lineP:lineU;
  LV.forEach((l,q)=>{const s=l[k],t=Math.floor(s[0]/400)+','+Math.floor(s[1]/400);let o=g[q].get(t);if(!o)g[q].set(t,o={p:new Path2D(),b:[1e9,1e9,-1e9,-1e9]});trace(o.p,s,false,true);
   for(let i=0;i<s.length;i+=2){if(s[i]<o.b[0])o.b[0]=s[i];if(s[i+1]<o.b[1])o.b[1]=s[i+1];if(s[i]>o.b[2])o.b[2]=s[i];if(s[i+1]>o.b[3])o.b[3]=s[i+1]}})}
}
function inside(i,x,y){let c=false;for(const poly of U[i].g)for(const r of poly)for(const j of r){const a=A[j<0?~j:j];for(let q=2;q<a.length;q+=2){const y1=a[q-1],y2=a[q+1];if((y1>y)!==(y2>y)&&x<(a[q]-a[q-2])*(y-y1)/(y2-y1)+a[q-2])c=!c}}return c}
function pick(x,y){for(let i=0;i<U.length;i++){const b=U[i].b;if(x>=b[0]&&x<=b[2]&&y>=b[1]&&y<=b[3]&&inside(i,x,y))return i}return -1}
const group=(i,s=S.size)=>i<0?[]:s===2?cmem[U[i].c]:s===1&&U[i].p>=0?pmem[U[i].p]:[i];

/* ---------- state ---------- */
const M=()=>S.maps[S.cur];
const members=k=>{const o=[];for(let i=0;i<own.length;i++)if(own[i]===k)o.push(i);return o};
function pack(){const u=regs.map(()=>[]);for(let i=0;i<own.length;i++)if(own[i]>=0)u[own[i]].push(U[i].id);return regs.map((r,k)=>({name:r.name,color:r.color,u:[...u[k],...(r.x||[])]}))}
let st;function save(){M().regions=pack();clearTimeout(st);st=setTimeout(flush,150)}
function flush(){clearTimeout(st);try{const k=S.maps.filter(m=>!m.tmp);localStorage.setItem(KEY,JSON.stringify({...S,maps:k,cur:Math.max(0,M().tmp?0:k.indexOf(M()))}))}catch{if(stored)toast(T.nostore);stored=false}}
addEventListener('pagehide',()=>U.length&&flush());
function openMap(k){S.cur=k;own=new Int16Array(U.length).fill(-1);let lost=0;
 regs=(M().regions||[]).map((r,n)=>{const x=[];for(const id of r.u||[]){const i=ids.get(id);if(i===undefined)x.push(id);else own[i]=n}lost+=x.length;return{name:String(r.name??''),color:/^#[0-9a-f]{6}$/i.test(r.color)?r.color:PAL[n%PAL.length],x}});
 if(!regs.length)regs.push({name:T.reg(1),color:PAL[0]});
 act=0;openR=-1;past=[];next=[];$('mt').value=M().title;dirtyAll();side();if(lost)toast(T.gone(lost))}
const snap=()=>({own:own.slice(),regs:regs.map(r=>({...r})),act});
function keep(){if(M().tmp){M().tmp=undefined;plainUrl();$('ex').hidden=true}}
function mark(s=snap()){keep();past.push(s);if(past.length>100)past.shift();next=[]}
function restore(a,b){if(!a.length)return;$('toast').hidden=true;openR=-1;b.push(snap());const s=a.pop();own=s.own;regs=s.regs;act=Math.min(s.act,regs.length-1);dirtyAll();side();save()}
let shapes=[];const dirty=k=>{shapes[k]=null},dirtyAll=()=>{shapes=[];redraw()};
function shape(k){if(shapes[k])return shapes[k];const m=members(k);if(!m.length)return shapes[k]={n:0,m,a:0};
 const b=[1e9,1e9,-1e9,-1e9];let a=0,x=0,y=0;for(const i of m){const u=U[i];a+=u.a;x+=u.x*u.a;y+=u.y*u.a;b[0]=Math.min(b[0],u.b[0]);b[1]=Math.min(b[1],u.b[1]);b[2]=Math.max(b[2],u.b[2]);b[3]=Math.max(b[3],u.b[3])}
 x/=a;y/=a;if(!m.some(i=>x>=U[i].b[0]&&x<=U[i].b[2]&&y>=U[i].b[1]&&y<=U[i].b[3]&&inside(i,x,y))){let q=1/0,bx,by;for(const i of m){const u=U[i],w=(u.x-x)**2+(u.y-y)**2;if(w<q){q=w;bx=u.x;by=u.y}}x=bx;y=by}
 const r=outline(m);return shapes[k]={n:m.length,m,a,b,x,y,r,p:[]}}
const sp=(s,l)=>s.p[l]||(s.p[l]=pathOf(s.r,l));
function assign(list,k){let ch=false;for(const i of list)if(own[i]!==k){if(own[i]>=0)dirty(own[i]);if(k>=0)dirty(k);own[i]=k;ch=true}if(ch)redraw();return ch}

/* ---------- drawing ---------- */
const cv=$('cv'),cx=cv.getContext('2d');let W=0,H=0,dpr=1,V={k:.1,x:0,y:0},hov=[],col={},raf=0;
const redraw=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;if(U.length&&W)paint(cx,W,H,V,dpr)})};
const colours=()=>{for(const c of['sea','land','ctx','unit','prov','coast','ctry','ink','card'])col[c]=css('--'+c);redraw()};
const dark=h=>{const n=parseInt(h.slice(1),16),f=v=>Math.round(v*.55);return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`};
function paint(c,w,h,v,d,ex){
 const k=v.k,l=k>1.1?0:k>.32?1:2,vb=[-v.x/k,-v.y/k,(w-v.x)/k,(h-v.y)/k],on=b=>b[2]>=vb[0]&&b[0]<=vb[2]&&b[3]>=vb[1]&&b[1]<=vb[3];
 c.setTransform(d,0,0,d,0,0);c.fillStyle=col.sea;c.fillRect(0,0,w,h);
 c.setTransform(k*d,0,0,k*d,v.x*d,v.y*d);c.lineJoin='round';c.lineCap='round';
 c.fillStyle=col.ctx;c.fill(ctxP[l],'evenodd');
 c.fillStyle=col.land;for(const s of land)if(on(s.b))c.fill(s.p[l],'evenodd');
 const lines=(g,s,px,al=1)=>{c.strokeStyle=s;c.lineWidth=px/k;c.globalAlpha=al;for(const t of g[l].values())if(on(t.b))c.stroke(t.p);c.globalAlpha=1};
 const fills=()=>{regs.forEach((r,i)=>{const s=shape(i);if(s.n&&on(s.b)){c.fillStyle=r.color;c.fill(sp(s,l),'evenodd')}})};
 const thinLines=()=>{if(S.oU)lines(lineU,col.unit,Math.min(.9,.25+k*.7),Math.min(1,.35+k));lines(lineP,col.prov,Math.min(1.3,.5+k*.5))};
 if(S.oI){fills();thinLines()}else{thinLines();fills()}
 c.fillStyle=col.sea;c.fill(lakeP[l],'evenodd');
 lines(coast,col.coast,.8);if(S.oC)lines(lineC,col.ctry,Math.min(1.8,.8+k*.5));
 regs.forEach((r,i)=>{const s=shape(i);if(s.n&&on(s.b)){c.strokeStyle=dark(r.color);c.lineWidth=(k>.3?2.2:1.5)/k;c.stroke(sp(s,l))}});
 if(!ex&&hov.length){const p=hov.p||(hov.p=pathOf(outline(hov),0));c.strokeStyle=col.ink;c.lineWidth=2.2/k;c.stroke(p)}
 c.setTransform(d,0,0,d,0,0);
 if(S.oN){c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
  regs.forEach((r,i)=>{const s=shape(i);if(!s.n||!r.name)return;const X=s.x*k+v.x,Y=s.y*k+v.y;if(X<-80||Y<-20||X>w+80||Y>h+20)return;
   const z=Math.max(12,Math.min(22,Math.sqrt(s.a)*k/7));if(z===12&&Math.sqrt(s.a)*k<16&&!ex)return;c.font=`500 ${z}px "Asap Condensed",system-ui,sans-serif`;
   const n=parseInt(r.color.slice(1),16),lt=(n>>16)*.3+(n>>8&255)*.59+(n&255)*.11>150;c.strokeStyle=lt?'#fffc':'#000a';c.fillStyle=lt?'#1d2033':'#fff';c.lineWidth=z/5;c.strokeText(r.name,X,Y);c.fillText(r.name,X,Y)})}
}
function fit(b,w=W,h=H,pad=30){const k=Math.min((w-2*pad)/Math.max(b[2]-b[0],20),(h-2*pad)/Math.max(b[3]-b[1],20),20);return{k,x:w/2-k*(b[0]+b[2])/2,y:h/2-k*(b[1]+b[3])/2}}
const HOME=[2500,-5400,7000,-900];
const bounds=l=>{const b=[1e9,1e9,-1e9,-1e9];for(const i of l){const u=U[i].b;b[0]=Math.min(b[0],u[0]);b[1]=Math.min(b[1],u[1]);b[2]=Math.max(b[2],u[2]);b[3]=Math.max(b[3],u[3])}return b};
function zoom(f,x=W/2,y=H/2){const k=Math.max(.04,Math.min(20,V.k*f));f=k/V.k;V={k,x:x-(x-V.x)*f,y:y-(y-V.y)*f};redraw()}
let sized=false;const ro=new ResizeObserver(()=>{const w=$('map').clientWidth,h=$('map').clientHeight;if(!w||!h)return;dpr=Math.min(2,devicePixelRatio||1);if(sized){V.x+=(w-W)/2;V.y+=(h-H)/2}W=w;H=h;cv.width=w*dpr;cv.height=h*dpr;if(!sized&&U.length){sized=true;V=fit(HOME,W,H,0);const l=[];own.forEach((v,i)=>v>=0&&l.push(i));if(l.length)V=fit(bounds(l),W,H,40)}if(U.length&&W)paint(cx,W,H,V,dpr)});

/* ---------- pointer ---------- */
const pts=new Map();let stroke=null,moved=false,pinch=null,sp0=null,space=false,last=null;
const at=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]},toMap=(x,y)=>[(x-V.x)/V.k,(y-V.y)/V.k];
function cancel(){if(stroke){own=stroke.s.own;regs=stroke.s.regs;stroke=null;dirtyAll()}}
function dab(x,y){let[x0,y0]=last||[x,y];const n=Math.max(1,Math.ceil(Math.hypot(x-x0,y-y0)/5));for(let q=1;q<=n;q++){const i=pick(...toMap(x0+(x-x0)*q/n,y0+(y-y0)*q/n));if(i>=0)stroke.ch=assign(group(i),stroke.k)||stroke.ch}last=[x,y]}
cv.addEventListener('pointerdown',e=>{if(!U.length)return;D.activeElement?.blur?.();$('hits').hidden=true;cv.setPointerCapture(e.pointerId);const p=at(e);pts.set(e.pointerId,p);
 if(pts.size===2){cancel();moved=true;const[a,b]=[...pts.values()];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),m:[(a[0]+b[0])/2,(a[1]+b[1])/2]};return}
 if(pts.size>2)return;moved=false;sp0=p;last=null;
 if(S.tool!=='click'&&e.button===0&&!space){stroke={s:snap(),k:S.tool==='erase'?-1:act,ch:false};if(e.pointerType==='mouse')dab(...p)}});
cv.addEventListener('pointermove',e=>{if(!U.length)return;const p=at(e),o=pts.get(e.pointerId);
 if(!o){if(e.pointerType==='mouse')hover(p);return}
 pts.set(e.pointerId,p);
 if(pinch&&pts.size===2){const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];V.x+=m[0]-pinch.m[0];V.y+=m[1]-pinch.m[1];zoom(d/pinch.d,...m);pinch={d,m};return}
 if(pinch)return;
 if(!moved&&Math.hypot(p[0]-sp0[0],p[1]-sp0[1])<5)return;
 if(!moved){moved=true;if(stroke&&!last)dab(...sp0);$('tip').hidden=true;hov=[]}
 if(stroke)dab(...p);else{cv.className='drag';V.x+=p[0]-o[0];V.y+=p[1]-o[1];redraw()}});
function up(e){if(!pts.delete(e.pointerId))return;cls();if(pinch){if(!pts.size)pinch=null;return}
 if(e.type==='pointercancel'){cancel();return}
 const p=at(e);
 if(stroke){if(!last)dab(...p);const s=stroke;stroke=null;if(s.ch){mark(s.s);side();save()}}
 else if(!moved&&e.button===0){const l=group(pick(...toMap(...p)));if(l.length){const s=snap(),k=l.every(i=>own[i]===act)?-1:act;if(assign(l,k)){mark(s);side();save()}}}
 if(e.pointerType==='mouse')hover(p);else if(!moved)hover(p,true)}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('pointerleave',()=>{if(!pts.size){hov=[];$('tip').hidden=true;redraw()}});
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('wheel',e=>{e.preventDefault();$('tip').hidden=true;zoom(Math.exp(-e.deltaY*(e.deltaMode?.05:e.ctrlKey?.01:.0018)),...at(e))},{passive:false});
let tt;function hover(p,touch){const i=pick(...toMap(...p)),t=$('tip');clearTimeout(tt);if(i<0){hov=[];t.hidden=true;redraw();return}
 const l=group(i);if(hov[0]!==l[0]||hov.length!==l.length){hov=touch?[]:l.slice();redraw()}
 const u=U[i],ar=l.reduce((s,j)=>s+U[j].a,0),head=S.size===2?cname(u.c):S.size===1&&u.p>=0?pname(u.p):uname(u),loc=S.size?'':u.nm[0]!==head?u.nm[0]:'';
 t.replaceChildren(el('b',{textContent:head}));if(loc)t.append(el('div',{textContent:loc}));
 t.append(el('div',{textContent:[S.size<1&&u.p>=0&&pname(u.p)!==head?pname(u.p):'',S.size<2?cname(u.c):'',km(ar)].filter(Boolean).join(' · ')}));
 if(own[i]>=0){const q=el('i');q.style.background=regs[own[i]].color;t.append(el('div',{},q,regs[own[i]].name))}
 t.hidden=false;const w=t.offsetWidth,h=t.offsetHeight;t.style.left=Math.max(4,Math.min(W-w-4,p[0]+(p[0]+w+24>W?-w-14:14)))+'px';t.style.top=Math.max(4,Math.min(H-h-4,p[1]+(p[1]+h+24>H?-h-14:14)))+'px';if(touch)tt=setTimeout(()=>t.hidden=true,1800)}
const cls=()=>{cv.className=S.tool==='click'||space?'':'brush'};

/* ---------- panel ---------- */
function toast(m){const t=$('toast');t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,4000)}
const stat=k=>{const s=shape(k);return s.n?T.n(s.n)+' · '+km(s.a):T.n(0)};
function side(){const L=$('list'),y=L.scrollTop;
 L.replaceChildren(...regs.map((r,k)=>{
  const sw=el('button',{className:'sw',title:T.more,ariaLabel:T.more,onclick(){setAct(k);openR=openR===k?-1:k;side()}});sw.style.background=r.color;
  const inp=el('input',{type:'text',value:r.name,maxLength:40,ariaLabel:T.reg(k+1),onfocus(){setAct(k);inp.s=snap()},oninput(){r.name=inp.value;if(inp.s){mark(inp.s);inp.s=null;btns()}save();redraw();mob()},onkeydown(e){if(e.key==='Enter')inp.blur()}});
  const d=el('div',{className:'r'+(k===act?' on':'')},el('div',{className:'row'},sw,inp,el('button',{className:'x',textContent:'✕',title:T.del,ariaLabel:T.del+': '+(r.name||T.reg(k+1)),onclick(){remove(k)}})),el('div',{className:'st',textContent:stat(k),onclick(){setAct(k)}}));
  if(openR===k){
   const ci=el('input',{type:'color',value:r.color,ariaLabel:T.own,onchange(){mark();r.color=ci.value;dirtyAll();side();save()}});
   const mg=el('select',{ariaLabel:T.merge,onchange(){const j=+mg.value;mark();for(const i of members(k))own[i]=j;regs[j].x=[...(regs[j].x||[]),...(r.x||[])];drop(k);act=j>k?j-1:j;openR=-1;dirtyAll();side();save()}},el('option',{value:'',textContent:T.merge}),...regs.map((q,j)=>j===k?null:el('option',{value:j,textContent:q.name||T.reg(j+1)})).filter(Boolean));mg.disabled=regs.length<2;
   d.append(el('div',{className:'more'},el('div',{className:'pal'},...PAL.map(c=>{const b=el('button',{ariaLabel:c,ariaPressed:String(c===r.color),onclick(){mark();r.color=c;dirtyAll();side();save()}});b.style.background=c;return b}),el('label',{},T.own,ci)),mg,
    el('div',{className:'row'},el('button',{textContent:T.zoom,disabled:!shape(k).n,onclick(){V=fit(shape(k).b);redraw();if(innerWidth<821)fold0(false)}}),el('button',{textContent:T.clear,disabled:!shape(k).n,onclick(){mark();assign(members(k),-1);side();save()}}))))}
  return d}));
 L.scrollTop=y;$('ex').hidden=!M().tmp&&(!M().ex||!own.some(v=>v>=0));$('ex').textContent=M().tmp?T.view:T.ex;btns();mob()}
function drop(k){regs.splice(k,1);for(let i=0;i<own.length;i++)if(own[i]>k)own[i]--}
function remove(k){const n=regs[k].name||T.reg(k+1);mark();assign(members(k),-1);drop(k);if(!regs.length)regs.push({name:T.reg(1),color:PAL[0]});act=Math.max(0,Math.min(act>k?act-1:act,regs.length-1));openR=-1;dirtyAll();side();save();toast(T.gone1(n))}
function reset(){mark();own.fill(-1);regs=[{name:T.reg(1),color:PAL[0]}];act=0;openR=-1;dirtyAll();side();save();toast(T.wiped)}
function setAct(k){act=k;[...$('list').children].forEach((d,i)=>d.classList.toggle('on',i===k));mob()}
const btns=()=>{$('undo').disabled=!past.length;$('redo').disabled=!next.length;$('reset').disabled=regs.length<2&&!own.some(v=>v>=0)};
const mob=()=>{const h=$('hs'),r=regs[act];h.children[0].style.background=r.color;h.children[1].textContent=(r.name||T.reg(act+1))+' · '+T.n(shape(act).n)};
function fold0(o){$('side').classList.toggle('open',o);$('hs').ariaExpanded=String(o);$('hs').children[2].textContent=o?'▾':'▴'}
$('hs').onclick=()=>fold0(!$('side').classList.contains('open'));
function add(){mark();const used=regs.map(r=>r.color),c=PAL.find(c=>!used.includes(c))||PAL[regs.length%PAL.length];let n=regs.length+1;while(regs.some(r=>r.name===T.reg(n)))n++;regs.push({name:T.reg(n),color:c});act=regs.length-1;openR=-1;side();save();$('list').lastChild.scrollIntoView({block:'nearest'})}
$('add').onclick=add;$('reset').onclick=reset;$('undo').onclick=()=>restore(past,next);$('redo').onclick=()=>restore(next,past);
$('mt').oninput=()=>{keep();M().title=$('mt').value;save()};
$('zi').onclick=()=>zoom(1.6);$('zo').onclick=()=>zoom(1/1.6);$('zr').onclick=()=>{V=fit(HOME,W,H,0);redraw()};
function seg(id,key,num){for(const b of $(id).children)b.onclick=()=>{S[key]=num?+b.dataset.v:b.dataset.v;segs();cls();save()}}
const segs=()=>{for(const[i,k]of[['tools','tool'],['size','size']])for(const b of $(i).children)b.ariaPressed=String(b.dataset.v===String(S[k]))};
seg('tools','tool');seg('size','size',true);
for(const o of['oN','oI','oU','oC'])$(o).onchange=()=>{S[o]=$(o).checked;redraw();save()};
addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)&&e.target.type!=='checkbox'||$('dlg').open||!U.length)return;
 const k=e.key.toLowerCase();if((e.ctrlKey||e.metaKey)&&k==='z'){e.preventDefault();e.shiftKey?restore(next,past):restore(past,next)}else if((e.ctrlKey||e.metaKey)&&k==='y'){e.preventDefault();restore(next,past)}
 else if(k===' '&&e.target.tagName!=='BUTTON'){space=true;cls();e.preventDefault()}else if(k==='+'||k==='=')zoom(1.4);else if(k==='-')zoom(1/1.4)});
addEventListener('keyup',e=>{if(e.key===' '){space=false;cls()}});

/* ---------- search ---------- */
let idx;function find(){const q=fold($('q').value.trim()),h=$('hits');if(q.length<2){h.hidden=true;return}
 idx=idx||[...countries.map(c=>({l:cmem[c],t:2,k:c,s:['en','tr','de'].map(x=>{try{return fold(new Intl.DisplayNames([x],{type:'region'}).of(c))}catch{return''}})})),...P.map((p,i)=>({l:pmem[i],t:1,k:i,s:p.filter(Boolean).map(fold)})).filter(o=>o.l),...U.map((u,i)=>({l:[i],t:0,k:i,s:u.nm.filter(Boolean).map(fold)}))];
 const o=[];for(const e of idx){let r=9;for(const s of e.s){const p=s.indexOf(q);if(p===0)r=Math.min(r,s===q?0:1);else if(p>0)r=Math.min(r,/[\s\-(/]/.test(s[p-1])?2:4)}if(r<9)o.push([r*3-e.t,e])}
 o.sort((a,b)=>a[0]-b[0]||a[1].s[0].length-b[1].s[0].length);
 h.replaceChildren(...o.slice(0,20).map(([,e])=>{const i=e.l[0],u=U[i],n=e.t===2?cname(u.c):e.t===1?pname(u.p):uname(u),sub=e.t===2?T.ctry+' · '+T.n(e.l.length):e.t===1?T.prov+' · '+cname(u.c)+' · '+T.n(e.l.length):[u.p>=0?pname(u.p):'',cname(u.c)].filter(Boolean).join(' · ');
  return el('div',{},el('button',{className:'go',onclick(){V=fit(bounds(e.l),W,H,Math.min(W,H)*(e.t?.1:.3));hov=e.l.slice();h.hidden=true;redraw()}},n,el('small',{textContent:sub})),el('button',{textContent:T.addB,onclick(){const s=snap();if(assign(e.l,act)){mark(s);side();save()}V=fit(bounds(e.l),W,H,Math.min(W,H)*(e.t?.1:.3));redraw()}}))}));
 if(!o.length)h.append(el('p',{textContent:T.none}));h.hidden=false}
$('q').oninput=find;$('q').onfocus=find;$('q').onkeydown=e=>{if(e.key==='Escape')$('hits').hidden=true;if(e.key==='Enter')$('hits').querySelector('.go')?.click()};
addEventListener('pointerdown',e=>{if(!e.target.closest('.find'))$('hits').hidden=true});

/* ---------- maps and export ---------- */
const item=(t,s,f,p={})=>el('button',{...p,onclick:f},t,el('small',{textContent:s}));
function dlg(t,...k){$('dh').textContent=t;$('db').replaceChildren(...k,el('button',{textContent:T.close,onclick(){$('dlg').close()}}));if(!$('dlg').open)$('dlg').showModal()}
const shut=f=>()=>{$('dlg').close();f()};
function newMap(m){dropShared();plainUrl();flush();S.maps.push(m);openMap(S.maps.length-1);save()}
$('maps').onclick=()=>dlg(T.maps,...S.maps.map((m,k)=>item(m.title||T.map(k+1),T.regs((m.regions||[]).length)+(k===S.cur?' · '+T.cur:''),shut(()=>{if(m!==M()){dropShared();plainUrl()}openMap(S.maps.indexOf(m));const l=[];for(let i=0;i<own.length;i++)if(own[i]>=0)l.push(i);if(l.length)V=fit(bounds(l));redraw();save()}))),
 item(T.newMap,'',shut(()=>newMap({title:T.map(S.maps.length+1),regions:[]})),{className:'pri'}),item(T.dup,'',shut(()=>newMap({title:M().title+' 2',regions:pack()}))),item(T.openF,T.openFs,shut(()=>$('file').click())),
 item(T.delMap,'',()=>dlg(T.sure,item(T.yes,M().title,shut(()=>{S.maps.splice(S.cur,1);if(!S.maps.length)S.maps.push({title:T.map(1),regions:[]});openMap(Math.max(0,S.cur-1));save()})))));
$('file').onchange=async()=>{const f=$('file').files[0];$('file').value='';if(!f)return;try{const j=JSON.parse(await f.text());if(j.type!=='region-map'||!Array.isArray(j.regions))throw 0;newMap({title:String(j.title||f.name).slice(0,60),regions:j.regions});const l=[];own.forEach((v,i)=>v>=0&&l.push(i));if(l.length)V=fit(bounds(l));toast(T.opened)}catch{toast(T.bad)}};
let dl=null;const dlp=self.claude?.use?self.claude.use('downloads').then(x=>dl=x,()=>{}):null;
async function give(name,data,type){const fn=(M().title.trim().replace(/[\\/:*?"<>|]+/g,' ').slice(0,50)||'map')+name,b=data instanceof Blob?data:new Blob([data],{type});
 if(self.claude?.use){if(!dl)await Promise.race([dlp,new Promise(r=>setTimeout(r,4000))]);if(!dl){toast(T.notSaved);return}try{await dl.save({filename:fn,data:b});toast(T.saved)}catch{toast(T.notSaved)}return}
 const a=el('a',{href:URL.createObjectURL(b),download:fn});a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);toast(T.saved)}
const used=()=>regs.map((r,k)=>({r,s:shape(k)})).filter(o=>o.s.n);
function png(crop){const u=used();let w=W,h=H,v=V;if(crop){const b=bounds(u.flatMap(o=>o.s.m)),q=(b[3]-b[1])/(b[2]-b[0]);w=q>1?Math.max(500,1200/q):1200;h=q>1?1200:Math.max(500,1200*q);v=fit(b,w,h,50)}
 const c=el('canvas'),lh=26,f='15px "Asap Condensed",system-ui,sans-serif',g=c.getContext('2d');g.font=f;
 let x=20,y=0;const pos=u.map(({r,s})=>{const t=(r.name||'–')+'  '+km(s.a),tw=g.measureText(t).width+44;if(x+tw>w-20&&x>20){x=20;y+=lh}const o=[x,y,t,r.color];x+=tw;return o});const top=M().title?50:12,foot=u.length?y+lh+20:0;
 c.width=w*2;c.height=(h+top+foot+20)*2;const m=el('canvas');m.width=w*2;m.height=h*2;paint(m.getContext('2d'),w,h,v,2,true);
 g.scale(2,2);g.fillStyle=col.card;g.fillRect(0,0,w,h+top+foot+20);g.drawImage(m,0,top,w,h);g.fillStyle=col.ink;g.textBaseline='middle';g.font='500 22px "Asap Condensed",system-ui,sans-serif';g.fillText(M().title,20,top/2+1,w-40);
 g.font=f;for(const[a,b,t,k]of pos){g.fillStyle=k;g.fillRect(a,top+h+14+b,16,16);g.fillStyle=col.ink;g.fillText(t,a+24,top+h+23+b)}
 g.font='11px "Asap Condensed",system-ui,sans-serif';g.globalAlpha=.7;g.textAlign='right';g.fillText('© OpenStreetMap, Overture Maps, Natural Earth',w-12,h+top+foot+8);
 c.toBlob(b=>b?give('.png',b):toast(T.notSaved),'image/png')}
const xml=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ringPts=r=>{const o=[];r.forEach((j,q)=>{const a=A[j<0?~j:j],n=a.length/2;for(let i=q?1:0;i<n;i++){const w=j<0?n-1-i:i;o.push([a[2*w],a[2*w+1]])}});return o};
function svg(){const u=used(),b=bounds(u.flatMap(o=>o.s.m)),k=1000/Math.max(b[2]-b[0],b[3]-b[1]),p=20,f=v=>v.toFixed(1),X=x=>f((x-b[0])*k+p),Y=y=>f((y-b[1])*k+p),dd=rs=>rs.map(r=>'M'+ringPts(r).map(([x,y])=>X(x)+' '+Y(y)).join('L')+'Z').join('');
 const w=f((b[2]-b[0])*k+2*p),h=f((b[3]-b[1])*k+2*p);
 give('.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="'Asap Condensed', sans-serif">`+u.map(({r,s})=>`<g><title>${xml(r.name)}</title><path d="${dd(s.r)}" fill="${r.color}" fill-rule="evenodd" stroke="${dark(r.color)}" stroke-width="1.5" stroke-linejoin="round"/>${S.oI?`<path d="${dd(s.m.flatMap(i=>U[i].g.flat()))}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".5"/>`:''}</g>`).join('')+(S.oN?u.map(({r,s})=>`<text x="${X(s.x)}" y="${Y(s.y)}" text-anchor="middle" font-size="16" fill="#fff" stroke="#0009" stroke-width="3" paint-order="stroke">${xml(r.name)}</text>`).join(''):'')+`<desc>Borders © OpenStreetMap contributors, Overture Maps (ODbL)</desc></svg>`,'image/svg+xml')}
// EPSG:3035 (GRS80 Lambert azimuthal equal area) back to degrees
const inv=(()=>{const a=6378.137,e2=.00669438002290,e=Math.sqrt(e2),f0=52*Math.PI/180,l0=10*Math.PI/180,qf=s=>(1-e2)*(s/(1-e2*s*s)-Math.log((1-e*s)/(1+e*s))/(2*e)),qp=qf(1),b1=Math.asin(qf(Math.sin(f0))/qp),Rq=a*Math.sqrt(qp/2),dd=a*Math.cos(f0)/Math.sqrt(1-e2*Math.sin(f0)**2)/(Rq*Math.cos(b1));
 return(x,yd)=>{const X=(x-4321)/dd,Y=(-yd-3210)*dd,rho=Math.hypot(X,Y);if(!rho)return[10,52];const C=2*Math.asin(rho/(2*Rq)),b=Math.asin(Math.cos(C)*Math.sin(b1)+Y*Math.sin(C)*Math.cos(b1)/rho),l=l0+Math.atan2(X*Math.sin(C),rho*Math.cos(b1)*Math.cos(C)-Y*Math.sin(b1)*Math.sin(C)),e4=e2*e2,e6=e4*e2;
  const p=b+(e2/3+31*e4/180+517*e6/5040)*Math.sin(2*b)+(23*e4/360+251*e6/3780)*Math.sin(4*b)+761*e6/45360*Math.sin(6*b);return[+(l*180/Math.PI).toFixed(5),+(p*180/Math.PI).toFixed(5)]}})();
function polys(rs){const R=rs.map(ringPts).filter(p=>p.length>3).map(p=>{let s=0;for(let i=1;i<p.length;i++)s+=p[i-1][0]*p[i][1]-p[i][0]*p[i-1][1];return{p,s:s/2}}).sort((a,b)=>Math.abs(b.s)-Math.abs(a.s)),out=[];
 const has=(p,[x,y])=>{let c=false;for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[q,r]=p[i];if((b>y)!==(r>y)&&x<(q-a)*(y-b)/(r-b)+a)c=!c}return c};
 const mid=p=>[(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2];
 for(const r of R){const m=mid(r.p),inn=R.filter(q=>q!==r&&Math.abs(q.s)>Math.abs(r.s)&&has(q.p,m));r.d=inn.length;if(r.d%2)inn[inn.length-1].h.push(r);else{r.h=[];out.push(r)}r.h=r.h||[]}
 // y points down here, so a positive sum is clockwise on the globe; outer rings go counter-clockwise
 const ll=(r,o)=>{const c=r.p.map(q=>inv(...q));return(r.s<0)===o?c:c.reverse()};return out.map(r=>[ll(r,true),...r.h.map(h=>ll(h,false))])}
const geo=()=>give('.geojson',JSON.stringify({type:'FeatureCollection',attribution:'© OpenStreetMap contributors, Overture Maps (ODbL)',features:used().map(({r,s})=>({type:'Feature',properties:{name:r.name,fill:r.color,districts:s.n,area_km2:Math.round(s.a)},geometry:{type:'MultiPolygon',coordinates:polys(s.r)}}))}),'application/geo+json');
const csv=()=>{const q=s=>'"'+String(s).replace(/"/g,'""').replace(/^([=+\-@])/,"'$1")+'"';give('.csv','\ufeff'+[['region','district','local name','province','country','area_km2'].join(','),...used().flatMap(({r,s})=>s.m.map(i=>[q(r.name),q(uname(U[i])),q(U[i].nm[0]),q(U[i].p>=0?pname(U[i].p):''),q(cname(U[i].c)),U[i].a].join(',')))].join('\r\n'),'text/csv')};
$('exp').onclick=()=>{if(!used().length){toast(T.empty);return}dlg(T.exp,item(T.pngF,T.pngFs,shut(()=>png(true))),item(T.png,T.pngs,shut(()=>png(false))),item(T.svg,T.svgs,shut(svg)),item(T.geo,T.geos,shut(geo)),item(T.csv,T.csvs,shut(csv)),item(T.file,T.files,shut(()=>give('.json',JSON.stringify({type:'region-map',version:1,title:M().title,regions:pack()}),'application/json'))))};

/* ---------- share links ---------- */
// The whole map travels in the address after #m1=, so no server stores it. Content: JSON [title,[[name,colour]…]], a zero byte,
// then runs of districts as varints: gap, length, region. Districts are counted in the order of data/europe.json.
// If that file is ever rebuilt with other districts, use #m2= for new links and keep the old id order to read #m1=.
const LINK='https://blog.baslare.net/games/europe-regions/#m1=';
const plainUrl=()=>{if(location.hash)try{history.replaceState(null,'',location.pathname)}catch{}};
const dropShared=()=>{const i=S.maps.findIndex(m=>m.tmp);if(i<0)return;const c=M();S.maps.splice(i,1);S.cur=Math.max(0,S.maps.indexOf(c))};
const pipe=async(b,s)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(s)).arrayBuffer());
async function encode(){const o=[...new TextEncoder().encode(JSON.stringify([M().title,regs.map(r=>[r.name,r.color.slice(1)])])),0],v=n=>{while(n>127){o.push(n&127|128);n>>=7}o.push(n)};
 let at=0;for(let i=0;i<own.length;){if(own[i]<0){i++;continue}let j=i;while(j<own.length&&own[j]===own[i])j++;v(i-at);v(j-i);v(own[i]);at=i=j}
 const z=await pipe(Uint8Array.from(o),new CompressionStream('deflate-raw'));let s='';for(const b of z)s+=String.fromCharCode(b);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
async function decodeLink(t){const s=atob(t.replace(/-/g,'+').replace(/_/g,'/')),b=await pipe(Uint8Array.from(s,c=>c.charCodeAt(0)),new DecompressionStream('deflate-raw')),z=b.indexOf(0),[title,rs]=JSON.parse(new TextDecoder().decode(b.subarray(0,z)));
 const regions=rs.slice(0,2000).map(([n,c])=>({name:String(n).slice(0,40),color:'#'+c,u:[]}));let p=z+1,at=0;const v=()=>{let n=0,k=0,c;do{if(p>=b.length)throw 0;c=b[p++];n|=(c&127)<<k;k+=7}while(c>127);return n};
 while(p<b.length){at+=v();const n=v(),r=regions[v()];if(!r||at+n>U.length)throw 0;for(const e=at+n;at<e;at++)r.u.push(U[at].id)}
 return{title:String(title).slice(0,60),regions,tmp:1}}
async function openLink(){const h=location.hash.match(/^#m1=(.*)$/);if(!h)return;
 try{const m=await decodeLink(h[1]);dropShared();S.maps.push(m);openMap(S.maps.length-1);const l=[];own.forEach((v,i)=>v>=0&&l.push(i));if(l.length&&W)V=fit(bounds(l));redraw()}catch{toast(T.badL)}}
addEventListener('hashchange',()=>U.length&&openLink());
$('share').onclick=async()=>{if(!used().length){toast(T.empty);return}
 const url=LINK+await encode(),i=el('input',{type:'text',id:'link',value:url,readOnly:true,ariaLabel:T.share,onfocus(){i.select()}}),p=el('p',{className:'ex',textContent:T.shareP});
 dlg(T.share,p,i,el('button',{className:'pri',textContent:T.copy,async onclick(){try{await navigator.clipboard.writeText(url);p.textContent=T.copied}catch{i.select();p.textContent=T.noCopy}}}),
  ...(SITE&&navigator.share&&matchMedia('(pointer:coarse)').matches?[el('button',{textContent:T.send,onclick(){navigator.share({title:M().title,url}).catch(()=>{})}})]:[]))};

/* ---------- start ---------- */
function words(){T=TX[S.lang];setCN();D.documentElement.lang=S.lang;for(const e of D.querySelectorAll('[data-t]'))e.textContent=T[e.dataset.t];$('q').placeholder=$('q').ariaLabel=T.find;$('lang').value=S.lang;$('lang').ariaLabel={en:'Language',de:'Sprache',tr:'Dil'}[S.lang];$('home').ariaLabel=T.home;$('dark').title=$('dark').ariaLabel=T.dark;$('dark').ariaChecked=String(isDark());if(U.length)side()}
$('lang').onchange=()=>{S.lang=$('lang').value;endVisitLang();if(SITE)try{localStorage.setItem(SITE+'-lang',S.lang)}catch{}words();if(U.length)save()};
if(SITE){$('home').hidden=$('dark').hidden=false;$('dark').onclick=()=>{const d=!isDark();D.documentElement.dataset.theme=d?'dark':'light';$('dark').ariaChecked=String(d);try{localStorage.setItem(SITE+'-dark',d?'1':'0')}catch{}}}
function example(){const by=(c,re)=>cmem[c].filter(i=>re.test(U[i].nm[0])),pr=(c,re)=>cmem[c].filter(i=>U[i].p>=0&&re.test(P[U[i].p][0])),id=l=>l.map(i=>U[i].id);
 return{title:T.exT,ex:1,regions:[{name:T.exA,color:PAL[2],u:id([...by('DE',/^(Landkreis Konstanz|Bodenseekreis|Landkreis Lindau.*|Landkreis Ravensburg)$/),...pr('AT',/^Vorarlberg/),...pr('CH',/^(Thurgau|St\. Gallen|Sankt Gallen|Schaffhausen|Appenzell.*)/),...cmem.LI])},
 {name:T.exB,color:PAL[1],u:id([...pr('FR',/^(Haut-Rhin|Bas-Rhin)$/),...by('DE',/^(Landkreis Lörrach|Freiburg im Breisgau|Landkreis Emmendingen|Landkreis Breisgau-Hochschwarzwald|Ortenaukreis)$/),...pr('CH',/^Basel/)])}]}}
async function start(){words();segs();for(const o of['oN','oI','oU','oC'])$(o).checked=S[o];cls();$('lt').textContent=T.load;
 try{const r=await fetch('data/europe.json');if(!r.ok)throw r.status;const rd=r.body.getReader(),ch=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;ch.push(value);n+=value.length;$('lb').style.setProperty('--w',Math.min(96,n/4.76e4)+'%')}
  decode(JSON.parse(await new Blob(ch).text()))}catch(e){console.error(e);$('lt').textContent=T.fail;$('lb').hidden=true;return}
 base();if(!S.maps.length)S.maps.push(example());openMap(Math.min(S.cur,S.maps.length-1));await openLink();colours();$('load').remove();ro.observe($('map'));D.fonts?.ready.then(redraw);
 new MutationObserver(colours).observe(D.documentElement,{attributes:true,attributeFilter:['data-theme']});matchMedia('(prefers-color-scheme:dark)').addEventListener('change',colours)}
start();
}
