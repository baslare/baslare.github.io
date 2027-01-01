{
const $=i=>document.getElementById(i),D=document,el=(t,p={},...k)=>{const e=D.createElement(t);Object.assign(e,p);e.append(...k);return e};
const SITE=self.claude?null:'ilce-game-v1'; // SITE: language and dark mode are shared with the games
const TX={
en:{t:'Europe through history',home:'Games',dark:'Dark mode',lang:'Language',load:'Loading the map…',fail:'The map could not be loaded. Reload the page.',map:'Map of Europe in the chosen year',zi:'Zoom in',zo:'Zoom out',zr:'Show all',pv:'Previous change',nx:'Next change',yr:'Year',sl:'Year slider',play:'Play',pause:'Pause',same:y=>'Same map until '+y,next:y=>'Changes again in '+y,last:'Latest map in the data',none:'No recorded state',noneP:'The data has no state here at this time. People lived here, but no organised state is recorded.',held:(u,y)=>`held ${u} in ${y}`,who:'Who held this district',back:'Show all states',year:y=>'Year '+y,n:n=>(n===1?'1 state':n+' states')+' on this map. Click a place to see who held it over time.',life:t=>'On this map '+t,area:(a,y)=>`, ${a} in ${y}`,gone:y=>', not in '+y,wiki:'Read on Wikipedia',src:'Shows who held each place, including in wars. Borders follow today’s districts, so they are approximate, most of all before 1500. Areas taken by Russia since 2014 are shown for Crimea only.',h:'History:',h2:', fitted to districts and corrected in places. Districts:'},
de:{t:'Europa im Lauf der Geschichte',home:'Spiele',dark:'Dunkler Modus',lang:'Sprache',load:'Karte wird geladen…',fail:'Die Karte konnte nicht geladen werden. Lade die Seite neu.',map:'Karte von Europa im gewählten Jahr',zi:'Vergrößern',zo:'Verkleinern',zr:'Alles zeigen',pv:'Vorherige Änderung',nx:'Nächste Änderung',yr:'Jahr',sl:'Jahr wählen',play:'Abspielen',pause:'Pause',same:y=>'Gleiche Karte bis '+y,next:y=>'Nächste Änderung '+y,last:'Neueste Karte in den Daten',none:'Kein Staat verzeichnet',noneP:'Die Daten verzeichnen hier zu dieser Zeit keinen Staat. Es lebten Menschen hier, aber kein organisierter Staat ist erfasst.',held:(u,y)=>`${u}, ${y}`,who:'Wer hier herrschte',back:'Alle Staaten zeigen',year:y=>'Jahr '+y,n:n=>(n===1?'1 Staat':n+' Staaten')+' auf dieser Karte. Klicke auf einen Ort und sieh, wer dort wann herrschte.',life:t=>'Auf dieser Karte '+t,area:(a,y)=>`, ${y}: ${a}`,gone:y=>`, ${y} nicht vorhanden`,wiki:'Auf Wikipedia lesen (Englisch)',src:'Zeigt, wer einen Ort tatsächlich hielt, auch im Krieg. Die Grenzen folgen heutigen Kreisen und sind daher ungefähr, vor allem vor 1500. Von Russland seit 2014 besetzte Gebiete sind nur für die Krim eingezeichnet.',h:'Geschichte:',h2:', an Kreise angepasst und stellenweise korrigiert. Kreise:'},
tr:{t:'Tarih boyunca Avrupa',home:'Oyunlar',dark:'Koyu mod',lang:'Dil',load:'Harita yükleniyor…',fail:'Harita yüklenemedi. Sayfayı yenile.',map:'Seçilen yılda Avrupa haritası',zi:'Yakınlaştır',zo:'Uzaklaştır',zr:'Tümünü göster',pv:'Önceki değişiklik',nx:'Sonraki değişiklik',yr:'Yıl',sl:'Yıl seç',play:'Oynat',pause:'Durdur',same:y=>y+' yılına kadar aynı harita',next:y=>'Sonraki değişiklik: '+y,last:'Verideki en son harita',none:'Kayıtlı devlet yok',noneP:'Veride bu dönemde burada bir devlet yok. Burada insanlar yaşıyordu, ama örgütlü bir devlet kaydedilmemiş.',held:(u,y)=>`${u}, ${y}`,who:'Burası kimlerin elindeydi',back:'Bütün devletleri göster',year:y=>y+' yılı',n:n=>`Bu haritada ${n} devlet var. Bir yere tıkla, zaman içinde kimin elinde olduğunu gör.`,life:t=>'Bu haritada '+t,area:(a,y)=>`, ${y} yılında ${a}`,gone:y=>`, ${y} yılında yok`,wiki:'Vikipedi’de oku (İngilizce)',src:'Savaşlar dahil, her yerin fiilen kimin elinde olduğunu gösterir. Sınırlar bugünkü ilçelere göre çizildiği için yaklaşıktır, özellikle 1500’den önce. Rusya’nın 2014’ten beri aldığı yerlerden yalnızca Kırım gösterilir.',h:'Tarih:',h2:', ilçelere uyarlandı ve yer yer düzeltildi. İlçeler:'}};
// ?lang=de (or en, tr) in a link sets the language for this visit: it goes before the saved one, and stays until the tab closes or another language is picked.
const visitLang=()=>{const k='ilce-game-v1-lang-visit';try{const u=new URL(location.href),q=u.searchParams.get('lang');if(q!==null){u.searchParams.delete('lang');history.replaceState(history.state,'',u);const l=q.toLowerCase().slice(0,2);if(['tr','en','de'].includes(l))sessionStorage.setItem(k,l)}return sessionStorage.getItem(k)}catch{return null}},endVisitLang=()=>{try{sessionStorage.removeItem('ilce-game-v1-lang-visit')}catch{}};
let lang='en';if(SITE)try{lang=visitLang()||localStorage.getItem(SITE+'-lang')||lang}catch{}if(!TX[lang])lang='en';let X=TX[lang];
const TOL=[0,1.2,4],HOME=[2450,-5420,7250,-1350];
let A,LV,U,H,Y,S,at,k=0,sel=-1,unit=-1,V={x:0,y:0,s:.1},W=0,HH=0,dpr=1,aL,aR,paths,ctxP,lakeP,adj,cols={},timer=0,comps=new Map();
const cv=$('cv'),g=cv.getContext('2d');
const thin=(a,t)=>{const n=a.length,o=[a[0],a[1]];let x=a[0],y=a[1];for(let i=2;i<n-2;i+=2)if(Math.hypot(a[i]-x,a[i+1]-y)>=t){x=a[i];y=a[i+1];o.push(x,y)}o.push(a[n-2],a[n-1]);return o};
function ring(p,l,r){let first=true;for(const j of r){const a=l[j<0?~j:j],n=a.length/2;for(let q=first?0:1;q<n;q++){const w=2*(j<0?n-1-q:q);first&&!q?p.moveTo(a[w],a[w+1]):p.lineTo(a[w],a[w+1])}first=false}p.closePath()}
const line=(p,a)=>{p.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)p.lineTo(a[i],a[i+1])};
// Divides one district (Berlin) along a line: cuts its outer border where the line ends, adds the line, and puts a second district at the end of the list.
function split(d,p){if(!p)return;const all=f=>{for(const u of d.units)u[7]=u[7].map(y=>y.map(f));d.ctx=d.ctx.map(y=>y.map(f))};
 for(const [j,q] of p.cuts){const a=d.arcs[j],n=d.arcs.length;let x=0,y=0;for(let i=0;i<=q;i++){x+=a[2*i];y+=a[2*i+1]}d.arcs.push([x,y,...a.slice(2*q+2)]);d.arcs[j]=a.slice(0,2*q+2);all(r=>r.flatMap(v=>v===j?[j,n]:v===~j?[~n,~j]:[v]))}
 d.arcs.push(p.wall);const b=d.units[p.u];p.parts.forEach(([nm,a,g],i)=>{const u=[b[0]+i,b[1],b[2],...nm,a,[[g]],1];if(i)d.units.push(u);else d.units[p.u]=u})}
