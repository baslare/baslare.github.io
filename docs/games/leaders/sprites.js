// Pixel figures of the presidents, drawn from a short description of each one.
const SW=48,SH=82;
const hexRGB=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{const A=hexRGB(a),B=hexRGB(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const dk=(c,t=.25)=>mix(c,'#1a1430',t),lt=(c,t=.25)=>mix(c,'#fff6e0',t);
// Five heights spread over a width, joined by straight lines.
const key=(k,t)=>{const p=Math.max(0,Math.min(.9999,t))*(k.length-1),i=Math.floor(p);return k[i]+(k[i+1]-k[i])*(p-i)};
const JAW={square:[0,0,-1,-2,-4],round:[0,-1,-2,-3,-5],long:[-1,-2,-3,-4,-5],jowl:[1,1,0,-1,-4],point:[-1,-2,-3,-5,-6]};

function figure(P){
 const g=Array.from({length:SH},()=>Array(SW).fill(null)),cx=24;
 const set=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(c&&x>=0&&x<SW&&y>=0&&y<SH)g[y][x]=c};
 const del=(x,y)=>{if(g[y])g[y][x]=null};
 const rect=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)set(x+i,y+j,c)};
 const line=(x0,y0,x1,y1,c,w=1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++)rect(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),w,w,c)};
 const skin=P.skin||'#eebc98',sk1=dk(skin,.16),sk2=dk(skin,.32),skl=lt(skin,.35);
 const hw=P.hw||8,H=P.H||22,legs=P.legs||17,fat=P.fat||0;
 const T=SH-2-legs-21-H+1,N=T+H-1; // top of the skull, and where the neck starts
 const J=JAW[P.jaw||'square'];
 const half=r=>r===0?hw-3:r===1?hw-1:r>=H-5?hw+J[r-(H-5)]:hw;
 const hc=P.hair||'#5a3a22',h1=dk(hc,.3),h2=lt(hc,.28);

 // clothes
 const C=P.coat||'#2b2d3a',c1=dk(C,.35),c2=lt(C,.13),V=P.vest||C,TR=P.pants||C,sh=13+fat,S=N+2,W=S+20;
 const hand=(x,y)=>{rect(x,y,4,4,skin);rect(x,y+3,4,1,sk1)};
 if(P.queue){rect(cx-3,N-1,6,7,h1)}
 if(P.long){for(let r=6;r<P.long;r++){const e=hw+(P.longw||1)-(r>P.long-3?1:0);rect(cx-e,T+r,2*e,1,(r%4)?hc:h1)}}
 if(P.cape){for(let r=0;r<35&&S+r<SH-5;r++){const e=sh+1+Math.floor(r/6);rect(cx-e,S+1+r,2*e,1,r%7===3?dk(P.cape,.15):P.cape)}}
 // legs
 const lw=6+Math.floor(fat/2);
 for(const s of[0,1]){const x=s?cx+1:cx-1-lw;
  if(P.breeches){rect(x,W,lw,Math.floor(legs*.5),P.breeches);rect(x+lw-2,W,2,Math.floor(legs*.5),dk(P.breeches,.14));const y=W+Math.floor(legs*.5),b=P.boots;rect(x+(b?0:1),y,lw-(b?0:1),SH-2-y,b||'#eeeae0');rect(x+lw-1,y,1,SH-2-y,b?lt(b,.2):'#cfcac0')}
  else{rect(x,W,lw,SH-2-W,TR);rect(x+lw-2,W,2,SH-2-W,dk(TR,.28));rect(x+1,W+2,1,SH-6-W,lt(TR,.1))}
  const so=P.shoes||'#241c22';rect(x-(s?0:1),SH-4,lw+1,3,so);rect(x-(s?0:1)+1,SH-4,2,1,lt(so,.3))}
 // torso
 for(let r=0;r<21;r++){const e=r===0?sh-5:r===1?sh-3:r===2?sh-2:sh-3-(r>8&&r<15&&!fat?1:0)+(fat&&r>8?Math.round(Math.sin((r-8)/12*3.1)*fat*.7):0);rect(cx-e,S+r,2*e,1,C);rect(cx+e-2,S+r,2,1,c1)}
 const st=P.style||'suit';
 if(st==='frock'||st==='tail'){const n=st==='frock'?Math.floor(legs*.55):Math.floor(legs*.5);for(let r=0;r<n;r++){const e=sh-2+(r>4?1:0)+Math.floor(fat*.3),w=st==='frock'?e-1:4;rect(cx-e,W+r,w,1,C);rect(cx+e-w,W+r,w,1,C);rect(cx+e-2,W+r,2,1,c1)}}
 // arms
 const arm=(s,pose)=>{const x0=s?cx+sh-3:cx-sh-1,col=s?c1:C,cu=P.cuff||'#efece4';
  if(pose==='up'){const d=s?1:-1;line(cx+d*(sh-2)-(s?2:2),S+3,cx+d*(sh+4)-2,S-9,C,4);hand(cx+d*(sh+5)-2,S-14);rect(cx+d*(sh+4)-2,S-10,4,1,cu);const hx=cx+d*(sh+5)-2;for(const[a,b]of[[1,15],[2,15],[1,16],[2,16],[0,17],[3,17],[0,18],[3,18],[-1,19],[4,19],[-1,20],[4,20]])set(hx+a,S-b,skin);return}
  if(pose==='wave'){line(x0+(s?0:0),S+4,x0+(s?4:-4),S+9,C,4);line(x0+(s?4:-4),S+8,x0+(s?5:-5),S-1,C,4);rect(x0+(s?5:-5),S-2,4,1,cu);hand(x0+(s?5:-5),S-7);rect(x0+(s?5:-5),S-8,1,1,skin);rect(x0+(s?7:-3),S-8,1,1,skin);return}
  if(pose==='in'){rect(x0,S+2,4,10,col);const d=s?-1:1;line(x0+(s?0:0),S+11,x0+d*7,S+11,s?c2:c2,4);for(let i=0;i<9;i++)set(x0+(s?3-i:i),S+15,c1);hand(x0+(s?-10:10),S+11);rect(x0+(s?-6:9),S+11,1,4,cu);return}
  if(pose==='chest'){rect(x0,S+2,4,11,col);const d=s?-1:1;line(x0,S+12,x0+d*6,S+9,c2,4);hand(x0+(s?-9:9),S+8);return}
  rect(x0+(s?0:1),S+1,3,1,col);rect(x0,S+2,4,16,col);rect(x0,S+16,4,1,cu);if(!s)rect(x0+1,S+3,1,12,c2);hand(x0,S+17)};
 // fronts
 const shirt=P.shirt||'#f3f1ea',shs='#cfcdd0';
 const vee=(d,w,c)=>{for(let r=0;r<d;r++){const e=Math.round(w*(1-r/d));rect(cx-e,S+r,2*e,1,c)}};
 if(st==='col'||st==='mil18'){
  for(let r=1;r<20;r++){const e=3+Math.floor(r/7);rect(cx-e,S+r,2*e,1,V);if(r%3===1)set(cx,S+r,dk(V,.4))}
  if(st==='mil18'){for(let r=1;r<13;r++){rect(cx-8,S+r,4,1,P.lapel);rect(cx+4,S+r,4,1,dk(P.lapel,.12));if(r%3===2){set(cx-7,S+r,'#c79a35');set(cx+6,S+r,'#c79a35')}}
   for(const x of[cx-sh,cx+sh-6]){rect(x,S+1,6,2,'#e0b64a');for(let i=0;i<6;i+=2)set(x+i,S+3,'#e0b64a')}}
  else for(let r=2;r<18;r+=3){set(cx-6,S+r,lt(C,.35));set(cx+5,S+r,lt(C,.35))}
  if(!P.nojabot){rect(cx-3,S-1,6,3,shirt);rect(cx-2,S+2,4,3,shirt);rect(cx-2,S+5,3,2,shirt);set(cx,S+3,shs);set(cx-1,S+5,shs);set(cx+1,S+2,shs)}
 }else if(st==='tail'||st==='frock'){
  vee(st==='tail'?15:12,6,V);rect(cx-3,S-1,6,3,shirt);for(let r=1;r<(st==='tail'?6:7);r++)rect(cx-2,S+r,4,1,shirt);
  for(let r=0;r<13;r++){const e=Math.round(6*(1-r/14));set(cx-e-1,S+r,c2);set(cx-e-2,S+r,c2);set(cx+e,S+r,c1);set(cx+e+1,S+r,c1)}
  for(let r=8;r<15;r+=3)set(cx,S+r,lt(V,.45));
  if(P.chain){set(cx-3,S+9,'#e0b64a');set(cx-2,S+10,'#e0b64a');set(cx-1,S+10,'#e0b64a');set(cx+1,S+9,'#e0b64a')}
  const k=P.tie||'#1d1a24';
  if(P.cravat){rect(cx-4,S-3,8,3,k);rect(cx-2,S,4,2,k);set(cx-3,S,k);set(cx+2,S+1,k);if(k<'#888')rect(cx-3,S-2,3,1,lt(k,.2))}
  else{rect(cx-4,S-1,3,3,k);rect(cx+1,S-1,3,3,k);rect(cx-1,S,2,1,k)}
 }else if(st==='mil'){for(let r=2;r<20;r+=3){rect(cx-4,S+r,2,1,'#e0b64a');rect(cx+2,S+r,2,1,'#e0b64a')}rect(cx-4,S-1,8,2,dk(C,.3));rect(cx-2,S-1,4,1,shirt);for(const x of[cx-sh,cx+sh-6]){rect(x,S+1,6,2,'#e0b64a');for(let i=0;i<6;i+=2)set(x+i,S+3,'#e0b64a')}rect(cx-sh+3,W-2,2*sh-6,2,'#6d2f3a');}
 else if(st==='rough'){rect(cx-1,S+3,2,18,c1);for(let r=5;r<20;r+=4)set(cx-1,S+r,'#e0b64a');rect(cx-7,S+7,4,4,c1);rect(cx+3,S+7,4,4,c1);rect(cx-7,S+7,4,1,c2);rect(cx-4,S-1,8,3,'#35508c');rect(cx-2,S+2,4,2,'#35508c');set(cx-3,S,'#dfe6f5');set(cx+1,S+1,'#dfe6f5');rect(cx-sh+3,W-2,2*sh-6,2,'#5b3b22');rect(cx-1,W-2,2,2,'#e0b64a')}
 else{const d=P.db?10:P.open||13;vee(d,6,shirt);
  if(P.vest)for(let r=6;r<d+2;r++){const e=Math.max(1,Math.round(6*(1-r/(d+3))));rect(cx-e,S+r,2*e,1,V)}
  for(let r=0;r<d;r++){const e=Math.round(6*(1-r/d));set(cx-e-1,S+r,c2);set(cx-e-2,S+r,c2);if(r<6)set(cx-e-3,S+r,c2);set(cx+e,S+r,c1);set(cx+e+1,S+r,c1);if(r<6)set(cx+e+2,S+r,c1)}
  const k=P.tie||'#7d2a35';
  if(P.bow){rect(cx-4,S-1,3,3,k);rect(cx+1,S-1,3,3,k);rect(cx-1,S,2,1,dk(k,.3))}
  else if(P.tie!=='none'){const tl=P.tielen||d-1;rect(cx-2,S-1,4,2,k);for(let r=1;r<tl;r++){rect(cx-1-(r>5&&r<tl-1?1:0),S+r,2+(r>5&&r<tl-1?1:0),1,k);if(P.stripe&&r%3===2)rect(cx-1,S+r,2,1,P.stripe)}set(cx,S+3,dk(k,.3));set(cx,S+4,dk(k,.3))}
  if(P.db)for(let r=11;r<19;r+=3){set(cx-4,S+r,lt(C,.4));set(cx+3,S+r,lt(C,.4))}else if(!P.tielen){for(let r=d+1;r<20;r+=3)set(cx,S+r,lt(C,.4));for(let r=d;r<21;r++)set(cx+1,S+r,c1)}
  if(P.wing){set(cx-3,S-1,shirt);set(cx+2,S-1,shirt);rect(cx-4,S-3,8,2,shirt)}
  if(P.pin){set(cx-8,S+4,P.pin);set(cx-9,S+4,P.pin)}
  if(P.hanky)rect(cx+6,S+6,3,1,'#f3f1ea')}
 if(P.fur){const f=P.fur;for(let r=0;r<20;r++){const o=(r%2);for(let i=0;i<5;i++){const v=(i*3+r*5)%7;set(cx-7-(r%4===1?1:0)+i+Math.floor(r/8),S+r,v?f:lt(f,.3));set(cx+2+i+(r%4===1?1:0)-Math.floor(r/8),S+r,v===2?lt(f,.2):dk(f,.18))}}}
 if(P.flower)rect(cx+5,S+4,3,3,P.flower),set(cx+6,S+5,lt(P.flower,.4));
 if(P.cape){const d=dk(P.cape,.3);for(const s of[-1,1])for(let r=1;r<20;r++){const w=6-Math.floor(r/5);rect(s<0?cx-sh-1:cx+sh+1-w,S+r,w,1,s<0?P.cape:d);if(P.lining)set(s<0?cx-sh-1+w:cx+sh-w,S+r,P.lining)}rect(cx-5,S,3,1,'#e0b64a');rect(cx+2,S,3,1,'#e0b64a')}
 const [pl,pr]=P.arms||['down','down'];if(!P.cape||P.arms){if(!P.cape||pl!=='down')arm(0,pl);if(!P.cape||pr!=='down')arm(1,pr)}

 // head
 rect(cx-3,N-1,6,3,sk2);
 if(P.collar){rect(cx-5,N-2,3,4,shirt);rect(cx+2,N-2,3,4,shirt);set(cx-3,N-2,shs);set(cx+2,N-2,shs)}
 if(P.cravat){const k=P.tie||'#1d1a24';rect(cx-4,N,8,2,k)}
 const er=P.ear||0;for(const s of[-1,1]){const x=s<0?cx-hw-1-er:cx+hw;rect(x,T+10,1+er,5+er,s<0?skin:sk1);if(er)set(s<0?cx-hw-1:cx+hw,T+12,sk2)}
 for(let r=0;r<H;r++){const e=half(r);rect(cx-e,T+r,2*e,1,skin);rect(cx+e-2,T+r,2,1,sk1);if(r>H-3)rect(cx-e,T+r,2*e,1,sk1)}
 rect(cx-hw+2,T+3,4,1,skl);
 const E=T+10,br=P.brow||h1,ex=P.eyes||'#4a3426';
 for(const s of[0,1]){const x=s?cx+2:cx-5;rect(x,E,3,1,dk(skin,.6));rect(x,E+1,3,1,'#fbf7f0');set(x+1,E+1,ex);set(x+1,E,'#241a22');if(P.squint){rect(x,E,3,1,dk(skin,.55));rect(x,E+2,3,1,sk2)}
  const bh=P.browh||1,by=E-1-bh-(P.browup||0);rect(s?x-0:x-1,by,4,bh,br);if(P.browang){set(s?x+3:x-1,by-1+bh-1,br);if(bh<2)set(s?x+3:x-1,by,skin)};if(P.browarch){set(s?x+3:x-1,by,skin);set(s?x+3:x-1,by+1,br)}
  if(P.bags)rect(x,E+3,3,1,sk1);
  if(P.sunk){rect(x-1,E+2,1,1,sk2);rect(x,E+2,3,1,sk1)}}
 const nl=P.nose||4;for(let r=1;r<=nl;r++)set(cx,E+r,r>nl-2?sk2:sk1);set(cx-1,E+nl-1,skl);rect(cx-1-(P.nosew||0),E+nl,3+(P.nosew||0),1,sk2);if(P.nosew)rect(cx-2,E+nl-1,2,1,skl);
 if(P.cheek){for(const s of[-1,1])rect(s<0?cx-hw+1:cx+hw-4,E+4,3,2,mix(skin,'#d9705e',.32))}
 if(P.gaunt)for(const s of[-1,1])for(let r=0;r<5;r++)set(s<0?cx-hw+1+(r>>1):cx+hw-2-(r>>1),E+4+r,sk2);
 if(P.folds)for(const s of[-1,1]){set(s<0?cx-4:cx+3,E+5,sk2);set(s<0?cx-5:cx+4,E+6,sk2);set(s<0?cx-5:cx+4,E+7,sk1)}
 if(P.jowls)for(const s of[-1,1]){rect(s<0?cx-hw:cx+hw-3,N-5,3,1,sk1);set(s<0?cx-hw+3:cx+hw-4,N-4,sk2);set(s<0?cx-hw+3:cx+hw-4,N-3,sk2)}
 if(P.lines){rect(cx-4,T+5,8,1,sk1)}
 if(P.shadow)for(let r=H-7;r<H;r++)for(let x=-half(r);x<half(r);x++)if((x+r)%2&&!(r<H-5&&Math.abs(x)<3))set(cx+x,T+r,mix(skin,'#4a4a5a',.22));
 if(P.chin){set(cx,N-1,sk2);set(cx-1,N-1,sk2)}
 const M=T+17,mc=P.lip||'#8c4038',m=P.mouth||'flat';
 if(m==='flat'){rect(cx-3,M,6,1,mc)}else if(m==='thin')rect(cx-2,M,5,1,dk(skin,.5));
 else if(m==='down'){rect(cx-3,M,6,1,mc);set(cx-4,M+1,sk2);set(cx+3,M+1,sk2)}
 else if(m==='smile'){rect(cx-3,M,6,1,mc);set(cx-4,M-1,mc);set(cx+3,M-1,mc);rect(cx-1,M+1,3,1,sk1)}
 else if(m==='grin'){rect(cx-4,M-1,8,1,mc);rect(cx-3,M,6,1,'#fffdf6');rect(cx-2,M+1,4,1,mc);set(cx-5,M-2,sk2);set(cx+4,M-2,sk2)}
 else if(m==='big'){rect(cx-5,M-1,10,1,mc);rect(cx-4,M,8,2,'#fffdf6');rect(cx-3,M+2,6,1,mc);for(let i=-2;i<4;i+=2)set(cx+i,M+1,'#dcd6cc');set(cx-6,M-2,sk2);set(cx+5,M-2,sk2)}
 else if(m==='smirk'){rect(cx-3,M,6,1,mc);set(cx+3,M-1,dk(skin,.5))}
 else if(m==='pout'){rect(cx-2,M-1,4,1,mc);rect(cx-1,M,2,1,mix(skin,mc,.5));set(cx-3,M,sk2);set(cx+2,M,sk2)}
 // beard, then moustache
 const tex=(x,y,c,a,b)=>((x*3+y*5+(x*y)%3)%7===0?b:(x*5+y*2)%6===0?a:c);
 if(P.beard){const B=P.beard,c=B.c||hc,a=dk(c,.25),b=lt(c,.22);for(let x=-hw-1;x<=hw;x++){const t=(x+hw+1)/(2*hw+1),y0=Math.round(key(B.top,t)),y1=Math.round(key(B.bot,t));for(let y=y0;y<=y1;y++){if(!B.shut&&y>=16&&y<=18&&Math.abs(x+.5)<3.5)continue;if(y<H-4&&(x<-half(y)-(B.out||0)||x>=half(y)+(B.out||0)))continue;set(cx+x,T+y,x>hw-3?a:tex(x,y,c,a,b))}}}
 if(P.burns){const B=P.burns,c=B.c||hc;for(const s of[-1,1])for(let r=B.from||8;r<=B.to;r++){const w=Math.round(key(B.w,(r-(B.from||8))/(B.to-(B.from||8)))),e=(r<H?Math.max(half(r),hw-2):hw-3)+(B.out||1);rect(s<0?cx-e:cx+e-w,T+r,w,1,r%3===1?dk(c,.2):r%4===2?lt(c,.2):c)}}
 if(P.mous){const B=P.mous,c=B.c||hc,w=B.w||5,y=T+15+(nl>4?1:0);for(let x=-w;x<w;x++){const d=Math.abs(x+.5),k=B.k==='handle'?(d>w-2?-1:0):B.k==='walrus'?Math.floor(d/2.5):Math.floor(d/3);const n=B.k==='walrus'?3:d>w-1?1:2;for(let r=0;r<n;r++)set(cx+x,y+k+r,r===n-1?dk(c,.25):(x%3?c:lt(c,.25)))}if(B.k==='handle'){set(cx-w-1,y-1,c);set(cx+w,y-1,c);set(cx-w-1,y-2,c);set(cx+w,y-2,c)}}
 // hair
 if(P.hl||P.vol){const vol=P.vol||[0,1,1,1,0],hl=P.hl||[4,3,2,3,4],sw=P.sw??1,L=hw+(sw?1:0);
  for(let x=-L;x<L;x++){const t=(x+L)/(2*L-1),d=Math.abs(x+.5),so=d>hw-1?3:d>hw-3?1:0,y0=Math.round(so-key(vol,t)-(P.mess?((x*7+20)%3)*P.mess*.5:0)),y1=Math.round(key(hl,t));if(y1<y0)continue;for(let y=y0;y<=y1;y++){let c=hc;const q=P.curl?((x>>1)+(y>>1))%2:((x+Math.round(y*(P.dir||0))+40)%4);if(P.curl?q:q===1)c=h1;if(y<=y0+1&&t<.7)c=h2;if(!P.curl&&q===3&&y<y1&&t<.75)c=h2;if(t>.85)c=h1;set(cx+x,T+y,c)}}}
 if(P.sl){const sw=P.sw??1,s0=P.s0??3;for(let r=s0;r<=P.sl;r++){const e=half(Math.min(r,H-6))+sw,w=sw+(r>P.sl-2?0:1)+(P.sin||0);rect(cx-e,T+r,w,1,r%3===1?h1:hc);rect(cx+e-w,T+r,w,1,r%3===1?hc:h1)}}
 if(P.wigcurl)for(const s of[-1,1])for(const r of[9,13]){const x=s<0?cx-hw-3:cx+hw;rect(x,T+r,3,3,hc);rect(x,T+r+2,3,1,h1);set(x+1,T+r+1,h1)}
 if(P.extra)P.extra({set,rect,line,del,cx,T,N,S,W,E,M,hw,H,sh,skin,sk1,sk2,hc,h1,h2,hand,SH});
 // glasses
 const G=P.glass;if(G){const c=G.c||'#c9a648';for(const s of[0,1]){const x=s?cx+1:cx-6;if(G.dark){rect(x,E-1,5,4,'#20222e');set(x+1,E,'#6d7590');set(x+2,E-1,'#454a60');rect(x,E-1,5,1,c)}else{rect(x,E-1,5,1,c);rect(x,E+3,5,1,c);rect(x,E,1,3,c);rect(x+4,E,1,3,c)}}set(cx-1,E,c);set(cx,E,c);if(!G.pince){rect(cx-hw,E,2,1,c);rect(cx+hw-2,E,2,1,c)}}
 if(P.check)for(let y=S;y<SH-4;y++)for(let x=0;x<SW;x++){const v=g[y][x];if((v===C||v===c1||v===c2)&&(x%4===0)!==(y%4===0))g[y][x]=mix(v,P.check,.45)}
 // hats
 const hat=P.hat;if(hat){const c=hat.c,a=dk(c,.35),b=lt(c,.15),y=T+(hat.y??3),h=hat.h,w=hat.w??hw,bw=hat.bw??hw+4;for(let r=0;r<h;r++){const e=w+(hat.flare&&r<3?1:0)-(hat.round&&r<2?2-r:0);rect(cx-e,y-h+r,2*e,1,c);rect(cx-e+1,y-h+r,2,1,b);rect(cx+e-3,y-h+r,3,1,a)}rect(cx-w,y-3,2*w,2,hat.band||a);rect(cx-bw,y-1,2*bw,2,c);rect(cx-bw,y,2*bw,1,a);if(hat.dent){rect(cx-2,y-h,4,1,a)};if(hat.pinup){rect(cx-bw-1,y-6,3,6,b)}if(hat.curlb){rect(cx-bw-1,y-2,2,1,c);rect(cx+bw-1,y-2,2,1,c)}}
 // dark outline
 const o=[];for(let y=0;y<SH;y++)for(let x=0;x<SW;x++)if(!g[y][x]){for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const v=g[y+b]?.[x+a];if(v){o.push([x,y]);break}}}
 for(const[x,y]of o)g[y][x]='#1c1628';
 return g}
const paint=(cv,P)=>{const g=figure(P);cv.width=SW;cv.height=SH;const c=cv.getContext('2d');g.forEach((r,y)=>r.forEach((v,x)=>{if(v){c.fillStyle=v;c.fillRect(x,y,1,1)}}))};
