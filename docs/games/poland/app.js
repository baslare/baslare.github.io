// A history you play through on a map, used by Poland under the Piasts and The early Ottomans. The story, the questions and the page's own words (GAME) are in data.js, the shapes in geo.js.
{
const $=i=>document.getElementById(i),D=document,el=(t,p={},...k)=>{const e=D.createElement(t);Object.assign(e,p);e.append(...k.filter(v=>v!==null&&v!==undefined&&v!==false));return e};
const SITE=self.claude?null:'ilce-game-v1'; // on the games site, dark mode is shared with the other pages
const cv=$('cv'),g=cv.getContext('2d'),g0=el('canvas').getContext('2d');
/* ---------- from longitude and latitude to the map (ETRS89 LAEA, in km from the top left corner) ---------- */
const proj=(()=>{const a=6378137,f=1/298.257222101,e2=2*f-f*f,e=Math.sqrt(e2),R=Math.PI/180,q=p=>{const s=Math.sin(p);return(1-e2)*(s/(1-e2*s*s)-Math.log((1-e*s)/(1+e*s))/(2*e))},qp=q(Math.PI/2),[L0,F0,FE,FN]=GEO.p||[10,52,4321000,3210000],p0=F0*R,b0=Math.asin(q(p0)/qp),Rq=a*Math.sqrt(qp/2),Dd=a*Math.cos(p0)/Math.sqrt(1-e2*Math.sin(p0)**2)/(Rq*Math.cos(b0));
 return(lon,lat)=>{const b=Math.asin(q(lat*R)/qp),l=(lon-L0)*R,B=Rq*Math.sqrt(2/(1+Math.sin(b0)*Math.sin(b)+Math.cos(b0)*Math.cos(b)*Math.cos(l)));return[(FE+B*Dd*Math.cos(b)*Math.sin(l))/1000-GEO.x0,GEO.y1-(FN+B/Dd*(Math.cos(b0)*Math.sin(b)-Math.sin(b0)*Math.cos(b)*Math.cos(l)))/1000]}})();
/* ---------- shapes ---------- */
const rng=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822519);h=Math.imul(h^h>>>13,3266489917);return((h^=h>>>16)>>>0)/4294967296}};
const ARC=GEO.arcs.map(a=>{const o=[];let x=0,y=0;for(let i=0;i<a.length;i+=2){x+=a[i];y+=a[i+1];o.push(x*GEO.t[0]+GEO.t[2],y*GEO.t[1]+GEO.t[3])}return o});
const unpack=a=>{const o=[];let x=0,y=0;for(let i=0;i<a.length;i+=2){x+=a[i];y+=a[i+1];o.push(x/10,y/10)}return o};
const line=(p,a,rev,skip)=>{const n=a.length/2;for(let q=skip?1:0;q<n;q++){const w=2*(rev?n-1-q:q);q||skip?p.lineTo(a[w],a[w+1]):p.moveTo(a[w],a[w+1])}};
const aL=ARC.map(()=>-1),aR=ARC.map(()=>-1),IDS=Object.keys(GEO.lands),IX=Object.fromEntries(IDS.map((k,i)=>[k,i]));
const L=IDS.map((id,i)=>{const path=new Path2D(),b=[1e9,1e9,-1e9,-1e9];let area=0;
 for(const poly of GEO.lands[id])poly.forEach((ring,h)=>{let first=true,s=0,px,py,fx,fy;for(const j of ring){const m=j<0?~j:j,a=ARC[m];if(aL[m]<0)aL[m]=i;else if(aL[m]!==i)aR[m]=i;
   if(first){path.moveTo(a[j<0?a.length-2:0],a[j<0?a.length-1:1])}line(path,a,j<0,true);first=false;
   for(let q=0;q<a.length;q+=2){const w=j<0?a.length-2-q:q,x=a[w],y=a[w+1];b[0]=Math.min(b[0],x);b[1]=Math.min(b[1],y);b[2]=Math.max(b[2],x);b[3]=Math.max(b[3],y);if(fx===undefined){fx=x;fy=y}else s+=px*y-x*py;px=x;py=y}}
  path.closePath();area+=h?-Math.abs(s/2):Math.abs(s/2)});
 const[x,y]=proj(LANDS[id][1],LANDS[id][2]);return{id,path,b,a:area,x,y,o:OW[id]}});