function decode(d){
 const [sx,sy,tx,ty]=d.t,dec=a=>{const o=new Float64Array(a.length);let x=0,y=0;for(let i=0;i<a.length;i+=2){x+=a[i];y+=a[i+1];o[i]=(x*sx+tx)/1000;o[i+1]=-(y*sy+ty)/1000}return o};
 A=d.arcs.map(dec);LV=TOL.map(t=>t?A.map(a=>thin(a,t)):A);aL=new Int32Array(A.length).fill(-1);aR=new Int32Array(A.length).fill(-1);
 U=d.units.map((r,i)=>{const u={c:r[1],nms:[r[3],r[4],r[5]],part:r[8],a:r[6],g:r[7],b:[1e9,1e9,-1e9,-1e9]};let best=-1;
  for(const poly of u.g)poly.forEach((rg,h)=>{let s=0,cx=0,cy=0,fx,fy,px,py;for(const j of rg){const m=j<0?~j:j,a=A[m];if(aL[m]<0)aL[m]=i;else if(aL[m]!==i)aR[m]=i;const n=a.length/2;
    for(let q=0;q<n;q++){const w=2*(j<0?n-1-q:q),x=a[w],y=a[w+1];u.b=[Math.min(u.b[0],x),Math.min(u.b[1],y),Math.max(u.b[2],x),Math.max(u.b[3],y)];
     if(fx===undefined){fx=x;fy=y}else{const c=(px-fx)*(y-fy)-(x-fx)*(py-fy);s+=c;cx+=c*(px+x-2*fx);cy+=c*(py+y-2*fy)}px=x;py=y}}
   if(!h&&Math.abs(s)>best){best=Math.abs(s);u.x=s?fx+cx/3/s:fx;u.y=s?fy+cy/3/s:fy}});return u});
 paths=LV.map(l=>U.map(u=>{const p=new Path2D();for(const y of u.g)for(const r of y)ring(p,l,r);return p}));
 ctxP=LV.map(l=>{const p=new Path2D();for(const y of d.ctx)for(const r of y)ring(p,l,r);return p});
 const L=d.lakes.map(dec);lakeP=TOL.map(t=>{const p=new Path2D();for(const a of L){line(p,t?thin(a,t):a);p.closePath()}return p});
 adj=U.map(()=>[]);for(let i=0;i<A.length;i++)if(aR[i]>=0){adj[aL[i]].push(aR[i]);adj[aR[i]].push(aL[i])}
}
// state of every district at step k
const uname=u=>(lang==='tr'&&u.nms[2])||(lang==='de'&&/^(DE|AT|CH|LI)$/.test(u.c)&&u.nms[0])||u.nms[1]||u.nms[0];
const stateAt=(i,q)=>{const t=H.t[H.u[i]];let v=0;for(let j=0;j<t.length&&t[j]<=q;j+=2)v=t[j+1];return v};
function calc(){at=U.map((_,i)=>stateAt(i,k));comps=new Map();const seen=new Uint8Array(U.length);
 for(let i=0;i<U.length;i++)if(at[i]&&!seen[i]){const q=[i],v=at[i];let a=0,x=0,y=0;seen[i]=1;for(let h=0;h<q.length;h++){const n=q[h],u=U[n];a+=u.a;x+=u.a*u.x;y+=u.a*u.y;for(const m of adj[n])if(!seen[m]&&at[m]===v){seen[m]=1;q.push(m)}}
  const l=comps.get(v)||{a:0,big:0,b:[1e9,1e9,-1e9,-1e9]};l.a+=a;for(const n of q){const b=U[n].b;l.b=[Math.min(l.b[0],b[0]),Math.min(l.b[1],b[1]),Math.max(l.b[2],b[2]),Math.max(l.b[3],b[3])]}
  if(a>l.big){l.big=a;x/=a;y/=a;let d=1e18;for(const n of q){const e=(U[n].x-x)**2+(U[n].y-y)**2;if(e<d){d=e;l.x=U[n].x;l.y=U[n].y}}if(d<120**2){l.x=x;l.y=y}}comps.set(v,l)}}
