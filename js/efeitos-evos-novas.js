/* ===== SEGUNDA LEVA DE EVOLUÇÕES: molduras e animações ===== */
Object.assign(ENFEITES,{
 sam:moldar( /* asas de vibranium */
  P("M2 2H58L44 9H30L40 14H24L32 20H18L24 28H13V58L2 50Z","#c0392b")+P("M6 6H36L14 14L6 36Z","#f4f6ff")+C(11,11,4,"#2454b8"),
  P("M50 4L60 18L50 32L40 18Z","#2454b8")+P("M40 18C28 4 14 4 2 8L20 14L8 18L26 21L18 27L40 24ZM60 18C72 4 86 4 98 8L80 14L92 18L74 21L82 27L60 24Z","#f4f6ff")+C(50,18,5,"#c0392b"),
  P("M10 6L18 24L8 30L17 44L7 50L12 74L3 56L4 22Z","#c0392b"),"★ CAPITÃO AMÉRICA ★","ASAS DE VIBRANIUM"),
 joias:moldar( /* nanotec com as seis joias */
  P("M2 2H58L48 10H24L10 24V48L2 58Z","#b3121d")+P("M7 7H38L22 12L12 22L7 40Z","#ffc93d")+C(12,12,5,"#3d8bff")+C(30,6,3,"#ff3b3b")+C(6,30,3,"#37d67a"),
  P("M26 34L20 12L36 16L50 2L64 16L80 12L74 34Z","#b3121d")+C(50,21,10,"#8fe9ff")+C(33,24,4,"#b84dff")+C(67,24,4,"#ffd23d")+C(50,7,3,"#ff8c1a"),
  P("M10 4L18 20L12 40L18 60L10 76L3 60L7 40L3 20Z","#ffc93d")+C(10,40,4,"#b84dff"),"✦ EU SOU ✦","O HOMEM DE FERRO"),
 preto:moldar( /* simbionte escorrendo, dragão branco */
  P("M0 0H60C48 4 46 16 38 10C32 6 32 24 24 18C18 14 20 34 12 30C6 28 10 46 6 60C2 50 0 40 0 30Z","#08080c",2,"#e8e8ff")+C(11,11,4,"#f4f4ff"),
  P("M50 34C30 30 26 18 4 8C22 6 34 10 40 16L36 2L50 12L64 2L60 16C66 10 78 6 96 8C74 18 70 30 50 34Z","#08080c",2,"#e8e8ff")+P("M34 17L47 24L38 26ZM66 17L53 24L62 26Z","#f4f4ff"),
  P("M10 0C20 14 4 22 14 36C22 50 4 60 10 80C2 68 8 52 3 40C-1 26 12 16 10 0Z","#08080c",1.5,"#e8e8ff"),"♚ REI DE PRETO ♚","KLYNTAR"),
 groot:moldar( /* galhos e folhas */
  P("M0 0L60 3C46 8 40 6 34 12C28 9 22 12 20 18C14 20 14 28 12 34C8 40 9 50 3 60Z","#6b4423")+P("M34 12C38 24 48 22 52 16C46 10 40 8 34 12ZM12 34C24 38 26 48 20 52C12 50 10 42 12 34Z","#4f9d3a")+C(11,11,3.5,"#ffb23d"),
  P("M28 34C22 24 24 14 18 4L34 16L40 2L50 14L60 2L66 16L82 4C76 14 78 24 72 34Z","#6b4423")+P("M20 20C8 24 4 16 2 8C12 8 18 12 20 20ZM80 20C92 24 96 16 98 8C88 8 82 12 80 20Z","#4f9d3a")+P("M40 22L46 26L40 28ZM60 22L54 26L60 28Z","#1a0d05"),
  P("M9 0C18 14 6 24 14 40C20 56 6 66 11 80C3 68 9 54 5 40C1 26 12 14 9 0Z","#6b4423")+P("M13 24C20 20 22 28 18 32C14 32 12 29 13 24Z","#4f9d3a"),"🌱 NÓS SOMOS GROOT 🌱","DUPLA DA GALÁXIA"),
 vinganca:moldar( /* correntes em chamas */
  P("M2 58C6 40 0 24 2 2C24 0 40 6 58 2C44 10 46 14 36 14C38 20 26 18 26 26C18 24 20 34 14 34C16 46 8 46 2 58Z","#ff5a1a")+P("M5 5H28L14 14L5 30Z","#ffd23d")+C(12,12,5,"#1a0d05"),
  P("M36 20C36 6 64 6 64 20C64 26 60 26 60 32H54L50 28L46 32H40C40 26 36 26 36 20Z","#f4ead2")+P("M42 18L48 21L43 24ZM58 18L52 21L57 24Z","#ff5a1a")+P("M36 22C22 24 14 14 2 16C14 8 20 2 30 8C30 16 34 18 36 22ZM64 22C78 24 86 14 98 16C86 8 80 2 70 8C70 16 66 18 64 22Z","#ff5a1a"),
  [8,24,40,56,72].map(y=>`<ellipse cx="10" cy="${y}" rx="${y%32===8?6:3}" ry="10" fill="none" stroke="#ffb23d" stroke-width="3"/>`).join(""),"☠ OLHAR DA VINGANÇA ☠","SEM PERDÃO"),
});
const poli=(x,pts,cor)=>{x.fillStyle=cor;x.beginPath();pts.forEach((p,i)=>x[i?"lineTo":"moveTo"](...p));x.closePath();x.fill()};
const bola=(x,p,r,cor)=>{x.fillStyle=cor;x.beginPath();x.arc(p[0],p[1],Math.max(0,r),0,7);x.fill()};
const vai=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
const pena=(x,p,g,l,cor)=>{const c=Math.cos(g),s=Math.sin(g),q=(d,o)=>[p[0]+d*c-o*s,p[1]+d*s+o*c];poli(x,[q(l,0),q(0,l*.16),q(-l*.5,0),q(0,-l*.16)],cor)};
const asas=(x,p,l,abre,cor,ponta)=>{for(const lado of[-1,1])for(let i=0;i<9;i++){const g=-.9+i*.2*abre,q=[p[0]+lado*(14+Math.cos(g)*l*.45),p[1]+Math.sin(g)*l*.45+i*3];pena(x,q,lado>0?g:Math.PI-g,l*(.62-i*.03),i<3?ponta:cor)}};
/* ramo que cresce de a até b, ondulando */
const ramo=(x,linha,a,b,u,onda,w,cor)=>{const n=16,m=Math.max(1,Math.round(n*u)),pts=Array.from({length:m+1},(_,i)=>{const k=i/n,p=vai(a,b,k);return[p[0]+Math.sin(k*9+onda)*22*(1-k),p[1]+Math.cos(k*7+onda)*22*(1-k)]});x.strokeStyle=cor;x.lineWidth=w;linha(pts);return pts};
const elos=(x,a,b,u,cor)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]),g=Math.atan2(b[1]-a[1],b[0]-a[0]),n=Math.floor(d*u/16);x.strokeStyle=cor;x.lineWidth=4;for(let i=0;i<=n;i++){const p=vai(a,b,i*16/d);x.beginPath();x.ellipse(p[0],p[1],11,i%2?3:7,g,0,7);x.stroke()}};
const caveira=(x,p,r,cor)=>{bola(x,p,r,cor);x.fillStyle=cor;x.fillRect(p[0]-r*.55,p[1]+r*.6,r*1.1,r*.65);bola(x,[p[0]-r*.38,p[1]+r*.05],r*.27,"#1a0500");bola(x,[p[0]+r*.38,p[1]+r*.05],r*.27,"#1a0500");poli(x,[[p[0],p[1]+r*.35],[p[0]-r*.13,p[1]+r*.65],[p[0]+r*.13,p[1]+r*.65]],"#1a0500");x.fillStyle="#1a0500";for(let i=-1;i<=1;i++)x.fillRect(p[0]+i*r*.3-1,p[1]+r*.85,3,r*.4)};
Object.assign(NOVOS,{
 /* escudo vai num arco por cima, acerta e volta por baixo */
 escudosam({x,t,A,B,alt,circ,estouro}){
  const ida=t<.45,u=ida?t/.45:(t-.45)/.55,p=vai(ida?A:B,ida?B:A,u);p[1]+=(ida?-1:1)*Math.sin(u*3.14)*alt*.45;
  for(let i=4;i>0;i--){const v=Math.max(0,u-i*.06),q=vai(ida?A:B,ida?B:A,v);q[1]+=(ida?-1:1)*Math.sin(v*3.14)*alt*.45;x.globalAlpha=.5-i*.1;bola(x,q,26,"#cfe3ff")}
  x.globalAlpha=1;escudo(x,p,32,t*50);if(t>.45&&t<.75){x.strokeStyle="#fff";x.lineWidth=5;x.fillStyle="#fff";estouro(B,20+(t-.45)*160);circ(B,(t-.45)*420)}},
 /* duas passadas cruzadas de asas */
 rasante({x,t,B,larg,alt,linha}){
  [[-1,0],[1,.3]].forEach(([l,ini])=>{const u=(t-ini)/.45;if(u<0||u>1.4)return;const de=[B[0]+l*larg*1.6,B[1]-alt],ate=[B[0]-l*larg,B[1]+alt*.6],p=vai(de,ate,Math.min(1,u));
   if(u<=1){asas(x,p,90,1,"#d7dbe6","#e0303a");bola(x,p,12,"#e0303a")}
   if(u>.55){x.globalAlpha=Math.max(0,1.4-u);x.strokeStyle="#fff";x.lineWidth=9;linha([[B[0]+l*larg*.55,B[1]-alt*.35],[B[0]-l*larg*.55,B[1]+alt*.35]]);x.strokeStyle="#ff3b3b";x.lineWidth=3;linha([[B[0]+l*larg*.55,B[1]-alt*.35],[B[0]-l*larg*.55,B[1]+alt*.35]]);x.globalAlpha=1}})},
 /* ÉPICO: as asas abrem, sugam a energia e descarregam */
 liberacao({x,t,A,B,W,H,larg,alt,linha,circ,estouro}){
  const f=fundoCena(x,W,H,t,"#0b0618",.85),c=[W/2,H*.34],L=Math.min(W*.55,300);
  if(t<.6){const u=Math.min(1,t/.25);x.shadowColor="#b06bff";asas(x,c,L*u,.35+u*.75,"#c9cfe0","#b06bff");
   for(let i=0;i<46;i++){const v=(t*2.4+i*.137)%1,g=i*2.4,d=(1-v)*Math.max(W,H)*.5;bola(x,[c[0]+d*Math.cos(g),c[1]+d*Math.sin(g)],2+v*4,i%2?"#b06bff":"#fff")}
   halo(x,c,14+t*110,"rgba(176,107,255,.85)");escudo(x,c,26+t*20,t*9)}
  else{const u=(t-.6)/.4,v=Math.min(1,u*3.5),p=vai(c,B,v);asas(x,c,L*(1-u*.5),1.1,"#c9cfe0","#b06bff");
   x.lineCap="round";for(const[cor,w]of[["#7a2bd6",70],["#c79bff",40],["#fff",16]]){x.strokeStyle=cor;x.lineWidth=w*Math.max(.1,1-u*u);linha([c,p])}
   if(v===1){const k=Math.max(0,u-.28)/.72;halo(x,B,70+k*120,"rgba(176,107,255,.8)");x.strokeStyle="#fff";x.lineWidth=14*(1-k)+1;circ(B,k*280);circ(B,k*170);x.fillStyle="#fff";estouro(B,40+k*150)}}
  x.globalAlpha=f},
 /* ÉPICO: a manopla de nanotec, o estalo e o silêncio */
 joiastony({x,t,A,B,W,H,larg,alt,linha,circ}){
  const J=["#b84dff","#3d8bff","#ff3b3b","#ffd23d","#37d67a","#ff8c1a"],f=fundoCena(x,W,H,t,"#050000",.92),c=[W/2,H*.36];
  if(t<.5){const u=t/.5;halo(x,c,90+u*60,"rgba(180,20,30,.7)");
   /* punho fechado */
   for(let i=0;i<4;i++){poli(x,[[c[0]-62+i*31,c[1]-62],[c[0]-36+i*31,c[1]-62],[c[0]-36+i*31,c[1]-8],[c[0]-62+i*31,c[1]-8]],i%2?"#b3121d":"#d31b28")}
   poli(x,[[c[0]-64,c[1]-14],[c[0]+62,c[1]-14],[c[0]+48,c[1]+72],[c[0]-50,c[1]+72]],"#a30f1a");poli(x,[[c[0]-64,c[1]-8],[c[0]-88,c[1]+18],[c[0]-52,c[1]+44]],"#ffc93d");poli(x,[[c[0]-34,c[1]+8],[c[0]+34,c[1]+8],[c[0]+24,c[1]+52],[c[0]-24,c[1]+52]],"#ffc93d");
   const n=Math.floor(u*7);J.forEach((k,i)=>{if(i>=n)return;const p=i<4?[c[0]-49+i*31,c[1]-34]:i===4?[c[0]-66,c[1]+19]:[c[0],c[1]+30];halo(x,p,i===5?30:18,k);x.strokeStyle=k;x.lineWidth=2;zig(linha,p,[p[0]+(Math.random()-.5)*200,p[1]-60-Math.random()*90],7,30)})}
  else if(t<.66){x.globalAlpha=1;x.fillStyle="#fff";x.fillRect(0,0,W,H);x.fillStyle="#1a0d12";x.shadowBlur=0;x.textAlign="center";x.font="42px Anton,Impact,sans-serif";x.fillText("*ESTALO*",c[0],c[1])}
  else{const u=(t-.66)/.34;x.lineWidth=12*(1-u)+1;J.forEach((k,i)=>{x.strokeStyle=k;circ(c,Math.max(0,u*1.3-i*.07)*Math.max(W,H))});
   for(let i=0;i<280;i++){const px=B[0]+((i*53)%100/100-.5)*larg*1.3,py=B[1]+((i*37)%100/100-.5)*alt*1.3,v=Math.max(0,u*1.6-(i%10)*.06);x.globalAlpha=f*Math.max(0,1-v);x.fillStyle=i%5?"#9a9aa6":"#ffc93d";x.fillRect(px+v*(50+i%9*22),py-v*(30+i%7*20),5,5)}}
  x.globalAlpha=f},
 /* garras negras rasgam o alvo */
 abismo({x,t,B,larg,alt,linha,estouro}){
  const u=Math.min(1,t/.45);for(let i=-1;i<=1;i++){const a=[B[0]-larg*.55+i*30,B[1]-alt*.45],b=[B[0]+larg*.4+i*30,B[1]+alt*.42],p=vai(a,b,u);x.globalAlpha=t>.7?(1-t)/.3:1;
   x.strokeStyle="#e8e8ff";x.lineWidth=17;linha([a,p]);x.strokeStyle="#07070b";x.lineWidth=12;linha([a,p]);poli(x,[[p[0]-9,p[1]],[p[0]+14,p[1]+22],[p[0]+9,p[1]-6]],"#07070b")}
  if(t>.45){x.globalAlpha=(1-t)*1.8;x.fillStyle="#8b5cff";estouro(B,20+(t-.45)*120)}x.globalAlpha=1},
 /* uma gota viva salta, espalha tentáculos e gruda */
 parasita({x,t,A,B,larg,alt,linha,entre}){
  x.shadowColor="#8b5cff";if(t<.4){const u=t/.4,p=entre(u);for(let i=5;i>=0;i--)bola(x,entre(Math.max(0,u-i*.05)),20-i*2.5+Math.sin(t*60+i)*3,"#0b0712");bola(x,[p[0]-6,p[1]-4],4,"#fff");bola(x,[p[0]+7,p[1]-4],4,"#fff")}
  else{const u=Math.min(1,(t-.4)/.35);for(let i=0;i<9;i++){const g=i*.7,fim=[B[0]+Math.cos(g)*larg*.55,B[1]+Math.sin(g)*alt*.5];ramo(x,linha,B,fim,u,i+t*14,10,"#0b0712");ramo(x,linha,B,fim,u,i+t*14,3,"#8b5cff")}
   bola(x,B,26*u,"#0b0712");poli(x,[[B[0]-18,B[1]-10],[B[0]-3,B[1]-1],[B[0]-15,B[1]+3]],"#fff");poli(x,[[B[0]+18,B[1]-10],[B[0]+3,B[1]-1],[B[0]+15,B[1]+3]],"#fff")}},
 drenagem({x,t,A,B,larg}){for(let i=0;i<22;i++){const v=Math.min(1,Math.max(0,t*1.7-i*.032));if(!v||v===1)continue;const p=vai(B,A,v),o=Math.sin(v*3.14)*Math.sin(i*5)*55;bola(x,[p[0]+o,p[1]],8*(1-v)+3,i%3?"#8b5cff":"#160a2a")}},
 /* ÉPICO: a maré de simbionte e o rei */
 klyntar({x,t,A,B,W,H,larg,alt,linha,circ,estouro}){
  const f=fundoCena(x,W,H,t,"#000",.92),c=[W/2,H*.32],u=Math.min(1,t/.55);
  x.shadowColor="#e8e8ff";for(let i=0;i<12;i++){const de=[i%2?W+20:-20,H*(i/12)+30],fim=vai(de,c,.62+(i%3)*.08);ramo(x,linha,de,fim,u,i*2+t*10,26,"#c9c9f0");ramo(x,linha,de,fim,u,i*2+t*10,18,"#07070b")}
  if(t>.2){const k=Math.min(1,(t-.2)/.25),R=Math.min(W*.3,140)*k;bola(x,c,R*.9,"#07070b");
   poli(x,[[c[0]-R*.8,c[1]-R*.4],[c[0]-R*.12,c[1]-R*.02],[c[0]-R*.6,c[1]+R*.18]],"#f4f4ff");poli(x,[[c[0]+R*.8,c[1]-R*.4],[c[0]+R*.12,c[1]-R*.02],[c[0]+R*.6,c[1]+R*.18]],"#f4f4ff");
   const bo=R*(.16+.2*Math.min(1,Math.max(0,(t-.4)*5)));for(let i=0;i<9;i++){const px=c[0]-R*.55+i*R*.13;poli(x,[[px,c[1]+R*.32],[px+R*.1,c[1]+R*.32],[px+R*.05,c[1]+R*.32+bo]],"#fff");poli(x,[[px,c[1]+R*.36+bo*1.8],[px+R*.1,c[1]+R*.36+bo*1.8],[px+R*.05,c[1]+R*.36+bo*.8]],"#fff")}}
  if(t>.6){const v=(t-.6)/.4,s=Math.min(1,v*3);for(let i=0;i<11;i++){const px=B[0]+(i-5)*larg*.13,h=alt*(.6+(i*7%5)*.12)*s;poli(x,[[px-13,B[1]+alt*.55],[px+Math.sin(i)*18,B[1]+alt*.55-h],[px+13,B[1]+alt*.55]],i%2?"#07070b":"#2a2440")}
   x.strokeStyle="#e8e8ff";x.lineWidth=14*(1-v)+1;circ(B,v*260);x.fillStyle="#fff";x.globalAlpha=f*(1-v);estouro(B,40+v*150)}
  x.globalAlpha=f},
 chamado({x,t,A,larg,alt,circ,linha}){
  x.strokeStyle="#9fdc6a";x.lineWidth=4;for(let i=0;i<3;i++){const u=(t*2+i/3)%1;circ(A,20+u*larg*.8)}
  for(let i=-2;i<=2;i++){const b=[A[0]+i*larg*.2,A[1]+alt*.55];ramo(x,linha,b,[b[0]+i*8,b[1]-alt*(.35+.1*(2-Math.abs(i)))*Math.min(1,t*1.6)],1,i+t*5,8,"#6b4423")}
  x.fillStyle="#eaffd8";x.font="28px Anton,Impact,sans-serif";x.textAlign="center";x.fillText("GROOT!",A[0],A[1]-alt*.55-t*20)},
 /* raízes prendem, o blaster fuzila */
 galhos({x,t,A,B,larg,alt,linha,entre,estouro}){
  const u=Math.min(1,t/.35);for(let i=-1;i<=1;i++)ramo(x,linha,[A[0],A[1]+i*30],[B[0]+i*larg*.3,B[1]+alt*.2],u,i*3,11,"#6b4423");
  if(u===1){x.strokeStyle="#4f9d3a";x.lineWidth=8;for(const dy of[-.12,.12,.3]){x.beginPath();x.ellipse(B[0],B[1]+alt*dy,larg*.45,13,0,0,7);x.stroke()}}
  for(let i=0;i<7;i++){const v=(t-.38-i*.06)/.14;if(v<0||v>1.3)continue;const p=vai([A[0],A[1]-20],[B[0]+Math.sin(i*7)*larg*.25,B[1]+Math.cos(i*5)*alt*.25],Math.min(1,v));if(v<1){x.strokeStyle="#ffb23d";x.lineWidth=7;linha([vai([A[0],A[1]-20],p,.85),p])}else{x.fillStyle="#ffd23d";estouro(p,22)}}},
 /* o Rocket é arremessado girando e desce atirando */
 guaxinim({x,t,A,B,alt,linha,circ,estouro}){
  const u=Math.min(1,t/.65),p=vai(A,[B[0],B[1]-alt*.55],u);p[1]-=Math.sin(u*3.14)*alt*.9;
  if(t<.75){x.save();x.translate(...p);x.rotate(u*18);bola(x,[0,0],17,"#8a6a4a");bola(x,[-11,-14],7,"#5a4230");bola(x,[11,-14],7,"#5a4230");x.fillStyle="#1a0d05";x.fillRect(-14,-7,28,8);bola(x,[-6,-3],3,"#fff");bola(x,[6,-3],3,"#fff");x.fillStyle="#9aa0b5";x.fillRect(10,4,24,8);x.restore()}
  if(t>.45)for(let i=0;i<6;i++){const v=(t-.45-i*.06)/.12;if(v<0||v>1.4)continue;const fim=[B[0]+Math.sin(i*4)*50,B[1]+Math.cos(i*3)*40];if(v<1){x.strokeStyle="#ffb23d";x.lineWidth=6;linha([vai(p,fim,Math.max(0,v-.3)),vai(p,fim,v)])}else{x.fillStyle="#ffd23d";estouro(fim,24)}}
  if(t>.75){x.strokeStyle="#ffb23d";x.lineWidth=6;circ(B,(t-.75)*600)}},
 /* ÉPICO: floresta, jaula de raízes e o canhão do Rocket */
 nossomos({x,t,A,B,W,H,larg,alt,linha,circ,estouro}){
  const f=fundoCena(x,W,H,t,"#04120a",.88),c=[W/2,H*.3];
  for(let i=0,n=Math.max(8,Math.ceil(W/90));i<n;i++){const px=(i+.5)*W/n;ramo(x,linha,[px,H+10],[px+Math.sin(i*3)*40,H-(H*.3+(i%3)*50)*Math.min(1,t*2.4)],1,i,14,"#4a2f17")}
  for(let i=0;i<50;i++){const v=(t*.8+i*.137)%1;bola(x,[(i*97)%W+Math.sin(t*6+i)*14,H*(1-v)],3,i%3?"#d8ff9a":"#ffe27a")}
  x.fillStyle="#eaffd8";x.font="bold 34px Anton,Impact,sans-serif";x.textAlign="center";if(t<.55)x.fillText(["NÓS","NÓS SOMOS","NÓS SOMOS GROOT"][Math.min(2,Math.floor(t*7))],c[0],c[1]);
  if(t>.2){const u=Math.min(1,(t-.2)/.3);for(let i=0;i<8;i++){const lado=i%2?1:-1,de=[B[0]+lado*larg*(.9+i*.08),B[1]+alt*.8],topo=[B[0]-lado*larg*.25,B[1]-alt*.5+i*alt*.12];ramo(x,linha,de,topo,u,i*2,10,"#6b4423")}}
  if(t>.6){const v=(t-.6)/.4,k=Math.min(1,v*3),p=vai(A,B,k);x.lineCap="round";for(const[cor,w]of[["#ff8c1a",54],["#ffd23d",30],["#fff",12]]){x.strokeStyle=cor;x.lineWidth=w*Math.max(.1,1-v);linha([A,p])}
   if(k===1){halo(x,B,60+v*140,"rgba(255,170,30,.8)");x.strokeStyle="#b8ff7a";x.lineWidth=14*(1-v)+1;circ(B,v*260);x.fillStyle="#fff";estouro(B,40+v*140)}}
  x.globalAlpha=f},
 /* correntes em chamas cercam e apertam */
 condenacao({x,t,A,B,larg,alt,estouro}){
  x.shadowColor="#ff5a1a";const u=Math.min(1,t/.45),ap=Math.max(0,Math.min(1,(t-.45)/.3)),R=1-ap*.45;
  for(let i=0;i<4;i++){const g=i*1.571+.785,p=[B[0]+Math.cos(g)*larg*1.2,B[1]+Math.sin(g)*alt*.9];elos(x,p,B,u*(.55+ap*.45),i%2?"#ffb23d":"#ff6a1a")}
  if(u===1){x.strokeStyle="#ffb23d";x.lineWidth=8;x.setLineDash([16,8]);for(const d of[-.22,.02,.26]){x.beginPath();x.ellipse(B[0],B[1]+alt*d,larg*.62*R,14,0,t*9,t*9+6.3);x.stroke()}x.setLineDash([])}
  if(t>.7){x.fillStyle="#ffd23d";estouro(B,20+(t-.7)*180)}},
 /* a moto passa por cima deixando um rastro de fogo */
 motoinferno({x,t,A,B,larg,alt,circ,estouro}){
  const u=Math.min(1,t/.7),de=[A[0],A[1]+alt*.2],ate=vai(de,B,1.35),p=vai(de,ate,u);x.shadowColor="#ff5a1a";
  for(let i=0;i<40;i++){const k=i/40*u,q=vai(de,ate,k),h=(14+Math.sin(i*5+t*40)*9)*(1-(u-k));poli(x,[[q[0]-11,q[1]+32],[q[0],q[1]+32-h*2.6],[q[0]+11,q[1]+32]],i%2?"#ff5a1a":"#ffb23d")}
  if(t<.8){const lado=ate[0]>=de[0]?1:-1;for(const d of[-34,34]){x.strokeStyle="#ffd23d";x.lineWidth=7;circ([p[0]+d,p[1]+22],19);x.lineWidth=3;for(let i=0;i<4;i++){const g=t*40+i*1.571;x.beginPath();x.moveTo(p[0]+d,p[1]+22);x.lineTo(p[0]+d+17*Math.cos(g),p[1]+22+17*Math.sin(g));x.stroke()}}
   poli(x,[[p[0]-38,p[1]+20],[p[0]-12,p[1]-8],[p[0]+26,p[1]-4],[p[0]+38,p[1]+20]],"#1c1418");caveira(x,[p[0]-4*lado,p[1]-30],16,"#f4ead2")}
  if(t>.5){x.strokeStyle="#ff8a2a";x.lineWidth=6;circ(B,(t-.5)*300);x.fillStyle="#ffd23d";if(t<.8)estouro(B,30+(t-.5)*120)}},
 /* ÉPICO: o olhar, os pecados voltando e o fogo */
 olharvinganca({x,t,A,B,W,H,larg,alt,linha,circ,estouro}){
  const f=fundoCena(x,W,H,t,"#0c0200",.93),c=[W/2,H*.32],R=Math.min(W*.22,105);x.shadowColor="#ff5a1a";x.shadowBlur=35;
  for(let i=0;i<18;i++){const px=c[0]+(i-8.5)*R*.15,h=R*(1.1+Math.sin(t*30+i*2)*.35)*Math.min(1,t*4);poli(x,[[px-R*.2,c[1]+R*.1],[px+Math.sin(t*22+i)*R*.2,c[1]-R*.5-h],[px+R*.2,c[1]+R*.1]],i%2?"#ff5a1a":"#ffb23d")}
  caveira(x,c,R*(t<.55?1:1+(t-.55)*.5),"#f4ead2");
  const brilho=Math.min(1,Math.max(0,(t-.2)*4));for(const l of[-1,1])halo(x,[c[0]+l*R*.38,c[1]+R*.05],R*.5*brilho,"rgba(255,60,0,.9)");
  if(t>.3&&t<.65){const u=Math.min(1,(t-.3)*4);for(const l of[-1,1]){x.strokeStyle="#ff8a2a";x.lineWidth=12;linha([[c[0]+l*R*.38,c[1]],vai([c[0]+l*R*.38,c[1]],B,u)]);x.strokeStyle="#fff";x.lineWidth=4;linha([[c[0]+l*R*.38,c[1]],vai([c[0]+l*R*.38,c[1]],B,u)])}}
  if(t>.45){x.textAlign="center";for(let i=0;i<9;i++){const v=Math.min(1,Math.max(0,(t-.45-i*.02)/.25)),g=i*.7,p=[B[0]+Math.cos(g)*larg*1.3*(1-v),B[1]+Math.sin(g)*alt*(1-v)];if(v<1){x.globalAlpha=f*.85;bola(x,p,13,"#cfd6ff");bola(x,[p[0]-4,p[1]-3],3,"#10142a");bola(x,[p[0]+4,p[1]-3],3,"#10142a");x.globalAlpha=f}}}
  if(t>.72){const v=(t-.72)/.28;for(let i=0;i<13;i++){const px=B[0]+(i-6)*larg*.1,h=alt*(1+(i%3)*.3)*Math.sin(Math.min(1,v*1.3)*3.14);poli(x,[[px-16,B[1]+alt*.55],[px,B[1]+alt*.55-h],[px+16,B[1]+alt*.55]],i%2?"#ff5a1a":"#ffd23d")}
   x.strokeStyle="#ffd23d";x.lineWidth=14*(1-v)+1;circ(B,v*260);x.fillStyle="#fff";x.globalAlpha=f*(1-v);estouro(B,30+v*130)}
  x.globalAlpha=f},
});
Object.assign(ACERTO,{escudosam:.45,rasante:.4,liberacao:.7,joiastony:.68,abismo:.45,parasita:.45,drenagem:.6,klyntar:.66,chamado:.4,galhos:.5,guaxinim:.72,nossomos:.72,condenacao:.7,motoinferno:.55,olharvinganca:.74});
Object.assign(DUR,{escudosam:1100,rasante:1200,liberacao:2700,joiastony:3200,abismo:1000,parasita:1400,drenagem:900,klyntar:2800,chamado:1400,galhos:1400,guaxinim:1500,nossomos:3000,condenacao:1300,motoinferno:1300,olharvinganca:3000});
Object.assign(IMPACTO,{escudosam:"escudo",rasante:"corte",liberacao:"explosao",joiastony:"explosao",abismo:"corte",parasita:"soco",klyntar:"explosao",galhos:"explosao",guaxinim:"explosao",nossomos:"explosao",condenacao:"fogo",motoinferno:"fogo",olharvinganca:"fogo"});
Object.assign(SAIDA,{escudosam:"vento",rasante:"vento",liberacao:"magia",joiastony:"magia",parasita:"magia",drenagem:"magia",klyntar:"magia",chamado:"magia",nossomos:"magia",condenacao:"fogo",motoinferno:"fogo",olharvinganca:"fogo"});
CENAS.push("liberacao","joiastony","klyntar","nossomos","olharvinganca");
EPICAS.push(LIBERA,JOIAS,"Exército de Klyntar","Nós somos Groot",OLHAR);
MIRA_ARTE.push("escudosam","rasante","abismo","parasita","drenagem","chamado","galhos","guaxinim","condenacao","motoinferno","liberacao","joiastony","klyntar","nossomos","olharvinganca");