const near=L.map(()=>new Set);ARC.forEach((a,i)=>{if(aR[i]>=0){near[aL[i]].add(aR[i]);near[aR[i]].add(aL[i])}});
const rim=a=>{const on=(v,m)=>Math.abs(v)<.6||Math.abs(v-m)<.6;let x=true,y=true;for(let i=0;i<a.length;i+=2){x&&=on(a[i],GEO.w);y&&=on(a[i+1],GEO.h)}return x||y};
const AP=ARC.map((a,i)=>{const p=new Path2D();line(p,a);return{p,two:aR[i]>=0,rim:aR[i]<0&&rim(a)}});
const coast=new Path2D();AP.forEach(a=>{if(!a.two&&!a.rim)coast.addPath(a.p)});
const RIV=GEO.rivers.map(([n,w,a])=>{const p=unpack(a),path=new Path2D();line(path,p);let len=0;for(let i=2;i<p.length;i+=2)len+=Math.hypot(p[i]-p[i-2],p[i+1]-p[i-1]);return{n,w,p,path,len}});
const lakes=new Path2D();for(const a of GEO.lakes){line(lakes,unpack(a));lakes.closePath()}
// the longest stretch of each named river carries its name
const RNAME=Object.values(RIV.reduce((o,r)=>{if(r.n&&(!o[r.n]||o[r.n].len<r.len))o[r.n]=r;return o},{}));
// pixel stamps for mountains, trees and places
const stamp=(rows,c)=>{const k=el('canvas',{width:rows[0].length,height:rows.length}),q=k.getContext('2d');rows.forEach((r,y)=>[...r].forEach((v,x)=>{if(c[v]){q.fillStyle=c[v];q.fillRect(x,y,1,1)}}));return k};
const MR=['.....a......','....aab.....','...aaabb....','...aacbb....','..aaccbbb...','..accccbbb..','.accccccbbb.','.cccccccdbb.','ccccccccddbb'],TR=['..aa..','.aabb.','aaabbb','abbbbc','.bbcc.','..tt..','..tt..'],PR=['..a..','..a..','.aab.','.abb.','aabbb','.abb.','abbbb','..t..'];
const ST={m:stamp(MR,{a:'#f2f0ee',b:'#8b8896',c:'#a9a5ae',d:'#77748a'}),md:stamp(MR,{a:'#b9bacb',b:'#4f5168',c:'#6b6d84',d:'#44465c'}),t:stamp(TR,{a:'#86a86a',b:'#64894f',c:'#4c6e40',t:'#6e553f'}),td:stamp(TR,{a:'#5d7c52',b:'#43603f',c:'#334b34',t:'#3f3329'}),p:stamp(PR,{a:'#6c937a',b:'#4a7060',t:'#5d4a3a'}),pd:stamp(PR,{a:'#4b6b5c',b:'#35504a',t:'#3a3029'})};
const PC={o:'#1c1628',f:'#f4ead0',s:'#cbbb98',r:'#b5533a',b:'#4f7fb5',g:'#d3a83c'},PM={c:stamp(['....o......','...oro.....','...oro..o..','..orrrooro.','..offoorrro','o.offooffo.','ooooffoffo.','offsffsffo.','offsfosffo.','offsfosffo.','ooooooooooo'],PC),t:stamp(['o.ooo.o','ofofofo','offfffo','.ofsfo.','.ofoso.','.offso.','.offso.','offoso.','offoffo','ooooooo'],PC),h:stamp(['.....o...','....oo...','...ofo...','..offo...','.offfo...','offffo...','ooooooooo','obbbbbbbo','.obbbbbo.','..ooooo..'],PC),
 x:stamp(['oo.....oo','oso...oso','.oso.oso.','..ososo..','...oso...','..ososo..','.oro.oro.','oro...oro','oo.....oo'],PC),a:stamp(['...o...','..ogo..','.ogggo.','..ogo..','.oofoo.','.offso.','orrrrro','offsffo','offoffo','ooooooo'],PC),v:stamp(['..ooo..','.orrro.','orrrrro','offfffo','offosfo','ooooooo'],PC),d:stamp(['..o..','.ofo.','offfo','.ofo.','..o..'],PC)};
const mark=k=>({City:'c',Fortress:'t',Haven:'h',Battlefield:'x',Abbey:'a',Town:'v'})[k]||'d',ZOOM=[,0,.85,1.7];
const PL=PLACES.map(p=>{const[x,y]=proj(p[1],p[2]);return{n:p[0],x,y,from:p[3],to:p[4],z:p[5],kind:p[6],note:p[7]}}),PIX=Object.fromEntries(PL.map((p,i)=>[p.n,i]));
const deco=[];RANGES.forEach(([z,rows,...m],i)=>{const r=rng('m'+i),q=[];for(let j=0;j<m.length;j+=2)q.push(proj(m[j],m[j+1]));for(let j=1;j<q.length;j++){const[ax,ay]=q[j-1],[bx,by]=q[j],l=Math.hypot(bx-ax,by-ay),n=Math.max(1,Math.round(l/(13*z))),nx=(by-ay)/l,ny=-(bx-ax)/l;for(let c=0;c<n;c++)for(let w=0;w<rows;w++){const o=(w-(rows-1)/2)*15*z+(r()-.5)*9*z,t=(c+r()*.7)/n;deco.push({k:'m',x:ax+(bx-ax)*t+nx*o,y:ay+(by-ay)*t+ny*o*.8,s:z*(.85+r()*.4)})}}});
WOODS.forEach(([lon,lat,a,b,n,pine],i)=>{const r=rng('w'+i),[x0,y0]=proj(lon,lat),[x1]=proj(lon+a,lat),[,y1]=proj(lon,lat+b),A=Math.abs(x1-x0),B=Math.abs(y1-y0),own=[];for(let t=0;t<n*30&&own.length<n;t++){const u=r()*6.2832,d=Math.sqrt(r()),x=x0+Math.cos(u)*d*A,y=y0+Math.sin(u)*d*B;if(!own.some(o=>Math.hypot(o.x-x,(o.y-y)*1.3)<15)&&L.some(l=>g0.isPointInPath(l.path,x,y)))own.push({k:pine?'p':'t',x,y,s:1+r()*.3})}deco.push(...own)});
deco.sort((a,b)=>a.y-b.y);
const GN=[...PEAKS.map(p=>({n:p[0],m:1,at:proj(p[1],p[2])})),...SEAS.map(p=>({n:p[0],sea:1,at:proj(p[1],p[2])}))];
/* ---------- who holds what ---------- */
const last=(o,y)=>{let v;for(const[a,p]of o)if(a<=y)v=p;return v},owner=(i,y)=>last(L[i].o,y)||'',pname=(p,y)=>last(PW[p][0],y)||PW[p][0][0][1],lname=(id,y)=>LNAME[id]?last(LNAME[id],y):LANDS[id][0],figOf=(p,y)=>last(PW[p][3],y);
const armsOf=(p,y)=>{let v=null;for(const a of ARMS[p]||[])if(a[0]<=y)v=a;return v},crest=(p,y)=>{const a=armsOf(p,y);return shield(a?a[1]:typeof BANNER!=='undefined'&&BANNER.includes(p)?{flag:PW[p][1]}:GAME.plain?{f:PW[p][1]}:{round:PW[p][1]})};
// how long after the event before: taken from the years in the two labels
const years=t=>(t.match(/\d{3,4}/g)||[]).map(Number),gap=i=>{if(EV[i].gap)return EV[i].gap;const d=years(EV[i].yl)[0]-years(EV[i-1].yl).pop(),t=d===1?'a year later':d+' years later';return d<=0?'Meanwhile':/about|around|the \d/.test(EV[i].yl+EV[i-1].yl)?'About '+t:t[0].toUpperCase()+t.slice(1)};
const N=EV.length;let yr=GAME.from,at=[],from=null,mixT=1,comps=[],V={x:0,y:0,s:1},W=0,H=0,dpr=1,C={},boxes=[],hov=-1,tipAt=null;
// the game: step is the event being played, ans the answers so far (1 right, 0 wrong), view the event shown
let step=-1,phase='start',ans=[],picks=[],order=[],pick=null,view=-1,tab='now',flash=[];
function calc(){at=L.map((l,i)=>owner(i,yr));comps=[];const seen=new Set;L.forEach((l,i)=>{if(seen.has(i)||!at[i])return;const q=[i];seen.add(i);for(const a of q)for(const b of near[a])if(!seen.has(b)&&at[b]===at[i]){seen.add(b);q.push(b)}comps.push({p:at[i],l:q,a:q.reduce((t,j)=>t+L[j].a,0)})});
 const big={};for(const c of comps)if(!big[c.p]||big[c.p].a<c.a)big[c.p]=c;comps=Object.values(big);for(const c of comps){const want=(SEAT[c.p]||[]).filter(s=>s[0]<=yr).map(s=>IX[s[1]]).reverse();c.s=want.find(j=>c.l.includes(j))??c.l.reduce((a,b)=>L[b].a>L[a].a?b:a)}}
