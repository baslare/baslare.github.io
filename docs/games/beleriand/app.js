// Draws a map with a year bar. Everything about one map is in its land.js, data.js and MAP; the Second Age map uses this file too.
{
const $=i=>document.getElementById(i),D=document,el=(t,p={},...k)=>{const e=D.createElement(t);Object.assign(e,p);e.append(...k);return e};
const SITE=self.claude?null:'ilce-game-v1',LAST=MAP.last;
const cv=$('cv'),g=cv.getContext('2d');
/* ---------- land ---------- */
const rng=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822519);h=Math.imul(h^h>>>13,3266489917);return((h^=h>>>16)>>>0)/4294967296}};
// breaks a straight line into a natural looking one; the same name always gives the same line
function rough(p,w,key){const r=rng(key),o=[p[0],p[1]],go=(ax,ay,bx,by,d)=>{const l=Math.hypot(bx-ax,by-ay);if(d&&l>5&&w){const k=(r()-.5)*.34*w,mx=(ax+bx)/2-(by-ay)*k,my=(ay+by)/2+(bx-ax)*k;go(ax,ay,mx,my,d-1);go(mx,my,bx,by,d-1)}else o.push(bx,by)};for(let i=2;i<p.length;i+=2)go(p[i-2],p[i-1],p[i],p[i+1],5);return o}
const AR={};for(const k in LN){const m=Object.keys(PT).flatMap(a=>k.startsWith(a)&&PT[k.slice(a.length)]?[[a,k.slice(a.length)]]:[])[0];AR[k]={p:rough([...PT[m[0]],...LN[k][0],...PT[m[1]]],LN[k][1],k),r:[]}}
const rev=p=>{const o=[];for(let i=p.length-2;i>=0;i-=2)o.push(p[i],p[i+1]);return o};
const between=(a,b)=>AR[a+b]?AR[a+b].p:AR[b+a]?rev(AR[b+a].p):null;
const path=(p,c)=>{const q=new Path2D();q.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)q.lineTo(p[i],p[i+1]);if(c)q.closePath();return q};
const R=RG.map(([id,name,c,at],i)=>{let p=[];if(typeof c==='string'){const n=c.split(' ');n.forEach((a,j)=>{const b=n[(j+1)%n.length];p.push(...between(a,b).slice(2));(AR[a+b]||AR[b+a]).r.push(i)})}else{p=rough([...c,c[0],c[1]],1,id);AR[id]={p,r:[i]}}
 let s=0;const b=[1e9,1e9,-1e9,-1e9];for(let j=0;j<p.length;j+=2){const k=(j+2)%p.length;s+=p[j]*p[k+1]-p[k]*p[j+1];b[0]=Math.min(b[0],p[j]);b[1]=Math.min(b[1],p[j+1]);b[2]=Math.max(b[2],p[j]);b[3]=Math.max(b[3],p[j+1])}return{id,name,p,path:path(p,1),x:at[0],y:at[1],a:Math.abs(s/2),b,o:OW[id]}});