const css=v=>{const p=el('span');p.style.cssText='display:none;color:var('+v+')';D.body.append(p);const c=getComputedStyle(p).color;p.remove();return c};
const isDark=()=>D.documentElement.dataset.theme?D.documentElement.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
function colours(){for(const c of['sea','land','ctx','coast','bord','ink','bg'])cols[c]=css('--'+c);const dk=isDark();cols.s=S.map(s=>{if(!s[1])return cols.land;if(!dk)return s[1];const n=parseInt(s[1].slice(1),16),f=c=>Math.round(c*.72+8);return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`});draw()}
let raf=0;const draw=()=>{raf||=requestAnimationFrame(()=>{raf=0;paint()})};
function paint(){if(!at||!W)return;const s=V.s,l=s>.7?0:s>.22?1:2,z=V.s*dpr;g.setTransform(1,0,0,1,0,0);g.fillStyle=cols.sea;g.fillRect(0,0,cv.width,cv.height);
 g.setTransform(z,0,0,z,-V.x*z,-V.y*z);g.lineJoin='round';g.fillStyle=cols.ctx;g.fill(ctxP[l]);
 const x0=V.x,y0=V.y,x1=x0+W/s,y1=y0+HH/s,by=new Map();U.forEach((u,i)=>{if(u.b[2]<x0||u.b[0]>x1||u.b[3]<y0||u.b[1]>y1)return;let p=by.get(at[i]);if(!p)by.set(at[i],p=new Path2D());p.addPath(paths[l][i])});
 g.lineWidth=.9/s;for(const [v,p] of by){g.fillStyle=g.strokeStyle=cols.s[v];g.globalAlpha=sel>0&&v!==sel?.38:1;g.fill(p);if(g.globalAlpha===1)g.stroke(p)}g.globalAlpha=1;
 g.fillStyle=cols.sea;g.fill(lakeP[l]);const c=new Path2D(),b=new Path2D(),L=LV[l];for(let i=0;i<L.length;i++){if(aL[i]<0)continue;if(aR[i]<0)line(c,L[i]);else if(at[aL[i]]!==at[aR[i]])line(b,L[i])}
 g.lineWidth=.6/s;g.strokeStyle=cols.coast;g.stroke(c);g.lineWidth=1.1/s;g.strokeStyle=cols.bord;g.stroke(b);
 if(unit>=0){g.lineWidth=2.4/s;g.strokeStyle=cols.ink;g.stroke(paths[l][unit])}
 g.setTransform(dpr,0,0,dpr,0,0);g.textAlign='center';g.textBaseline='middle';const used=[];
 for(const [v,c] of [...comps].sort((a,b)=>b[1].big-a[1].big)){const X=(c.x-V.x)*s,YY=(c.y-V.y)*s,r=Math.sqrt(c.big)*s;if(r<30||X<0||YY<0||X>W||YY>HH)continue;
  const f=Math.max(11.5,Math.min(22,r/9));g.font=`500 ${f}px "Asap Condensed",sans-serif`;const w=nameOf(v).split(' '),ls=[''];for(const q of w){const t=ls.at(-1);if(t&&(t+' '+q).length>13)ls.push(q);else ls[ls.length-1]=t?t+' '+q:q}
  const tw=Math.max(...ls.map(t=>g.measureText(t).width)),h=ls.length*f*1.05;if(tw>r*1.7)continue;const bx=[X-tw/2-2,YY-h/2-1,X+tw/2+2,YY+h/2+1];if(used.some(o=>o[0]<bx[2]&&o[2]>bx[0]&&o[1]<bx[3]&&o[3]>bx[1]))continue;used.push(bx);
  g.lineWidth=3;g.strokeStyle=isDark()?'#1b1d2bcc':'#ffffffb0';g.fillStyle=isDark()?'#f4f2fa':'#1c2036';ls.forEach((t,i)=>{const y=YY-h/2+f*1.05*(i+.5);g.strokeText(t,X,y);g.fillText(t,X,y)})}}
const clamp=()=>{V.s=Math.max(.05,Math.min(6,V.s));V.x=Math.max(-500-W/V.s/2,Math.min(9500-W/V.s/2,V.x));V.y=Math.max(-7500-HH/V.s/2,Math.min(-W*0-HH/V.s/2+200,V.y))};
function fit(b){V.s=Math.min(W/(b[2]-b[0]),HH/(b[3]-b[1]));V.x=(b[0]+b[2])/2-W/V.s/2;V.y=(b[1]+b[3])/2-HH/V.s/2;clamp();draw()}
function zoom(f,x=W/2,y=HH/2){const a=V.x+x/V.s,b=V.y+y/V.s;V.s=Math.max(.05,Math.min(6,V.s*f));V.x=a-x/V.s;V.y=b-y/V.s;clamp();draw()}
function hit(x,y){const X=V.x+x/V.s,Q=V.y+y/V.s;g.setTransform(1,0,0,1,0,0);for(let i=0;i<U.length;i++){const b=U[i].b;if(X>=b[0]&&X<=b[2]&&Q>=b[1]&&Q<=b[3]&&g.isPointInPath(paths[0][i],X,Q))return i}return-1}
/* ---------- year ---------- */
const end=q=>q+1<Y.length?Y[q+1]-1:2024,sp=(a,b)=>a===b?''+a:a+'–'+b;
const stepOf=y=>{let q=0;while(q+1<Y.length&&Y[q+1]<=y)q++;return q};
function go(q,y){k=Math.max(0,Math.min(Y.length-1,q));calc();$('sl').value=k;$('yr').value=y??Y[k];$('span').textContent=k+1===Y.length?X.last:end(k)>Y[k]?X.same(end(k)):X.next(Y[k]+1);$('sl').setAttribute('aria-valuetext',X.year(Y[k]));$('pv').disabled=!k;$('nx').disabled=k===Y.length-1;side();draw();try{history.replaceState(0,'','#'+$('yr').value)}catch{}}
const stop=()=>{clearInterval(timer);timer=0;$('play').textContent=X.play};
$('play').onclick=()=>{if(timer)return stop();if(k===Y.length-1)go(0);$('play').textContent=X.pause;timer=setInterval(()=>k<Y.length-1?go(k+1):stop(),420)};
$('sl').oninput=()=>{stop();go(+$('sl').value)};$('pv').onclick=()=>{stop();go(k-1)};$('nx').onclick=()=>{stop();go(k+1)};
$('yr').onfocus=()=>{stop();$('yr').select()};$('yr').onchange=()=>{const y=Math.max(1,Math.min(2024,parseInt($('yr').value)||Y[k]));go(stepOf(y),y)};$('yr').onkeydown=e=>{if(e.key==='Enter')$('yr').blur()};
/* ---------- panel ---------- */
const row=(v,txt,sm,fn,on)=>{const i=el('i');i.style.background=cols.s?cols.s[v]:'';return el('button',{className:'li'+(on?' on':''),onclick:fn},i,el('span',{textContent:txt}),el('small',{textContent:sm}))};
const km=a=>(+a.toPrecision(3)).toLocaleString(lang)+' km²',nameOf=v=>v?S[v][{en:0,de:3,tr:4}[lang]]:X.none;
const focusState=v=>{stop();sel=sel===v?-1:v;unit=-1;side();draw();if(sel>0){const b=comps.get(v).b,x=(comps.get(v).x-V.x)*V.s,y=(comps.get(v).y-V.y)*V.s;const m=Math.max(b[2]-b[0],b[3]-b[1]);if(x<0||y<0||x>W||y>HH||m*V.s<40){const g=Math.min(150,m*2);fit([b[0]-g,b[1]-g,b[2]+g,b[3]+g])}}};
let life;
function side(){const a=$('side'),keep=a.scrollTop,o=[];
 if(unit>=0){const u=U[unit],t=H.t[H.u[unit]],v=at[unit];o.push(el('h2',{textContent:nameOf(v)}),el('p',{textContent:(v?X.held:(a,y)=>a+', '+y)(uname(u)+(uname(u)!==u.nms[0]&&!u.part?' ('+u.nms[0]+')':''),$('yr').value)}));info(o,v);o.push(el('h3',{textContent:X.who}));
  for(let j=0;j<t.length;j+=2){const s=t[j],e=j+2<t.length?Y[t[j+2]]-1:2024;o.push(row(t[j+1],nameOf(t[j+1]),sp(Y[s],e),()=>{stop();go(s)},k>=s&&Y[k]<=e))}o.push(back())}
 else if(sel>0){o.push(el('h2',{textContent:nameOf(sel)}));info(o,sel);o.push(back())}
 else{const l=[...comps].sort((a,b)=>b[1].a-a[1].a);o.push(el('h2',{textContent:X.year($('yr').value)}),el('p',{textContent:X.n(l.length)}));for(const [v,c] of l)o.push(row(v,nameOf(v),km(c.a),()=>focusState(v)))}
 o.push(src());a.replaceChildren(...o);a.scrollTop=timer||k!==side.k?keep:0;side.k=k}
const back=()=>el('button',{textContent:X.back,onclick(){sel=unit=-1;side();draw()}});
function info(o,v){if(!v){o.push(el('p',{textContent:X.noneP}));return}
 const [a,b]=life[v],c=comps.get(v);o.push(el('p',{textContent:X.life(sp(Y[a],end(b)))+(c?X.area(km(c.a),$('yr').value):X.gone($('yr').value))}));
 if(S[v][2])o.push(el('p',{},el('a',{href:'https://en.wikipedia.org/wiki/'+encodeURIComponent(S[v][2]),target:'_blank',rel:'noopener',textContent:X.wiki})))}
const src=()=>{const p=el('p',{className:'src'});p.innerHTML=X.src+'<br><br>'+X.h+' <a href="https://github.com/Seshat-Global-History-Databank/cliopatria">Cliopatria, Seshat</a> (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>)'+X.h2+' © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, <a href="https://overturemaps.org">Overture Maps</a> (ODbL), <a href="https://www.naturalearthdata.com/">Natural Earth</a>.';return p};
/* ---------- pointer ---------- */
const pts=new Map();let moved=0,pinch=0;
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.offsetX,e.offsetY]);if(pts.size===1)moved=0;pinch=0;$('tip').hidden=true};
cv.onpointermove=e=>{const p=pts.get(e.pointerId);if(!p){if(e.pointerType==='mouse'&&at){const i=hit(e.offsetX,e.offsetY),t=$('tip');t.hidden=i<0;if(i>=0){t.replaceChildren(el('b',{textContent:nameOf(at[i])}),uname(U[i]));t.style.left=Math.min(e.offsetX+14,W-200)+'px';t.style.top=Math.min(e.offsetY+14,HH-60)+'px'}}return}
 const dx=e.offsetX-p[0],dy=e.offsetY-p[1];if(pts.size===1){moved+=Math.abs(dx)+Math.abs(dy);if(moved>5){V.x-=dx/V.s;V.y-=dy/V.s;clamp();draw()}}pts.set(e.pointerId,[e.offsetX,e.offsetY]);
 if(pts.size===2){moved=99;const [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom(d/pinch,(a[0]+b[0])/2,(a[1]+b[1])/2);pinch=d}};
cv.onpointerup=cv.onpointercancel=e=>{const tap=pts.size===1&&moved<=5&&e.type==='pointerup';pts.delete(e.pointerId);pinch=0;if(tap&&at){const i=hit(e.offsetX,e.offsetY);stop();unit=i===unit?-1:i;sel=unit>=0?at[unit]||-1:-1;$('side').scrollTop=0;side();draw()}};
cv.onpointerleave=()=>$('tip').hidden=true;
cv.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0016)),e.offsetX,e.offsetY)},{passive:false});
$('zi').onclick=()=>zoom(1.6);$('zo').onclick=()=>zoom(1/1.6);$('zr').onclick=()=>fit(HOME);
$('dark').onclick=()=>{D.documentElement.dataset.theme=isDark()?'light':'dark';$('dark').ariaChecked=String(isDark());if(SITE)try{localStorage.setItem(SITE+'-dark',isDark()?'1':'0')}catch{}};
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||e.metaKey||e.ctrlKey)return;if(e.key==='ArrowRight')$('nx').click();if(e.key==='ArrowLeft')$('pv').click();if(e.key===' '&&e.target===D.body){e.preventDefault();$('play').click()}});
function words(){X=TX[lang];D.documentElement.lang=lang;D.title=$('h').textContent=X.t;$('home').lastChild.textContent=X.home;if($('lt'))$('lt').textContent=X.load;$('play').textContent=timer?X.pause:X.play;$('dark').title=X.dark;$('dark').ariaChecked=String(isDark());$('lang').value=lang;$('cv').ariaLabel=X.map;for(const i of['dark','lang','zi','zo','zr','pv','nx','yr','sl','home'])$(i).ariaLabel=X[i]}
$('lang').onchange=()=>{lang=$('lang').value;endVisitLang();if(SITE)try{localStorage.setItem(SITE+'-lang',lang)}catch{}words();if(at)go(k,$('yr').value)};if(SITE)$('home').hidden=false;words();
function size(){const r=$('map').getBoundingClientRect(),first=!W,cx=V.x+W/V.s/2,cy=V.y+HH/V.s/2;W=r.width;HH=r.height;dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=HH*dpr;if(first)fit(HOME);else{V.x=cx-W/V.s/2;V.y=cy-HH/V.s/2;paint()}}
(async()=>{try{const [e,h]=await Promise.all([SITE?'../europe-regions/data/europe.json':'data/europe.json','data/history.json'].map(n=>fetch(n).then(r=>{if(!r.ok)throw r.status;return r.json()})));
 H=h;Y=h.y;S=h.s;let c;H.t=h.t.map(t=>{c=0;return t.map((v,i)=>i%2?v:c+=v)});split(e,h.split);decode(e);
 life=S.map(()=>[1e9,-1]);for(const t of H.t)for(let j=0;j<t.length;j+=2){const L=life[t[j+1]];L[0]=Math.min(L[0],t[j]);L[1]=Math.max(L[1],j+2<t.length?t[j+2]-1:Y.length-1)}
 $('sl').max=Y.length-1;for(const y of[1,400,500,700,900,1000,1200,1400,1500,1600,1700,1800,1850,1900,1945,2024]){const q=stepOf(y);$('tk').append(el('button',{textContent:y,className:[400,700,900,1200,1400,1600,1700,1850,1945].includes(y)?'m':'',style:`left:${100*q/(Y.length-1)}%`,onclick(){stop();go(q,y)}}))}
 const y=Math.max(1,Math.min(2024,parseInt(location.hash.slice(1))||117));colours();go(stepOf(y),y);new ResizeObserver(size).observe($('map'));$('load').remove();D.fonts?.ready.then(draw);
 new MutationObserver(()=>{colours();side()}).observe(D.documentElement,{attributes:true,attributeFilter:['data-theme']});matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>{colours();side()})
}catch(e){console.error(e);$('lt').textContent=X.fail}})();
}