const setYear=(y,anim)=>{const old=at;yr=y;calc();if(anim&&old.length&&old.some((p,i)=>p!==at[i])){from=old;flash=at.map((p,i)=>p!==old[i]);mixT=0;const t0=performance.now(),tick=t=>{mixT=Math.min(1,(t-t0)/1100);draw();if(mixT<1)requestAnimationFrame(tick);else from=null};requestAnimationFrame(tick)}else{from=null;mixT=1}draw()};
/* ---------- colours ---------- */
const isDark=()=>D.documentElement.dataset.theme?D.documentElement.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
const hex=c=>{const m=c.match(/[\d.]+/g);return'#'+m.slice(0,3).map(v=>Math.round(v).toString(16).padStart(2,'0')).join('')};
function colours(){for(const c of['sea','wave','land','coast','bord','ink','bg','ev','evon','soft','acc','ok','no']){const p=el('span');p.style.color=`var(--${c})`;D.body.append(p);C[c]=hex(getComputedStyle(p).color);p.remove()}draw()}
const tone=p=>!p?C.land:isDark()?mix(PW[p][1],'#171a2a',.4):PW[p][1];
const lum=c=>{const[r,g,b]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return(r*299+g*587+b*114)/1000};
/* ---------- drawing ---------- */
let raf=0;const draw=()=>{raf||=requestAnimationFrame(()=>{raf=0;paint()})};
const ease=t=>t<.5?2*t*t:1-(-2*t+2)**2/2;
const cur=()=>view>=0?EV[view]:step>=0&&step<N?EV[step]:null;
const shownDone=()=>view>=0||phase==='done';
function paint(){if(!W||!at.length)return;const s=V.s,z=s*dpr,dk_=isDark(),e=cur();g.setTransform(1,0,0,1,0,0);g.fillStyle=C.sea;g.fillRect(0,0,cv.width,cv.height);
 g.setTransform(z,0,0,z,-V.x*z,-V.y*z);g.lineJoin=g.lineCap='round';g.imageSmoothingEnabled=false;
 g.strokeStyle=C.wave;for(const[w,a]of[[30,.3],[18,.5],[8,.85]]){g.globalAlpha=a;g.lineWidth=w;g.stroke(coast)}g.globalAlpha=1;
 const m=ease(mixT);L.forEach((l,i)=>{g.fillStyle=g.strokeStyle=from&&from[i]!==at[i]?mix(tone(from[i]),tone(at[i]),m):tone(at[i]);g.lineWidth=.8/s;g.fill(l.path);g.stroke(l.path)});
 g.fillStyle=dk_?'#2c3f63':'#9dbbdc';g.fill(lakes);g.strokeStyle=dk_?'#4f6c9c':'#6a90bd';for(const r of RIV){g.lineWidth=(r.w<=6?2:r.w<=7?1.5:1)/Math.max(.8,Math.sqrt(s))*Math.min(1,.55+s*.4)/s*Math.sqrt(s);g.globalAlpha=r.w>7&&s<.7?.55:.9;g.stroke(r.path)}g.globalAlpha=1;
 AP.forEach((a,i)=>{if(!a.two)return;const d=at[aL[i]]!==at[aR[i]];g.strokeStyle=C.bord;g.lineWidth=(d?1.7:.8)/s;g.globalAlpha=d?.85:.26;g.stroke(a.p)});g.globalAlpha=1;
 g.strokeStyle=C.coast;g.lineWidth=1.3/s;g.stroke(coast);
 const f=Math.max(.95,Math.min(2,s*1.5))/s,vx=V.x-30,vy=V.y-30,wx=V.x+W/s+30,wy=V.y+H/s+30;for(const d of deco){if(d.x<vx||d.x>wx||d.y<vy||d.y>wy)continue;const t=ST[d.k+(dk_?'d':'')],w=t.width*d.s*f,h=t.height*d.s*f;g.drawImage(t,d.x-w/2,d.y-h*.7,w,h)}
 // lands that just changed hands, and the land picked or looked for
 if(from){g.strokeStyle=C.ev;g.lineWidth=3/s;g.globalAlpha=1-m;L.forEach((l,i)=>{if(flash[i])g.stroke(l.path)});g.globalAlpha=1}
 if(hov>=0&&phase==='ask'&&view<0&&e.kind==='land'){g.fillStyle=C.bg;g.globalAlpha=.22;g.fill(L[hov].path);g.globalAlpha=1}
 if(e&&e.kind==='land'){const i=view>=0?view:step,p=picks[i],show=(id,c,w)=>{if(IX[id]===undefined)return;g.strokeStyle=c;g.lineWidth=w/s;g.stroke(L[IX[id]].path)};
  if(shownDone()){for(const id of e.land)show(id,C.ok,3.4);if(p&&!e.land.includes(p))show(p,C.no,3)}else if(pick)show(pick,C.ink,3)}
 // everything below keeps its size on screen
 g.setTransform(dpr,0,0,dpr,0,0);g.textAlign='center';g.textBaseline='middle';boxes=[];const used=[[0,0,118,64],[W-62,0,W,158]],P=(x,y)=>[(x-V.x)*s,(y-V.y)*s],hit=b=>used.some(o=>o[0]<b[2]&&o[2]>b[0]&&o[1]<b[3]&&o[3]>b[1]);
 const halo=dk_?'#171a2ad8':'#ffffffd0',ink=dk_?'#f4f2fa':'#1c2036',font=(f,w=500,it)=>g.font=`${it?'italic ':''}${w} ${f}px "Asap Condensed",system-ui,sans-serif`,tw=(t,f,w)=>{font(f,w);return g.measureText(t).width},
  txt=(t,x,y,f,w=500,o={})=>{font(f,w,o.it);g.lineWidth=3;g.strokeStyle=o.halo||halo;g.fillStyle=o.c||ink;g.strokeText(t,x,y);g.fillText(t,x,y)};
 const px=Math.max(1,Math.round(Math.max(1.25,Math.min(3,s*1.7))*dpr))/dpr,fw=SW*px,fh=SH*px,man=(id,x,y)=>{g.imageSmoothingEnabled=false;g.fillStyle='#1c162833';g.beginPath();g.ellipse(x,y+fh-px,fw*.3,px*2,0,0,7);g.fill();g.drawImage(sprite(id),Math.round((x-fw/2)*dpr)/dpr,Math.round(y*dpr)/dpr,fw,fh)};
 // the event's pin and title come first
 let pin=null;if(e&&(phase!=='end'||view>=0)&&(e.kind!=='place'||shownDone())){const[x,y]=P(...proj(...e.pin));pin={x,y};used.push([x-10,y-24,x+10,y+3]);const f=14,w=tw(e.t,f,500)+16,cx=Math.max(w/2+4,Math.min(W-w/2-4,x));let yy=y-38;if(yy<14)yy=y+22;pin.b=[cx-w/2,yy-12,cx+w/2,yy+12];used.push(pin.b)}
 // towns to choose from
 const cand=e&&e.kind==='place'?e.cands.map(n=>PIX[n]):[],ansI=view>=0?view:step;
 // the towns to choose from always get their name, so these are placed before everything else
 const mk=Math.max(1,Math.round(Math.min(3,1+s*.6)*dpr))/dpr,cl={},cp=cand.map(i=>[i,...P(PL[i].x,PL[i].y)]);for(const[,x,y]of cp)used.push([x-17,y-17,x+17,y+17]);
 for(const[i,x,y]of cp){const n=PL[i].n,f=14,tx=tw(n,f,500),d=19+tx/2,left=cp.some(([j,a,b])=>j!==i&&a>x&&a-x<70&&Math.abs(b-y)<24)||x+d+tx/2>W-4,o=[[d,0],[-d,0],[0,27],[0,-27]];if(left)o.unshift(o.splice(1,1)[0]);
  const at=o.map(([a,b])=>[x+a,y+b,[x+a-tx/2-1,y+b-f/2-1,x+a+tx/2+1,y+b+f/2+1]]).filter(q=>q[2][0]>2&&q[2][2]<W-2),q=at.find(q=>!hit(q[2]))||at[0];if(q){used.push(q[2]);cl[i]=q}}
 // the people of the event: their room is kept now, and they are drawn after the rulers
 const cast=[];if(e&&e.cast&&(phase!=='end'||view>=0)&&phase!=='start')for(const[id,lon,lat]of e.cast){const[x,y]=P(...proj(lon,lat)),f=12.5,n=PE[id][0],w=Math.max(fw,tw(n,f,500)+4),b=[x-w/2,y-fh/2,x+w/2,y+fh/2+f+4];if(x<-20||y<-20||x>W+20||y>H+20)continue;used.push(b);cast.push({id,x,y,f,n,b})}
 // rulers stand in their lands
 const me=e&&e.as||GAME.me;
 // a ruler stands on his own ground: in his seat if there is room, otherwise in another of his lands
 const own=(c,x,y)=>{const X=V.x+x/s,Q=V.y+y/s;return c.l.some(j=>{const b=L[j].b;return X>=b[0]&&X<=b[2]&&Q>=b[1]&&Q<=b[3]&&g0.isPointInPath(L[j].path,X,Q)})};
 for(const c of[...comps].sort((a,b)=>(b.p===me)-(a.p===me)||b.a-a.a)){c.fig=0;const name=pname(c.p,yr),f=Math.max(12.5,Math.min(16,11.5+s*1.6)),ck=dpr<1.5?1:Math.round(1.5*dpr)/dpr,cw=CW*ck+4,w=tw(name,f,500)+6+cw,h=f+3+fh,you=c.p===me&&phase!=='start'&&phase!=='end';
  if(c.a*s*s<2600&&!you)continue;const spots=[c.s,...c.l.filter(j=>j!==c.s).sort((a,b)=>L[b].a-L[a].a).slice(0,3)];
  place:for(const strict of you?[1,0]:[1])for(const j of spots){const[X,Q]=P(L[j].x,L[j].y);if(X<-60||Q<-80||X>W+60||Q>H+80)continue;
   for(const[a,b]of[[0,0],[0,-.35],[0,.35],[-.55,0],[.55,0],[-.5,-.45],[.5,-.45],[0,-.75],[0,.7],[-1,0],[1,0],[-.9,.6],[.9,.6]]){const x=Math.max(w/2+2,Math.min(W-w/2-2,X+a*Math.max(w,fw)*.9)),y=Q-h/2+b*h,bx=[x-Math.max(w,fw)/2,y-(you?13:0),x+Math.max(w,fw)/2,y+h];if(y<2||bx[3]>H-2||hit(bx)||strict&&(a||b||Math.abs(x-X)>1)&&!own(c,x,y+fh))continue;
    used.push(bx);man(figOf(c.p,yr),x,y);const inv=!dk_&&lum(PW[c.p][1])<95;txt(name,x-cw/2,y+fh+f/2+2,f,500,inv?{c:'#f6f2f8',halo:'#262a42e0'}:{});g.imageSmoothingEnabled=false;g.drawImage(crest(c.p,yr),Math.round((x+w/2-3-CW*ck)*dpr)/dpr,Math.round((y+fh+f/2+2-CH*ck/2)*dpr)/dpr,CW*ck,CH*ck);
    if(you){font(11,700);const t='YOU',q=g.measureText(t).width+10;g.fillStyle=C.acc;g.beginPath();g.roundRect(x-q/2,y-13,q,14,3);g.fill();g.fillStyle=C.bg;g.fillText(t,x,y-5.5)}boxes.push([bx,'power',c.p]);c.fig=figOf(c.p,yr);break place}}}
 for(const{id,x,y,f,n,b}of cast){if(comps.some(c=>c.fig===id))continue;man(id,x,y-fh/2);txt(n,x,y+fh/2+f/2+2,f,500,{it:1});boxes.push([b,'who',id])}
 const spots=PL.flatMap((p,i)=>{const c=cand.includes(i);if(!c&&(yr<p.from||yr>p.to||s<ZOOM[p.z]))return[];const[x,y]=P(p.x,p.y);if(x<0||y<0||x>W||y>H)return[];const t=PM[mark(p.kind)],w=t.width*mk,h=t.height*mk,b=[x-w/2,y-h/2,x+w/2,y+h/2];if(!c&&hit(b))return[];used.push(b);return[{i,p,x,y,t,w,h,c}]});
 // names of the lands
 L.map((l,i)=>i).sort((a,b)=>L[b].a-L[a].a).forEach(i=>{const l=L[i],n=lname(l.id,yr).toUpperCase(),[X,Q]=P(l.x,l.y),f=Math.max(10,Math.min(13,8.6+s*1.9)),w=tw(n,f,500)+2;if(X<0||Q<0||X>W||Q>H||w>(l.b[2]-l.b[0])*s*1.35&&s<1.6)return;const inv=!dk_&&at[i]&&lum(PW[at[i]][1])<95;
  for(const d of[0,f*1.2,-f*1.2,2.4*f,-2.4*f,3.6*f]){const b=[X-w/2,Q+d-f/2,X+w/2,Q+d+f/2];if(!hit(b)){used.push(b);g.globalAlpha=.82;txt(n,X,Q+d,f,500,inv?{c:'#f6f2f8',halo:'#262a4299'}:{halo:dk_?'#171a2a88':'#ffffff77'});g.globalAlpha=1;break}}});
 // places: beside the mark first, then below and above it
 const right=e&&e.kind==='place'?PIX[e.place]:-1,mine=e&&e.kind==='place'?PIX[shownDone()?picks[ansI]:pick]:-1;
 for(const o of spots){const{x,y,t,w,h,p,i,c}=o;g.imageSmoothingEnabled=false;
  if(c){const done=shownDone(),col=done?i===right?C.ok:i===mine?C.no:null:i===mine?C.ink:C.acc;if(col){g.lineWidth=i===mine||done?3:2;g.strokeStyle=col;g.fillStyle=dk_?'#171a2acc':'#ffffffcc';g.beginPath();g.arc(x,y,Math.max(w,h)*.5+7,0,7);g.fill();g.stroke()}}
  g.drawImage(t,Math.round((x-w/2)*dpr)/dpr,Math.round((y-h/2)*dpr)/dpr,w,h);const r=Math.max(15,w/2+(c?8:0));boxes.push([[x-r,y-r,x+r,y+r],'place',i]);
  if(c){if(cl[i]){txt(p.n,cl[i][0],cl[i][1],14,500);boxes.push([cl[i][2],'place',i])}continue}
  const f=p.z===1?13.5:12.5,tx=tw(p.n,f,400),pad=3;for(const[a,b]of[[w/2+pad+tx/2,0],[-w/2-pad-tx/2,0],[0,h/2+9],[0,-h/2-9]]){const bx=[x+a-tx/2-1,y+b-f/2-1,x+a+tx/2+1,y+b+f/2+1];if(bx[0]<2||bx[2]>W-2||hit(bx))continue;used.push(bx);txt(p.n,x+a,y+b,f,400);boxes.push([bx,'place',i]);break}}
 // rivers, mountains and the sea
 const fg=Math.max(11,Math.min(14,10+s));for(const r of RNAME){if(r.len*s<90)continue;const n=r.p.length/2,w=tw(r.n,fg,400);let best=null;for(const t of[.5,.35,.65,.22,.8]){const k=2*Math.floor(n*t),[x,y]=P(r.p[k],r.p[k+1]);if(x<w||y<10||x>W-w||y>H-10)continue;const b=[x-w/2,y-fg-3,x+w/2,y-2];if(!hit(b)){best=[x,y-fg/2-3,b];break}}if(best){used.push(best[2]);g.globalAlpha=.9;txt(r.n,best[0],best[1],fg,400,{it:1,c:dk_?'#9db8e6':'#2f5a94',halo:dk_?'#171a2a99':'#ffffff99'});g.globalAlpha=1}}
 for(const o of GN){const[x,y]=P(...o.at),f=o.sea?Math.max(14,fg+3):fg,w=tw(o.n,f,400),b=[x-w/2,y-f/2,x+w/2,y+f/2];if(x<0||y<0||x>W||y>H||hit(b))continue;used.push(b);g.globalAlpha=.85;txt(o.n,x,y,f,400,{it:1,c:o.sea?(dk_?'#8fa6cf':'#4a6a9a'):dk_?'#c9c6d8':'#5a5668',halo:o.sea?'#0000':undefined});g.globalAlpha=1}
 if(pin){const{x,y,b}=pin;g.strokeStyle=C.ev;g.lineWidth=1.5;g.beginPath();g.moveTo(x,y-8);g.lineTo(Math.max(b[0]+6,Math.min(b[2]-6,x)),b[1]>y?b[1]:b[3]);g.stroke();g.fillStyle=C.ev;g.beginPath();for(let i=0;i<10;i++){const t=-1.5708+i*.62832,q=i%2?4.2:10;g.lineTo(x+Math.cos(t)*q,y-8+Math.sin(t)*q)}g.closePath();g.fill();g.lineWidth=1.5;g.strokeStyle=C.evon;g.stroke();
  g.fillStyle=C.ev;g.beginPath();g.roundRect(b[0],b[1],b[2]-b[0],24,3);g.fill();font(14,500);g.fillStyle=C.evon;g.fillText(e.t,(b[0]+b[2])/2,b[1]+12.5)}
 $('year').textContent=phase==='start'?String(GAME.from):phase==='end'&&view<0?String(GAME.to):e?shownDone()?String(e.y1):String(e.y0):''}