/* ===== Espírito da Vingança: moto e olhar refeitos ===== */
/* língua de fogo curva, da base p até a altura h, entortada por dx */
const labareda=(x,p,l,h,dx,cor)=>{x.fillStyle=cor;x.beginPath();x.moveTo(p[0]-l,p[1]);x.bezierCurveTo(p[0]-l*1.2,p[1]-h*.45,p[0]+dx*.2-l*.2,p[1]-h*.55,p[0]+dx,p[1]-h);x.bezierCurveTo(p[0]+dx*.5+l*.3,p[1]-h*.55,p[0]+l*1.3,p[1]-h*.35,p[0]+l,p[1]);x.quadraticCurveTo(p[0],p[1]+l*.9,p[0]-l,p[1]);x.fill()};
const fogo=(x,p,l,h,dx)=>{labareda(x,p,l,h,dx,"rgba(190,20,0,.85)");labareda(x,p,l*.68,h*.74,dx*.7,"rgba(255,120,10,.92)");labareda(x,p,l*.36,h*.46,dx*.4,"#ffe27a")};
/* caveira com mandíbula: r = meia largura, boca = quanto abriu (0 a 1) */
const cranio=(x,c,r,boca,brilho,t)=>{x.save();x.translate(...c);x.scale(r/100,r/100);x.lineJoin="round";
 const g=x.createRadialGradient(-20,-45,10,0,0,150);g.addColorStop(0,"#fffaf0");g.addColorStop(.55,"#e6d3ac");g.addColorStop(1,"#8a5a34");
 const forma=(f,cor,borda=4)=>{x.beginPath();f();x.closePath();x.fillStyle=cor;x.fill();if(borda){x.lineWidth=borda;x.strokeStyle="#2a0c02";x.stroke()}};
 const d=boca*34;
 forma(()=>{x.moveTo(-58,42+d);x.lineTo(-48,92+d);x.quadraticCurveTo(0,122+d,48,92+d);x.lineTo(58,42+d);x.lineTo(34,66+d);x.lineTo(-34,66+d)},g);
 if(boca>.15)halo(x,[0,62+d*.5],40*boca,"rgba(255,110,0,.95)");
 forma(()=>{x.moveTo(-94,-8);x.bezierCurveTo(-112,-132,112,-132,94,-8);x.quadraticCurveTo(92,24,70,30);x.lineTo(62,66);x.quadraticCurveTo(0,82,-62,66);x.lineTo(-70,30);x.quadraticCurveTo(-92,24,-94,-8)},g);
 for(let i=-3;i<=3;i++){forma(()=>x.rect(i*15-6.5,60,13,20-Math.abs(i)*2),"#f7ecd2",2.5);forma(()=>x.rect(i*14-6,74+d,12,17-Math.abs(i)),"#efe0c0",2.5)}
 for(const l of[-1,1]){forma(()=>{x.moveTo(l*12,-14);x.lineTo(l*70,-40);x.quadraticCurveTo(l*78,8,l*48,16);x.quadraticCurveTo(l*16,18,l*12,-14)},"#140300");
  if(brilho>0){halo(x,[l*42,-9],30*brilho+Math.sin(t*50)*3,"rgba(255,60,0,.95)");fogo(x,[l*44,-12],9*brilho,52*brilho,l*24)}}
 forma(()=>{x.moveTo(0,14);x.lineTo(-13,44);x.lineTo(-3,40);x.lineTo(0,48);x.lineTo(3,40);x.lineTo(13,44)},"#1a0500",0);
 x.strokeStyle="#4a1c08";x.lineWidth=3;x.beginPath();x.moveTo(8,-96);x.lineTo(-6,-72);x.lineTo(10,-58);x.lineTo(2,-40);x.moveTo(-6,-72);x.lineTo(-24,-64);x.stroke();
 for(const l of[-1,1]){x.beginPath();x.moveTo(l*88,16);x.quadraticCurveTo(l*52,30,l*44,54);x.stroke()}
 x.restore()};
