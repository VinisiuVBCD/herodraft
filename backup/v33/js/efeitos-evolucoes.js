/* ===== EFEITOS DAS EVOLUÇÕES ===== */
Object.assign(NOVOS,{
 evolucao({x,t,A,W,H,larg,alt,circ}){
  const f=fundoCena(x,W,H,t,"#05030f",.8),u=Math.min(1,t/.6);
  x.strokeStyle=x.shadowColor="#ffe9a0";
  for(let i=0;i<28;i++){const g=i*Math.PI/14+t*1.5,r=alt*(.6+(i%3)*.15)*(1.8-u);x.lineWidth=2+i%3;x.beginPath();x.moveTo(A[0]+r*Math.cos(g),A[1]+r*Math.sin(g));x.lineTo(A[0]+r*.55*Math.cos(g),A[1]+r*.55*Math.sin(g));x.stroke()}
  for(let i=0;i<3;i++){x.lineWidth=5;x.beginPath();x.ellipse(A[0],A[1]+alt*.6-((t*1.8+i/3)%1)*alt*1.2,larg*.65,14,0,0,7);x.stroke()}
  if(t>.6){const v=(t-.6)/.4;x.globalAlpha=(1-v)*f;x.fillStyle="#fff";x.fillRect(0,0,W,H);x.globalAlpha=1-v;x.lineWidth=16*(1-v)+2;circ(A,v*Math.max(W,H)*.7)}
  x.globalAlpha=f;x.fillStyle="#fff2b8";for(let i=0;i<40;i++){const v=(t*1.4+i*.173)%1;x.beginPath();x.arc(A[0]+Math.sin(i*2.6)*larg*.8,A[1]+alt*.7-v*alt*1.6,3.5*(1-v),0,7);x.fill()}},
 ferro({x,t,A,B,alt,larg,linha,estouro}){
  const u=Math.min(1,t/.4);x.lineWidth=7;
  for(const i of[-2,-1,1,2]){const meio=[(A[0]+B[0])/2+i*55,(A[1]+B[1])/2-Math.abs(i)*30],fim=[B[0]+i*larg*.12,B[1]+(Math.abs(i)-1.5)*alt*.25];
   const p=[A[0]+(meio[0]-A[0])*u,A[1]+(meio[1]-A[1])*u],q=[meio[0]+(fim[0]-meio[0])*Math.max(0,u*2-1),meio[1]+(fim[1]-meio[1])*Math.max(0,u*2-1)];
   x.strokeStyle="#c0392b";linha(u<.5?[A,p]:[A,meio,q]);x.strokeStyle="#ffc93d";x.lineWidth=3;linha(u<.5?[A,p]:[A,meio,q]);x.lineWidth=7;if(u===1&&t<.8)estouro(fim,18)}},
 impacto2({x,t,A,B,larg,alt,linha,circ,entre}){
  const u=Math.min(1,t/.4);if(u<1){const p=entre(u);x.beginPath();x.arc(...p,11,0,7);x.fill();x.lineWidth=2;linha([entre(Math.max(0,u-.3)),p])}
  else{const v=Math.min(1,(t-.4)*3.5),r=larg*.75*v;x.lineWidth=2.5;for(let i=0;i<12;i++){const g=i*Math.PI/6;linha([B,[B[0]+r*Math.cos(g),B[1]+r*Math.sin(g)]])}
   for(const k of[.35,.65,.95])linha(Array.from({length:13},(_,i)=>[B[0]+r*k*Math.cos(i*Math.PI/6),B[1]+r*k*Math.sin(i*Math.PI/6)]));if(t<.6)circ(B,(t-.4)*500)}},
 nanotec({x,t,A,B,W,H,larg,alt,linha,circ,estouro}){
  const f=fundoCena(x,W,H,t,"#14040a");
  for(let i=0;i<170;i++){const u=Math.min(1,Math.max(0,t*2.1-(i%40)*.018)),g=i*2.4+t*8,r=(1-u)*40+Math.sin(u*Math.PI)*120+(u===1?20+(i%7)*9:0),cx=A[0]+(B[0]-A[0])*u,cy=A[1]+(B[1]-A[1])*u;
   x.fillStyle=i%3?"#ff3b3b":"#ffc93d";x.shadowColor=x.fillStyle;x.fillRect(cx+r*Math.cos(g)*.8,cy+r*Math.sin(g)*.6,6,6)}
  if(t>.5){const v=Math.min(1,(t-.5)*4);x.strokeStyle="#ffc93d";x.lineWidth=8;for(let i=0;i<4;i++){const g=i*Math.PI/2+.7,d=larg*1.4*(1-v*.75);linha([[B[0]+d*Math.cos(g)*1.6,B[1]+d*Math.sin(g)*1.6],[B[0]+d*Math.cos(g)*.3,B[1]+d*Math.sin(g)*.3]])}}
  if(t>.7){const v=(t-.7)/.3;x.globalAlpha=1-v;x.fillStyle="#fff";estouro(B,40+v*220);x.lineWidth=10*(1-v)+1;circ(B,v*300)}},
 sombria({x,t,A,B,larg,alt,entre,estouro}){
  for(let i=0;i<30;i++){const u=Math.min(1,Math.max(0,t*2.2-i*.025)),p=entre(u);x.fillStyle=i%3?"#d1123f":"#2a0614";x.beginPath();x.arc(p[0]+Math.sin(i+t*20)*16,p[1]+Math.cos(i*2+t*16)*16,14-i*.3,0,7);x.fill()}
  if(t>.45){x.fillStyle="#ff4a6a";estouro(B,20+(t-.45)*130)}},
 devorar({x,t,A,B,larg,alt,circ,linha}){
  x.fillStyle="#12020a";x.beginPath();x.arc(...B,Math.sin(Math.min(1,t*1.6)*Math.PI/2)*larg*.3*(1-Math.max(0,t-.6)*2),0,7);x.fill();x.lineWidth=4;circ(B,larg*.34*Math.min(1,t*2)*(1-t*.4));
  for(let i=0;i<36;i++){const v=(t*1.5+i*.071)%1,p=[B[0]+(A[0]-B[0])*v,B[1]+(A[1]-B[1])*v],o=Math.sin(v*Math.PI)*Math.sin(i*4)*80;if(t>.35){x.fillStyle=i%2?"#ffd23d":"#ff5a3d";x.beginPath();x.arc(p[0]+o,p[1],6*(1-v)+2,0,7);x.fill()}
   else{const g=i*.7,d=(1-t/.35)*larg;linha([[B[0]+d*Math.cos(g),B[1]+d*Math.sin(g)],[B[0]+(d+14)*Math.cos(g),B[1]+(d+14)*Math.sin(g)]])}}},
 supernova({x,t,A,B,W,H,larg,circ,estouro}){
  const f=fundoCena(x,W,H,t,"#120006",.82),c=[W/2,H*.38],M=Math.max(W,H);
  if(t<.55){const u=t/.55,r=30+u*u*110;const g=x.createRadialGradient(c[0],c[1],0,c[0],c[1],r);g.addColorStop(0,"#fff");g.addColorStop(.35,"#ffd23d");g.addColorStop(.7,"#d1123f");g.addColorStop(1,"rgba(40,0,20,0)");x.fillStyle=g;x.beginPath();x.arc(...c,r,0,7);x.fill();
   x.strokeStyle="#ff5a1a";x.lineWidth=3;for(let i=0;i<40;i++){const a=i*.157+t*3,d=M*.6*(1-((u*2+i*.13)%1));x.beginPath();x.moveTo(c[0]+d*Math.cos(a),c[1]+d*Math.sin(a));x.lineTo(c[0]+(d+30)*Math.cos(a),c[1]+(d+30)*Math.sin(a));x.stroke()}}
  else{const u=(t-.55)/.45;x.globalAlpha=(1-u)*.85;x.fillStyle="#ff6a1a";x.fillRect(0,0,W,H);x.globalAlpha=1-u;for(let i=0;i<4;i++){x.strokeStyle=["#fff","#ffd23d","#ff5a1a","#d1123f"][i];x.lineWidth=22*(1-u)+2;circ(c,Math.max(0,u*1.4-i*.12)*M)}x.fillStyle="#fff2a8";estouro(B,60+u*200)}
  x.globalAlpha=f},
 gungnir({x,t,A,B,linha,circ,estouro}){
  const u=Math.min(1,t/.35),g=Math.atan2(B[1]-A[1],B[0]-A[0]),p=[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u],q=(d,o)=>[p[0]-d*Math.cos(g)+o*Math.sin(g),p[1]-d*Math.sin(g)-o*Math.cos(g)];
  x.lineWidth=2;for(const o of[-12,12])linha([q(200,o),q(90,o)]);x.strokeStyle="#c8930a";x.lineWidth=8;linha([q(120,0),q(20,0)]);x.fillStyle="#fff2a8";x.beginPath();x.moveTo(...q(-14,0));x.lineTo(...q(30,16));x.lineTo(...q(22,0));x.lineTo(...q(30,-16));x.fill();
  if(u===1){x.strokeStyle="#ffe27a";x.lineWidth=5;circ(B,(t-.35)*260);estouro(B,20+(t-.35)*90)}},
 odin({x,t,A,B,larg,alt,circ,linha,estouro}){
  x.font="24px serif";x.textAlign="center";x.lineWidth=3;circ(A,larg*.55);circ(A,larg*.68);
  for(let i=0;i<8;i++){const g=i*.785+t*3;x.fillText("ᚦᚢᚱᛊᛗᛃᛟᛚ"[i],A[0]+larg*.62*Math.cos(g),A[1]+larg*.62*Math.sin(g)+8)}
  if(t>.35){const u=Math.min(1,(t-.35)*5);x.lineWidth=26*(1-t)+4;linha([A,[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u]]);if(u===1)estouro(B,30+(t-.55)*130)}},
 reinado({x,t,A,B,W,H,larg,alt,linha,circ}){
  const f=fundoCena(x,W,H,t,"#060b22",.8);
  x.fillStyle="#1c2a55";x.shadowBlur=30;x.shadowColor="#3fa9ff";for(let i=0,n=Math.max(14,Math.ceil(W/80));i<n;i++){x.beginPath();x.arc((i+.5)*W/n+Math.sin(t*3+i)*30,30+(i%3)*28,60+i%4*15,0,7);x.fill()}
  x.strokeStyle="#dff1ff";if(t>.15){const n=t<.6?4:12;for(let i=0;i<n;i++){const o=[((i*137+Math.floor(t*14)*91)%W),60],d=t<.6?[o[0]+(Math.random()-.5)*120,H*.8]:[B[0]+(Math.random()-.5)*larg*.5,B[1]+(Math.random()-.5)*alt*.4];x.lineWidth=t<.6?2:4;zig(linha,o,d,9,70)}}
  if(t>.6){const u=(t-.6)/.4;x.lineWidth=40*(1-u)+4;x.strokeStyle="#fff";zig(linha,[B[0],0],B,11,50);x.globalAlpha=(1-u)*.7;x.fillStyle="#bfe4ff";x.fillRect(0,0,W,H);x.globalAlpha=1-u;x.strokeStyle="#ffd23d";x.lineWidth=8;for(let i=0;i<2;i++){x.beginPath();x.ellipse(B[0],B[1]+alt*.4,u*(280+i*150),u*(70+i*40),0,0,7);x.stroke()}}
  x.globalAlpha=f},
 bigorna({x,t,A,B,larg,linha,circ,entre,estouro}){
  const u=Math.min(1,t/.4),p=entre(u);if(u<1){x.lineWidth=6;circ(p,26);circ(p,15);x.beginPath();x.arc(...p,6,0,7);x.fill()}
  const v=Math.min(1,Math.max(0,(t-.22)/.25));if(v&&v<1){const q=entre(v);x.save();x.translate(...q);x.rotate(t*30);x.fillStyle="#aab6c8";x.fillRect(-18,-13,36,26);x.fillStyle="#6b4a2a";x.fillRect(-4,12,8,30);x.restore()}
  if(t>.47){x.lineWidth=5;x.strokeStyle="#fff";estouro(B,20+(t-.47)*170);circ(B,(t-.47)*240)}},
 digno({x,t,A,B,W,H,larg,alt,linha,circ,estouro}){
  if(t<.45){const m=[A[0],A[1]-alt*.55];x.lineWidth=3;zig(linha,[m[0],0],m,8,50);zig(linha,[m[0]+40,0],m,8,50);x.beginPath();x.arc(...m,10+t*30,0,7);x.fill()}
  else{for(let i=0;i<3;i++){x.lineWidth=7-i*2;zig(linha,A,B,12,70)}x.strokeStyle="#fff";x.lineWidth=2;zig(linha,A,B,12,30);estouro(B,30+(t-.45)*70)}},
 avante({x,t,A,B,W,H,larg,alt,linha,circ,estouro}){
  const f=fundoCena(x,W,H,t,"#0a1230",.82),c=[W/2,H*.36];
  x.shadowColor="#ffe9a0";for(let i=0;i<24;i++){const g=i*Math.PI/12+t;x.fillStyle="rgba(255,225,130,.22)";x.beginPath();x.moveTo(...c);x.lineTo(c[0]+W*Math.cos(g),c[1]+W*Math.sin(g));x.lineTo(c[0]+W*Math.cos(g+.1),c[1]+W*Math.sin(g+.1));x.fill()}
  if(t<.55){ /* as luzes dos aliados se juntam no golpe */
   const u=Math.min(1,t/.45);["#ff3b3b","#3d8bff","#37d67a","#b84dff","#ff8c1a","#fff"].forEach((k,i)=>{const de=[i%2?W+40:-40,H*(.15+i*.13)],p=[de[0]+(c[0]-de[0])*u*u,de[1]+(c[1]-de[1])*u*u];x.strokeStyle=x.fillStyle=k;x.lineWidth=9;linha([[de[0]+(c[0]-de[0])*Math.max(0,u*u-.3),de[1]+(c[1]-de[1])*Math.max(0,u*u-.3)],p]);x.beginPath();x.arc(...p,11,0,7);x.fill()});
   x.fillStyle="#fff";x.beginPath();x.arc(...c,u*u*55,0,7);x.fill()}
  else{const v=Math.min(1,(t-.55)/.2),p=[c[0]+(B[0]-c[0])*v*v,c[1]+(B[1]-c[1])*v*v];x.strokeStyle="#fff2b8";x.lineWidth=40*(1-t)+8;linha([c,p]);x.fillStyle="#fff";x.beginPath();x.arc(...p,42,0,7);x.fill();
   if(v===1){const u=(t-.75)/.25;x.globalAlpha=(1-u)*.8;x.fillRect(0,0,W,H);x.globalAlpha=1-u;x.strokeStyle="#ffd23d";x.lineWidth=18*(1-u)+2;circ(B,u*320);circ(B,u*200);estouro(B,60+u*180)}}
  x.globalAlpha=f},
 estalo({x,t,A,B,W,H,larg,alt,linha,circ}){
  const C=["#b84dff","#3d8bff","#ff3b3b","#ffd23d","#37d67a","#ff8c1a"],f=fundoCena(x,W,H,t,"#08010f",.88),c=[W/2,H*.36];
  if(t<.42){const u=t/.42;C.forEach((k,i)=>{const g=i*1.047-1.57+u*u*9,d=130*(1-u*u*u)+6;x.fillStyle=x.shadowColor=k;x.beginPath();x.arc(c[0]+d*Math.cos(g),c[1]+d*Math.sin(g),9+u*9,0,7);x.fill();x.strokeStyle=k;x.lineWidth=2;linha([c,[c[0]+d*Math.cos(g),c[1]+d*Math.sin(g)]])})}
  else if(t<.55){x.globalAlpha=1;x.fillStyle="#fff";x.fillRect(0,0,W,H)}
  else{const u=(t-.55)/.45;x.globalAlpha=(1-u)*.9;x.strokeStyle="#fff";x.lineWidth=10*(1-u)+1;circ(c,u*Math.max(W,H));
   for(let i=0;i<260;i++){const px=B[0]+((i*53)%100/100-.5)*larg*1.3,py=B[1]+((i*37)%100/100-.5)*alt*1.3,v=Math.max(0,u*1.5-(i%10)*.05);x.fillStyle=i%5?"#c9b08a":C[i%6];x.globalAlpha=f*Math.max(0,1-v);x.fillRect(px+v*(60+i%9*25),py-v*(20+i%7*18)+Math.sin(v*9+i)*8,5,5)}}
  x.globalAlpha=f},
});
Object.assign(ACERTO,{evolucao:.6,ferro:.4,impacto2:.42,nanotec:.72,sombria:.45,devorar:.5,supernova:.56,gungnir:.35,odin:.55,reinado:.62,bigorna:.47,digno:.45,avante:.76,estalo:.5});
Object.assign(SAIDA,{evolucao:"magia",ferro:"vento",impacto2:"vento",nanotec:"magia",sombria:"fogo",devorar:"magia",supernova:"fogo",gungnir:"vento",odin:"asgard",reinado:"asgard",bigorna:"vento",avante:"magia",estalo:"magia"});
Object.assign(IMPACTO,{evolucao:"asgard",ferro:"corte",impacto2:"soco",nanotec:"explosao",sombria:"fogo",devorar:"fogo",supernova:"explosao",gungnir:"corte",odin:"explosao",reinado:"eletrico",bigorna:"escudo",digno:"eletrico",avante:"explosao",estalo:"explosao"});
CENAS.push("evolucao","nanotec","supernova","reinado","avante","estalo");
/* ===== ajustes nos ataques das evoluções ===== */
const DUR={digno:2900,bigorna:1600,odin:1500,sombria:1200,devorar:1300,ferro:1000,impacto2:1000,gungnir:1000};
const martelo=(x,p,ang,e=1)=>{x.save();x.translate(...p);x.rotate(ang);x.scale(e,e);x.shadowBlur=14;x.lineWidth=3;x.strokeStyle="#14182e";
 x.fillStyle="#7a5230";x.fillRect(-6,12,12,46);x.strokeRect(-6,12,12,46);x.fillStyle="#c9a227";x.fillRect(-8,52,16,8);
 const g=x.createLinearGradient(0,-22,0,18);g.addColorStop(0,"#f4f8ff");g.addColorStop(.5,"#9aa8bd");g.addColorStop(1,"#5d6b82");x.fillStyle=g;
 x.beginPath();x.moveTo(-34,-14);x.lineTo(-26,-22);x.lineTo(26,-22);x.lineTo(34,-14);x.lineTo(34,10);x.lineTo(26,18);x.lineTo(-26,18);x.lineTo(-34,10);x.closePath();x.fill();x.stroke();
 x.strokeRect(-20,-15,40,26);x.restore()};