/* ---------- moving the map ---------- */
const minS=()=>Math.max(W/GEO.w,H/GEO.h),clamp=()=>{V.s=Math.max(minS(),Math.min(6,V.s));V.x=Math.max(0,Math.min(GEO.w-W/V.s,V.x));V.y=Math.max(0,Math.min(GEO.h-H/V.s,V.y))};
let fly=0;function fit(b,anim){const c=[[b[0],b[1]],[b[2],b[1]],[b[0],b[3]],[b[2],b[3]],[(b[0]+b[2])/2,b[1]],[(b[0]+b[2])/2,b[3]]].map(p=>proj(...p)),x0=Math.min(...c.map(p=>p[0])),x1=Math.max(...c.map(p=>p[0])),y0=Math.min(...c.map(p=>p[1])),y1=Math.max(...c.map(p=>p[1]));
 const T={s:Math.max(minS(),Math.min(6,Math.min(W/(x1-x0),H/(y1-y0))))};T.x=(x0+x1)/2-W/T.s/2;T.y=(y0+y1)/2-H/T.s/2;const A={...V},id=++fly;if(!anim||matchMedia('(prefers-reduced-motion:reduce)').matches){V=T;clamp();return draw()}
 const t0=performance.now(),tick=t=>{if(id!==fly)return;const k=ease(Math.min(1,(t-t0)/700)),cx=A.x+W/A.s/2+((T.x+W/T.s/2)-(A.x+W/A.s/2))*k,cy=A.y+H/A.s/2+((T.y+H/T.s/2)-(A.y+H/A.s/2))*k;V.s=A.s*(T.s/A.s)**k;V.x=cx-W/V.s/2;V.y=cy-H/V.s/2;clamp();paint();if(k<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}
function zoom(f,x=W/2,y=H/2){fly++;const a=V.x+x/V.s,b=V.y+y/V.s;V.s=Math.max(minS(),Math.min(6,V.s*f));V.x=a-x/V.s;V.y=b-y/V.s;clamp();draw()}
const landAt=(x,y)=>{const X=V.x+x/V.s,Q=V.y+y/V.s;g0.setTransform(1,0,0,1,0,0);return L.findIndex(l=>X>=l.b[0]&&X<=l.b[2]&&Q>=l.b[1]&&Q<=l.b[3]&&g0.isPointInPath(l.path,X,Q))};
const boxAt=(x,y)=>boxes.find(([b])=>x>=b[0]&&x<=b[2]&&y>=b[1]&&y<=b[3]);
/* ---------- the game ---------- */
const score=()=>ans.reduce((a,b)=>a+b*100,0),shuffle=n=>{const o=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return o};
function begin(){step=0;ans=[];picks=[];pick=null;view=-1;order=EV.map(e=>e.opts?shuffle(e.opts.length):null);tab='now';open()}
// While a question is open the map shows the time just before the event, so that it does not give the answer away.
const askY=e=>e.before??(e.y0===e.y1?e.y0-1:e.y0),doneY=e=>e.after??e.y1;
function open(){phase='ask';pick=null;tipAt=null;const e=EV[step];setYear(askY(e),step>0);fit(e.fit,true);side();bar();$('side').scrollTop=0}
function answer(v){const e=EV[step],ok=e.kind==='land'?e.land.includes(v):e.kind==='place'?v===e.place:v===0;ans[step]=ok?1:0;picks[step]=v;phase='done';pick=null;setYear(doneY(e),true);side();bar();toResult();
 if(SITE&&step===N-1)try{const k=SITE+'-'+GAME.id+'-best';if(score()>(+localStorage.getItem(k)||0))localStorage.setItem(k,score())}catch{}}
const toResult=()=>{const a=$('side'),r=a.querySelector('.res'),t=a.querySelector('.tabs'),A=a.getBoundingClientRect();a.scrollTop=0;if(r&&r.getBoundingClientRect().bottom>A.bottom)a.scrollTop=a.querySelector('.ev').getBoundingClientRect().top-A.top-(t?t.offsetHeight:0)-4};
function next(){if(step<N-1){step++;open()}else{phase='end';step=N;view=-1;setYear(GAME.to,true);fit(HOME,true);side();bar();$('side').scrollTop=0}}
function look(i){view=i;tab='now';tipAt=null;const e=EV[i];setYear(doneY(e),false);fit(e.fit,true);side();bar();$('side').scrollTop=0}
function back(){view=-1;tab='now';$('side').scrollTop=0;if(phase==='end'){setYear(GAME.to,false);fit(HOME,true)}else{const e=EV[step];setYear(phase==='done'?doneY(e):askY(e),false);fit(e.fit,true)}side();bar()}
/* ---------- the panel ---------- */
const big=(id,w=72)=>{const c=el('canvas',{width:SW,height:SH});c.style.width=w+'px';c.style.height=w*SH/SW+'px';c.getContext('2d').drawImage(sprite(id),0,0);return c};
const arm=(p,y,k=2)=>{const c=el('canvas',{width:CW,height:CH,className:'arm'});c.style.width=CW*k+'px';c.style.height=CH*k+'px';c.getContext('2d').drawImage(crest(p,y),0,0);return c};
const said=(e,i)=>e.kind==='land'?lname(picks[i],e.y0):e.kind==='place'?picks[i]:e.opts[picks[i]],truth=e=>e.kind==='land'?lname(e.land[0],e.y1):e.kind==='place'?e.place:e.opts[0];
function side(){const a=$('side'),o=[],tabs=el('div',{className:'tabs'},...[['now','Story'],['log','Chronicle'],['key','Who holds what']].map(([k,t])=>el('button',{textContent:t,ariaPressed:String(tab===k),onclick(){tab=k;side();a.scrollTop=0}})));
 if(phase!=='start')o.push(tabs);
 if(tab==='log'){o.push(el('h2',{textContent:'Chronicle'}),el('p',{textContent:step>0||phase==='done'?'Tap an event to see it again, with the map as it was afterwards.':'The events you have played will be listed here.'}));
  EV.forEach((e,i)=>{if(ans[i]===undefined)return;if(e.since)o.push(el('div',{className:'since'},el('b',{textContent:gap(i)}),el('p',{textContent:e.since})));o.push(el('button',{className:'li'+(view===i?' on':''),onclick:()=>look(i)},el('b',{className:ans[i]?'ok':'no',textContent:ans[i]?'✓':'✗'}),el('span',{},e.t,el('small',{textContent:e.yl+(ans[i]?'':' · '+truth(e))}))))});if(view>=0)o.push(el('button',{className:'go',textContent:phase==='end'?'Back to your result':'Back to the game',onclick:back}))}
 else if(tab==='key'){o.push(el('h2',{textContent:'Who holds what in '+yr}),el('p',{textContent:'Every colour on the map is one ruler or people, with its coat of arms beside the name. Tap a land on the map to see who holds it.'}));
  for(const p of[...new Set(at)].filter(p=>p).sort((a,b)=>(b===GAME.me)-(a===GAME.me)||at.reduce((t,q,i)=>t+(q===b?L[i].a:0)-(q===a?L[i].a:0),0))){const i=el('i');i.style.background=tone(p);const lands=L.filter((l,j)=>at[j]===p).map(l=>lname(l.id,yr));
   o.push(el('div',{className:'pw'},big(figOf(p,yr),36),el('div',{},el('b',{},i,el('span',{textContent:pname(p,yr)}),arm(p,yr)),el('small',{textContent:lands.join(', ')}),PW[p][2]&&el('p',{textContent:PW[p][2]}),armsOf(p,yr)&&el('p',{className:'note',textContent:armsOf(p,yr)[2]}))))}
  o.push(el('p',{className:'src',textContent:GAME.arms}),el('p',{className:'src'},GAME.borders+' Map data: © ',el('a',{href:'https://www.openstreetmap.org/copyright',target:'_blank',rel:'noopener',textContent:'OpenStreetMap'}),', ',el('a',{href:'https://overturemaps.org',target:'_blank',rel:'noopener',textContent:'Overture Maps'}),' (ODbL), ',el('a',{href:'https://www.naturalearthdata.com/',target:'_blank',rel:'noopener',textContent:'Natural Earth'}),'.'))}
 else if(phase==='start'){o.push(el('div',{className:'who'},big(GAME.first,96),el('div',{},el('h2',{textContent:GAME.title}),el('p',{textContent:GAME.span+', in '+N+' events'}))),
  el('p',{className:'lead',textContent:GAME.lead}),
  el('ul',{},el('li',{textContent:'History is fixed. You score 100 points each time your answer matches what really happened.'}),el('li',{textContent:'Some answers are on the map: tap a land or a town.'}),el('li',{textContent:'After each answer the map shows what changed. Colours show who holds each land.'})),
  el('button',{className:'go',textContent:GAME.go,onclick:begin}))}
 else if(phase==='end'&&view<0){const sc=score(),r=RANKS.filter(r=>sc/(N*100)>=r[0]).pop();let best=0;if(SITE)try{best=+localStorage.getItem(SITE+'-'+GAME.id+'-best')||0}catch{}
  o.push(el('div',{className:'who'},big(GAME.last,96),el('div',{},el('h3',{className:'kind',textContent:GAME.over}),el('h2',{textContent:r[1]}),el('p',{textContent:`${sc} of ${N*100} points · ${ans.filter(v=>v).length} of ${N} right`}))),el('p',{className:'lead',textContent:r[2]}),best>sc&&el('p',{textContent:'Your best so far: '+best+' points.'}),
  el('button',{className:'go',textContent:'Play again',onclick:begin}),el('h3',{textContent:'Your reign, event by event'}));
  EV.forEach((e,i)=>o.push(el('button',{className:'li',onclick:()=>look(i)},el('b',{className:ans[i]?'ok':'no',textContent:ans[i]?'✓':'✗'}),el('span',{},e.t,el('small',{textContent:e.yl})))))}
 else{const i=view>=0?view:step,e=EV[i],done=shownDone();
  o.push(el('div',{className:'who'},big(e.who),el('div',{},el('h3',{className:'kind',textContent:'You are'}),el('h2',{textContent:PE[e.who][0]}),el('p',{textContent:e.role}))));
  if(done)o.push(el('div',{className:'ev'},el('h4',{},el('small',{textContent:`${e.yl} · event ${i+1} of ${N}`}),e.t),el('p',{className:'asked',textContent:e.q})));
  else o.push(e.since&&el('div',{className:'since'},el('b',{textContent:gap(i)}),el('p',{textContent:e.since})),el('div',{className:'ev'},el('h4',{},el('small',{textContent:`${e.yl} · event ${i+1} of ${N}`}),e.t),el('p',{textContent:e.intro})),el('p',{className:'q',textContent:e.q}));
  if(!done){if(e.opts)o.push(el('div',{className:'opts'},...order[i].map((k,n)=>el('button',{className:'opt',onclick:()=>answer(k)},el('b',{textContent:'ABCD'[n]}),el('span',{textContent:e.opts[k]})))));
   else o.push(el('div',{className:'pick'},el('p',{textContent:pick?'Your choice: '+(e.kind==='land'?lname(pick,yr):pick):e.kind==='land'?'Nothing chosen yet. You can move and zoom the map.':'Nothing chosen yet. The towns to choose from are circled.'}),el('button',{className:'go',disabled:!pick,textContent:'Confirm',onclick:()=>answer(pick)})))}
  else{const ok=ans[i];o.push(el('div',{className:'res '+(ok?'ok':'no'),role:'status'},el('b',{textContent:ok?'✓ That is what happened. +100':'✗ History went another way.'}),!ok&&el('p',{},'You chose: ',said(e,i),'.'),el('p',{},el('i',{textContent:'What happened: '}),truth(e)+'.')),
    el('p',{className:'out',textContent:e.out}),e.more&&el('p',{},el('a',{href:'https://en.wikipedia.org/wiki/'+encodeURIComponent(e.more.replace(/ /g,'_')),target:'_blank',rel:'noopener',textContent:'Read more on Wikipedia'})));
   o.push(view>=0?el('button',{className:'go',textContent:phase==='end'?'Back to your result':'Back to the game',onclick:back}):el('button',{className:'go',id:'next',textContent:i<N-1?'Continue to '+EV[i+1].yl:'See how you did',onclick:next}))}}
 a.replaceChildren(...o.filter(Boolean));$('score').textContent=phase==='start'?'':score()+' points'}
function bar(){const b=$('ticks');b.replaceChildren(...EV.map((e,i)=>{const t=el('i',{className:ans[i]===undefined?i===step?'now':'':ans[i]?'ok':'no',title:e.yl+' '+e.t});if(i===view)t.classList.add('sel');if(ans[i]!==undefined)t.onclick=()=>look(i);return t}));
 const e=cur();$('prog').textContent=phase==='start'?'':phase==='end'&&view<0?'The end':e?`${view>=0?view+1:step+1} / ${N}`:''}
/* ---------- pointer ---------- */
const tip=$('tip');function showTip(x,y,h,t,more){tip.replaceChildren(el('b',{textContent:h}),t,more?el('small',{textContent:more}):'');tip.hidden=false;const w=tip.offsetWidth,hh=tip.offsetHeight;tip.style.left=Math.max(6,Math.min(W-w-6,x-w/2))+'px';tip.style.top=(y-hh-14<6?y+18:y-hh-14)+'px'}
function tap(x,y){const e=cur(),asking=phase==='ask'&&view<0,bx=boxAt(x,y);tip.hidden=true;
 if(asking&&e.kind==='place'){const c=e.cands.map(n=>PL[PIX[n]]).map(p=>({p,d:Math.hypot((p.x-V.x)*V.s-x,(p.y-V.y)*V.s-y)})).sort((a,b)=>a.d-b.d)[0];if(c.d<34){pick=c.p.n;side();return draw()}}
 if(bx&&bx[1]==='place'){const p=PL[bx[2]];return showTip(x,y,p.n,p.kind,p.note)}
 if(bx&&bx[1]==='who')return showTip(x,y,PE[bx[2]][0],'',PE[bx[2]][1]);
 const i=landAt(x,y);if(i<0)return;if(asking&&e.kind==='land'){pick=L[i].id;side();return draw()}
 const p=at[i];showTip(x,y,lname(L[i].id,yr),p?el('span',{className:'pwr'},pname(p,yr)+', '+yr,arm(p,yr,1)):(GAME.none||'Tribes with no ruler over them')+', '+yr,bx&&bx[1]==='power'?PE[figOf(p,yr)][0]+(PE[figOf(p,yr)][1]?'. '+PE[figOf(p,yr)][1]:''):'')}
const pts=new Map;let moved=0,pinch=0;
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.offsetX,e.offsetY]);if(pts.size===1)moved=0;pinch=0};
cv.onpointermove=e=>{const p=pts.get(e.pointerId);if(!p){if(e.pointerType==='mouse'){const h=landAt(e.offsetX,e.offsetY);if(h!==hov){hov=h;draw()}}return}
 const dx=e.offsetX-p[0],dy=e.offsetY-p[1];if(pts.size===1){moved+=Math.abs(dx)+Math.abs(dy);if(moved>6){fly++;tip.hidden=true;V.x-=dx/V.s;V.y-=dy/V.s;clamp();draw()}}pts.set(e.pointerId,[e.offsetX,e.offsetY]);
 if(pts.size===2){moved=99;const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom(d/pinch,(a[0]+b[0])/2,(a[1]+b[1])/2);pinch=d}};