const IX=Object.fromEntries(R.map((r,i)=>[r.id,i])),near=R.map(()=>[]);for(const k in AR){const[a,b]=AR[k].r;if(b!==undefined){near[a].push(b);near[b].push(a)}}
const IX2=Object.fromEntries(R.map(r=>[r.name,1]));
const lines=Object.values(AR).map(a=>({...a,path:path(a.p)}));
const edge=p=>{for(let i=0;i<p.length;i+=2)if(p[i]>MAP.rim[0]&&p[i]<MAP.rim[2]&&p[i+1]>MAP.rim[1]&&p[i+1]<MAP.rim[3])return false;return true};
const river=RV.map((r,i)=>{let o=[],seg=[];const end=()=>{if(seg.length>2)o.push(...rough(seg,.7,'r'+i+o.length).slice(o.length?2:0));seg=[]};for(let j=0;j<r.length;j++){const v=r[j];if(typeof v==='number'){seg.push(v,r[++j])}else{const prev=r[j-1],l=typeof prev==='string'&&between(prev,v);if(l){end();o.push(...(o.length?l.slice(2):l))}else{seg.push(...PT[v]);end()}if(typeof r[j+1]==='number')seg=[...PT[v]]}}end();return{p:o,path:path(o),w:MAP.wide[i]||1.5}});
// trees and mountains are pixel stamps
const stamp=(rows,c)=>{const k=el('canvas',{width:rows[0].length,height:rows.length}),q=k.getContext('2d');rows.forEach((r,y)=>[...r].forEach((v,x)=>{if(c[v]){q.fillStyle=c[v];q.fillRect(x,y,1,1)}}));return k};
const MR=['.....a......','....aab.....','...aaabb....','...aacbb....','..aaccbbb...','..accccbbb..','.accccccbbb.','.cccccccdbb.','ccccccccddbb'],TR=['..aa..','.aabb.','aaabbb','abbbbc','.bbcc.','..tt..','..tt..'],PR=['..a..','..a..','.aab.','.abb.','aabbb','.abb.','abbbb','..t..'];
const ST={m:stamp(MR,{a:'#f2f0ee',b:'#8b8896',c:'#a9a5ae',d:'#77748a'}),md:stamp(MR,{a:'#b9bacb',b:'#4f5168',c:'#6b6d84',d:'#44465c'}),t:stamp(TR,{a:'#86a86a',b:'#64894f',c:'#4c6e40',t:'#6e553f'}),td:stamp(TR,{a:'#5d7c52',b:'#43603f',c:'#334b34',t:'#3f3329'}),p:stamp(PR,{a:'#6c937a',b:'#4a7060',t:'#5d4a3a'}),pd:stamp(PR,{a:'#4b6b5c',b:'#35504a',t:'#3a3029'}),b:stamp(PR,{a:'#6a6067',b:'#4b444d',t:'#3a3029'})};
// small marks for places; lakes and forests have only a name
const PC={o:'#1c1628',f:'#f4ead0',s:'#cbbb98',r:'#b5533a',b:'#4f7fb5'},PM={c:stamp(['....o......','...oro.....','...oro..o..','..orrrooro.','..offoorrro','o.offooffo.','ooooffoffo.','offsffsffo.','offsfosffo.','offsfosffo.','ooooooooooo'],PC),t:stamp(['o.ooo.o','ofofofo','offfffo','.ofsfo.','.ofoso.','.offso.','.offso.','offoso.','offoffo','ooooooo'],PC),h:stamp(['.....o...','....oo...','...ofo...','..offo...','.offfo...','offffo...','ooooooooo','obbbbbbbo','.obbbbbo.','..ooooo..'],PC),g:stamp(['...o...','..ofo..','..oso..','.offfo.','offffso','ooooooo'],PC),d:stamp(['..o..','.ofo.','offfo','.ofo.','..o..'],PC)};
const mark=k=>({City:'c',Town:'c',Fortress:'t',Haven:'h',Grave:'g',Lake:'',Forest:''})[k]??'d',ZOOM=[,.7,1.6,2.6];
const deco=[];MT.forEach((m,i)=>{const r=rng('m'+i);for(let j=2;j<m.length;j+=2){const[ax,ay,bx,by]=m.slice(j-2,j+2),n=Math.max(1,Math.round(Math.hypot(bx-ax,by-ay)/9));for(let q=0;q<n;q++)deco.push({k:'m',x:ax+(bx-ax)*q/n+(r()-.5)*5,y:ay+(by-ay)*q/n+(r()-.5)*5,s:.95+r()*.55})}});
const g0=el('canvas').getContext('2d');FR.forEach(([id,n,pine])=>{const r=rng(id),p=FX[id]?path(FX[id],1):R[IX[id]].path,b=FX[id]?[0,2,4,6,8,10].reduce((b,i)=>FX[id][i]===undefined?b:[Math.min(b[0],FX[id][i]),Math.min(b[1],FX[id][i+1]),Math.max(b[2],FX[id][i]),Math.max(b[3],FX[id][i+1])],[1e9,1e9,-1e9,-1e9]):R[IX[id]].b,own=[];for(let t=0;t<4000&&own.length<n;t++){const x=b[0]+r()*(b[2]-b[0]),y=b[1]+r()*(b[3]-b[1]);if(g0.isPointInPath(p,x,y)&&g0.isPointInPath(p,x,y+5)&&!own.some(o=>Math.hypot(o.x-x,(o.y-y)*1.3)<8.5))own.push({k:pine?'p':'t',x,y,s:1+r()*.3,t:MAP.felled?.[id]})}deco.push(...own)});
// lands to the east: several rows of peaks for a wide range, larger and looser than in Beleriand
EM.forEach(([z,rows,...m],i)=>{const r=rng('e'+i);for(let j=2;j<m.length;j+=2){const[ax,ay,bx,by]=m.slice(j-2,j+2),l=Math.hypot(bx-ax,by-ay),n=Math.max(1,Math.round(l/(8.5*z))),nx=(by-ay)/l,ny=-(bx-ax)/l;for(let q=0;q<n;q++)for(let w=0;w<rows;w++){const o=(w-(rows-1)/2)*10*z+(r()-.5)*9*z,t=(q+r()*.7)/n;deco.push({e:1,k:'m',x:ax+(bx-ax)*t+nx*o,y:ay+(by-ay)*t+ny*o*.8,s:z*(w===0||w===rows-1&&rows>2?.75:1)*(.85+r()*.45)})}}});
EF.forEach(([n,pine,...f],i)=>{const r=rng('f'+i),p=path(f,1),X=f.filter((v,j)=>!(j%2)),Q=f.filter((v,j)=>j%2),x0=Math.min(...X),y0=Math.min(...Q),w=Math.max(...X)-x0,h=Math.max(...Q)-y0,own=[];for(let t=0;t<n*14&&own.length<n;t++){const x=x0+r()*w,y=y0+r()*h;if(g0.isPointInPath(p,x,y)&&!own.some(o=>Math.hypot(o.x-x,(o.y-y)*1.3)<11))own.push({k:pine?'p':'t',x,y,s:1.35+r()*.45})}deco.push(...own)});
const wood=EF.map(([,,...f],i)=>path(rough([...f,f[0],f[1]],1.3,'w'+i),1));
const gulf=rough(GULF,1.1,'gulf'),gulfIn=path(gulf,1),gulfOut=path(gulf),lhun=path(rough(LOW,.8,'lhun'));
const east=ER.map(([w,...p],i)=>{p=rough(p,.8,'er'+i);return{w,p,path:path(p)}}),rhun=path(rough([...ERH,ERH[0],ERH[1]],1,'rhun'),1),tolf=path(rough([...EI,EI[0],EI[1]],1,'tolf'),1);
deco.sort((a,b)=>a.y-b.y);for(const d of deco)d.g=g0.isPointInPath(gulfIn,d.x,d.y)||g0.isPointInPath(gulfIn,d.x,d.y-5);for(const d of deco)d.r=MAP.beyond?.(d.x,d.y)?IX.out:R.findIndex(r=>g0.isPointInPath(r.path,d.x,d.y));
const SR=PL.map(p=>R.findIndex(r=>g0.isPointInPath(r.path,p[1],p[2])));
const blob=(x,y,a,b,k)=>{const p=[];for(let i=0;i<=8;i++){const t=i/8*6.2832;p.push(x+Math.cos(t)*a,y+Math.sin(t)*b)}return path(rough(p,1.2,k),1)};
const ISLE={};for(const q in MAP.isles){const[n,x,y,a,b,k]=MAP.isles[q];ISLE[q]={p:blob(x,y,a,b,k),n,x,y,big:a>40}}
const geo=GEO.map(([n,k,v,f,h=7])=>{const p=k==='r'?river[v].p:k==='e'?east[v].p:v,x=p.filter((a,i)=>!(i%2));return{n,f,h,m:k==='m',p,dry:x.reduce((a,b)=>a+b)/x.length>900}});
/* ---------- years ---------- */
const Y=[...new Set([...Object.values(OW).flatMap(o=>o.map(v=>v[0])),...EV.map(e=>e[0]),LAST])].sort((a,b)=>a-b);
const{yn,ys,parse,span}=MAP,stepOf=y=>{let q=0;while(q+1<Y.length&&Y[q+1]<=y)q++;return q};
let song='',yr=0,k=0,at=[],sel=-1,who='',ev=-1,spot=-1,hov=-1,tab='now',timer=0,comps=[],V={x:0,y:0,s:1},W=0,H=0,dpr=1,C={},boxes=[];
const ruler=(r,y)=>{let v='';for(const[a,p]of r.o)if(a<=y)v=p;return v},sunk=()=>Y[k]>=MAP.sunk,isles=()=>Y[k]>=(MAP.risen??MAP.sunk);
const SEAT=MAP.seat;
function calc(){const y=Y[k];for(const q in MAP.names)R[IX[q]].name=ruler({o:MAP.names[q]},y);at=R.map(r=>ruler(r,y));comps=[];const seen=new Set();R.forEach((r,i)=>{if(seen.has(i)||!PE[at[i]])return;const q=[i];seen.add(i);for(const a of q)for(const b of near[a])if(!seen.has(b)&&at[b]===at[i]){seen.add(b);q.push(b)}const s=q.find(j=>R[j].id===SEAT[at[i]])??q.reduce((a,b)=>R[b].a>R[a].a?b:a);comps.push({p:at[i],l:q,s,a:q.reduce((t,j)=>t+R[j].a,0)})});
}
/* ---------- colours ---------- */
const isDark=()=>D.documentElement.dataset.theme?D.documentElement.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
function colours(){for(const c of['sea','wave','land','coast','bord','ink','bg','ev','evon','soft']){const p=el('span');p.style.color=`var(--${c})`;D.body.append(p);C[c]=getComputedStyle(p).color;p.remove()}draw()}
const PI=Object.keys(PE),tone=p=>{if(!PE[p])return C.land;const c=GR[PE[p][2]][1],same=PI.filter(q=>PE[q][2]===PE[p][2]),i=same.indexOf(p),v=same.length<2?c:i%3===1?mix(c,'#ffffff',.2):i%3===2?mix(c,'#40304a',.13):c;return isDark()?mix(v,'#171a2a',.42):v};
/* ---------- drawing ---------- */
let raf=0;const draw=()=>{raf||=requestAnimationFrame(()=>{raf=0;paint()})};
function paint(){if(!W||!at.length)return;const s=V.s,z=s*dpr,dk_=isDark(),low=sunk();g.setTransform(1,0,0,1,0,0);g.fillStyle=C.sea;g.fillRect(0,0,cv.width,cv.height);
 g.setTransform(z,0,0,z,-V.x*z,-V.y*z);g.lineJoin='round';g.imageSmoothingEnabled=false;
 const coast=lines.filter(l=>l.r.length===1&&!edge(l.p)),dry=i=>at[i]!=='~'&&at[i]!=='i';
 if(!low){g.strokeStyle=C.wave;for(const w of[26,16,7]){g.globalAlpha=w===26?.35:w===16?.55:.9;g.lineWidth=w;for(const l of coast)g.stroke(l.path)}g.globalAlpha=1}
 R.forEach((r,i)=>{if(!dry(i)){g.fillStyle=C.wave;g.globalAlpha=.55;g.fill(r.path);g.globalAlpha=1}});
 R.forEach((r,i)=>{if(!dry(i))return;g.fillStyle=g.strokeStyle=tone(at[i]);g.lineWidth=.7;g.globalAlpha=1;g.fill(r.path);g.stroke(r.path)});
 if(isles())for(const q in ISLE){g.fillStyle=C.land;g.fill(ISLE[q].p);g.strokeStyle=C.coast;g.lineWidth=1.2/s;g.stroke(ISLE[q].p)}
 if(who||sel>=0){g.fillStyle=C.bg;g.globalAlpha=.5;R.forEach((r,i)=>{if(dry(i)&&(sel>=0?i!==sel&&(!at[sel]||at[i]!==at[sel]):at[i]!==who))g.fill(r.path)});g.globalAlpha=1}
 g.strokeStyle=dk_?'#5f7fb0':'#5b82b3';g.lineCap='round';g.fillStyle=dk_?'#3f6147':'#a9c08c';g.globalAlpha=.42;for(const p of wood)g.fill(p);g.globalAlpha=1;for(const r of east){g.lineWidth=r.w/Math.max(.55,Math.sqrt(s));g.stroke(r.path)}if(!low){g.lineWidth=1.6/Math.max(.55,Math.sqrt(s));g.stroke(lhun)}g.fillStyle=dk_?'#1b2538':'#a9c0d8';g.fill(rhun);g.strokeStyle=C.coast;g.lineWidth=1.3/s;g.stroke(rhun);g.fillStyle=C.land;g.fill(tolf);g.stroke(tolf);g.fillStyle=dk_?'#4b689a':'#7fa3cd';for(const[x,y,a,b]of EL){g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()}g.strokeStyle=dk_?'#5f7fb0':'#5b82b3';if(!low)for(const r of river){g.lineWidth=r.w/Math.max(1,Math.sqrt(s));g.stroke(r.path)}
 if(!low){g.fillStyle=dk_?'#4b689a':'#7fa3cd';for(const[x,y,a,b]of LK){g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()}}
 for(const l of lines){if(l.r.length<2)continue;const[a,b]=l.r,A=dry(a),B=dry(b);if(!A&&!B)continue;const d=at[a]!==at[b];g.strokeStyle=A!==B?C.coast:C.bord;g.lineWidth=(d?1.5:.7)/s;g.globalAlpha=d?.85:.3;g.stroke(l.path)}g.globalAlpha=1;
 g.strokeStyle=C.coast;g.lineWidth=1.3/s;for(const l of coast)if(dry(l.r[0]))g.stroke(l.path);
 if(low){g.fillStyle=C.sea;g.fill(gulfIn);g.fillStyle=C.wave;g.globalAlpha=.55;g.fill(gulfIn);g.globalAlpha=1;const c=new Path2D();R.forEach((r,i)=>{if(dry(i))c.addPath(r.path)});g.save();g.clip(c);g.strokeStyle=C.coast;g.lineWidth=2/s;g.stroke(gulfOut);g.restore()}
 const vx=V.x-20,vy=V.y-20,wx=V.x+W/s+20,wy=V.y+H/s+20;for(const d of deco){if(d.x<vx||d.x>wx||d.y<vy||d.y>wy||d.r>=0&&!dry(d.r)||low&&d.g)continue;if(low&&d.r<0||Y[k]>=d.t)continue;const burnt=d.r>=0&&MAP.burnt?.(R[d.r].id,Y[k]),t=ST[d.k==='p'&&burnt?'b':d.k+(dk_?'d':'')],q=d.e?d.s*Math.max(1,Math.min(1.5,.52/s)):d.s,w=t.width*q,h=t.height*q;g.drawImage(t,d.x-w/2,d.y-h*.7,w,h)}
 if(sel>=0&&dry(sel)){g.lineWidth=2.6/s;g.strokeStyle=C.ink;g.stroke(R[sel].path)}
 // everything below keeps its size on screen
 g.setTransform(dpr,0,0,dpr,0,0);g.textAlign='center';g.textBaseline='middle';boxes=[];const used=[],P=(x,y)=>[(x-V.x)*s,(y-V.y)*s],hit=b=>used.some(o=>o[0]<b[2]&&o[2]>b[0]&&o[1]<b[3]&&o[3]>b[1]);
 const halo=dk_?'#171a2ad0':'#ffffffc8',ink=dk_?'#f4f2fa':'#1c2036',txt=(t,x,y,f,w=500,own)=>{const inv=!dk_&&PE[own]?.[2]==='enemy';g.font=`${w} ${f}px "Asap Condensed",sans-serif`;g.lineWidth=3;g.strokeStyle=inv?'#33263ad8':halo;g.fillStyle=inv?'#f6f2f8':ink;g.strokeText(t,x,y);g.fillText(t,x,y)},tw=(t,f,w=500)=>{g.font=`${w} ${f}px "Asap Condensed",sans-serif`;return g.measureText(t).width};
 // events of this step; their titles go above the pin
 const now=EV.map((e,i)=>({e,i})).filter(o=>o.e[0]===yr);for(const o of now){const[x,y]=P(o.e[1],o.e[2]);o.x=x;o.y=y;o.off=x<-5||y<0||x>W+5||y>H+20;used.push([x-9,y-22,x+9,y+2])}
 for(let i=now.length;i--;)if(now[i].off)now.splice(i,1);for(const o of now){const f=14,w=tw(o.e[3],f)+14,x0=w/2+4,cx=Math.max(x0,Math.min(W-x0,o.x));let y=o.y-36;for(const d of[0,-26,48,74,-52])if(y+d>14&&y+d<H-14&&!hit([cx-w/2,y+d-11,cx+w/2,y+d+11])){y+=d;break}y=Math.max(14,y);o.b=[cx-w/2,y-11,cx+w/2,y+11];used.push(o.b)}
 const mk=Math.max(1,Math.round(Math.min(3,.9+s*.45)*dpr))/dpr,spots=low?[]:PL.flatMap(([n,a,b,from,to,z,kind],i)=>{if(Y[k]<from||Y[k]>to||s<ZOOM[z]&&i!==spot||s<ZOOM[2]&&IX2[n])return[];const[x,y]=P(a,b);if(x<0||y<0||x>W||y>H)return[];const t=PM[mark(kind)],w=t?t.width*mk:0,h=t?t.height*mk:0;if(t)used.push([x-w/2,y-h/2,x+w/2,y+h/2]);return[{i,n,x,y,t,w,h,r:SR[i]}]});
 // figure size: whole device pixels, so they stay sharp
 const px=Math.max(1,Math.round(Math.max(1,Math.min(3.2,s*1.25))*dpr))/dpr,fw=SW*px,fh=SH*px,done=new Set();
 for(const c of [...comps].sort((a,b)=>(b.p===MAP.front)-(a.p===MAP.front)||b.a-a.a)){const r=R[c.s],[X,Q]=P(r.x,r.y);if(X<-40||Q<-60||X>W+40||Q>H+60)continue;const f=Math.max(12.5,Math.min(19,11+s*2.2)),w=tw(r.name,f)+4,h=f+2+fh;
  let ok=0;for(const[a,b]of[[0,0],[0,-.35],[0,.3],[-.5,0],[.5,0],[-.5,-.4],[.5,-.4],[0,-.7],[0,.55],[-.9,0],[.9,0]]){const x=X+a*Math.max(w,fw)*.9,y=Q-h/2+b*h,bx=[x-Math.max(w,fw*.8)/2,y,x+Math.max(w,fw*.8)/2,y+h],room=s>1.15||r.a*s*s>900;if(!room)break;if(y<2)continue;if((a||b)&&!g0.isPointInPath(r.path,V.x+x/s,V.y+(y+h*.6)/s)&&Math.abs(a)>.4)continue;if(!hit(bx)){ok=1;used.push(bx);g.imageSmoothingEnabled=false;g.fillStyle='#1c162833';g.beginPath();g.ellipse(x,y+h-px,fw*.3,px*2,0,0,7);g.fill();g.drawImage(sprite(c.p),Math.round((x-fw/2)*dpr)/dpr,Math.round((y+f+1)*dpr)/dpr,fw,fh);txt(r.name,x,y+f/2,f,500,c.p);boxes.push([bx,c.s]);done.add(c.s);break}}}
 // the other names
 R.map((r,i)=>i).filter(i=>R[i].name&&!done.has(i)).sort((a,b)=>R[b].a-R[a].a).forEach(i=>{const r=R[i];if(at[i]==='~'||at[i]==='i')return;const[X,Q]=P(r.x,r.y),f=Math.max(11.5,Math.min(17,9.5+s*2)),w=tw(r.name,f)+2;if(w>(r.b[2]-r.b[0])*s*1.25||X<0||Q<0||X>W||Q>H)return;for(const d of[0,f,-f,2*f,-2*f]){const b=[X-w/2,Q+d-f/2,X+w/2,Q+d+f/2];if(!hit(b)){used.push(b);g.globalAlpha=.9;txt(r.name,X,Q+d,f,500,at[i]);g.globalAlpha=1;break}}});
 if(isles())for(const q in ISLE){const i=ISLE[q],[x,y]=P(i.x,i.y);if(x>tw(i.n,14)/2+4)txt(i.n,x,y+(i.big?0:20),14)}
 // places: first beside the mark, then below and above it
 for(const o of spots){const{x,y,t,w,h,n,i}=o,on=i===spot;if(on&&t){g.fillStyle=C.ev;g.globalAlpha=.9;g.beginPath();g.arc(x,y,Math.max(w,h)*.75,0,7);g.fill();g.globalAlpha=1}if(t){g.imageSmoothingEnabled=false;g.drawImage(t,Math.round((x-w/2)*dpr)/dpr,Math.round((y-h/2)*dpr)/dpr,w,h);boxes.push([[x-Math.max(13,w/2),y-Math.max(13,h/2),x+Math.max(13,w/2),y+Math.max(13,h/2)],1e3+i])}
  if(boxes.some(([b,q])=>q<1e3&&q>=0&&R[q].name===n&&Math.hypot((b[0]+b[2])/2-x,(b[1]+b[3])/2-y)<100))continue;const f=t?13:13.5,tx=tw(n,f,400);for(const[a,b]of t?[[w/2+3+tx/2,0],[-w/2-3-tx/2,0],[0,h/2+8],[0,-h/2-8]]:[[0,0],[0,14],[0,-14]]){const bx=[x+a-tx/2-1,y+b-7,x+a+tx/2+1,y+b+7];if(bx[0]<2||bx[2]>W-2||!on&&hit(bx))continue;used.push(bx);if(on||i===hov){g.fillStyle=C.ev;g.beginPath();g.roundRect(bx[0]-3,bx[1]-3,bx[2]-bx[0]+6,20,3);g.fill();g.font=`400 ${f}px "Asap Condensed",sans-serif`;g.fillStyle=C.evon;g.fillText(n,x+a,y+b)}else txt(n,x+a,y+b,f,400,t?at[o.r]:'');boxes.push([bx,1e3+i]);break}}
 names(hit,used,low,dk_);
 for(const o of now){const{x,y}=o,on=o.i===ev;g.strokeStyle=C.ev;g.lineWidth=1.5;g.beginPath();g.moveTo(x,y);g.lineTo(Math.max(o.b[0]+6,Math.min(o.b[2]-6,x)),o.b[1]>y?o.b[1]:o.b[3]);g.stroke();g.fillStyle=C.ev;g.beginPath();for(let i=0;i<10;i++){const t=-1.5708+i*.62832,q=i%2?4.2:on?12:9.5;g.lineTo(x+Math.cos(t)*q,y-8+Math.sin(t)*q)}g.closePath();g.fill();g.lineWidth=1.5;g.strokeStyle=C.evon;g.stroke();
  g.fillStyle=C.ev;g.beginPath();g.roundRect(o.b[0],o.b[1],o.b[2]-o.b[0],22,3);g.fill();g.font='500 14px "Asap Condensed",sans-serif';g.fillStyle=C.evon;g.fillText(o.e[3],(o.b[0]+o.b[2])/2,o.b[1]+11.5);boxes.unshift([o.b,-1-o.i],[[x-12,y-22,x+12,y+4],-1-o.i])}
}
// Names of rivers and mountains follow their line, in the free space nearest to where they should sit. If there is none, they are left out.
function names(hit,used,low,dark){const s=V.s,f=Math.max(11,Math.min(14,10+s)),D=5;g.font=`italic 400 ${f}px "Asap Condensed",sans-serif`;g.lineWidth=2.5;const seen=[],wet=(x,y)=>{const i=R.findIndex(r=>g0.isPointInPath(r.path,x,y));return i<0||at[i]==='~'||at[i]==='i'||g0.isPointInPath(gulfIn,x,y)};
 for(const o of geo){if(low&&!o.dry)continue;const gap=o.m?1.2:.5,ch=[...o.n],cw=ch.map(c=>g.measureText(c).width+gap),w=cw.reduce((a,b)=>a+b),n=Math.ceil(w/D);
  // points every D pixels, then smoothed so that the letters do not wobble
  let q=[],left=0;for(let i=2;i<o.p.length;i+=2){const ax=(o.p[i-2]-V.x)*s,ay=(o.p[i-1]-V.y)*s,bx=(o.p[i]-V.x)*s,by=(o.p[i+1]-V.y)*s,l=Math.hypot(bx-ax,by-ay);let t=left;for(;t<l;t+=D)q.push([ax+(bx-ax)*t/l,ay+(by-ay)*t/l]);left=t-l}
  if(q.length<n+2)continue;const K=Math.min(7,q.length>>2);q=q.map((_,i)=>{const k=Math.min(K,i,q.length-1-i);let x=0,y=0;for(let j=i-k;j<=i+k;j++){x+=q[j][0];y+=q[j][1]}return[x/(2*k+1),y/(2*k+1)]});
  const last=q.length-1-n,mid=Math.round(o.f*(q.length-1)-n/2);let put=null;
  for(let t=0;t<=q.length/2+n&&!put;t+=3)for(const i0 of t?[mid+t,mid-t]:[Math.max(0,Math.min(last,mid))]){if(i0<0||i0>last||put)continue;const a=q[i0],b=q[i0+n];if(Math.min(a[0],b[0])<4||Math.max(a[0],b[0])>W-4||Math.min(a[1],b[1])<8||Math.max(a[1],b[1])>H-8)continue;
   const back=b[0]<a[0]-2||Math.abs(b[0]-a[0])<=2&&b[1]>a[1],turn=Math.atan2(b[1]-a[1],b[0]-a[0]);let bad=0;const along=d=>{const e=back?i0+n-d/D:i0+d/D,i=Math.max(0,Math.min(q.length-2,Math.floor(e))),u=e-i,[x,y]=q[i],[X,Y]=q[i+1],lo=q[Math.max(0,i-2)],hi=q[Math.min(q.length-1,i+3)];let r=Math.atan2(hi[1]-lo[1],hi[0]-lo[0]);const v=Math.abs(Math.atan2(Math.sin(r-turn),Math.cos(r-turn)));if(v>.6)bad=1;if(back)r+=Math.PI;return[x+(X-x)*u,y+(Y-y)*u,r]};
   let d=0;const L=cw.map(c=>{const v=along(d+c/2);d+=c;return v});if(bad)continue;
   for(const off of o.m?[o.h*s+f*.6,-o.h*s-f*.6]:[-f*.72,f*.72]){const G=L.map(([x,y,r])=>[x-Math.sin(r)*off,y+Math.cos(r)*off,r]);const c=G[G.length>>1];if(!seen.some(v=>v[0]===o.n&&Math.hypot(v[1]-c[0],v[2]-c[1])<220)&&!(low&&G.some(([x,y])=>wet(V.x+x/s,V.y+y/s)))&&!G.some(([x,y])=>hit([x-f*.42,y-f*.5,x+f*.42,y+f*.5]))){put=G;break}}}
  if(!put)continue;const c=put[put.length>>1],X=V.x+c[0]/s,Q=V.y+c[1]/s,inv=dark||PE[at[R.findIndex(r=>g0.isPointInPath(r.path,X,Q))]]?.[2]==='enemy';seen.push([o.n,c[0],c[1]]);
  g.strokeStyle=dark?'#171a2ab0':inv?'#33263ab0':'#ffffffb0';g.fillStyle=o.m?inv?'#cfc8da':'#4d475a':inv?'#a9c4ee':'#33598c';g.globalAlpha=.85;for(const fill of[0,1])put.forEach(([x,y,r],i)=>{g.save();g.translate(x,y);g.rotate(r);fill?g.fillText(ch[i],0,0):g.strokeText(ch[i],0,0);g.restore()});g.globalAlpha=1;for(const[x,y]of put)used.push([x-f*.45,y-f*.5,x+f*.45,y+f*.5])}}
