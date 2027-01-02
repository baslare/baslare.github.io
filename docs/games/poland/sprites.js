// Small pixel figures, 24 by 32, drawn from a short description. The same as on the Middle-earth maps, with a bishop's mitre, fur caps and a cross on the chest added.
const SW=24,SH=32;
const mix=(a,b,t)=>{const h=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),A=h(a),B=h(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const dk=(c,t=.28)=>mix(c,'#140f22',t),lt=(c,t=.28)=>mix(c,'#fff6e0',t);
const ART={
dragon:['....hh..hh..............','.....hhh.hhh............','.......hhghhgg..........','......h.gGGGGGgg........','.......hgGGkeGGggg......','......hggGGGGGGgggkgg...','.....h.gGGgggggggggggg..','......hgGGggwrwrwrwrwg..','.......gGGgrrrrrrrr.....','.....h.gGGggrwrwrw.FfF..','......hgGGggggggggg.fFf.','.......gGGgyyygg.....f..','.....h.gGGgyyy..........','......hgGGggyyy.........','.......hgGGggyyyg.......','......h.hgGGggyyyg......','.......hggGGGggyyyg.....','..h..h.gggGGGGggyyyg....','...hhgggGGGGGGggyyygg...','..hggGGGGGggGGGggyyygg..','.hgGGGggggggggGGgyyygGg.','.gGGgggggyyygggGggyyygGg','hgGgg.gGggyyyggGgg.gggGg','hgGg..gGgg.yy.gGgg...gGg','.gGgg.gGGg....gGGg..gGGg','.hgGGgkwkwk...kwkwk.kwkw','..hgGGGGGggggh..........','....hhgggggggghh........'],
spider:['........................','........................','...b................b...','..bb................bb..','..b....b........b....b..','.bb...bb........bb...bb.','.b....b..bbbbbb..b....b.','.b...bb.bBBbbbbb.bb...b.','.bb..b.bBBbbbbbbb.b..bb.','..b..bbbBbbbbbbbbbb..b..','..bb..bbbbbbpbbbbb..bb..','...bb.bbbbbpppbbbb.bb...','....bbbbbbbbpbbbbbbb....','......bbbbbbbbbbbb......','..bbbbbbbbbbbbbbbbbbbb..','.bb...bbbbbbbbbbbb...bb.','.b...bbbbbbbbbbbbbb...b.','bb..bb.bbrbbbbrbb.bb..bb','b...b..bbbrbbrbbb..b...b','b..bb...brbbbbrb...bb..b','...b.....bbffbb.....b...','..bb.....b.ff.b.....bb..','..b......f....f......b..','..b..................b..'],
morgoth:null};
const AC={dragon:{g:'#c98a2c',G:'#e8b84a',y:'#f4dc92',h:'#7a3a1c',w:'#fff6e0',r:'#5a1a18',k:'#3a2018',e:'#ff3b1e',f:'#ff8a2a',F:'#ffd05a'},spider:{b:'#2b2536',B:'#4a4160',p:'#8f2f4a',r:'#ff5a4a',f:'#d9d2c4'}};
// only for dragons that could fly
const WING=['b.....b.....b.....b...b.','bb....bb...bmb...bmb.bb.','bmb...bmb..bmmb.bmmbbmb.','bmmb..bmmb.bmmmbmmmbmmb.','bmmmb.bmmmbmmmmmmmmbmb..','bmmmmbmmmmbmmmmmmmbmmb..','.bmmmbmmmmmbmmmmmbmmb...','.bmmmmbmmmmbmmmmbmmb....','.bmmmmbmmmmmbmmbmmb.....','..bmmmmbmmmmb...........','..bmmmmbmmmmm...........','..bbmmmmbmmmm...........','...b.bmmbmmm............','......bmmbmm............','.......bmbmm............','........bbm.............'];
function figure(P){
 const g=Array.from({length:SH},()=>Array(SW).fill(null)),cx=12;
 const set=(x,y,c)=>{if(c&&x>=0&&x<SW&&y>=0&&y<SH)g[y][x]=c},rect=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)set(x+i,y+j,c)};
 if(ART[P.k]){const a=ART[P.k],o=SH-1-a.length,q={...AC[P.k],...P.pal};a.forEach((r,y)=>[...r].forEach((c,x)=>set(x,y+o,q[c])));
  if(P.wings)WING.forEach((r,y)=>[...r].forEach((c,x)=>{if(c!=='.'&&(!g[y][x]||x<12&&g[y][x]===q.h))set(x,y,c==='b'?q.h:c==='m'?q.g:dk(q.g,.3))}))}
 else if(P.k==='balrog'){const a='#231a20',b='#3a2628',c='#15101a',f='#ff8a2a',F='#ffd05a',r='#d8402a';
  rect(5,10,14,16,a);rect(3,12,4,10,a);rect(17,12,4,10,c);rect(6,9,12,2,b);rect(5,11,2,13,b);rect(7,24,4,6,a);rect(13,24,4,6,c);rect(6,29,6,2,c);rect(13,29,6,2,c);
  rect(8,3,8,7,a);rect(8,3,1,6,b);for(const[x,y]of[[6,2],[5,1],[5,0],[7,3],[17,2],[18,1],[18,0],[16,3]])set(x,y,'#8a7a70');set(9,5,F);set(10,5,f);set(13,5,f);set(14,5,F);rect(10,8,4,1,f);set(11,8,F);set(12,8,F);
  for(const[x,h]of[[8,1],[9,2],[10,3],[11,2],[12,3],[13,2],[14,1]])for(let i=0;i<h;i++)set(x,2-i,i===h-1?F:f);for(const[x,y]of[[7,10],[16,10],[6,8],[17,8],[5,9],[18,9]]){set(x,y,f);set(x,y-1,r)}
  for(const[x,y]of[[10,13],[11,14],[11,15],[12,16],[13,15],[14,13],[9,18],[10,19],[13,19],[14,20],[8,26],[15,26]])set(x,y,r);set(11,16,f);set(12,15,f);
  rect(20,21,2,2,a);for(let i=0;i<13;i++)set(21+(i%4>1?1:0),20-i,i%3?f:F);rect(2,21,3,2,a);for(const[x,y]of[[2,23],[1,24],[1,25],[0,26],[1,27],[2,28],[3,28],[4,27]])set(x,y,y%2?f:r)}
 else if(P.k==='morgoth'){const a='#2c2836',b='#45405a',c='#191622',f='#5d5670';
  rect(3,11,18,19,'#14111b');rect(2,16,20,14,'#1d1826');rect(7,10,10,18,a);rect(7,10,2,18,b);rect(15,10,2,18,c);rect(3,10,5,4,b);rect(16,10,5,4,a);rect(2,9,4,2,f);rect(18,9,4,2,f);set(2,8,f);set(21,8,f);rect(4,14,3,8,a);rect(17,14,3,8,c);rect(8,15,8,1,f);rect(8,20,8,2,'#6b2430');rect(11,20,2,2,'#c9a13c');rect(7,28,4,3,c);rect(13,28,4,3,c);rect(9,4,6,6,'#c9bcb8');rect(14,4,1,6,'#9d8f90');rect(8,4,1,7,'#17141d');rect(15,4,1,7,'#17141d');rect(10,6,1,1,'#ff5a2e');rect(13,6,1,1,'#ff5a2e');rect(10,5,2,1,'#3a2f36');rect(12,5,2,1,'#3a2f36');rect(10,8,4,1,'#6b4a4f');
  rect(8,2,8,2,'#6a6675');for(const x of[8,10,13,15]){set(x,1,'#8a8698');set(x,0,'#6a6675')}set(9,2,'#fff');set(12,2,'#fff');set(14,2,'#fff');set(12,3,'#bfe6ff');
  rect(20,11,1,19,'#6a5a4c');rect(18,7,5,5,'#57536a');rect(18,7,5,1,'#8a86a0');rect(19,20,3,3,'#45405a')}
 else if(P.k==='ent'){const F=P.f,b=F?'#a9743f':'#75603f',d=dk(b),l=lt(b,.22),m=F?'#c9a23c':'#7f8f5a',lf=F?'#a8b84a':'#5f8a44',L=lt(lf,.3);
  rect(F?9:8,9,F?6:8,17,b);rect(F?9:8,9,1,17,l);rect(F?14:15,9,1,17,d);for(const[x,y,h]of[[11,17,5],[13,19,6],[10,22,3]])rect(x,y,1,h,d);
  for(const[x,w]of[[7,4],[13,4]]){rect(x,25,w-1,5,b);rect(x+w-2,25,1,5,d);rect(x-1,29,w+1,2,d);set(x-2,30,d);set(x+w,30,d)}
  rect(5,11,4,2,b);rect(4,12,2,7,b);rect(3,18,2,3,b);set(2,21,d);set(4,21,d);rect(15,11,4,2,d);rect(18,8,2,4,b);rect(19,5,1,4,b);set(20,4,d);set(18,5,d);
  rect(9,12,2,2,'#f4ecc8');rect(13,12,2,2,'#f4ecc8');set(10,13,F?'#6a4a1c':'#3f7a34');set(13,13,F?'#6a4a1c':'#3f7a34');rect(11,13,2,3,l);
  if(F){rect(11,17,2,1,'#8a4430');for(const[x,y]of[[8,5],[13,4],[16,7],[6,8]]){set(x,y,'#d8402a');set(x+1,y,'#d8402a')}}else{rect(9,16,6,4,m);rect(10,20,4,3,m);rect(11,23,2,2,m);for(const x of[9,11,13])rect(x,17,1,3,dk(m));rect(11,17,2,1,'#4a3a26')}
  for(const[x,y,w]of[[7,7,10],[6,5,12],[7,3,9],[9,1,6],[4,7,3],[16,6,4]]){rect(x,y,w,2,lf);for(let i=x;i<x+w;i+=3)set(i,y,L);for(let i=x+1;i<x+w;i+=4)set(i,y+1,dk(lf))}if(F)for(const[x,y]of[[8,5],[13,3],[16,7],[10,7]]){rect(x,y,2,2,'#d8402a');set(x,y,'#ff8a6a')}}
 else{const sk=P.skin||'#f0c8a4',s1=dk(sk,.18),hc=P.hair,h1=dk(hc,.25),h2=lt(hc,.25),C=P.coat,c1=dk(C),c2=lt(C,.18),T=P.trim,dw=P.dwarf?5:0,top=(P.tall?4:5)+dw,N=top+8,bw=P.dwarf||P.fat?6:P.woman?4:5,F=SH-2;
  if(P.cape){for(let y=N+1;y<F-1;y++){const e=bw+1+(y-N>6?1:0)+(y-N>12?1:0);rect(cx-e,y,2*e,1,y%5===4?dk(P.cape,.15):P.cape)}}
  if(P.long){const L=P.long>1?N+8:N+4;for(let y=top+2;y<L;y++)rect(cx-5+(y>L-2?1:0),y,10-(y>L-2?2:0),1,y%3?hc:h1)}
  const hip=N+9-(P.dwarf?1:0);
  if(P.robe){for(let y=hip;y<F;y++){const e=bw-1+Math.floor((y-hip)/4);rect(cx-e,y,2*e,1,C);rect(cx+e-2,y,2,1,c1);set(cx-e+1,y,c2);rect(cx-1,y,2,1,T)}const e=bw-1+Math.floor((F-1-hip)/4);rect(cx-e,F-1,2*e,1,T)}
  else{const p=P.armor?'#7d8496':dk(C,.45),bo=P.boot||'#3a2a22';for(const s of[0,1]){const x=s?cx+1:cx-4;rect(x,hip,3,F-hip,p);rect(x+2,hip,1,F-hip,dk(p));rect(x,F-3,3,3,bo);set(x,F-3,lt(bo,.2))}rect(cx-bw+1,hip,2*bw-2,2,C);rect(cx+bw-3,hip,2,2,c1)}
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
  if(P.hat==='feather'){rect(cx-6,y+1,12,1,H);rect(cx-4,y-1,8,2,H);rect(cx-3,y-2,6,1,lt(H));rect(cx-4,y,8,1,Hd);for(let i=0;i<5;i++)set(cx+3+(i>2?1:0),y-1-i,i%2?'#7fb4f0':'#4f8fe0')}
  if(P.hat==='band'){rect(cx-4,top+2,8,1,H);set(cx,top+2,'#fff')}
  if(P.hat==='leaf'){for(let x=-4;x<4;x++)set(cx+x,y+1+(x&1),x%3?H:dk(H));set(cx-4,y,H);set(cx+3,y,H);set(cx,y-1,H)}
  if(P.hat==='spikes'){rect(cx-4,y+1,8,2,H);for(const x of[-4,-2,1,3]){rect(cx+x,y-1,1,2,H);set(cx+x,y-2,lt(H))}set(cx,y+1,'#ff9a2e')}
  if(P.hat==='hood'){rect(cx-4,y,8,2,H);rect(cx-3,y-1,6,1,H);rect(cx-5,y+1,1,8,H);rect(cx+4,y+1,1,8,Hd);rect(cx-4,y+2,1,5,Hd);rect(cx-5,N,10,1,H)}
  if(/helm|mask|wing/.test(P.hat||'')){rect(cx-4,y,8,3,H);rect(cx-3,y-1,6,1,lt(H,.25));rect(cx+2,y,2,3,Hd);rect(cx-4,y+3,1,3,H);rect(cx+3,y+3,1,3,Hd);rect(cx-4,y+2,8,1,Hd);set(cx,y+3,H)}
  if(P.hat==='mask'){rect(cx-3,y+4,6,2,H);set(cx-2,y+5,'#140f22');set(cx+1,y+5,'#140f22');rect(cx-3,y+6,6,1,Hd)}
  if(P.hat==='wing'){for(const s of[-1,1]){const x=s<0?cx-5:cx+4;rect(x,y-2,1,4,'#f6f8fb');set(x+s,y-3,'#f6f8fb');set(x+s,y-2,'#cfd9e6')}}
  if(P.hat==='mitre'){rect(cx-3,y-2,6,3,H);rect(cx-2,y-4,4,2,H);rect(cx-1,y-5,2,1,H);rect(cx-3,y+1,6,1,'#d3a83c');rect(cx-1,y-4,2,5,'#d3a83c');set(cx+2,y-1,Hd);set(cx+2,y,Hd)}
  if(P.hat==='fur'||P.hat==='steppe'){rect(cx-5,y+1,10,2,H);rect(cx-4,y,8,1,lt(H,.2));rect(cx+3,y+1,2,2,Hd);if(P.hat==='steppe'){rect(cx-3,y-2,6,2,P.top||'#3f5f9a');rect(cx-2,y-3,4,1,P.top||'#3f5f9a');rect(cx-1,y-5,2,2,P.top||'#3f5f9a');set(cx,y-6,'#d8402a')}else rect(cx-3,y-1,6,1,H)}
  if(P.cross){const k=P.cross;rect(cx-1,N+1,2,7,k);rect(cx-3,N+3,6,2,k)}
  if(P.hat==='turban'){rect(cx-5,y,10,3,H);rect(cx-4,y-1,8,1,lt(H,.3));rect(cx+3,y,2,3,Hd);set(cx-2,y+1,Hd);set(cx-1,y,Hd);set(cx+1,y+2,Hd);set(cx+2,y+1,Hd);if(P.top){rect(cx-2,y-2,4,1,P.top);rect(cx-1,y-3,2,1,P.top)}}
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
const sheet={};function sprite(id){if(sheet[id])return sheet[id];const c=document.createElement('canvas');c.width=SW;c.height=SH;const q=c.getContext('2d');figure(PE[id][2]).forEach((r,y)=>r.forEach((v,x)=>{if(v){q.fillStyle=v;q.fillRect(x,y,1,1)}}));return sheet[id]=c}

// Small coats of arms, 13 by 15. A description gives the field (f), the figure on it (c) and the figure's colour (k).
// A field is one colour, or ['bars',a,b], ['pale',left,right], ['dots',a,b], ['cross',a,b]. {round:colour} is the plain round shield of a people without arms. {flag:colour} is a banner on a pole, with an optional mark.
const CW=13,CH=15,TINT={r:'#c5303c',w:'#f6f2e9',y:'#ecbc3e',k:'#1c1628',b:'#2c5ea3',g:'#3f8a56'};
const HEATER=['ooooooooooooo','o###########o','o###########o','o###########o','o###########o','o###########o','o###########o','o###########o','o###########o','o###########o','.o#########o.','.o#########o.','..o#######o..','...oo###oo...','.....ooo.....'];
const TARGE=['.............','....ooooo....','..oo#####oo..','.o#########o.','.o#########o.','o###########o','o###########o','o###########o','o###########o','o###########o','.o#########o.','.o#########o.','..oo#####oo..','....ooooo....','.............'];
const FLAG=['.oo..........','.oooooooooooo','.oo#########o','.oo#########o','.oo#########o','.oo#########o','.oo#########o','.oo#########o','.oo#########o','.oooooooooooo','.oo..........','.oo..........','.oo..........','.oo..........','.oo..........'];
const CHARGE={
eagle2:['##.....##','.##...##.','#.##.##.#','##.###.##','#########','.#######.','..#####..','.#.###.#.','..#.#.#..'],
cross4:['....#....','.##.#.##.','.#..#..#.','.##.#.##.','#########','.##.#.##.','.#..#..#.','.##.#.##.','....#....'],
eagle:['....##...','#..##...#','##..#..##','###.#.###','#########','.#######.','..#####..','.#..#..#.','...###...'],
lion:['..##...#.','.###..#..','####...#.','..###..#.','#####.#..','..####...','.#####...','..#..##..','.##...##.'],
griffin:['.##...#..','###..##..','.##.###..','.######.#','#####..#.','..####.#.','.#####...','..#..##..','.##...##.'],
rider:['......#..','....#.#..','.#..###..','###.##...','.#######.','..######.','..#...##.','.#.....#.','#.......#'],
trident:['.#..#..#.','.#..#..#.','.#..#..#.','.#.###.#.','.##.#.##.','.#######.','...###...','....#....','....#....'],
lily:['....#....','...###...','.#.###.#.','###.#.###','###.#.###','.#######.','...###...','..#.#.#..','.##.#.##.'],
ox:['#.......#','##.....##','.#######.','.#######.','.##.#.##.','..#####..','..#####..','...###...','...#.#...'],
tamga:['.........','.#.....#.','.#.....#.','.#.....#.','.#######.','....#....','....#....','..#####..','.........'],
sword:['....#....','...###...','....#....','.........','...###...','....#....','....#....','....#....','....#....'],
lions:['..#####.#','.##.#.#..','.........','..#####.#','.##.#.#..','.........','..#####.#','.##.#.#..','.........'],
crowns:['#.#...#.#','###...###','.........','.........','...#.#...','...###...','.........','.........','.........']};
const tint=(f,x,y)=>typeof f==='string'?TINT[f]||f:f[0]==='bars'?TINT[f[1+(y+1)%2]]:f[0]==='pale'?tint(f[x<=6?1:2],x,y):f[0]==='fess'?TINT[f[y>=5&&y<=9?2:1]]:f[0]==='dots'?TINT[f[y%3===2&&(x+(y-2)/3)%2===0?2:1]]:TINT[f[x===6||y===5?2:1]];
const arms={};function shield(a){const key=JSON.stringify(a);if(arms[key])return arms[key];const c=document.createElement('canvas');c.width=CW;c.height=CH;const q=c.getContext('2d'),dot=(x,y,v)=>{q.fillStyle=v;q.fillRect(x,y,1,1)};
 if(a.flag){FLAG.forEach((r,y)=>[...r].forEach((v,x)=>{if(v==='o')dot(x,y,x<3&&(y<1||y>9)?'#5a4632':'#1c1628');else if(v==='#')dot(x,y,y>6?dk(a.flag,.12):a.flag)}));const k=TINT[a.k]||a.k;
  if(a.mark==='star')for(const[x,y]of[[7,3],[7,4],[7,5],[7,6],[7,7],[5,4],[9,4],[5,6],[9,6],[6,5],[8,5]])dot(x,y,k);
  if(a.mark==='three')for(const[x,y]of[[5,3],[8,3],[6,6]]){dot(x,y,k);dot(x+1,y,k);dot(x,y+1,k);dot(x+1,y+1,k)}
  return arms[key]=c}
 (a.round?TARGE:HEATER).forEach((r,y)=>[...r].forEach((v,x)=>{if(v==='o')dot(x,y,'#1c1628');else if(v==='#')dot(x,y,a.round?Math.hypot(x-6,y-7)>4.6?dk(a.round,.3):a.round:tint(a.f,x,y))}));
 if(a.round&&!a.c){for(const[x,y]of[[6,6],[5,7],[7,7],[6,8]])dot(x,y,'#e9e4d6');dot(6,7,'#6d6a78')}
 const put=(n,k,x0,x1)=>(n.endsWith('R')?CHARGE[n.slice(0,-1)].map(r=>[...r].reverse().join('')):CHARGE[n]).forEach((r,y)=>[...r].forEach((v,x)=>{if(v==='#'&&x>=x0&&x<=x1)dot(x+2,y+(a.y??3),TINT[k]||k)}));
 if(a.c)put(a.c,a.k,0,a.c2?4:8);if(a.c2)put(a.c2,a.k2,5,8);
 if(a.crown){for(const[x,y]of[[5,1],[7,1],[9,1],[5,2],[6,2],[7,2],[8,2],[9,2]])dot(x-(a.c2?1:0),y+(a.y??3)-3,TINT.y)}
 if(a.star)dot(6,(a.y??3)+1,TINT.y);
 if(a.moon){for(let x=4;x<9;x++)dot(x,(a.y??3)+4,TINT.w);dot(3,(a.y??3)+3,TINT.w);dot(9,(a.y??3)+3,TINT.w)}
 return arms[key]=c}