cv.onpointerup=cv.onpointercancel=e=>{const ok=pts.size===1&&moved<=6&&e.type==='pointerup';pts.delete(e.pointerId);pinch=0;if(ok)tap(e.offsetX,e.offsetY)};
cv.onpointerleave=()=>{if(hov>=0){hov=-1;draw()}};
cv.addEventListener('wheel',e=>{e.preventDefault();tip.hidden=true;zoom(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0016)),e.offsetX,e.offsetY)},{passive:false});
$('zi').onclick=()=>zoom(1.6);$('zo').onclick=()=>zoom(1/1.6);$('zr').onclick=()=>{const e=cur();fit(e&&phase!=='end'?e.fit:HOME,true)};
$('dark').onclick=()=>{D.documentElement.dataset.theme=isDark()?'light':'dark';$('dark').ariaChecked=String(isDark());if(SITE)try{localStorage.setItem(SITE+'-dark',isDark()?'1':'0')}catch{}};
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey||tab!=='now')return;const ev=cur();if(phase==='ask'&&view<0&&ev.opts&&'1234abcd'.includes(e.key.toLowerCase())){const n='1234abcd'.indexOf(e.key.toLowerCase())%4;if(n<ev.opts.length)answer(order[step][n])}});
function size(){const r=$('map').getBoundingClientRect(),first=!W,cx=V.x+W/V.s/2,cy=V.y+H/V.s/2;if(!r.width||!r.height)return;W=r.width;H=r.height;dpr=Math.min(2.5,devicePixelRatio||1);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);if(first){const e=cur();fit(e?e.fit:HOME)}else{V.x=cx-W/V.s/2;V.y=cy-H/V.s/2;clamp();paint()}}
if(SITE)$('home').hidden=false;$('dark').ariaChecked=String(isDark());
// a new version of the page reloads it: the game goes on where it was
const hot=self.claude?.hot,start=d=>{if(d&&d.order&&d.phase&&d.phase!=='start'&&d.order.length===N){({step,phase,ans,picks,order}=d);if(phase!=='end')yr=phase==='done'?doneY(EV[step]):askY(EV[step]);else yr=GAME.to}calc();colours();side();bar();new ResizeObserver(size).observe($('map'));D.fonts?.ready.then(draw)};
hot?.snapshot?.(()=>({step,phase,ans,picks,order}));hot?.ready?hot.ready(start):start(hot?.data??{});
new MutationObserver(()=>{colours();side()}).observe(D.documentElement,{attributes:true,attributeFilter:['data-theme']});matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>{colours();side()});
self.PLAY=self.PIAST={get state(){return{step,phase,yr,ans,view,V,W,H}},proj,begin,answer,next,look,EVN:N,show:y=>{setYear(y,false);fit(HOME,false);draw()}};
}