const roda=(x,p,r,giro,t)=>{x.save();x.translate(...p);
 for(let i=0;i<11;i++){const g=i*.571+giro*.35;fogo(x,[Math.cos(g)*r,Math.sin(g)*r],r*.24,r*(.8+.3*Math.sin(t*60+i*2)),-r*1.1)}
 x.strokeStyle="#140c0c";x.lineWidth=r*.34;x.beginPath();x.arc(0,0,r,0,7);x.stroke();x.strokeStyle="#ffb23d";x.lineWidth=r*.1;x.beginPath();x.arc(0,0,r*.8,0,7);x.stroke();
 x.strokeStyle="#d8d0c8";x.lineWidth=2;for(let i=0;i<8;i++){const g=giro+i*.785;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(g)*r*.76,Math.sin(g)*r*.76);x.stroke()}
 bola(x,[0,0],r*.2,"#e8e2da");x.restore()};
/* moto e piloto desenhados olhando para a direita, centrados em 0,0 */
const motoqueiro=(x,t)=>{const l=(pts,w,cor)=>{x.strokeStyle=cor;x.lineWidth=w;x.lineCap=x.lineJoin="round";x.beginPath();pts.forEach((p,i)=>x[i?"lineTo":"moveTo"](...p));x.stroke()};
 roda(x,[-62,24],30,t*48,t);
 for(const y of[16,28]){l([[-5,y],[-70,y-4]],8,"#6d6a70");l([[-5,y],[-70,y-4]],3,"#e8e4ea");fogo(x,[-78,y+1],6,30,-46)}
 /* perna de trás e quadro */
 l([[-16,-12],[14,4],[16,30]],11,"#0e0a0c");l([[-62,24],[-14,26],[22,22],[34,-16]],7,"#241a1e");
 poli(x,[[-20,4],[24,0],[18,28],[-10,28]],"#55505a");for(let i=0;i<4;i++)l([[-10,9+i*5],[14,7+i*5]],2,"#d8d4dc");
 poli(x,[[-44,-6],[-18,-14],[4,-8],[36,-22],[44,-6],[10,6],[-40,6]],"#1c1216");l([[-36,-1],[2,-3],[36,-17]],3,"#ff5a1a");
 /* garfo longo, guidão e roda da frente */
 l([[70,26],[34,-30]],9,"#8d8992");l([[70,26],[34,-30]],3,"#fff");l([[34,-30],[24,-42],[12,-38]],6,"#c8c4cc");bola(x,[46,-26],8,"#fff2a8");
 roda(x,[70,26],30,t*48,t);
 /* piloto: jaqueta, braço, perna, caveira em chamas */
 poli(x,[[-28,-8],[-8,-56],[12,-52],[4,-10]],"#151014");l([[-24,-14],[-10,-52]],3,"#3b3238");
 for(const p of[[-10,-54],[-2,-55],[6,-54]])poli(x,[[p[0]-4,p[1]],[p[0]-1,p[1]-11],[p[0]+4,p[1]]],"#d8d4dc");
 l([[0,-48],[14,-28],[22,-39]],10,"#1d171b");bola(x,[22,-39],6,"#0e0a0c");l([[-18,-10],[8,-2],[18,26],[28,28]],12,"#171115");
 for(let i=0;i<7;i++)fogo(x,[8-i*4,-66-Math.sin(i*1.9)*6],9,34+Math.sin(t*55+i*3)*10+i*2,-30-i*7);
 cranio(x,[10,-70],17,.35,1,t)};