/* ---------- view ---------- */
let whole=false;const{WORLD,ALL,HOME,WD,SOUTH}=MAP;
// The view stays inside WD. South of SOUTH[1] it also stays east of SOUTH[0].
const low_=()=>Math.max(W/(WD[2]-WD[0]),H/(SOUTH[1]-WD[1])),clamp=()=>{V.s=Math.max(low_(),Math.min(7,V.s));V.x=Math.max(WD[0],Math.min(WD[2]-W/V.s,V.x));V.y=Math.max(WD[1],Math.min(WD[3]-H/V.s,V.y));const up=V.y+H/V.s-SOUTH[1],right=SOUTH[0]-V.x;if(up>0&&right>0)if(right<up&&SOUTH[0]+W/V.s<=WD[2])V.x=SOUTH[0];else V.y-=up};
function fit(b){V.s=Math.min(W/(b[2]-b[0]),H/(b[3]-b[1]));V.x=(b[0]+b[2])/2-W/V.s/2;V.y=(b[1]+b[3])/2-H/V.s/2;clamp();draw()}
function zoom(f,x=W/2,y=H/2){const a=V.x+x/V.s,b=V.y+y/V.s;V.s*=f;V.s=Math.max(low_(),Math.min(7,V.s));V.x=a-x/V.s;V.y=b-y/V.s;clamp();draw()}
const pick=(x,y)=>{const b=boxes.find(([b])=>x>=b[0]&&x<=b[2]&&y>=b[1]&&y<=b[3]);if(b)return b[1];const X=V.x+x/V.s,Q=V.y+y/V.s;g.setTransform(1,0,0,1,0,0);const i=R.findIndex(r=>g.isPointInPath(r.path,X,Q));return i<0||!R[i].name||at[i]==='~'||at[i]==='i'?null:i};
/* ---------- year bar ---------- */
function go(q,y){k=Math.max(0,Math.min(Y.length-1,q));y??=Y[k];yr=y;calc();if(ev>=0&&EV[ev][0]!==Y[k])ev=-1;if(who&&!at.includes(who))who='';$('sl').value=k;$('yr').value=ys(y);$('span').textContent=k+1===Y.length?MAP.end:'Next change: '+ys(Y[k+1]);$('sl').setAttribute('aria-valuetext',yn(y));$('pv').disabled=!k;$('nx').disabled=k===Y.length-1;side();draw();try{history.replaceState(0,'','#'+MAP.hash(y))}catch{}}
const stop=()=>{clearInterval(timer);timer=0;$('play').textContent='Play'};
$('play').onclick=()=>{if(timer)return stop();if(k===Y.length-1)go(0);$('play').textContent='Pause';tab='now';sel=spot=-1;side();timer=setInterval(()=>k<Y.length-1?go(k+1):stop(),1800)};
$('sl').oninput=()=>{stop();go(+$('sl').value)};$('pv').onclick=()=>{stop();go(k-1)};$('nx').onclick=()=>{stop();go(k+1)};
$('yr').onfocus=()=>{stop();$('yr').select()};$('yr').onchange=()=>{const y=parse($('yr').value)??Y[k];go(stepOf(y),y)};$('yr').onkeydown=e=>{if(e.key==='Enter')$('yr').blur()};
/* ---------- panel ---------- */
const copy=p=>{const c=el('canvas',{width:SW,height:SH});c.getContext('2d').drawImage(sprite(p),0,0);return c},bar=p=>{const i=el('i');i.style.background=p?GR[PE[p][2]][1]:'var(--line)';return i};
// names link to Tolkien Gateway
const wiki=(t,p)=>el('a',{href:TG+encodeURI(p.replace(/ /g,'_')),target:'_blank',rel:'noopener',title:'Read about '+p.replace(/ \(.*/,'')+' on Tolkien Gateway',textContent:t});
const named=p=>{const g=GP[p].split('|'),n=g.length>1?PE[p][0].split(' and '):[PE[p][0]];return el('h2',{},...n.flatMap((t,i)=>i?[' and ',wiki(t,g[i])]:[wiki(t,g[i])]))};
// why this ruler, for the period that starts in year s
const why=(r,s)=>WH[r.id]?.[s]||'';
const title=p=>PE[p]?PE[p][0]:p==='~'||p==='i'?'Under the sea':'No ruler';
const row=(p,t,sm,end,fn,on)=>{const s=el('span',{textContent:t});if(sm)s.append(el('small',{textContent:sm}));return el('button',{className:'li'+(on?' on':''),onclick:fn},bar(PE[p]&&p),...(PE[p]?[copy(p)]:[]),s,el('b',{textContent:end}))};
function card(i,full){const e=EV[i],d=el('div',{className:'ev'+(i===ev?' on':'')}),h=el('h4');h.append(el('small',{textContent:yn(e[0])}),el('button',{textContent:e[3],onclick(){stop();ev=i;sel=spot=-1;who='';go(stepOf(e[0]));show(e[1],e[2])}}));d.append(h,el('p',{},e[4]+' ',wiki('Read more',GE[i])));for(const q of e[5]||[])d.append(el('a',{className:'song'+(q===song?' on':''),href:SP+SG[q][1],target:'_blank',rel:'noopener',title:SITE?'Play here':'Play on Spotify',onclick:e=>{if(!SITE||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();listen(q)}},el('span',{textContent:SG[q][0]},el('small',{textContent:band(q)}))));return d}
const band=q=>SG[q][2]||MAP.band;
// The Spotify player loads only after a click and stays open when the year changes. Pages inside Claude cannot show it, so there the songs are plain links.
function listen(q){if(q&&q===song)return;song=q;const b=$('player');D.body.classList.toggle('player',!!q);b.hidden=!q;b.replaceChildren();if(q)b.append(el('div',{},el('a',{href:SP+SG[q][1],target:'_blank',rel:'noopener',textContent:'Open in Spotify'}),el('button',{textContent:'×',ariaLabel:'Close player',title:'Close player',onclick:()=>listen('')})),el('iframe',{src:'https://open.spotify.com/embed/track/'+SG[q][1],title:'Spotify player: '+SG[q][0]+', '+band(q),allow:'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture'}));side()}
const show=(x,y)=>{const a=(x-V.x)*V.s,b=(y-V.y)*V.s;if(a<40||b<50||a>W-40||b>H-20){V.x=x-W/V.s/2;V.y=y-H/V.s/2;clamp()}draw()};
const pickWho=p=>{stop();who=who===p?'':p;sel=spot=-1;side();draw()};
function side(){const a=$('side'),key=tab+sel+'.'+spot+who+(tab==='now'?yr:''),keep=a.dataset.key===key?a.scrollTop:0,o=[],y=Y[k],set=t=>()=>{tab=t;sel=spot=-1;who='';side();draw()};
 const tb=el('div',{className:'tabs'});for(const[t,n]of[['now','This year'],['all','Events and songs']])tb.append(el('button',{textContent:n,ariaPressed:String(tab===t),onclick:set(t)}));o.push(tb);
 if(tab==='all'){o.push(el('p',{textContent:MAP.songs+' '+(SITE?'Click a song to play it here, or an event to see it on the map.':'Links open Spotify. Click an event to see it on the map.')}));EV.forEach((e,i)=>o.push(card(i)))}
 else if(spot>=0){const[n,,,from,to,,kind,text,page]=PL[spot],i=SR[spot],r=R[i],p=at[i],open=to>=MAP.open,t=from===MAP.first?open?'':', until '+ys(to):open?', from '+ys(from):', '+span(from,to);o.push(el('h2',{},wiki(n,page||n)),el('h3',{className:'kind',textContent:kind+t}),el('p',{textContent:text}));
  if(r&&p!=='~'&&p!=='i')o.push(el('h3',{textContent:'Region'}),row(p,r.name,title(p),'',()=>{stop();spot=-1;sel=i;side();draw()}));o.push(back())}
 else if(sel>=0){const r=R[sel],p=at[sel];o.push(el('h2',{},wiki(r.name,GM[r.id]||r.name)));if(NO[r.id])o.push(el('p',{textContent:NO[r.id]}));if(PE[p])o.push(el('div',{className:'who'},copy(p),el('div',{},named(p),el('p',{textContent:PE[p][1]}))));
  const from=r.o.reduce((t,[s])=>s<=y?s:t,MAP.first),w=why(r,from);if(w)o.push(el('h3',{textContent:(PE[p]?'':'No ruler, ')+span(from,(r.o.find(([s])=>s>y)?.[0]??LAST+1)-1)}),el('p',{textContent:w}));
  o.push(el('h3',{textContent:'Who ruled here'}));r.o.forEach(([s,q],i)=>{const e=i+1<r.o.length?r.o[i+1][0]-1:LAST;o.push(row(q,title(q),why(r,s)||(PE[q]?GR[PE[q][2]][0]:''),span(s,e),()=>{stop();go(stepOf(s))},y>=s&&y<=e))});o.push(back())}
 else if(who){o.push(el('div',{className:'who'},copy(who),el('div',{},named(who),el('p',{textContent:GR[PE[who][2]][0]}))),el('p',{textContent:PE[who][1]}),el('h3',{textContent:'Lands over time'}));
  R.flatMap(r=>r.o.map(([s,q],j)=>({r,s,q,e:j+1<r.o.length?r.o[j+1][0]-1:LAST}))).filter(v=>v.q===who).sort((a,b)=>a.s-b.s).forEach(({r,s,e})=>o.push(row(who,r.name,why(r,s),span(s,e),()=>{stop();go(stepOf(s))},y>=s&&y<=e)));o.push(back())}
 else{o.push(el('h2',{textContent:yn(yr)}));for(const t of MAP.about(y))o.push(el('p',{textContent:t}));
  const n=EV.map((e,i)=>i).filter(i=>EV[i][0]===y);if(n.length){o.push(el('h3',{textContent:y===yr?'What happened':'Latest event'}));n.forEach(i=>o.push(card(i)))}
  const m=new Map();for(const c of comps)m.set(c.p,(m.get(c.p)||[]).concat(c.l.map(i=>R[i])));o.push(el('h3',{textContent:'Rulers'}));for(const[p,l]of[...m].sort((a,b)=>b[1].reduce((t,r)=>t+r.a,0)-a[1].reduce((t,r)=>t+r.a,0))){l.sort((a,b)=>b.a-a.a);o.push(row(p,PE[p][0],l.slice(0,3).map(r=>r.name).join(', ')+(l.length>3?` and ${l.length-3} more`:''),'',()=>pickWho(p)))}}
 o.push(el('p',{className:'src',textContent:MAP.foot}));a.replaceChildren(...o);a.dataset.key=key;a.scrollTop=keep}
const back=()=>el('button',{textContent:'Show all rulers',onclick(){sel=spot=-1;who='';side();draw()}});
/* ---------- pointer ---------- */
const pts=new Map();let moved=0,pinch=0;
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.offsetX,e.offsetY]);if(pts.size===1)moved=0;pinch=0;$('tip').hidden=true};
cv.onpointermove=e=>{const p=pts.get(e.pointerId);if(!p){if(e.pointerType==='mouse'){const i=pick(e.offsetX,e.offsetY),t=$('tip'),h=i>=1e3?i-1e3:-1;cv.style.cursor=i===null?'grab':'pointer';if(h!==hov){hov=h;draw()}t.hidden=i===null||i<0;if(!t.hidden){t.replaceChildren(el('b',{textContent:i<1e3?R[i].name:PL[i-1e3][0]}),i<1e3?title(at[i]):PL[i-1e3][6]);t.style.left=Math.min(e.offsetX+14,W-170)+'px';t.style.top=Math.min(e.offsetY+14,H-60)+'px'}}return}
 const dx=e.offsetX-p[0],dy=e.offsetY-p[1];if(pts.size===1){moved+=Math.abs(dx)+Math.abs(dy);if(moved>5){V.x-=dx/V.s;V.y-=dy/V.s;clamp();draw()}}pts.set(e.pointerId,[e.offsetX,e.offsetY]);
 if(pts.size===2){moved=99;const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom(d/pinch,(a[0]+b[0])/2,(a[1]+b[1])/2);pinch=d}};