const escudo=(x,p,r,rot)=>{x.save();x.translate(...p);x.rotate(rot);x.shadowBlur=10;[[1,"#c8202c"],[.77,"#f4f6ff"],[.55,"#c8202c"],[.34,"#1f4db8"]].forEach(([k,c])=>{x.fillStyle=c;x.beginPath();x.arc(0,0,r*k,0,7);x.fill()});
 x.fillStyle="#fff";x.beginPath();for(let i=0;i<10;i++){const g=i*Math.PI/5-1.57,d=r*(i%2?.12:.3);x[i?"lineTo":"moveTo"](d*Math.cos(g),d*Math.sin(g))}x.fill();x.lineWidth=2.5;x.strokeStyle="#14182e";x.beginPath();x.arc(0,0,r,0,7);x.stroke();x.restore()};
const halo=(x,p,r,cor)=>{const g=x.createRadialGradient(p[0],p[1],0,p[0],p[1],Math.max(1,r));g.addColorStop(0,"#fff");g.addColorStop(.35,cor);g.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=g;x.beginPath();x.arc(p[0],p[1],Math.max(1,r),0,7);x.fill()};
const raioDuplo=(x,linha,a,b,n,amp,w)=>{const pts=Array.from({length:n+1},(_,i)=>[a[0]+(b[0]-a[0])*i/n+(i&&i<n?(Math.random()-.5)*amp:0),a[1]+(b[1]-a[1])*i/n+(i&&i<n?(Math.random()-.5)*amp*.3:0)]);
 x.strokeStyle=x.shadowColor="#3fa9ff";x.lineWidth=w;linha(pts);x.strokeStyle="#fff";x.lineWidth=Math.max(1,w*.35);linha(pts)};