Object.assign(NOVOS,{
 motoinferno({x,t,A,B,W,H,larg,alt,circ,estouro}){
  fundoCena(x,W,H,t,"#150300",.6);x.shadowBlur=0;
  const dir=B[0]>=A[0]?1:-1,s=Math.max(.75,larg/155),y=B[1]+alt*.12,ini=B[0]-dir*(larg*2.4+60),fim=B[0]+dir*(larg*2+90);
  const u=t<.5?t/.5:1+(t-.5)/.34,px=t<.5?ini+(B[0]-ini)*(u*u*.45+u*.55):B[0]+(fim-B[0])*(u-1),some=Math.min(1,(1-t)*4);
  /* rastro de fogo que fica no chão */
  x.globalAlpha=some;for(let q=ini,i=0;(px-q)*dir>30&&i<80;q+=dir*17,i++){const perto=1-Math.min(1,Math.abs(px-q)/420);fogo(x,[q,y+54*s],9*s,(20+42*perto+Math.sin(t*46+i*2.3)*12)*s,-dir*20*s)}
  x.globalAlpha=1;
  if(u<2){x.save();x.translate(px,y+Math.sin(t*90)*2);x.scale(dir*s,s);x.rotate(t>.3&&t<.52?-.2*Math.sin((t-.3)/.22*3.14):0);motoqueiro(x,t);x.restore()}
  if(t>.48){const v=(t-.48)/.52,k=Math.sin(Math.min(1,v*1.4)*3.14);
   for(let i=-3;i<=3;i++)fogo(x,[B[0]+i*larg*.15,B[1]+alt*.55],larg*.11,alt*(1.25-Math.abs(i)*.2)*k,Math.sin(t*30+i)*18);
   x.strokeStyle="#ffd23d";x.lineWidth=12*(1-v)+1;circ(B,v*230);x.strokeStyle="#ff5a1a";x.lineWidth=7*(1-v)+1;circ(B,v*150);
   if(v<.35){x.globalAlpha=1-v/.35;x.fillStyle="#fff2b8";estouro(B,40+v*260);x.globalAlpha=1}
   for(let i=0;i<34;i++){const g=i*2.4,d=v*(90+i%7*34);bola(x,[B[0]+Math.cos(g)*d,B[1]+Math.sin(g)*d+v*v*90],3.5*(1-v),i%2?"#ffd23d":"#ff5a1a")}}},
 olharvinganca({x,t,A,B,W,H,larg,alt,linha,circ,estouro}){
  const f=fundoCena(x,W,H,t,"#0a0100",.95),R=Math.min(W*.23,118),c=[W/2,H*.34],ent=Math.min(1,t/.2);x.shadowBlur=0;
  const g=x.createRadialGradient(c[0],c[1],10,c[0],c[1],Math.max(W,H)*.7);g.addColorStop(0,"rgba(255,90,0,.55)");g.addColorStop(.45,"rgba(120,10,0,.35)");g.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=g;x.fillRect(0,0,W,H);
  for(let i=0;i<60;i++){const v=(t*1.3+i*.161)%1;bola(x,[(i*89)%W+Math.sin(t*7+i)*18,H*(1.05-v*1.1)],1.5+i%3,i%3?"#ff8a2a":"#ffe27a")}
  /* a caveira surge do fogo, olha e abre a boca */
  const recua=Math.max(0,Math.min(1,(t-.68)*6)),r=R*ent*(1+Math.max(0,Math.min(.22,(t-.3)*1.1)))*(1-recua*.3),cc=[c[0]+(t>.32&&t<.68?Math.sin(t*140)*3:0),c[1]+(1-ent)*90-recua*40];
  for(let i=0;i<13;i++)fogo(x,[cc[0]+(i-6)*r*.16,cc[1]+r*.15-Math.cos((i-6)*.27)*r*.55],r*.19,r*(1.05+.4*Math.sin(t*34+i*1.7))*ent,(i-6)*r*.07+Math.sin(t*20+i)*14);
  cranio(x,cc,r,Math.max(0,Math.min(1,(t-.34)*5))*(1-recua*.6),Math.max(0,Math.min(1,(t-.18)*7)),t);
  if(t>.12&&t<.42){x.globalAlpha=f*Math.min(1,(t-.12)*8,(.42-t)*12);x.fillStyle="#ffd23d";x.strokeStyle="#2a0500";x.lineWidth=6;x.textAlign="center";x.font=`${Math.min(30,W*.07)}px Anton,Impact,sans-serif`;x.strokeText("OLHE NOS MEUS OLHOS",W/2,c[1]+R*1.95);x.fillText("OLHE NOS MEUS OLHOS",W/2,c[1]+R*1.95);x.globalAlpha=f}
  /* o olhar atinge o rival */
  const olhos=[-1,1].map(l=>[cc[0]+l*r*.42,cc[1]-r*.09]);
  if(t>.4&&t<.74){const u=Math.min(1,(t-.4)*6);x.lineCap="round";for(const o of olhos){const p=vai(o,B,u);for(const[cor,w]of[["rgba(200,20,0,.6)",26],["#ff8a2a",13],["#fff2b8",4]]){x.strokeStyle=cor;x.lineWidth=w+Math.sin(t*90)*w*.15;x.beginPath();x.moveTo(...o);x.lineTo(...p);x.stroke()}}
   if(u===1){halo(x,B,44+Math.sin(t*70)*7,"rgba(255,80,0,.9)")}}
  /* as vítimas voltam para cobrar */
  if(t>.46&&t<.8){for(let i=0;i<8;i++){const v=Math.min(1,Math.max(0,(t-.46-i*.018)/.24));if(!v||v===1)continue;const pos=k=>{const ang=i*.785+k*3.6,d=(1-k)*Math.max(larg*1.5,150);return[B[0]+Math.cos(ang)*d,B[1]+Math.sin(ang)*d]},p=pos(v);
    for(let j=4;j>0;j--){x.globalAlpha=f*(.34-j*.06);bola(x,pos(Math.max(0,v-j*.05)),15-j*2,"#bcd0ff")}
    x.globalAlpha=f*.92;bola(x,p,15,"#e4ecff");poli(x,[[p[0]-15,p[1]+2],[p[0]-7,p[1]+30],[p[0],p[1]+17],[p[0]+8,p[1]+28],[p[0]+15,p[1]+2]],"#e4ecff");for(const l of[-1,1])bola(x,[p[0]+l*5.5,p[1]-3],3.5,"#10142a");bola(x,[p[0],p[1]+7],4,"#10142a");x.globalAlpha=f}}
  if(t>.72){const v=(t-.72)/.28,k=Math.sin(Math.min(1,v*1.25)*3.14);
   for(let i=-5;i<=5;i++)fogo(x,[B[0]+i*larg*.11,B[1]+alt*.6],larg*.13,alt*(1.7-Math.abs(i)*.16)*k,Math.sin(t*28+i*2)*22);
   x.strokeStyle="#ffd23d";x.lineWidth=16*(1-v)+1;circ(B,v*300);x.strokeStyle="#ff5a1a";x.lineWidth=10*(1-v)+1;circ(B,v*190);
   if(v<.55){x.globalAlpha=f*(1-v/.55);cranio(x,B,44+v*90,.8,1,t);x.globalAlpha=f}
   if(v<.2){x.globalAlpha=1-v/.2;x.fillStyle="#fff";x.fillRect(0,0,W,H)}}
  x.globalAlpha=f},
});
ACERTO.motoinferno=.5;ACERTO.olharvinganca=.74;DUR.motoinferno=1900;DUR.olharvinganca=3400;
