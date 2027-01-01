// The same land as in ../second-age/land.js, which loads first, with the regions of the Third Age. Written at its full scale and halved at the end.
{const P={N3:[1580,-50],W7:[1560,195],W8:[1555,385],H3:[1222,300],H4:[1212,470],X1:[1290,500],T2:[1640,535],D5:[1784,625],D6:[1630,690],D7:[1777,690],I6:[1712,800],I7:[1700,730],H5:[2160,1400],H6:[1860,1430],K5:[2900,1330],K6:[2880,1620],K7:[2480,1540],
G7:[1950,-42],E6:[2310,28],E7:[2312,156],E8:[2196,156],E9:[2330,330],V7:[1966,205],M5:[2098,975],A5:[2128,990],A6:[2128,1055],M6:[2096,1068],A7:[2070,1050],A8:[2070,992]};
const N={F1N3:[[1540,-80],.9],N3N2:[[1640,-20],.9],N3W7:[[1530,20,1546,110],.9],W7C1:[[1640,170,1720,135,1780,150],.9],W7W8:[[1566,290],.7],W8T0:[[1590,420],.7],W8O1:[[1490,370],.8],D0H3:[[1318,320,1288,292],.7],H3H4:[[1206,380],.7],H4X1:[[1250,500],.7],D1X1:[[1320,476],.7],X1BM:[[1262,580,1222,660],.8],
T1T2:[[],.7],T2C4:[[1720,525],.7],C4D5:[[1784,580],.6],D5D7:[[],.5],D7C5:[[],.5],D6T2:[[1610,610],.8],D5D6:[[1710,690],.8],C5I6:[[],.5],I6IS:[[],.6],I6I7:[[],.5],I7D7:[[1735,700],.6],AMH6:[[1836,1330],1.1],H6U1:[[1840,1500],1.1],H5H6:[[2050,1390,1950,1440],.8],MSH5:[[2150,1300],.7],
MNK5:[[2720,1330],.9],K5K6:[[],.9],K6K7:[[2680,1610],.9],K7MN:[[2490,1420],.8],K5HE:[[3200,1340],.9],N2G7:[[1850,-30],.9],G7GE:[[2040,-50],.9],G7Y1:[[1965,20],.7],GEE6:[[2280,-10],.7],E6R1:[[],.7],E6E7:[[],.6],E7E8:[[2250,166],.5],GYE8:[[],.5],E8GX:[[2196,230],.6],E7E9:[[],.7],E9GX:[[2260,345],.7],
Y1V7:[[1962,140],.7],V7Y2:[[],.7],C2V7:[[1900,225],.8],NDM5:[[2098,930],.6],M5A5:[[],.5],A5A6:[[],.5],A6M6:[[],.5],M6A7:[[],.5],A7A8:[[2062,1020],.5],A8M5:[[],.5],M6MM:[[],.5]};
for(const k in P)PT[k]=P[k].map(v=>v/2);for(const k in N)LN[k]=[N[k][0].map(v=>v/2),N[k][1]];
const kept=RG.filter(r=>'for har blu bls mit old ere riv khd lor fan gwn irn brn dag wht leb bel and umb'.split(' ').includes(r[0]));
RG.splice(0,RG.length,...kept,...[
['art','Arthedain','B1 F1 N3 W7 W8 O1 D0 H3 H4 X1 BM E1 K2 K0',[1400,180]],['ang','Angmar','N3 N2 C1 W7',[1690,70]],['rhd','Rhudaur','W7 C1 C2 V1 V4 T0 W8',[1640,265]],['shi','The Shire','H3 D0 D1 X1 H4',[1270,392]],['car','Cardolan','D1 O1 W8 T0 T1 Q0 L1 BM X1',[1420,560]],
['ene','Enedwaith','L1 Q0 T1 T2 D6 D5 D7 I7 I6 IS IM L2',[1500,770]],['dun','Dunland','T2 C4 D5 D6',[1706,606]],['isg','Isengard','D7 C5 I6 I7',[1738,750]],['cal','Rohan','C5 FB FA Z2 J3 Y3 Y4 EM AN S2 S1 IS I6',[1900,842]],
['gun','Gundabad','N2 G7 Y1 C1',[1870,30]],['gry','Grey Mountains','G7 GE GY Y1',[2085,10]],['nva','Upper Vales','C1 Y1 V7 C2',[1900,165]],['sva','Vales of Anduin','C2 V7 Y2 Y3 J3 J2 J1 Z2 Z1 C3',[1900,320]],['gws','Southern Mirkwood','Y2 GX Y6 Y3',[2075,480]],
['erb','Erebor','GY GE E6 E7 E8',[2252,80]],['dal','Dale','E8 E7 E9 GX',[2256,245]],['rho','Rhovanion','E6 R1 R4 R3 RU MR Y5 Y6 GX E9 E7',[2400,460]],['rhu','Rhûn','R2 EX HE K5 MN ML MR RU R3',[2860,700]],['khn','Khand','MN K5 K6 K7',[2710,1460]],
['gor','Gorgoroth','ND ML MO MM M6 A6 A5 M5',[2290,960]],['nur','Nurn','MO ML MN MS MM',[2330,1112]],['mrg','Morgul Vale','M5 A5 A6 M6 A7 A8',[2098,1022]],['ith','Ithilien','EM ND M5 A8 A7 M6 MM MS PE OS',[2062,925]],['ano','Anórien','S2 AN EM OS S3',[1985,965]],
['hrn','South Gondor','AM PE MS H5 H6',[2000,1310]],['hrd','Harad','H6 H5 MS MN K7 K6 K5 HE ES WS U2 U3 U1',[2180,1640]],['fod','Forodwaith','F0 F1 N3 N2 G7 GE E6 R1 R2 EX EN',[1850,-170]]].map(([a,b,c,d])=>[a,b,c,d.map(v=>v/2)]));
RG.find(r=>r[0]==='ere')[2]='V4 C3 C4 T2 T1 T0';RG.find(r=>r[0]==='fan')[2]='C4 Z2 FA FB C5 D7 D5';
const F={lor:'Lothlórien',gwn:'Woodland Realm',khd:'Moria',brn:'Brown Lands'};for(const r of RG)if(F[r[0]])r[1]=F[r[0]];
RG.find(r=>r[0]==='gwn')[2]='Y1 GY E8 GX Y2 V7';
const used=new Set;for(const[,,c]of RG){const n=c.split(' ');n.forEach((a,i)=>{const b=n[(i+1)%n.length];if(!LN[a+b]&&!LN[b+a])LN[a+b]=[[],.7];used.add(LN[a+b]?a+b:b+a)})}for(const k in LN)if(!used.has(k))delete LN[k];
RV[1]=[1292,268,1310,320].map(v=>v/2).concat('D0','D1','X1','BM');RV.push(['H5','H6']);
// the Grey Mountains are a region here, so they have a name already
GEO.splice(GEO.findIndex(g=>g[0]==='Grey Mountains'),1);GEO.find(g=>g[0]==='Baranduin')[0]='Brandywine';GEO.push(['Harnen','r',RV.length-1,.5],['Mountains of Angmar','m',[1600,92,1690,55,1750,52,1840,80].map(v=>v/2),.5,11]);
// Númenor cut down the great forest in the Second Age, and the Entwives' gardens burnt
const gone=['m1','m2','e1','e2','gar','lor'];FR.splice(0,FR.length,...FR.filter(f=>!gone.includes(f[0])),['lor',14,0],['dru',7,0]);FX.dru=[1925,905,1965,895,1990,930,1950,950,1925,935].map(v=>v/2)}