cv.onpointerup=cv.onpointercancel=e=>{const tap=pts.size===1&&moved<=5&&e.type==='pointerup';pts.delete(e.pointerId);pinch=0;if(!tap)return;stop();const i=pick(e.offsetX,e.offsetY);tab='now';who='';if(i!==null&&i<0){ev=-1-i;sel=spot=-1}else if(i>=1e3){ev=sel=-1;spot=i-1e3}else{ev=spot=-1;sel=i===null||i===sel?-1:i}side();$('side').scrollTop=0;draw()};
cv.onpointerleave=()=>{$('tip').hidden=true;if(hov>=0){hov=-1;draw()}};
cv.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0016)),e.offsetX,e.offsetY)},{passive:false});
$('zi').onclick=()=>zoom(1.5);$('zo').onclick=()=>zoom(1/1.5);$('zr').onclick=()=>fit((whole=!whole)?WORLD:ALL);
$('dark').onclick=()=>{D.documentElement.dataset.theme=isDark()?'light':'dark';if(SITE)try{localStorage.setItem(SITE+'-dark',isDark()?'1':'0')}catch{}};$('home').hidden=!SITE;
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||e.metaKey||e.ctrlKey)return;if(e.key==='ArrowRight')$('nx').click();if(e.key==='ArrowLeft')$('pv').click();if(e.key===' '&&e.target===D.body){e.preventDefault();$('play').click()}});
new MutationObserver(()=>{$('dark').ariaChecked=String(isDark());colours()}).observe(D.documentElement,{attributes:true,attributeFilter:['data-theme']});matchMedia('(prefers-color-scheme:dark)').addEventListener('change',colours);
$('sl').max=Y.length-1;const pos=q=>`left:${100*q/(Y.length-1)}%`;for(const y of new Set(EV.map(e=>e[0])))$('tk').append(el('i',{style:pos(stepOf(y))}));
for(const y of MAP.ticks)$('tk').append(el('button',{textContent:ys(y),className:MAP.short.includes(y)?'m':'',style:pos(stepOf(y)),onclick(){stop();go(stepOf(y),y)}}));
function size(){const r=$('map').getBoundingClientRect(),first=!W,cx=V.x+W/V.s/2,cy=V.y+H/V.s/2;W=r.width;H=r.height;dpr=Math.min(3,devicePixelRatio||1);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);if(first)fit(HOME);else{V.x=cx-W/V.s/2;V.y=cy-H/V.s/2;paint()}}
const y0=parse(location.hash.slice(1))??MAP.start;$('dark').ariaChecked=String(isDark());colours();go(stepOf(y0),y0);new ResizeObserver(size).observe($('map'));D.fonts?.ready.then(draw);
addEventListener('hashchange',()=>{const y=parse(location.hash.slice(1));if(y!==null&&y!==Y[k])go(stepOf(y),y)});
}
