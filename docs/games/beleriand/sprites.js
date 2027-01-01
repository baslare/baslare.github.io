// Small pixel figures, 24 by 32, drawn from a short description.
const SW=24,SH=32;
const mix=(a,b,t)=>{const h=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),A=h(a),B=h(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const dk=(c,t=.28)=>mix(c,'#140f22',t),lt=(c,t=.28)=>mix(c,'#fff6e0',t);
const ART={
dragon:['........................','..............h.h.......','.............hggggh.....','............ggGggggg....','............gGygggggg...','............gggggggggg..','.............ggrrwwwgg..','..............gGrrrr....','....w..........ggwww....','...ww.........gGg.......','..www....h...gGgy.......','.wwww...hgh.gGggy.......','.wwwww..gggggGgyy.......','wwwwwwwgGGGGGggyy.......','wwwwwwgGGGGGgggyy.......','.w.wwggGGGGggggyy.......','....ggGGGGggggyyyg......','...ggGGGGggggyyygg......','...gGGGGgggggyyyggg.....','..ggGGGggggggyyygGg.....','..gGGGgggGggyyyygGgg....','..gGGggggGggyyyyggGg....','h.ggGggggGgggyyy.gGgg...','hggggggggGGggg....gGg...','.hgg.gggggGGg.....ggGg..','.....ggGg.ggGg.....gGg..','......gGg..gGg.....hh...','.....kkk..kkk...........'],
spider:['........................','........................','...b................b...','..bb................bb..','..b....b........b....b..','.bb...bb........bb...bb.','.b....b..bbbbbb..b....b.','.b...bb.bBBbbbbb.bb...b.','.bb..b.bBBbbbbbbb.b..bb.','..b..bbbBbbbbbbbbbb..b..','..bb..bbbbbbpbbbbb..bb..','...bb.bbbbbpppbbbb.bb...','....bbbbbbbbpbbbbbbb....','......bbbbbbbbbbbb......','..bbbbbbbbbbbbbbbbbbbb..','.bb...bbbbbbbbbbbb...bb.','.b...bbbbbbbbbbbbbb...b.','bb..bb.bbrbbbbrbb.bb..bb','b...b..bbbrbbrbbb..b...b','b..bb...brbbbbrb...bb..b','...b.....bbffbb.....b...','..bb.....b.ff.b.....bb..','..b......f....f......b..','..b..................b..'],
morgoth:null};
const AC={dragon:{g:'#c98a2c',G:'#e8b84a',y:'#f4dc92',h:'#7a3a1c',w:'#8f3f24',r:'#2a1420',k:'#3a2018'},spider:{b:'#2b2536',B:'#4a4160',p:'#8f2f4a',r:'#ff5a4a',f:'#d9d2c4'}};
function figure(P){
 const g=Array.from({length:SH},()=>Array(SW).fill(null)),cx=12;
 const set=(x,y,c)=>{if(c&&x>=0&&x<SW&&y>=0&&y<SH)g[y][x]=c},rect=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)set(x+i,y+j,c)};
 if(ART[P.k]){const a=ART[P.k],o=SH-1-a.length;a.forEach((r,y)=>[...r].forEach((c,x)=>{let v=AC[P.k][c];if(P.k==='dragon'&&c==='w'&&y>5&&y<9&&x>15)v='#fff6e0';set(x,y+o,v)}))}
 else if(P.k==='morgoth'){const a='#2c2836',b='#45405a',c='#191622',f='#5d5670';
  rect(3,11,18,19,'#14111b');rect(2,16,20,14,'#1d1826');rect(7,10,10,18,a);rect(7,10,2,18,b);rect(15,10,2,18,c);rect(3,10,5,4,b);rect(16,10,5,4,a);rect(2,9,4,2,f);rect(18,9,4,2,f);set(2,8,f);set(21,8,f);rect(4,14,3,8,a);rect(17,14,3,8,c);rect(8,15,8,1,f);rect(8,20,8,2,'#6b2430');rect(11,20,2,2,'#c9a13c');rect(7,28,4,3,c);rect(13,28,4,3,c);rect(9,4,6,6,'#c9bcb8');rect(14,4,1,6,'#9d8f90');rect(8,4,1,7,'#17141d');rect(15,4,1,7,'#17141d');rect(10,6,1,1,'#ff5a2e');rect(13,6,1,1,'#ff5a2e');rect(10,5,2,1,'#3a2f36');rect(12,5,2,1,'#3a2f36');rect(10,8,4,1,'#6b4a4f');
  rect(8,2,8,2,'#6a6675');for(const x of[8,10,13,15]){set(x,1,'#8a8698');set(x,0,'#6a6675')}set(9,2,'#fff');set(12,2,'#fff');set(14,2,'#fff');set(12,3,'#bfe6ff');
  rect(20,11,1,19,'#6a5a4c');rect(18,7,5,5,'#57536a');rect(18,7,5,1,'#8a86a0');rect(19,20,3,3,'#45405a')}
 else{const sk=P.skin||'#f0c8a4',s1=dk(sk,.18),hc=P.hair,h1=dk(hc,.25),h2=lt(hc,.25),C=P.coat,c1=dk(C),c2=lt(C,.18),T=P.trim,dw=P.dwarf?5:0,top=(P.tall?4:5)+dw,N=top+8,bw=P.dwarf||P.fat?6:P.woman?4:5,F=SH-2;
  if(P.cape){for(let y=N+1;y<F-1;y++){const e=bw+1+(y-N>6?1:0)+(y-N>12?1:0);rect(cx-e,y,2*e,1,y%5===4?dk(P.cape,.15):P.cape)}}
  if(P.long){const L=P.long>1?N+8:N+4;for(let y=top+2;y<L;y++)rect(cx-5+(y>L-2?1:0),y,10-(y>L-2?2:0),1,y%3?hc:h1)}
  const hip=N+9-(P.dwarf?1:0);
  if(P.robe){for(let y=hip;y<F;y++){const e=bw-1+Math.floor((y-hip)/4);rect(cx-e,y,2*e,1,C);rect(cx+e-2,y,2,1,c1);set(cx-e+1,y,c2);rect(cx-1,y,2,1,T)}const e=bw-1+Math.floor((F-1-hip)/4);rect(cx-e,F-1,2*e,1,T)}
  else{const p=P.armor?'#7d8496':dk(C,.45),bo='#3a2a22';for(const s of[0,1]){const x=s?cx+1:cx-4;rect(x,hip,3,F-hip,p);rect(x+2,hip,1,F-hip,dk(p));rect(x,F-3,3,3,bo);set(x,F-3,lt(bo,.2))}rect(cx-bw+1,hip,2*bw-2,2,C);rect(cx+bw-3,hip,2,2,c1)}
  rect(cx-bw,N+1,2*bw,hip-N-1,C);rect(cx-bw+1,N,2*bw-2,1,C);rect(cx+bw-2,N+1,2,hip-N-1,c1);rect(cx-bw+1,N+1,1,hip-N-2,c2);
  if(P.armor){rect(cx-3,N+1,6,5,'#a7afc0');rect(cx-3,N+1,2,5,'#ccd3de');rect(cx+2,N+1,1,5,'#7d8496');rect(cx-1,N+2,2,2,T);rect(cx-bw-1,N+1,3,2,'#b6bdcb');rect(cx+bw-2,N+1,3,2,'#8a91a3')}else{rect(cx-1,N,2,hip-N-1,T);rect(cx-2,N,1,1,T);rect(cx+1,N,1,1,T)}
  rect(cx-bw+1,hip-1,2*bw-2,1,dk(T,.35));set(cx,hip-1,lt(T,.4));
  const aL=cx-bw-1,aR=cx+bw-1;for(const[x,c]of[[aL,C],[aR,c1]]){rect(x,N+(P.armor?3:1),2,P.armor?4:6,c);rect(x,N+6,2,1,T);rect(x,N+7,2,2,sk)}
  if(P.onehand)rect(aL,N+7,2,2,null||C),rect(aL,N+7,2,1,T),g[N+8][aL]=P.cape&&aL>cx-bw-2?P.cape:null,g[N+8][aL+1]=P.cape||C;
  if(P.gem){rect(cx-1,N+2,2,2,'#fff');set(cx-2,N+2,'#cfeaff');set(cx+1,N+3,'#cfeaff');set(cx,N+1,'#e0b64a');set(cx-1,N+1,'#e0b64a')}
  // head
  rect(cx-1,N-1,3,2,s1);rect(cx-4,top+1,8,6,sk);rect(cx-3,top+7,6,1,sk);rect(cx+3,top+2,1,5,s1);rect(cx-3,top,6,1,hc);if(!P.dwarf&&!['edain','x'].includes(P.r)){if(P.long){set(cx-5,top+4,sk);set(cx+4,top+4,s1)}}
  const ey=P.eye||'#2b3a5c';for(const x of[cx-3,cx+1]){rect(x,top+4,2,1,'#fff');set(x+(x<cx?1:0),top+4,ey);rect(x,top+3,2,1,P.beard?dk(hc,.1):h1)}set(cx,top+5,s1);rect(cx-1,top+6,2,1,P.woman?'#b8484a':'#b06a58');
  rect(cx-4,top,8,2,hc);rect(cx-4,top+1,1,P.long?6:3,hc);rect(cx+3,top+1,1,P.long?6:3,h1);rect(cx-2,top,3,1,h2);rect(cx-3,top-1,6,1,hc);if(P.gold){for(let y=top+2;y<N+3;y+=2){set(cx-5,y,'#f0c84a');set(cx+4,y,'#f0c84a')}}
  if(P.beard){const b=P.beard,L=P.dwarf?7:P.hair==='#d2d9dd'?6:2;rect(cx-4,top+5,1,2,b);rect(cx+3,top+5,1,2,dk(b));for(let y=0;y<L;y++){const e=Math.max(1,4-(y>1?Math.floor((y-1)*.7):0)-(y?0:0));rect(cx-e,top+6+y,2*e,1,y%2?b:lt(b,.1));set(cx+e-1,top+6+y,dk(b))}rect(cx-1,top+6,2,1,'#9a5548')}
  // headwear
  const H=P.hc,Hd=H&&dk(H),y=top-1;
  if(P.hat==='crown'){rect(cx-4,y+1,8,1,H);rect(cx+2,y+1,2,1,Hd);for(const x of[-4,-1,0,3])set(cx+x,y,H);set(cx-1,y-1,lt(H,.5));set(cx,y-1,H);set(cx,y+1,'#6fc3e8')}
  if(P.hat==='band'){rect(cx-4,top+2,8,1,H);set(cx,top+2,'#fff')}
  if(P.hat==='leaf'){for(let x=-4;x<4;x++)set(cx+x,y+1+(x&1),x%3?H:dk(H));set(cx-4,y,H);set(cx+3,y,H);set(cx,y-1,H)}
  if(P.hat==='spikes'){rect(cx-4,y+1,8,2,H);for(const x of[-4,-2,1,3]){rect(cx+x,y-1,1,2,H);set(cx+x,y-2,lt(H))}set(cx,y+1,'#ff9a2e')}
  if(P.hat==='hood'){rect(cx-4,y,8,2,H);rect(cx-3,y-1,6,1,H);rect(cx-5,y+1,1,8,H);rect(cx+4,y+1,1,8,Hd);rect(cx-4,y+2,1,5,Hd);rect(cx-5,N,10,1,H)}
  if(/helm|mask|wing/.test(P.hat||'')){rect(cx-4,y,8,3,H);rect(cx-3,y-1,6,1,lt(H,.25));rect(cx+2,y,2,3,Hd);rect(cx-4,y+3,1,3,H);rect(cx+3,y+3,1,3,Hd);rect(cx-4,y+2,8,1,Hd);set(cx,y+3,H)}
  if(P.hat==='mask'){rect(cx-3,y+4,6,2,H);set(cx-2,y+5,'#140f22');set(cx+1,y+5,'#140f22');rect(cx-3,y+6,6,1,Hd)}
  if(P.hat==='wing'){for(const s of[-1,1]){const x=s<0?cx-5:cx+4;rect(x,y-2,1,4,'#f6f8fb');set(x+s,y-3,'#f6f8fb');set(x+s,y-2,'#cfd9e6')}}
  if(P.hat==='dragonhelm'){rect(cx-1,y-3,3,2,H);rect(cx+1,y-4,2,2,lt(H));set(cx+2,y-3,'#b02a2a');set(cx-2,y-2,Hd);set(cx-3,y-1,Hd)}
  // in hand
  const hx=P.left?aR+1:aR+1,hy=N+8,I=P.item,wd='#7a5434',st=P.dark?'#3b3a4c':'#dfe6ee';
  if(I==='sword'){for(let i=1;i<11;i++){set(hx,hy-i,st);if(i<10)set(hx+1,hy-i,dk(st,.2))}rect(hx-1,hy,4,1,'#d3a83c');set(hx,hy+1,wd);set(hx,hy+2,'#d3a83c')}
  if(I==='spear'||I==='banner'){for(let i=3;i<F;i++)set(hx,i,i%6?wd:dk(wd));rect(hx-1,3,3,1,st);rect(hx-1,2,3,1,st);set(hx,1,st);set(hx,0,st)}
  if(I==='banner'){for(let j=0;j<8;j++)rect(hx+1,4+j,5-(j>5?j-5:0),1,j%4===1?'#e6b83c':'#5f9ad6')}
  if(I==='staff'){for(let i=N-3;i<F;i++)set(hx,i,wd);rect(hx-1,N-5,3,2,T);set(hx,N-6,lt(T,.5))}
  if(I==='axe'||I==='hammer'||I==='pick'){for(let i=N-2;i<hy+5;i++)set(hx,i,wd);if(I==='axe'){rect(hx+1,N-3,2,4,'#b9c2cf');rect(hx+3,N-4,1,6,'#eef3f8');set(hx,N-3,'#8a93a3')}else if(I==='hammer'){rect(hx-1,N-4,5,3,'#8a8f9e');rect(hx-1,N-4,5,1,'#c4c9d4')}else{rect(hx-2,N-3,6,1,'#9aa0ae');set(hx-3,N-2,'#9aa0ae');set(hx+4,N-2,'#9aa0ae')}}
  if(I==='bow'){for(let i=-8;i<=6;i++)set(hx+(Math.abs(i+1)>6?0:Math.abs(i+1)>4?1:2),hy+i,wd);for(let i=-7;i<=5;i++)set(hx,hy+i,i%2?'#e9e4d6':null)}
  if(I==='harp'){for(let i=0;i<8;i++)set(hx-1+(i>5?1:0),N+2+i,'#d3a83c');for(let i=0;i<6;i++)set(hx+i-1,N+1+(i>3?-1:0),'#e8c65a');for(let i=0;i<7;i++)set(hx+4-Math.floor(i/2),N+2+i,'#b98a2c');for(const x of[0,2])for(let i=2;i<7-x;i++)set(hx+x,N+i,'#fff6e0')}
  if(I==='flame'){rect(hx,hy-3,2,3,'#ff8a2a');set(hx,hy-4,'#ffd05a');set(hx+1,hy-5,'#ff8a2a');set(hx,hy-2,'#ffe79a')}
  if(P.shield){const x=aL-2;rect(x,N+3,4,7,P.shield);rect(x+1,N+10,2,1,P.shield);rect(x,N+3,4,1,'#e6edf5');rect(x+1,N+5,2,2,'#fff');rect(x+3,N+4,1,6,dk(P.shield))}}
 const o=[];for(let y=0;y<SH;y++)for(let x=0;x<SW;x++)if(!g[y][x]&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>g[y+b]?.[x+a]))o.push([x,y]);for(const[x,y]of o)g[y][x]='#1c1628';
 return g}
const sheet={};function sprite(id){if(sheet[id])return sheet[id];const c=document.createElement('canvas');c.width=SW;c.height=SH;const q=c.getContext('2d');figure(PE[id][3]).forEach((r,y)=>r.forEach((v,x)=>{if(v){q.fillStyle=v;q.fillRect(x,y,1,1)}}));return sheet[id]=c}