Object.assign(NOVOS,{
 /* carrega o Mjolnir no alto, arremessa e o céu cai no alvo */
 digno({x,t,A,B,W,H,larg,alt,linha,circ,estouro}){
  const f=fundoCena(x,W,H,t,"#050a1e",.86),m=[A[0],Math.max(150,A[1]-alt*.75)],k=Math.min(1,t/.56);
  x.shadowColor="#3fa9ff";x.shadowBlur=30;x.fillStyle="#1b2a58";for(let i=0,n=Math.max(16,Math.ceil(W/70));i<n;i++){x.beginPath();x.arc((i+.5)*W/n+Math.sin(t*5+i)*26,18+(i%3)*24,48+(i%4)*13+k*14,0,7);x.fill()}
  if(t<.58){
   const sobe=Math.min(1,t/.12),p=[m[0]+(Math.random()-.5)*k*9,A[1]+(m[1]-A[1])*sobe+(Math.random()-.5)*k*9];
   halo(x,p,34+k*80+Math.sin(t*60)*8,"rgba(70,170,255,.85)");
   for(let i=0;i<1+Math.floor(k*4);i++)raioDuplo(x,linha,[(p[0]+(i-2)*75+Math.sin(t*30+i*5)*60),0],[p[0],p[1]-20],10,48,3+k*9);
   x.strokeStyle="#9fe0ff";x.lineWidth=3;for(let i=0;i<3;i++){const u=(t*5+i/3)%1;circ(p,(1-u)*130*k+30)}
   for(let i=0;i<Math.floor(k*9);i++){const g=i*.7+t*20,r=44+k*30;raioDuplo(x,linha,p,[p[0]+r*Math.cos(g),p[1]+r*Math.sin(g)],4,18,3)}
   martelo(x,p,0,1+k*.55)}
  else if(t<.72){const u=(t-.58)/.14,v=u*u,p=[m[0]+(B[0]-m[0])*v,m[1]+(B[1]-m[1])*v];
   for(let i=0;i<3;i++)raioDuplo(x,linha,m,p,12,46,10-i*2);halo(x,p,70,"rgba(70,170,255,.85)");martelo(x,p,u*14,1.5)}
  else{const u=(t-.72)/.28;x.globalAlpha=Math.max(0,1-u*2.6)*.9;x.fillStyle="#d8efff";x.fillRect(0,0,W,H);x.globalAlpha=f;
   raioDuplo(x,linha,[B[0],0],B,12,60,46*(1-u)+4);for(const d of[-120,110,-60,70])raioDuplo(x,linha,[B[0]+d,0],[B[0]+d*.15,B[1]],11,55,9*(1-u)+1);
   for(let i=0;i<8;i++){const g=i*.785+u*3,r=larg*(.45+u*.7);raioDuplo(x,linha,B,[B[0]+r*Math.cos(g),B[1]+r*Math.sin(g)],5,30,6*(1-u)+1)}
   x.globalAlpha=f*(1-u);x.strokeStyle="#9fe0ff";x.lineWidth=14*(1-u)+2;circ(B,u*260);circ(B,u*160);x.fillStyle="#fff";estouro(B,50+u*160);martelo(x,B,-.5,1.5)}
  x.globalAlpha=f},
 /* escudo sai na frente, o martelo o alcança no meio e o rebate */
 bigorna({x,t,A,B,larg,linha,circ,estouro}){
  const M=[(A[0]+B[0])/2,(A[1]+B[1])/2-46],vai=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
  if(t<.4){const u=t/.4;escudo(x,vai(A,M,Math.sin(u*1.57)),30,t*40);const v=Math.max(0,(t-.14)/.26);if(v)martelo(x,vai(A,M,v*v),t*28,.9)}
  else if(t<.62){const u=(t-.4)/.22,p=vai(M,B,u*u);x.strokeStyle="#cfe3ff";x.lineWidth=5;for(const o of[-18,0,18])linha([vai(M,B,Math.max(0,u*u-.45)).map((c,i)=>c+(i?o:0)),[p[0],p[1]+o]]);escudo(x,p,34,t*60);martelo(x,vai(M,A,u),-t*24,.8);
   if(u<.5){x.fillStyle="#fff2a8";x.strokeStyle="#ffd23d";x.lineWidth=5;estouro(M,30+u*120);circ(M,u*130)}}
  else{const u=(t-.62)/.38;x.strokeStyle="#fff";x.lineWidth=10*(1-u)+1;circ(B,u*150);x.fillStyle="#fff";estouro(B,34+u*110);escudo(x,[B[0]+u*40,B[1]-Math.sin(u*3.14)*80],34*(1-u*.3),t*40)}},
 /* a Força Odin: círculo de runas e uma torrente dourada */
 odin({x,t,A,B,larg,alt,circ,linha,estouro}){
  const k=Math.min(1,t/.38);x.strokeStyle="#ffd23d";x.fillStyle="#fff2a8";halo(x,A,larg*(.3+k*.5)*(t<.75?1:(1-t)*4),"rgba(255,200,50,.55)");
  x.font="bold 26px serif";x.textAlign="center";x.lineWidth=4;circ(A,larg*.56*k);circ(A,larg*.74*k);x.fillStyle="#fff2a8";for(let i=0;i<10;i++){const g=i*.628+t*4;x.fillText("ᚦᚢᚱᛊᛗᛃᛟᛚᚾᛁ"[i],A[0]+larg*.65*k*Math.cos(g),A[1]+larg*.65*k*Math.sin(g)+9)}
  if(t>.38){const u=Math.min(1,(t-.38)*6),p=[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u],w=46*Math.max(0,1-Math.max(0,t-.7)*3.3)+Math.sin(t*80)*4;
   for(const[c,l]of[["#c8860a",w+10],["#ffd23d",w],["#fff",w*.35]]){x.strokeStyle=c;x.lineWidth=Math.max(1,l);x.beginPath();x.moveTo(...A);x.lineTo(...p);x.stroke()}
   if(u===1){const v=(t-.55)/.45;halo(x,B,60+v*60,"rgba(255,200,50,.7)");x.strokeStyle="#ffd23d";x.lineWidth=6;circ(B,Math.max(0,v*190));x.fillStyle="#fff2a8";for(let i=0;i<8;i++){const g=i*.785+v,r=30+Math.max(0,v)*120;x.fillText("ᛟᚦᚱᛊᛃᛗᚢᛚ"[i],B[0]+r*Math.cos(g),B[1]+r*Math.sin(g))}}}},
 /* línguas de fogo cósmico que engolem o alvo */
 sombria({x,t,A,B,larg,alt,entre,estouro}){
  const chama=(p,l,h,cor)=>{x.fillStyle=cor;x.beginPath();x.moveTo(p[0]-l,p[1]);x.quadraticCurveTo(p[0]-l,p[1]-h*.5,p[0]+Math.sin(t*40+p[0])*l*.6,p[1]-h);x.quadraticCurveTo(p[0]+l,p[1]-h*.45,p[0]+l,p[1]);x.quadraticCurveTo(p[0],p[1]+l,p[0]-l,p[1]);x.fill()};
  x.shadowColor="#ff2a4a";
  if(t<.45){const u=t/.45;for(let i=5;i>=0;i--){const p=entre(Math.max(0,u-i*.07));chama([p[0],p[1]+14],18-i*2,52-i*6,i%2?"#d1123f":"#4a0a22")}chama([entre(u)[0],entre(u)[1]+10],9,28,"#ffb23d")}
  else{const u=(t-.45)/.55,v=Math.sin(Math.min(1,u*1.15)*3.14);for(let i=0;i<7;i++){const px=B[0]+(i-3)*larg*.15,py=B[1]+alt*.45,h=alt*(.55+(i*37%5)/9)*v*(1+Math.sin(t*50+i)*.12);chama([px,py],larg*.13,h,i%2?"#d1123f":"#3a0618");chama([px,py],larg*.06,h*.55,"#ff6a2a")}if(u<.4){x.strokeStyle=x.fillStyle="#ff8a6a";estouro(B,20+u*170)}}},
});
Object.assign(ACERTO,{digno:.72,bigorna:.62,odin:.55,sombria:.45});
Object.assign(IMPACTO,{digno:"explosao",bigorna:"escudo"});
CENAS.push("digno");EPICAS.push("Relâmpago digno");
MIRA_ARTE.push("digno","bigorna","odin","sombria","devorar","ferro","impacto2","gungnir","nanotec");

EPICAS.push("Evolução","Enxame nanotec","Supernova da Fênix","Tempestade do Rei","Avante, Vingadores",ESTALO);
FISICOS.push("Garras de ferro");

const novidade=n=>NOVIDADES.includes(n)?'<span class="novo" title="Novidade" aria-label="novidade">*</span>':"";
const heroiNovo=h=>[h.n,PASSIVAS[h.n]?.[0],...SKILLS[h.n].map(k=>k[0])].some(n=>NOVIDADES.includes(n))?'<span class="novo" title="Novidade" aria-label="novidade">*</span>':"";
