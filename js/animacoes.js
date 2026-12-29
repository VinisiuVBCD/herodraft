/* ===== ANIMAÇÕES EXCLUSIVAS ===== */
const NOVOS={
 /* ===== GOLPES CINEMATOGRÁFICOS: duram mais e tomam a tela inteira (ver CENAS) ===== */
 fenix({x,t,A,B,W,H,larg,alt,circ,estouro}){
  const L=Math.min(W,600),f=Math.min(1,t*6,(1-t)*5),sobe=Math.min(1,t/.35),desce=Math.min(1,Math.max(0,(t-.55)/.2)),q=desce*desce;
  x.shadowBlur=0;x.globalAlpha=f*.75;x.fillStyle="#1d0400";x.fillRect(0,0,W,H);x.globalAlpha=f;
  const cx=(A[0]+(W/2-A[0])*sobe)*(1-q)+B[0]*q,cy=(A[1]+(H*.3-A[1])*sobe)*(1-q)+B[1]*q,s=L/420*(.25+.75*sobe)*(1-.65*q),bate=Math.sin(t*26)*.22*(1-q);
  if(t<.8){x.save();x.translate(cx,cy);x.scale(s,s);x.shadowBlur=24;x.shadowColor="#ff7a1a";
   for(const l of[-1,1]){x.save();x.scale(l,1);x.rotate(-bate);for(let i=10;i>=0;i--){const g=-.75+i*.14,d=205-i*9;x.fillStyle=["#fff2a8","#ffd23d","#ff9a1a","#ff5a1a","#d62d0a"][Math.min(4,i>>1)];x.beginPath();x.moveTo(8,-12+i*3);x.quadraticCurveTo(d*.5*Math.cos(g-.35),d*.5*Math.sin(g-.35),d*Math.cos(g),d*Math.sin(g));x.quadraticCurveTo(d*.55*Math.cos(g+.2),d*.55*Math.sin(g+.2),6,8+i*3);x.fill()}x.restore()}
   for(let i=-2;i<=2;i++){x.strokeStyle=i%2?"#ffd23d":"#ff5a1a";x.lineWidth=12-Math.abs(i)*3;x.beginPath();x.moveTo(i*5,30);x.bezierCurveTo(i*26+Math.sin(t*18+i)*24,90,i*8-Math.sin(t*14+i)*30,140,i*34,190-Math.abs(i)*16);x.stroke()}
   x.fillStyle="#fff2a8";x.beginPath();x.ellipse(0,8,20,38,0,0,7);x.fill();x.beginPath();x.arc(0,-40,15,0,7);x.fill();x.fillStyle="#ff9a1a";x.beginPath();x.moveTo(-6,-36);x.lineTo(0,-18);x.lineTo(6,-36);x.fill();
   for(const i of[-1,0,1]){x.beginPath();x.moveTo(i*7-4,-50);x.lineTo(i*18,-80+Math.abs(i)*8);x.lineTo(i*7+4,-50);x.fill()}x.restore()}
  x.shadowBlur=10;for(let i=0;i<70;i++){const v=(t*1.6+i*.137)%1;x.fillStyle=i%3?"#ff7a1a":"#ffd23d";x.beginPath();x.arc((i*97)%W+Math.sin(v*9+i)*18,H-v*H,4*(1-v)+1,0,7);x.fill()}
  if(t>.72){const u=(t-.72)/.28;x.globalAlpha=(1-u)*.7;x.fillStyle="#ff9a1a";x.fillRect(0,0,W,H);x.globalAlpha=1-u;x.strokeStyle="#ffd23d";x.lineWidth=14*(1-u)+2;circ(B,u*L*.7);circ(B,u*L*.45);x.fillStyle="#fff2a8";estouro(B,60+u*150)}},
 joia({x,t,A,B,H,W,larg,alt,linha,circ}){
  const C=["#b84dff","#3d8bff","#ff3b3b","#ffd23d","#37d67a","#ff8c1a"],L=Math.min(W,600),f=Math.min(1,t*6,(1-t)*5),c=[A[0],A[1]-10];
  x.shadowBlur=0;x.globalAlpha=f*.7;x.fillStyle="#14021f";x.fillRect(0,0,W,H);x.globalAlpha=f;x.shadowBlur=18;
  if(t<.34){const u=t/.34;C.forEach((k,i)=>{const g=i*1.047+u*7,d=L*.42*(1-u*u)+8;x.fillStyle=x.shadowColor=k;x.save();x.translate(c[0]+d*Math.cos(g),c[1]+d*Math.sin(g));x.rotate(.785);x.fillRect(-11,-11,22,22);x.restore();x.strokeStyle=k;x.lineWidth=2;linha([c,[c[0]+d*Math.cos(g),c[1]+d*Math.sin(g)]])})}
  else{const u=(t-.34)/.66,chao=B[1]+alt*.5,abre=Math.min(1,u*3);
   x.fillStyle="#b84dff";x.shadowColor="#c04dff";x.globalAlpha=f*(1-u)*.85;const w=larg*(.95-u*.5);x.fillRect(B[0]-w/2,0,w,chao);x.fillStyle="#f6dcff";x.fillRect(B[0]-w*.18,0,w*.36,chao);x.globalAlpha=f;
   x.strokeStyle="#e9b3ff";for(const l of[-1,1])for(let k=0;k<3;k++){const pts=Array.from({length:9},(_,i)=>[B[0]+l*i/8*L*(.55-k*.1)*abre,chao+k*26*i/8+(i%2?11:-9)*(i?1:0)]);x.lineWidth=7-k*2;linha(pts)}
   for(let i=0;i<130;i++){const v=Math.min(1,Math.max(0,u*1.5-(i%13)*.035));if(v){x.fillStyle=i%5?"#caa27a":C[i%6];x.shadowBlur=0;const tam=7*(1-v)+1;x.fillRect(B[0]-larg/2+(i*37)%larg+v*v*(60+i%90),B[1]-alt/2+(i*53)%alt-v*v*(40+i%70),tam,tam)}}
   if(u<.45){x.lineWidth=6;C.forEach((k,i)=>{x.strokeStyle=k;circ(B,u*L*.9-i*14)})}
   if(u<.16){x.globalAlpha=1-u/.16;x.fillStyle="#fff";x.fillRect(0,0,W,H)}}},
 colapso({x,t,A,B,W,H,linha,circ,estouro}){
  const C=["#ff3df0","#35d6ff","#8a5cff","#ffd23d","#5cff7a","#ff5247","#2a0b4d"],f=Math.min(1,t*6,(1-t)*5),N=6,M=8;
  x.shadowBlur=0;x.globalAlpha=f*.85;x.fillStyle="#07010f";x.fillRect(0,0,W,H);
  const p=(i,j)=>[W*i/N+(i%N?Math.sin(i*7+j*13)*W/N*.35:0),H*j/M+(j%M?Math.cos(i*11+j*5)*H/M*.35:0)];
  const suga=Math.min(1,Math.max(0,(t-.48)/.28));
  for(let i=0;i<N;i++)for(let j=0;j<M;j++)for(let k=0;k<2;k++){
   const v=k?[p(i+1,j),p(i+1,j+1),p(i,j+1)]:[p(i,j),p(i+1,j),p(i,j+1)],m=[(v[0][0]+v[1][0]+v[2][0])/3,(v[0][1]+v[1][1]+v[2][1])/3],n=i*5+j*3+k;
   const nasce=Math.min(1,Math.max(0,t*3.4-Math.hypot(m[0]-B[0],m[1]-B[1])/Math.max(W,H)));
   if(!nasce||suga===1)continue;
   const q=suga*suga,cx=m[0]+(B[0]-m[0])*q,cy=m[1]+(B[1]-m[1])*q;
   x.save();x.translate(cx,cy);x.rotate(q*(n%2?5:-5));x.scale(1-q,1-q);x.beginPath();v.forEach((a,e)=>x[e?"lineTo":"moveTo"](a[0]-m[0],a[1]-m[1]));x.closePath();
   x.globalAlpha=f*nasce*.62;x.fillStyle=C[n%7];x.fill();x.globalAlpha=f*nasce;x.strokeStyle="#fff";x.lineWidth=2;x.stroke();
   x.fillStyle="#fff";for(let s=0;s<3;s++)x.fillRect((s*29+n*7)%40-20,(s*17+n*11)%40-20,3,3);x.restore()}
  x.globalAlpha=f;x.shadowBlur=26;x.shadowColor="#ff3df0";
  if(t>.48&&t<.76){x.fillStyle="#fff";x.beginPath();x.arc(...B,20+suga*60,0,7);x.fill()}
  if(t>=.76){const u=(t-.76)/.24;x.globalAlpha=(1-u)*.8;x.fillStyle="#fff";x.fillRect(0,0,W,H);x.globalAlpha=1-u;x.lineWidth=16*(1-u)+2;["#ff3df0","#35d6ff","#ffd23d"].forEach((c,i)=>{x.strokeStyle=c;circ(B,u*(420-i*90))});estouro(B,80+u*200)}},
 espelho({x,t,B,W,H,linha,circ,estouro}){
  const f=Math.min(1,t*6,(1-t)*5),fecha=Math.min(1,Math.max(0,(t-.7)/.3)),abre=Math.min(1,t/.3),R=Math.hypot(W,H)/2,c=[W/2+(B[0]-W/2)*fecha,H/2+(B[1]-H/2)*fecha];
  x.shadowBlur=0;x.globalAlpha=f*.8;x.fillStyle="#120a2e";x.fillRect(0,0,W,H);
  for(let i=0;i<12;i++){x.save();x.translate(...c);x.rotate(i*Math.PI/6+t*.9);if(i%2)x.scale(1,-1);
   x.beginPath();x.moveTo(0,0);x.lineTo(R,0);x.lineTo(R*Math.cos(Math.PI/6),R*Math.sin(Math.PI/6));x.closePath();x.clip();x.scale(abre*(1-fecha*.85),abre*(1-fecha*.85));
   for(let k=0;k<7;k++){const d=R*(1-((k/7+t*.45)%1)),h=d*.22+10;x.globalAlpha=f*.7;x.fillStyle=["#6f5bd6","#b9a7ff","#35d6ff","#ffae34"][k%4];x.fillRect(d,0,d*.09+6,h);x.fillStyle="#fff";for(let j=1;j<4;j++)x.fillRect(d+3,h*j/4,d*.04+2,3);
    x.strokeStyle="#e8f6ff";x.lineWidth=2;x.globalAlpha=f*.5;linha([[d,h],[d+d*.18,h+d*.12],[d,h+d*.24]])}
   x.globalAlpha=f;x.strokeStyle="#fff";x.lineWidth=3;linha([[0,0],[R,0]]);x.restore()}
  x.globalAlpha=f;x.shadowBlur=20;x.shadowColor="#b9a7ff";x.strokeStyle="#ffae34";x.lineWidth=5;circ(c,(40+Math.sin(t*20)*8)*(1+abre));
  if(t>.82){const u=(t-.82)/.18;x.strokeStyle="#fff";x.lineWidth=3;for(let i=0;i<14;i++){const g=i*.449,d=40+u*260;linha([B,[B[0]+d*.5*Math.cos(g+.12),B[1]+d*.5*Math.sin(g+.12)],[B[0]+d*Math.cos(g),B[1]+d*Math.sin(g)]])}estouro(B,70)}},
 cosmico({x,t,A,B,W,H,linha,circ,entre,estouro}){
  const L=Math.min(W,600),f=Math.min(1,t*6,(1-t)*5),sobe=Math.min(1,t/.4),cx=W/2,cy=H*.24+(1-sobe)*120,r=L*.3;
  x.shadowBlur=0;x.globalAlpha=f*.88;x.fillStyle="#030314";x.fillRect(0,0,W,H);x.globalAlpha=f;x.fillStyle="#e8f2ff";
  for(let i=0;i<120;i++){const px=(i*131+t*(i%5)*90)%W,py=(i*79)%H;x.fillRect(px,py,i%9?2:4,i%9?2:4)}
  /* um mundo devorador surge no alto */
  x.save();x.translate(cx,cy);x.shadowBlur=50;x.shadowColor="#8a5cff";x.fillStyle="#2a1452";x.beginPath();x.arc(0,0,r*sobe,0,7);x.fill();x.shadowBlur=0;x.fillStyle="#05010d";x.beginPath();x.arc(0,0,r*sobe*.55,0,7);x.fill();
  x.rotate(-.25);for(let i=0;i<4;i++){x.strokeStyle=["#ff3df0","#8a5cff","#35d6ff","#cfe8ff"][i];x.lineWidth=5-i;x.beginPath();x.ellipse(0,0,r*(1.25+i*.16)*sobe,r*(.3+i*.05)*sobe,0,t*6+i,t*6+i+5.2);x.stroke()}x.restore();
  if(t>.3&&t<.68){x.strokeStyle="#cfe8ff";x.lineWidth=3;x.shadowBlur=14;x.shadowColor="#cfe8ff";for(let i=0;i<6;i++){const v=(t*3+i/6)%1,g=i*1.047;linha([[cx+(A[0]-cx)*v+Math.cos(g)*(1-v)*r,cy+(A[1]-cy)*v+Math.sin(g)*(1-v)*r],A])}}
  if(t>.5&&t<.8){const u=Math.min(1,(t-.5)/.22),p=entre(u),g=Math.atan2(B[1]-A[1],B[0]-A[0]);x.shadowBlur=30;x.shadowColor="#fff";
   x.strokeStyle="#cfe8ff";for(const[d,w]of[[0,22],[-24,7],[24,7]]){x.lineWidth=w;linha([[A[0]-Math.sin(g)*d,A[1]+Math.cos(g)*d],[p[0]-Math.sin(g)*d,p[1]+Math.cos(g)*d]])}
   x.save();x.translate(...p);x.rotate(g);x.fillStyle="#fff";x.beginPath();x.ellipse(0,0,64,17,0,0,7);x.fill();x.restore()}
  if(t>.68){const u=(t-.68)/.32;x.shadowBlur=30;x.shadowColor="#cfe8ff";x.globalAlpha=(1-u)*.75;x.fillStyle="#cfe8ff";x.fillRect(0,0,W,H);x.globalAlpha=1-u;x.fillStyle="#fff";x.strokeStyle="#cfe8ff";x.lineWidth=18*(1-u)+2;circ(B,u*L*.8);estouro(B,80+u*190)}},
 esmagar({x,t,B,W,H,alt,linha,circ}){
  const L=Math.min(W,600),f=Math.min(1,t*6,(1-t)*5),chao=B[1]+alt*.45,cai=Math.min(1,Math.max(0,(t-.12)/.22)),u=Math.max(0,(t-.34)/.66);
  x.shadowBlur=0;x.globalAlpha=f*.55;x.fillStyle="#08200a";x.fillRect(0,0,W,H);x.globalAlpha=f;
  if(t<.34){x.fillStyle="#000";x.globalAlpha=f*.45;x.beginPath();x.ellipse(B[0],chao,40+t*300,10+t*60,0,0,7);x.fill();x.globalAlpha=f}
  const y=-L*.4+(chao-L*.13+L*.4)*cai*cai-u*u*60,s=L/600;
  for(const l of[-1,1]){x.save();x.translate(B[0]+l*L*.17,y);x.scale(l*s,s);x.shadowBlur=26;x.shadowColor="#6fdc5c";
   x.fillStyle="#2f8f2a";x.beginPath();x.roundRect(-58,-470,116,420,40);x.fill();x.fillStyle="#48b83c";x.beginPath();x.roundRect(-84,-90,168,150,46);x.fill();x.shadowBlur=0;
   x.fillStyle="#6fdc5c";for(let i=0;i<4;i++){x.beginPath();x.roundRect(-78+i*40,18,36,66,17);x.fill()}x.fillStyle="#48b83c";x.beginPath();x.roundRect(-108,-52,44,88,20);x.fill();
   x.strokeStyle="#22661f";x.lineWidth=5;for(let i=1;i<4;i++)linha([[-80+i*40,22],[-80+i*40,76]]);linha([[-30,-200],[-10,-130],[-28,-95]]);x.restore()}
  if(u){const a=Math.min(1,u*3);
   x.strokeStyle="#c8ff9a";x.shadowBlur=18;x.shadowColor="#6fdc5c";for(let k=0;k<7;k++){const g=k*.52+.02,pts=Array.from({length:8},(_,i)=>{const d=i/7*L*.75*a;return[B[0]+Math.cos(g)*d+(i%2?14:-10)*(i?1:0),chao+Math.sin(g)*d*.55+(i%2?-7:9)*(i?1:0)]});x.lineWidth=8;linha(pts)}
   x.shadowBlur=0;for(let i=0;i<26;i++){const l=i%2?1:-1,d=u*(90+i*13),tam=10+i%5*6;x.fillStyle=i%3?"#8a7a62":"#5c5040";x.save();x.translate(B[0]+l*d,chao-Math.sin(Math.min(1,u*1.3)*Math.PI)*(60+(i*41)%220));x.rotate(u*9*l+i);x.fillRect(-tam/2,-tam/2,tam,tam*.8);x.restore()}
   x.strokeStyle="#eaffd6";for(let i=0;i<3;i++){const v=Math.max(0,u*1.6-i*.2);if(v&&v<1){x.lineWidth=14*(1-v);x.beginPath();x.ellipse(B[0],chao,v*L*.8,v*L*.28,0,0,7);x.stroke()}}
   if(u<.2){x.globalAlpha=(1-u/.2)*.8;x.fillStyle="#d8ffc4";x.fillRect(0,0,W,H)}}},
 punhalada({x,t,A,B,entre,linha,estouro}){
  const u=Math.min(1,t*3),p=entre(u),g=Math.atan2(B[1]-A[1],B[0]-A[0]);x.save();x.translate(...p);x.rotate(g);x.beginPath();x.moveTo(34,0);x.lineTo(-8,-9);x.lineTo(-8,9);x.fill();x.fillRect(-14,-15,6,30);x.fillRect(-32,-4,18,8);x.restore();
  if(u===1){x.lineWidth=8*(1-t)+1;linha([[B[0]-30,B[1]-45],[B[0]+25,B[1]+50]]);estouro(B,(t-.3)*60)}},
 duplicata({x,t,A,B,larg,alt,entre,circ}){
  const u=Math.min(1,t*1.8);for(let i=-1;i<2;i++){const p=entre(u);p[0]+=i*larg*.45*Math.sin(u*Math.PI/2);x.globalAlpha=(i?.55:1)*(1-t*.6);x.lineWidth=4;x.beginPath();x.arc(p[0],p[1]-alt*.18,18,0,7);x.stroke();x.beginPath();x.moveTo(p[0]-30,p[1]+45);x.quadraticCurveTo(p[0],p[1]-25,p[0]+30,p[1]+45);x.stroke();
   x.beginPath();x.moveTo(p[0]-10,p[1]-alt*.18-16);x.quadraticCurveTo(p[0]-34,p[1]-alt*.18-28,p[0]-24,p[1]-alt*.18-52);x.moveTo(p[0]+10,p[1]-alt*.18-16);x.quadraticCurveTo(p[0]+34,p[1]-alt*.18-28,p[0]+24,p[1]-alt*.18-52);x.stroke()}},
 asgard({x,t,W,H,linha}){
  const s=Math.min(1,t*1.8),chao=H*.72,L=Math.min(W,480);x.globalAlpha=(t>.75?(1-t)*4:1)*.3;x.fillStyle="#f2b705";x.fillRect(0,0,W,H);x.globalAlpha=t>.75?(1-t)*4:1;
  for(let i=0;i<9;i++){const d=Math.abs(i-4),alt=(H*.42-d*H*.065)*s,px=W/2+(i-4)*L*.095;x.fillStyle=d%2?"#c8930a":"#ffd86b";x.fillRect(px-L*.035,chao-alt,L*.07,alt);x.beginPath();x.moveTo(px-L*.045,chao-alt);x.lineTo(px,chao-alt-46*s);x.lineTo(px+L*.045,chao-alt);x.fill()}
  ["#ff4d4d","#ffd23d","#5cff7a","#35d6ff","#8a5cff"].forEach((c,i)=>{x.strokeStyle=c;x.lineWidth=7;x.beginPath();x.ellipse(W/2,chao+i*9,L*.55*s,(H*.14)*s,0,Math.PI*.05,Math.PI*.95);x.stroke()})},
 gastas({x,t,B,larg,alt,linha}){
  for(let i=0;i<2;i++){const u=Math.min(1,Math.max(0,(t-i*.3)*3.2));if(u){x.lineWidth=5;for(const d of[-20,0,20]){const pts=Array.from({length:7},(_,j)=>[B[0]+(i?1:-1)*larg*(.45-.9*u*j/6)+(j%2?5:-5),B[1]+d+alt*(-.3+.6*u*j/6)]);linha(pts)}}}
  x.fillStyle="#b5301c";for(let i=0;i<9;i++){if(t>.5){x.beginPath();x.arc(B[0]+Math.cos(i*2.3)*(t-.4)*130,B[1]+Math.sin(i*1.9)*(t-.4)*90+(t-.5)*90,5*(1-t)+1,0,7);x.fill()}}},
 rosnado({x,t,A,B,entre,linha}){
  const g=Math.atan2(B[1]-A[1],B[0]-A[0]);for(let i=0;i<5;i++){const u=t*1.9-i*.2;if(u>0&&u<1){const p=entre(u),r=20+u*60;x.lineWidth=6;linha(Array.from({length:11},(_,j)=>{const a=g-1+j*.2,q=r+(j%2?13:-5);return[p[0]+Math.cos(a)*q,p[1]+Math.sin(a)*q]}))}}},
 sobrevivente({x,t,A,B,W,H,larg,alt,linha,entre,estouro}){
  x.globalAlpha=Math.max(0,.35-t*.3);x.fillStyle="#7a0f08";x.fillRect(0,0,W,H);x.globalAlpha=1;
  if(t<.3){const p=entre(t/.3);x.fillStyle="#ff3d2e";x.beginPath();x.arc(...p,26,0,7);x.fill()}
  else for(let i=0;i<6;i++){const u=Math.min(1,Math.max(0,(t-.3-i*.07)*5));if(u){const g=i*1.05+.4,r=larg*.75;x.lineWidth=11*(1-t)+3;linha([[B[0]-Math.cos(g)*r,B[1]-Math.sin(g)*r],[B[0]-Math.cos(g)*r+2*Math.cos(g)*r*u,B[1]-Math.sin(g)*r+2*Math.sin(g)*r*u]])}}
  if(t>.7)estouro(B,(t-.55)*230)},
 pancada({x,t,A,B,entre,circ,estouro}){
  const u=t<.35?t/.35:Math.max(.55,1-(t-.35)*1.5),p=entre(u);const disco=r=>{x.beginPath();x.arc(...p,r,0,7);x.fill()};x.fillStyle="#b3122e";disco(34);x.fillStyle="#f4f6ff";disco(24);x.fillStyle="#12327a";disco(14);
  if(t>.3&&t<.8){x.lineWidth=5;circ(B,(t-.3)*180);estouro(B,30+(t-.3)*50)}},
 formacao({x,t,A,larg,alt,linha}){
  const s=Math.min(1,t*3);x.lineWidth=4;for(let i=-1;i<2;i++){const px=A[0]+i*larg*.34,py=A[1]+Math.abs(i)*20+(1-s)*90,w=larg*.17*s,h=alt*.22*s;linha([[px-w,py-h],[px+w,py-h],[px+w,py],[px,py+h],[px-w,py],[px-w,py-h]]);x.globalAlpha=.3;x.fill();x.globalAlpha=1;linha([[px,py-h],[px,py+h]]);linha([[px-w,py-h*.3],[px+w,py-h*.3]])}},
 rainha({x,t,A,B,W,linha,entre,estouro,circ}){
  const u=t<.5?t*2:Math.max(0,1-(t-.55)*2.2),p=entre(u);p[1]-=Math.sin(u*Math.PI)*(t<.5?90:-90);
  x.save();x.translate(...p);x.rotate(t*34);for(const[r,c]of[[30,"#b3122e"],[21,"#f4f6ff"],[12,"#12327a"]]){x.fillStyle=c;x.beginPath();x.arc(0,0,r,0,7);x.fill()}x.fillStyle="#fff";x.fillRect(-3,-12,6,24);x.restore();
  if(t>.42&&t<.8){x.lineWidth=6;for(let i=0;i<8;i++){const g=i*.785,d=(t-.4)*190;linha([[B[0],B[1]],[B[0]+Math.cos(g)*d,B[1]+Math.sin(g)*d]])}estouro(B,48)}},
 abissal({x,t,A,B,larg,alt,linha,circ}){
  const u=Math.min(1,t*2.2),de=[B[0],B[1]+alt*.55];x.fillStyle="#12042a";x.beginPath();x.ellipse(de[0],de[1],larg*.5*Math.min(1,t*5),16,0,0,7);x.fill();x.lineWidth=3;circ(de,larg*.3*u);
  for(const l of[-1,1]){const pts=Array.from({length:18},(_,i)=>{const v=i/17*u;return[de[0]+l*Math.sin(v*3.6)*larg*.55+Math.sin(v*14+t*16)*7,de[1]-v*alt*.85]});for(let i=1;i<pts.length;i++){x.lineWidth=17*(1-i/18)+2;linha([pts[i-1],pts[i]])}}},
 runa({x,t,A,B,entre,circ,linha}){
  x.lineWidth=4;const r=55*Math.min(1,t*3);circ(B,r);circ(B,r*.7);for(let i=0;i<3;i++){const g=t*7+i*2.09;linha([[B[0]+Math.cos(g)*r,B[1]+Math.sin(g)*r],[B[0]+Math.cos(g+2.09)*r,B[1]+Math.sin(g+2.09)*r]])}
  if(t>.35)for(let i=0;i<14;i++){const u=(t-.35-i*.025)*2.4;if(u>0&&u<1){const p=entre(1-u);x.beginPath();x.arc(p[0]+Math.sin(i*3+u*6)*30*(1-u),p[1]+Math.cos(i*5+u*5)*30*(1-u),6,0,7);x.fill()}}},
 pulo({x,t,A,B,alt,entre,circ,estouro}){
  const v=Math.min(1,t*1.6)*3,n=Math.min(2,v|0),r=v-n,p=entre((n+Math.min(1,r))/3);p[1]-=Math.sin(Math.min(1,r)*Math.PI)*80;
  x.beginPath();x.ellipse(p[0],p[1],22,15,0,0,7);x.fill();for(const l of[-1,1]){x.beginPath();x.arc(p[0]+l*11,p[1]-15,8,0,7);x.fill()}x.fillStyle="#12142a";for(const l of[-1,1]){x.beginPath();x.arc(p[0]+l*11,p[1]-15,3,0,7);x.fill()}
  if(t>.62){x.lineWidth=4;circ(B,(t-.62)*150);estouro(B,30)}},
 martelinho({x,t,A,B,entre,linha,estouro}){
  const u=t<.5?t*2:Math.max(0,1-(t-.55)*2.2),p=entre(u);x.save();x.translate(...p);x.rotate(t*40);x.fillStyle="#7a5230";x.fillRect(-3,0,6,22);x.fillStyle="#cfd8e6";x.fillRect(-13,-11,26,15);x.restore();
  x.lineWidth=2;linha([entre(Math.max(0,u-.25)),p]);if(t>.45&&t<.75)estouro(B,28)},
 nuvem({x,t,B,alt,linha,estouro}){
  const cy=B[1]-alt*.55,s=Math.min(1,t*4);x.fillStyle="#8f98b8";for(const[dx,r]of[[-34,18],[-10,26],[18,22],[38,15]]){x.beginPath();x.arc(B[0]+dx,cy,r*s,0,7);x.fill()}
  if(t>.3&&Math.sin(t*38)>-.2){x.lineWidth=4;linha([[B[0]-8,cy+20],[B[0]+12,cy+55],[B[0]-6,cy+62],[B[0]+6,B[1]+10]]);estouro([B[0]+6,B[1]+10],24)}},
 furia({x,t,B,larg,alt,linha,estouro}){
  for(let i=0;i<6;i++){const u=(t-i*.1)/.22;if(u>0&&u<1){const l=i%2?1:-1,y=B[1]+(i%3-1)*alt*.22;x.lineWidth=7;for(const d of[-13,0,13])linha([[B[0]-l*larg*.5,y+d-30],[B[0]-l*larg*.5+l*larg*u,y+d-30+60*u]]);estouro([B[0],y],18)}}},
 penas({x,t,A,B,entre,estouro}){
  for(let i=0;i<7;i++){const u=Math.min(1,Math.max(0,t*2.3-i*.14));if(u>0&&u<1){const p=entre(u),o=Math.sin(u*Math.PI)*(i-3)*34;x.save();x.translate(p[0],p[1]+o);x.rotate(u*11+i);x.beginPath();x.moveTo(-22,0);x.quadraticCurveTo(0,-13,22,0);x.quadraticCurveTo(0,-3,-22,0);x.fill();x.restore()}else if(u===1&&t<.9)estouro([B[0],B[1]+(i-3)*13],13)}},
 mergulho({x,t,A,B,larg,alt,linha,circ,estouro}){
  const de=[A[0],Math.max(10,A[1]-alt)],u=Math.min(1,t*2),v=u*u,p=[de[0]+(B[0]-de[0])*u,de[1]+(B[1]-de[1])*v];
  if(u<1){x.lineWidth=6;for(const d of[-16,0,16])linha([[p[0]+d,p[1]],[p[0]+d-(B[0]-de[0])*.18,p[1]-70]]);x.beginPath();x.moveTo(p[0],p[1]+24);x.lineTo(p[0]-30,p[1]-14);x.lineTo(p[0],p[1]-2);x.lineTo(p[0]+30,p[1]-14);x.fill()}
  else{x.lineWidth=5;x.beginPath();x.ellipse(B[0],B[1]+alt*.3,(t-.5)*240,(t-.5)*70,0,0,7);x.stroke();estouro(B,(t-.4)*110)}},
 sonico({x,t,A,B,entre,estouro,circ}){
  const u=Math.min(1,t*2.4),g=Math.atan2(B[1]-A[1],B[0]-A[0]);
  for(let i=0;i<4;i++){const v=u-i*.17;if(v>0){x.lineWidth=7-i;x.beginPath();x.arc(...entre(v),22+i*13,g+Math.PI-1,g+Math.PI+1);x.stroke()}}
  if(u===1){estouro(B,26+(t-.4)*90);x.lineWidth=3;circ(B,(t-.4)*190)}},
 ciclone({x,t,B,larg,alt}){
  for(let i=0;i<11;i++){const h=i/10,w=(1-h*.6)*larg*.55*Math.min(1,t*3),g=t*24+i;x.lineWidth=5;x.beginPath();x.ellipse(B[0]+Math.sin(t*14+i*.6)*8,B[1]+alt*.42-h*alt*.85,w,w*.24,0,g,g+4.4);x.stroke()}
  for(let i=0;i<8;i++){const g=t*18+i*.8;x.beginPath();x.arc(B[0]+Math.cos(g)*larg*.55,B[1]+alt*.4-((t+i*.12)%1)*alt*.8,4,0,7);x.fill()}},
 faisca({x,t,A,B,entre,linha,estouro}){
  for(let i=0;i<3;i++){const u=Math.min(1,Math.max(0,t*2.2-i*.2));if(u>0&&u<1){const p=entre(u);p[1]+=Math.sin(u*14+i*2)*28;x.beginPath();x.arc(...p,7,0,7);x.fill();x.lineWidth=2;for(let n=0;n<5;n++){const g=n*1.26+t*40;linha([p,[p[0]+Math.cos(g)*15,p[1]+Math.sin(g)*15],[p[0]+Math.cos(g+.3)*24,p[1]+Math.sin(g+.3)*24]])}}else if(u===1&&t<.9)estouro([B[0]+(i-1)*22,B[1]+(i-1)*12],17)}},
 chifrada({x,t,B,larg,alt,linha,estouro}){
  const u=Math.min(1,t*2.6),base=[B[0]-larg*.3,B[1]+alt*.45];
  x.beginPath();x.moveTo(base[0]-18,base[1]);x.quadraticCurveTo(B[0]-larg*.3,B[1],B[0]-larg*.3+larg*.65*u,B[1]+alt*.45-alt*.85*u);x.quadraticCurveTo(B[0],B[1]+alt*.1,base[0]+20,base[1]);x.fill();
  if(t>.4){estouro([B[0]+larg*.15,B[1]-alt*.15],(t-.3)*85);x.lineWidth=4;for(let i=-1;i<2;i++)linha([[B[0]+i*30,B[1]-alt*.3],[B[0]+i*44,B[1]-alt*.3-(t-.4)*80]])}},
 punhoareia({x,t,A,B,entre,estouro}){
  const u=Math.min(1,t*2),p=entre(u*u),g=Math.atan2(B[1]-A[1],B[0]-A[0]);
  for(let i=0;i<22;i++){const v=Math.max(0,u*u-i*.035),q=entre(v);x.beginPath();x.arc(q[0]+Math.sin(i*5)*9,q[1]+Math.cos(i*7)*9,13-i*.4,0,7);x.fill()}
  x.save();x.translate(...p);x.rotate(g);x.beginPath();x.roundRect(-14,-32,54,64,18);x.fill();x.strokeStyle="#7a5a1e";x.lineWidth=3;for(const y of[-15,0,15]){x.beginPath();x.moveTo(14,y);x.lineTo(40,y);x.stroke()}x.restore();
  if(u===1)for(let i=0;i<20;i++){const d=(t-.5)*(120+i%5*40),a=i*.31*Math.PI;x.beginPath();x.arc(B[0]+Math.cos(a)*d,B[1]+Math.sin(a)*d,5*(1-t)+1,0,7);x.fill()}},
 duna({x,t,A,B,larg,alt}){
  const d=Math.sign(B[0]-A[0])||1,u=Math.min(1,t*1.7),fx=A[0]+(B[0]+d*larg*.35-A[0])*u,chao=B[1]+alt*.5,h=alt*(.45+.6*u)*(t>.7?1-(t-.7)/.3:1);
  x.globalAlpha*=.85;x.beginPath();x.moveTo(fx-d*larg*1.3,chao);x.quadraticCurveTo(fx-d*larg*.4,chao-h*.5,fx-d*larg*.1,chao-h);x.quadraticCurveTo(fx+d*larg*.35,chao-h*1.05,fx+d*larg*.2,chao-h*.6);x.quadraticCurveTo(fx+d*larg*.1,chao-h*.3,fx+d*larg*.3,chao);x.fill();
  for(let i=0;i<26;i++){x.beginPath();x.arc(fx-d*((i*37)%100)+Math.sin(i+t*20)*8,chao-((i*53)%100)/100*h,3+i%3,0,7);x.fill()}},
 toque({x,t,A,B,larg,alt,entre,circ,linha}){
  const u=Math.min(1,t*2.2),p=entre(u*.92);
  x.lineWidth=4;for(const l of[-1,1]){x.beginPath();x.moveTo(A[0],A[1]-alt*.3);x.quadraticCurveTo((A[0]+p[0])/2,A[1]-alt*.75+l*30,p[0]+l*14,p[1]-alt*.12);x.stroke();x.beginPath();x.arc(p[0]+l*14,p[1]-alt*.12,8,0,7);x.fill()}
  if(u===1)for(let i=0;i<3;i++){const v=(t-.45)*2-i*.2;if(v>0)circ(B,v*90)}},
 asas({x,t,A,B,larg,alt,entre,estouro,linha}){
  const u=Math.min(1,t*1.7),p=entre(u);p[1]-=Math.sin(u*Math.PI)*120;
  if(u<1){const bate=Math.sin(t*40)*14;for(const l of[-1,1]){for(let i=0;i<4;i++){x.lineWidth=7-i;linha([p,[p[0]+l*(30+i*13),p[1]-18+i*10+bate]])}}}
  else{x.lineWidth=8*(1-t)+2;for(const d of[-18,18])linha([[B[0]-larg*.45,B[1]+d-20],[B[0]+larg*.45,B[1]+d+20]]);estouro(B,(t-.5)*120)}},
 drone({x,t,A,B,larg,alt,linha,estouro}){
  for(let i=0;i<3;i++){const u=Math.min(1,Math.max(0,t*2-i*.15)),g=i*2.1+t*6,d=[B[0]+Math.cos(g)*larg*.6,B[1]-alt*.35+Math.sin(g)*30],p=[A[0]+(d[0]-A[0])*u,A[1]+(d[1]-A[1])*u];
   x.fillRect(p[0]-11,p[1]-5,22,10);x.lineWidth=3;linha([[p[0]-18,p[1]-8],[p[0]+18,p[1]-8]]);
   if(u===1&&Math.sin(t*50+i*2)>0){linha([p,[B[0]+(i-1)*18,B[1]]]);estouro([B[0]+(i-1)*18,B[1]],14)}}},
 veloz({x,t,A,B,larg,alt,linha,circ,entre,estouro}){
  x.lineWidth=4;for(let i=0;i<9;i++){const u=(t*2.6+i*.11)%1,p=entre(u),q=entre(Math.max(0,u-.22)),o=(i-4)*11;linha([[q[0],q[1]+o],[p[0],p[1]+o]])}
  if(t>.35)for(let i=0;i<3;i++){const g=t*30+i*2.1;x.beginPath();x.ellipse(B[0],B[1]+(i-1)*alt*.22,larg*.55,14,0,g,g+4);x.stroke()}
  if(t>.6)estouro(B,(t-.5)*100)},
 areia({x,t,A,B,larg,alt,entre}){
  x.shadowBlur=4;for(let i=0;i<90;i++){const u=Math.min(1,Math.max(0,t*2.1-(i%30)*.025)),p=entre(u),e=(u===1?(t-.45)*90:0),g=i*2.4;
   x.globalAlpha=Math.max(0,1-t*.8);x.beginPath();x.arc(p[0]+Math.sin(i*7)*34+Math.cos(g)*e,p[1]+Math.cos(i*5)*34+Math.sin(g)*e,3+i%4,0,7);x.fill()}},
 chifre({x,t,A,B,larg,alt,entre,linha,estouro,circ}){
  const u=Math.min(1,t*2.2),p=entre(u),g=Math.atan2(B[1]-A[1],B[0]-A[0]);
  if(u<1){x.save();x.translate(...p);x.rotate(g);x.beginPath();x.moveTo(48,0);x.lineTo(-10,-24);x.quadraticCurveTo(8,0,-10,24);x.fill();x.lineWidth=5;for(let i=-1;i<2;i++)linha([[-30,i*18],[-90,i*18]]);x.restore()}
  else{estouro(B,30+(t-.45)*110);x.lineWidth=4;circ(B,(t-.45)*170)}},
 cartas({x,t,entre,estouro,B}){
  for(let i=0;i<3;i++){const u=Math.min(1,Math.max(0,t*2.3-i*.3));if(u>0&&u<1){const p=entre(u);x.save();x.translate(p[0],p[1]+(i-1)*24);x.rotate(u*16);x.fillStyle="#fff";x.fillRect(-12,-17,24,34);x.fillStyle="#d92d2d";x.fillRect(-5,-5,10,10);x.restore()}else if(u===1&&t<.9)estouro([B[0],B[1]+(i-1)*24],16)}},
 armadilha({x,t,A,B,larg,alt,entre,linha}){
  const u=Math.min(1,t*2.4);if(u<1){const p=entre(u);x.beginPath();x.arc(...p,12,0,7);x.fill()}
  else{x.lineWidth=3;const w=larg*.55*Math.min(1,(t-.4)*5),h=alt*.45;for(let i=-2;i<=2;i++){linha([[B[0]+i*w/2,B[1]-h],[B[0]+i*w/2,B[1]+h]]);linha([[B[0]-w,B[1]+i*h/2],[B[0]+w,B[1]+i*h/2]])}
   for(let n=0;n<4;n++)linha(Array.from({length:7},(_,i)=>[B[0]-w+i*w/3+(Math.random()-.5)*12,B[1]+(Math.random()-.5)*h*2]))}},
 canhao({x,t,A,B,circ,linha,estouro}){
  if(t<.4){x.lineWidth=3;circ(A,60*(1-t/.4)+10);x.beginPath();x.arc(...A,t*55,0,7);x.fill()}
  else{const u=(t-.4)/.6;x.lineWidth=46*(1-u)+4;linha([A,B]);x.strokeStyle="#fff";x.lineWidth=16*(1-u);linha([A,B]);x.strokeStyle=x.fillStyle;estouro(B,40+u*130)}},
 prancha({x,t,A,B,linha,entre,estouro}){
  const u=t<.55?t/.55:1+(t-.55)*1.6,p=entre(u),g=Math.atan2(B[1]-A[1],B[0]-A[0]);
  x.lineWidth=6;linha([entre(Math.max(0,u-.45)),p]);x.save();x.translate(...p);x.rotate(g);x.beginPath();x.ellipse(0,0,46,13,0,0,7);x.fill();x.fillStyle="#fff";x.beginPath();x.ellipse(8,-2,20,4,0,0,7);x.fill();x.restore();
  if(t>.5&&t<.85)estouro(B,(t-.4)*130)},
 sono({x,t,A,B,larg,alt,entre}){
  x.textAlign="center";for(let i=0;i<6;i++){const u=Math.min(1,Math.max(0,t*2-i*.14));x.font=`700 ${18+i*4}px sans-serif`;const p=entre(Math.min(1,u*1.4));x.fillText("Z",p[0]+Math.sin(u*8+i)*16+(u>.7?(u-.7)*90:0),p[1]-(u>.7?(u-.7)*alt:0)-i*3)}},
 empatia({x,t,A,B,larg,alt,entre,circ}){
  x.textAlign="center";x.font="30px serif";for(let i=0;i<8;i++){const u=Math.min(1,Math.max(0,t*1.9-i*.1)),p=entre(1-u);x.fillText("✚",p[0]+Math.sin(u*9+i)*28,p[1]+Math.cos(u*7+i)*20)}
  x.lineWidth=4;circ(B,20+Math.sin(t*20)*8);if(t>.5)circ(A,(t-.5)*150)},
 mjolnir({x,t,A,B,H,W,linha,circ,entre,estouro}){
  const ida=t<.45?t/.45:Math.max(0,1-(t-.6)/.4),p=entre(ida);
  if(t>.4&&t<.75){x.globalAlpha=.25;x.fillRect(0,0,W,H);x.globalAlpha=1;for(let n=0;n<3;n++){x.lineWidth=n?2:7;linha(Array.from({length:9},(_,i)=>[B[0]+(i<8?(Math.random()-.5)*80:0),B[1]*i/8]))}estouro(B,50)}
  x.save();x.translate(...p);x.rotate(t*28);x.fillStyle="#7a5230";x.fillRect(-5,0,10,42);x.fillStyle="#cfd8e6";x.fillRect(-27,-22,54,30);x.fillStyle="#7f8ba0";x.fillRect(-27,-22,10,30);x.fillRect(17,-22,10,30);x.restore();
  x.lineWidth=2;circ(p,36+Math.sin(t*60)*6)},
 escudo({x,t,A,B,larg,alt,entre,estouro}){
  const disco=(p,r,g,a)=>{x.save();x.globalAlpha*=a;x.translate(...p);x.rotate(g);x.shadowBlur=8;["#c22b2b","#eef1f6","#c22b2b","#1d4f9e"].forEach((c,i)=>{x.fillStyle=c;x.beginPath();x.arc(0,0,r*(1-i*.21),0,7);x.fill()});x.fillStyle="#fff";x.beginPath();for(let i=0;i<10;i++){const q=i*Math.PI/5-Math.PI/2,d=r*(i%2?.14:.34);x.lineTo(d*Math.cos(q),d*Math.sin(q))}x.fill();x.restore()};
  const pos=u=>u<.45?entre(u/.45):u<.65?[B[0]+(u-.45)/.2*larg*.45,B[1]-(u-.45)/.2*alt*.45]:[B[0]+larg*.45+(A[0]-B[0]-larg*.45)*(u-.65)/.35,B[1]-alt*.45+(A[1]-B[1]+alt*.45)*(u-.65)/.35];
  for(let i=3;i>=0;i--){const u=t-i*.035;if(u>0)disco(pos(u),30,u*26,i?.18:1)}
  if(t>.43&&t<.62)estouro(B,30+(t-.43)*180)},
 hulkbuster({x,t,B,alt,linha}){
  const u=Math.min(1,t/.4),y=B[1]-(1-u*u)*420;
  x.save();x.translate(B[0],y);x.fillStyle="#b3261e";x.fillRect(-34,-150,68,96);x.fillStyle="#e2a21a";x.fillRect(-40,-96,80,18);x.fillStyle="#b3261e";x.beginPath();x.roundRect(-52,-62,104,76,16);x.fill();x.fillStyle="#e2a21a";for(let i=0;i<4;i++)x.fillRect(-46+i*24,-4,20,20);x.fillStyle="#bff4ff";x.beginPath();x.arc(0,-30,13,0,7);x.fill();x.restore();
  if(u===1){const d=(t-.4)*260;x.lineWidth=7;x.beginPath();x.ellipse(B[0],B[1]+alt*.4,d,d*.28,0,0,7);x.stroke();for(let i=0;i<8;i++){const g=i*.8;linha([[B[0],B[1]],[B[0]+d*Math.cos(g),B[1]+d*.8*Math.sin(g)]])}}},
 caos({x,t,B,A,entre,circ,larg}){
  const hex=(p,r,g)=>{x.beginPath();for(let i=0;i<=6;i++){const q=g+i*Math.PI/3;x.lineTo(p[0]+r*Math.cos(q),p[1]+r*Math.sin(q))}x.stroke()};
  x.lineWidth=3;for(let i=0;i<14;i++){const u=Math.min(1,Math.max(0,t*2.2-i*.05)),p=entre(u);x.beginPath();x.arc(p[0]+Math.sin(u*11+i)*34*(1-u),p[1]+Math.cos(u*9+i*2)*34*(1-u),5,0,7);x.fill()}
  circ(A,26+Math.sin(t*25)*7);
  if(t>.4){const r=(t-.4)*150;hex(B,r,t*7);hex(B,r*.7,-t*9);hex(B,r*.4,t*12);for(let i=0;i<6;i++){const q=i*1.047+t*5;hex([B[0]+larg*.45*Math.cos(q),B[1]+larg*.55*Math.sin(q)],13,-t*8)}}},
 teiao({x,t,A,B,larg,linha,entre}){
  const u=Math.min(1,t/.35);x.lineWidth=2.5;for(const d of[-7,0,7])linha([[A[0],A[1]+d],entre(u),]);
  if(u===1){const r=Math.min(1,(t-.35)/.25)*larg*.7,pt=(i,f)=>[B[0]+r*f*Math.cos(i*Math.PI/5),B[1]+r*f*1.15*Math.sin(i*Math.PI/5)];x.lineWidth=1.8;for(let i=0;i<10;i++)linha([B,pt(i,1.1)]);for(const f of[.25,.5,.75,1]){x.beginPath();x.moveTo(...pt(0,f));for(let i=1;i<=10;i++){const m=pt(i-.5,f*.82),p=pt(i,f);x.quadraticCurveTo(...m,...p)}x.stroke()}}},
 adamantium({x,t,B,larg,alt,linha}){
  const corte=(s,ini)=>{const u=Math.min(1,Math.max(0,(t-ini)/.18));if(!u)return;for(const d of[-24,0,24]){const a=[B[0]-s*larg*.45+d,B[1]-alt*.38],b=[a[0]+s*larg*.9*u,a[1]+alt*.76*u];x.strokeStyle="#ff3b3b";x.lineWidth=10;linha([a,b]);x.strokeStyle="#fff";x.lineWidth=3;linha([a,b])}};
  corte(1,0);corte(-1,.28);
  if(t>.4)for(let i=0;i<22;i++){const g=i*2.4,d=(t-.4)*(120+i*7);x.fillStyle=i%2?"#ffd23d":"#fff";x.fillRect(B[0]+d*Math.cos(g),B[1]+d*Math.sin(g)+(t-.4)**2*200,4,4)}},
 cinetico({x,t,A,B,circ,entre,estouro,linha}){
  if(t<.4){for(let i=0;i<14;i++){const g=i*.45+t*4,d=75*(1-t/.4)+14;linha([[A[0]+d*Math.cos(g),A[1]+d*Math.sin(g)],[A[0]+(d+16)*Math.cos(g),A[1]+(d+16)*Math.sin(g)]])}circ(A,30+t*40)}
  else{const u=(t-.4)/.6;for(let i=0;i<4;i++){x.lineWidth=9-i*2;circ(entre(Math.min(1,u*3)),Math.max(0,u*200-i*28))}for(const d of[-22,0,22]){x.lineWidth=5;x.beginPath();x.arc(B[0]+d+50,B[1],70,2.2,2.2+Math.min(1,u*4)*1.9);x.stroke()}}},
 destino({x,t,A,B,W,H,linha,circ,entre}){
  const runa=(p,r)=>{circ(p,r);circ(p,r*.7);for(let i=0;i<8;i++){const g=i*.785+t*5;linha([[p[0]+r*.7*Math.cos(g),p[1]+r*.7*Math.sin(g)],[p[0]+r*Math.cos(g+.3),p[1]+r*Math.sin(g+.3)]])}};
  x.lineWidth=3;runa(A,Math.min(1,t*4)*48);
  if(t>.25){for(let n=0;n<4;n++){x.lineWidth=n?2:6;const o=[A[0]+(n-1.5)*18,A[1]];linha(Array.from({length:10},(_,i)=>{const u=i/9;return[o[0]+(B[0]-o[0])*u+(i%9?(Math.random()-.5)*34:0),o[1]+(B[1]-o[1])*u+(i%9?(Math.random()-.5)*34:0)]}))}x.lineWidth=3;runa(B,(t-.25)*90)}},
 bota({x,t,B,alt,linha}){
  const u=Math.min(1,t/.42),y=B[1]-(1-u*u)*480;
  x.save();x.translate(B[0],y);x.fillStyle="#b02a2a";x.fillRect(-38,-170,66,130);x.fillStyle="#2b2b33";x.beginPath();x.roundRect(-46,-52,116,66,[18,34,8,8]);x.fill();x.fillStyle="#d8d8de";x.fillRect(-46,12,116,14);x.restore();
  if(u===1){const d=(t-.42)*270;x.lineWidth=6;x.beginPath();x.ellipse(B[0],B[1]+alt*.35,d,d*.25,0,0,7);x.stroke();for(let i=0;i<10;i++){const g=Math.PI+i*.35;x.fillRect(B[0]+d*Math.cos(g),B[1]+alt*.35+d*.9*Math.sin(g),10,10)}}},
 rifle({x,t,A,B,larg,alt,linha,entre,estouro}){
  if(t<.75&&(t*30|0)%2){x.fillStyle="#ffd23d";estouro(A,26)}
  for(let i=0;i<14;i++){const u=(t-i*.045)/.16,fx=Math.sin(i*5)*larg*.3,fy=Math.cos(i*3)*alt*.3,fim=[B[0]+fx,B[1]+fy];if(u>0&&u<1){const p=v=>[A[0]+(fim[0]-A[0])*v,A[1]+(fim[1]-A[1])*v];linha([p(Math.max(0,u-.2)),p(u)])}else if(u>=1){x.beginPath();x.arc(...fim,4,0,7);x.fill()}
   const c=t-i*.045;if(c>0&&c<.3){x.fillRect(A[0]-c*130,A[1]-c*180+c*c*900,9,4)}}},
 granada({x,t,A,B,W,H,entre,circ,estouro}){
  if(t<.55){const u=t/.55,p=entre(u);p[1]-=Math.sin(u*Math.PI)*120;x.save();x.translate(...p);x.rotate(u*14);x.fillStyle="#4d5b32";x.beginPath();x.ellipse(0,0,12,16,0,0,7);x.fill();x.fillStyle="#c9ccd6";x.fillRect(-5,-23,10,8);x.restore()}
  else{const u=(t-.55)/.45;x.globalAlpha=(1-u)*.5;x.fillStyle="#ffb02e";x.fillRect(0,0,W,H);x.globalAlpha=1-u;for(let i=0;i<14;i++){const g=i*2.4,d=u*110;x.fillStyle=i%2?"#ff5a1f":"#ffd23d";x.beginPath();x.arc(B[0]+d*Math.cos(g),B[1]+d*Math.sin(g),34*(1-u)+6,0,7);x.fill()}circ(B,u*170)}},
 caveira({x,t,A,B,W,H,larg,alt,linha,entre,estouro}){
  x.shadowBlur=14;x.globalAlpha=(t<.8?1:(1-t)/.2)*.45;x.fillStyle="#000";x.fillRect(0,0,W,H);x.globalAlpha=t<.8?1:(1-t)/.2;
  const s=Math.min(1,t*3)*1.1,c=[A[0],A[1]-20];x.save();x.translate(...c);x.scale(s,s);x.fillStyle="#f2f2f2";x.beginPath();x.arc(0,-8,34,Math.PI*.8,Math.PI*2.2);x.lineTo(18,26);for(let i=0;i<4;i++){x.lineTo(14-i*9,48);x.lineTo(10-i*9,30)}x.lineTo(-18,26);x.fill();x.fillStyle="#b00020";for(const d of[-13,13]){x.beginPath();x.ellipse(d,-6,9,6,d>0?-.3:.3,0,7);x.fill()}x.restore();
  if(t>.3)for(let i=0;i<20;i++){const u=(t-.3-i*.022)/.13,fim=[B[0]+Math.sin(i*4)*larg*.35,B[1]+Math.cos(i*7)*alt*.35];x.strokeStyle="#ffe08a";if(u>0&&u<1)linha([[fim[0]+(A[0]-fim[0])*(1-u),fim[1]+(A[1]-fim[1])*(1-u)],[fim[0]+(A[0]-fim[0])*Math.max(0,.75-u),fim[1]+(A[1]-fim[1])*Math.max(0,.75-u)]]);else if(u>=1&&u<2){x.fillStyle="#ffb02e";estouro(fim,14)}}},
 faca({x,t,B,larg,alt,linha}){
  x.lineWidth=5;[[-.35,-.25,.35,.05,0],[.35,-.1,-.35,.2,.22],[0,-.35,0,.35,.44]].forEach(([a,b,c,d,i])=>{const u=Math.min(1,Math.max(0,(t-i)/.16));if(u)linha([[B[0]+a*larg,B[1]+b*alt],[B[0]+(a+(c-a)*u)*larg,B[1]+(b+(d-b)*u)*alt]])})},
 manopla({x,t,A,B,entre,circ,linha}){
  const u=Math.min(1,t/.4),p=entre(u);for(const d of[-24,24]){x.fillStyle="#3b4252";x.beginPath();x.roundRect(p[0]+d-16,p[1]-14,32,28,7);x.fill();for(let n=0;n<2;n++){x.lineWidth=2;linha(Array.from({length:6},(_,i)=>[p[0]+d+(Math.random()-.5)*44,p[1]+(Math.random()-.5)*44]))}}
  if(u===1)for(let i=0;i<3;i++){x.lineWidth=6;circ(B,(t-.4)*220-i*22)}},
 forcanova({x,t,A,B,entre,circ}){
  const u=Math.min(1,t/.45);for(let i=0;i<30;i++){const v=u-i*.022;if(v<0)continue;const p=entre(v);x.fillStyle=i<6?"#fff":i%2?"#ffd23d":"#3da5ff";x.beginPath();x.arc(p[0]+Math.sin(i+t*30)*i*.6,p[1],Math.max(1,18-i*.55),0,7);x.fill()}
  if(u===1)for(let i=0;i<3;i++){x.strokeStyle=i%2?"#ffd23d":"#3da5ff";circ(B,(t-.45)*240-i*24)}},
 meteoro({x,t,B,W,H,linha,circ,estouro}){
  const o=[B[0]-190,B[1]-330],u=Math.min(1,t/.45),p=[o[0]+(B[0]-o[0])*u*u,o[1]+(B[1]-o[1])*u*u];
  if(u<1){for(let i=0;i<14;i++){x.fillStyle=i<3?"#fff":i%2?"#ffd23d":"#2f8fff";x.beginPath();x.arc(p[0]-i*9,p[1]-i*15.5,Math.max(2,30-i*2),0,7);x.fill()}}
  else{const v=(t-.45)/.55;x.globalAlpha=(1-v)*.45;x.fillStyle="#bfe0ff";x.fillRect(0,0,W,H);x.globalAlpha=1-v;x.strokeStyle="#ffd23d";for(let i=0;i<3;i++){x.lineWidth=10-i*3;circ(B,v*250-i*30)}estouro(B,30+v*100)}},
 gravidade({x,t,B,larg,alt,linha}){
  for(let i=0;i<6;i++){const u=(t*1.8+i*.17)%1;x.lineWidth=3;x.beginPath();x.ellipse(B[0],B[1]-alt*.55+u*alt,larg*.62*(1-u*.4),14,0,0,7);x.stroke()}
  for(let i=-2;i<=2;i++){const y=B[1]-alt*.55+((t*2.5+i*.21+1)%1)*alt*.5;linha([[B[0]+i*26,y],[B[0]+i*26,y+34]]);linha([[B[0]+i*26-7,y+24],[B[0]+i*26,y+34],[B[0]+i*26+7,y+24]])}},
 bracos({x,t,A,B,larg,alt,linha,estouro}){
  [[-1,-.3,0],[1,-.15,.12],[-1,.2,.24],[1,.3,.36]].forEach(([s,h,i])=>{const u=Math.min(1,Math.max(0,(t-i)/.3));if(!u)return;const fim=[B[0]+s*larg*.22,B[1]+h*alt],c=[(A[0]+B[0])/2+s*90,(A[1]+B[1])/2-130+i*560];let ant=A;for(let k=1;k<=18*u;k++){const v=k/18,p=[(1-v)**2*A[0]+2*v*(1-v)*c[0]+v*v*fim[0],(1-v)**2*A[1]+2*v*(1-v)*c[1]+v*v*fim[1]];x.strokeStyle="#8d96a8";x.lineWidth=13;linha([ant,p]);x.strokeStyle="#e6e9f2";x.lineWidth=5;linha([ant,p]);ant=p}
   x.strokeStyle="#e6e9f2";x.lineWidth=5;for(const g of[-.9,0,.9]){const q=Math.atan2(fim[1]-c[1],fim[0]-c[0])+g;linha([ant,[ant[0]+20*Math.cos(q),ant[1]+20*Math.sin(q)]])}
   if(u===1&&t<i+.45){x.fillStyle="#8dff9e";estouro(fim,24)}})},
 aperto({x,t,B,larg,alt,linha}){
  const u=Math.min(1,t*2.2);x.lineWidth=12;x.strokeStyle="#8d96a8";for(let i=0;i<3;i++){const y=B[1]+(i-1)*alt*.27,w=larg*(.85-.33*u);x.beginPath();x.ellipse(B[0],y,w,15,0,0,Math.PI*2*Math.min(1,t*3));x.stroke()}
  if(u===1){x.strokeStyle="#ff5a5a";x.lineWidth=3;for(let i=0;i<10;i++){const g=i*.63,d=larg*.6+(t-.45)*90;linha([[B[0]+d*Math.cos(g),B[1]+d*Math.sin(g)],[B[0]+(d+16)*Math.cos(g),B[1]+(d+16)*Math.sin(g)]])}}},
 arremesso({x,t,B,larg,alt,circ,estouro}){
  const u=Math.min(1,t/.45);if(u<1){x.fillStyle="#8a7f73";x.save();x.translate(B[0],B[1]-(1-u)*380);x.rotate(u*7);x.fillRect(-32,-26,64,52);x.restore()}else{const d=(t-.45)*200;for(let i=0;i<12;i++){x.fillStyle="#8a7f73";x.fillRect(B[0]+d*Math.cos(i*.52),B[1]+d*Math.sin(i*.52)+(t-.45)**2*300,13,11)}x.fillStyle="#fff";estouro(B,20+d*.6)}},
};
/* momento do acerto de cada efeito (fração da duração): o som do impacto, o número do dano, a barra de vida
   e o tremor acontecem nele. Efeito novo precisa entrar aqui */
const ACERTO={punhalada:.33,duplicata:.55,asgard:.55,gastas:.31,rosnado:.53,sobrevivente:.3,pancada:.35,formacao:.4,rainha:.5,abissal:.45,runa:.35,pulo:.62,martelinho:.5,nuvem:.33,furia:.2,penas:.43,mergulho:.5,sonico:.42,ciclone:.35,faisca:.45,chifrada:.4,punhoareia:.5,duna:.55,toque:.45,asas:.59,drone:.52,veloz:.6,areia:.48,chifre:.45,cartas:.43,armadilha:.42,canhao:.4,prancha:.55,sono:.36,empatia:.25,mjolnir:.45,escudo:.45,hulkbuster:.4,caos:.42,teiao:.35,adamantium:.12,cinetico:.6,destino:.3,bota:.42,rifle:.16,granada:.55,caveira:.43,faca:.14,manopla:.4,forcanova:.45,meteoro:.45,gravidade:.35,bracos:.3,aperto:.45,arremesso:.45,raio:.1,feixe:.5,teia:.5,disco:.5,misseis:.6,garras:.35,onda:.2,portal:.4,cacos:.25,magia:.5,soco:.12,epico:.15,combo:.1,duplo:.2,investida:.48,sentido:.45,furtivo:.35,choque:.5,notas:.62,faixas:.4,fogo:.2,neve:.4,optica:.5,ricochete:.71,duplofeixe:.5,orbe:.66,solar:.22,mira:.7,flecha:.45,fumaca:.4,tiros:.25,xis:.33,tornado:.35,corrente:.42,olhar:.3,erguer:.8,palmas:.4,nova:.45,diamante:.5,cratera:.33,bastoes:.15,pulso:.55,espiral:.5,adagas:.42,clones:.55,metal:.45,gaiola:.4,mordida:.48,tentaculos:.45,bomba:.5,corte:.25,formigas:.5,
 fenix:.72,colapso:.76,joia:.36,espelho:.82,cosmico:.68,esmagar:.34};
/* som de saída (disparo, arremesso ou preparação), tocado no começo; o resto toca no acerto */
const SAIDA=Object.fromEntries(Object.entries({
 tiro:"tiros rifle",feixe:"feixe duplofeixe optica ricochete solar orbe cosmico",
 vento:"punhalada penas cartas adagas asas mergulho prancha mjolnir escudo rainha martelinho disco misseis flecha fumaca mira granada arremesso bomba esmagar chifre punhoareia duna",
 magia:"joia colapso espelho magia nova destino caos",fogo:"fenix meteoro",asgard:"asgard"
}).flatMap(([s,l])=>l.split(" ").map(k=>[k,s])));
/* quando o som de saída é o próprio golpe, o acerto é só a pancada */
const IMPACTO={tiros:"soco",rifle:"soco",duplofeixe:"explosao",optica:"explosao",ricochete:"explosao",solar:"fogo",orbe:"explosao",cosmico:"explosao",
 mjolnir:"explosao",escudo:"escudo",rainha:"escudo",punhalada:"corte",penas:"corte",cartas:"corte",adagas:"corte",joia:"explosao",colapso:"explosao",espelho:"explosao",
 magia:"magia",nova:"explosao",destino:"eletrico",caos:"magia",fenix:"explosao",meteoro:"explosao",asgard:"explosao",esmagar:"explosao",granada:"explosao",bomba:"explosao",misseis:"explosao"};
let PENDENTES=[];
/* golpes que ocupam a tela e duram mais */
const GIRAM=["misseis","tentaculos","investida","tiros"];
const CENAS=["fenix","joia","colapso","espelho","cosmico","esmagar"],DUR_CENA=1900;
function efeito({golpe,de,dano,rel,para}){
 /* no 1x1 o alvo é o outro; na arena vem informado */
 const outro=para??1-de;
 const cards=document.querySelectorAll(".lutador");if(cards.length<2)return 0;
 PENDENTES.forEach(clearTimeout);PENDENTES=[];
 const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
 const mira=MIRA_ARTE.includes(FX[golpe]?.[0]),caixa=el=>el.querySelector(".quadro")||el;
 const centro=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
 const A0=centro(caixa(cards[de])),B=centro(caixa(cards[outro])),alvo=cards[outro];
 /* Arena livre: o golpe pode vir de qualquer lado. Os efeitos que espalham na vertical são desenhados "deitados" e girados até a origem */
 let A=A0,giro=0;
 if(G?.livre&&GIRAM.includes(FX[golpe]?.[0])){const s=Math.sign(B[0]-A0[0])||1;A=[B[0]-s*Math.hypot(B[0]-A0[0],B[1]-A0[1]),B[1]];giro=Math.atan2(A0[1]-B[1],A0[0]-B[0])-(s>0?Math.PI:0)}
 document.querySelectorAll(".fx").forEach(n=>n.remove());
 const num=document.createElement("div");if(dano===null)num.hidden=true;const epico=EPICAS.includes(golpe)||CENAS.includes(FX[golpe]?.[0]);num.className=epico?"fx dano epico":"fx dano";num.textContent=dano?"-"+dano:"Errou!";
 if(dano&&rel){const s=document.createElement("span");s.className=rel>0?"mais":"menos";s.textContent=rel>0?" ▲":" ▼";s.setAttribute("aria-label",rel>0?"dano aumentado":"dano reduzido");num.append(s)}
 const [tipo,cor]=FX[golpe]||["impacto","#fff"];
 const dur=DUR[tipo]||(CENAS.includes(tipo)?DUR_CENA:800),hit=calmo?0:Math.round(dur*(ACERTO[tipo]??.15));
 const errou=!dano&&dano!==null;
 num.style.left=B[0]+"px";num.style.top=B[1]+"px";
 if(SAIDA[tipo]&&!calmo&&!errou)som(SAIDA[tipo]);
 /* tudo que marca o acerto sai junto */
 const acertar=()=>{
  som(errou?"erro":IMPACTO[tipo]||SOM_DE[tipo]||(EPICAS.includes(golpe)?"explosao":"soco"));
  document.body.append(num);setTimeout(()=>num.remove(),epico?1800:1400);
  if(calmo||errou)return;
  if(dano&&(CENAS.includes(tipo)||["epico","cratera","nova","diamante","hulkbuster","bota","meteoro","granada","joia","caveira","mjolnir","canhao","fenix","chifre","asgard","sobrevivente","colapso"].includes(tipo)))document.querySelector("main").animate([0,-12,11,-9,7,-4,0].map((d,i)=>({transform:`translate(${d}px,${i%2?5:-3}px)`})),{duration:CENAS.includes(tipo)?700:500});
  if(dano&&tipo==="combo")alvo.animate(Array.from({length:15},(_,i)=>({transform:`translate(${i%2?6:-6}px,${i%3-1}px)`})).concat({transform:"none"}),{duration:750});
  else if(dano&&tipo!=="erguer")alvo.animate([0,-9,8,-6,4,0].map(d=>({transform:`translateX(${d}px)`})),{duration:450});
 };
 if(hit)PENDENTES.push(setTimeout(acertar,hit));else acertar();
 if(calmo)return 0;
 const c=document.createElement("canvas");c.className="fx";
 const W=innerWidth,H=innerHeight,r=devicePixelRatio||1;c.width=W*r;c.height=H*r;document.body.append(c);
 const x=c.getContext("2d");x.scale(r,r);
 /* raio nunca negativo */
 const arco=x.arc.bind(x),elipse=x.ellipse.bind(x);
 x.arc=(a,b,raio,...m)=>arco(a,b,Math.max(0,raio),...m);x.ellipse=(a,b,rx,ry,...m)=>elipse(a,b,Math.max(0,rx),Math.max(0,ry),...m);
 const linha=pts=>{x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke()};
 const circ=(p,raio)=>{x.beginPath();x.arc(p[0],p[1],Math.max(0,raio),0,7);x.stroke()};
 const entre=t=>[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t];
 const {width:larg,height:alt}=caixa(alvo).getBoundingClientRect();
 const PONTOS=[[-.25,-.25],[.22,-.1],[-.1,.08],[.28,.25],[-.28,.22],[.05,-.32],[0,.3]];
 const estouro=(p,r)=>{for(let i=0;i<8;i++){const g=i*Math.PI/4+.3;linha([[p[0]+r*.45*Math.cos(g),p[1]+r*.45*Math.sin(g)],[p[0]+r*Math.cos(g),p[1]+r*Math.sin(g)]])}x.beginPath();x.arc(p[0],p[1],r*.25,0,7);x.fill()};
 const seta=u=>{const p=entre(u),g=Math.atan2(B[1]-A[1],B[0]-A[0]),q=(d,a)=>[p[0]-d*Math.cos(g+a),p[1]-d*Math.sin(g+a)];linha([q(44,0),p]);linha([q(14,.5),p,q(14,-.5)])};
 if(tipo==="erguer"&&dano)alvo.animate([{transform:"none"},{transform:"translateY(-34px) rotate(5deg)",offset:.45},{transform:"translateY(-34px) rotate(-5deg)",offset:.65},{transform:"translateY(10px)",offset:.8},{transform:"none"}],{duration:900});
 if(golpe==="Gigante")cards[de].animate([{transform:"none"},{transform:"scale(1.5)",offset:.35},{transform:"scale(1.5)",offset:.6},{transform:"none"}],{duration:900});
 const ini=performance.now();
 if(dano&&tipo==="joia")alvo.animate([{opacity:1},{opacity:1,offset:.4},{opacity:.3,offset:.7},{opacity:1}],{duration:dur});
 function quadro(agora){
  const t=Math.max(0,Math.min(1,(agora-ini)/dur)),ida=Math.min(1,t*2);
  x.clearRect(0,0,W,H);x.globalAlpha=t<.7?1:(1-t)/.3;
  x.strokeStyle=x.fillStyle=x.shadowColor=cor;x.shadowBlur=18;x.lineWidth=4;x.lineCap="round";
  x.save();if(giro){x.translate(...B);x.rotate(giro);x.translate(-B[0],-B[1])}
  if(NOVOS[tipo])NOVOS[tipo]({x,t,ida,A,B,W,H,larg,alt,linha:mira?contornar(x,linha):linha,circ:mira?contornar(x,circ):circ,entre,estouro,seta});
  else if(tipo==="raio"){
   if(t<.2){x.globalAlpha=.35*(1-t/.2);x.fillRect(0,0,W,H);x.globalAlpha=1}
   for(let n=0;n<3;n++){x.lineWidth=n?2:6;linha(Array.from({length:9},(_,i)=>[B[0]+(i<8?(Math.random()-.5)*70:0),B[1]*i/8]))}
  }else if(tipo==="feixe"){x.lineWidth=14*(1-t)+3;linha([A,entre(ida)]);x.strokeStyle="#fff";x.lineWidth=3;linha([A,entre(ida)])}
  else if(tipo==="teia"){
   x.lineWidth=2;linha([A,entre(ida)]);
   if(ida===1){for(let i=0;i<8;i++){const g=i*Math.PI/4;linha([B,[B[0]+60*Math.cos(g),B[1]+60*Math.sin(g)]])}circ(B,22);circ(B,44)}
  }else if(tipo==="disco"){const p=entre(Math.sin(t*Math.PI));circ(p,22);circ(p,10);linha([p,[p[0]+22*Math.cos(t*30),p[1]+22*Math.sin(t*30)]])}
  else if(tipo==="misseis"){
   for(const d of[-60,0,60]){const u=Math.min(1,t*1.7),p=entre(u);p[1]+=d*Math.sin(u*Math.PI);x.beginPath();x.arc(...p,6,0,7);x.fill()}
   if(t>.6)circ(B,(t-.6)*180);
  }else if(tipo==="garras"){for(const d of[-24,0,24])linha([[B[0]-45+d,B[1]-45],[B[0]-45+d+90*ida,B[1]-45+90*ida]])}
  else if(tipo==="onda"){for(let i=0;i<3;i++)circ(B,(t-i*.15)*160)}
  else if(tipo==="portal"){for(const p of[A,B])for(let i=0;i<3;i++){x.beginPath();x.arc(...p,20+i*12,t*12+i*2,t*12+i*2+4.5);x.stroke()}}
  else if(tipo==="cacos"){for(let i=0;i<12;i++){const g=i*.52,d=20+t*80,p=[B[0]+d*Math.cos(g),B[1]+d*Math.sin(g)];linha([p,[p[0]+18,p[1]+6],[p[0]+4,p[1]+20],p])}}
  else if(tipo==="magia"){for(let i=0;i<22;i++){const u=Math.max(0,ida-i*.025),p=entre(u);x.beginPath();x.arc(p[0],p[1]+Math.sin(u*14+i)*24*(1-u*.6),7-i*.25,0,7);x.fill()}if(t>.5)circ(B,(t-.5)*110)}
  else if(tipo==="soco"){const u=Math.min(1,t*2.5);x.lineWidth=5;for(let i=0;i<8;i++){const g=i*Math.PI/4+.3,a=8+u*16,b=14+u*30;linha([[B[0]+a*Math.cos(g),B[1]+a*Math.sin(g)],[B[0]+b*Math.cos(g),B[1]+b*Math.sin(g)]])}}
  else if(tipo==="epico"){
   if(t<.2){x.globalAlpha=.3*(1-t/.2);x.fillRect(0,0,W,H);x.globalAlpha=1}
   for(let i=0;i<3;i++){x.lineWidth=10-i*3;circ(B,(t-i*.12)*260)}
   x.lineWidth=4;for(let i=0;i<9;i++){const g=i*.7;linha(Array.from({length:6},(_,j)=>{const d=j*34*ida,q=g+(j%2?.18:-.18)*(j>0);return[B[0]+d*Math.cos(q),B[1]+d*Math.sin(q)]}))}
  }
  else if(tipo==="combo"){ /* vários socos espalhados pela carta do rival */
   PONTOS.forEach(([dx,dy],i)=>{const u=(t-i*.11)/.22;if(u>0&&u<1)estouro([B[0]+dx*larg,B[1]+dy*alt],8+u*14)})}
  else if(tipo==="duplo"){[[-.2,-.12,0],[.2,.14,.35]].forEach(([dx,dy,d])=>{const u=(t-d)/.4;if(u>0&&u<1)estouro([B[0]+dx*larg,B[1]+dy*alt],14+u*20)})}
  else if(tipo==="investida"){x.lineWidth=3;for(const d of[-18,0,18]){const a=entre(Math.max(0,ida-.3)),b=entre(ida);linha([[a[0],a[1]+d],[b[0],b[1]+d]])}if(t>.45)estouro(B,20+(t-.45)*70)}
  else if(tipo==="sentido"){if(t<.45)for(let i=-2;i<=2;i++){const g=-Math.PI/2+i*.45;linha([0,1,2,3].map(j=>{const d=45+j*10,q=g+(j%2?.07:-.07);return[A[0]+d*Math.cos(q),A[1]+d*Math.sin(q)]}))}else estouro(B,12+(t-.45)*60)}
  else if(tipo==="furtivo"){x.shadowBlur=0;x.fillStyle="#171a33";for(let i=0;i<9;i++){x.globalAlpha=Math.max(0,.55-t);x.beginPath();x.arc(B[0]+Math.cos(i*2.4)*larg*.3,B[1]+Math.sin(i*1.7)*alt*.3,18+t*30,0,7);x.fill()}
   if(t>.3){x.globalAlpha=1-t;x.lineWidth=6;const u=Math.min(1,(t-.3)*4);linha([[B[0]+larg*.4,B[1]-alt*.3],[B[0]+larg*(.4-.8*u),B[1]+alt*(-.3+.6*u)]])}}
  else if(tipo==="choque"){x.lineWidth=3;for(let n=0;n<3;n++)linha(Array.from({length:12},(_,i)=>{const q=entre(ida*i/11);return[q[0],q[1]+(i%11?(Math.random()-.5)*36:0)]}));if(t>.5)for(let i=0;i<5;i++){const q=[B[0]+(Math.random()-.5)*larg,B[1]+(Math.random()-.5)*alt];linha([q,[q[0]+9,q[1]+14],[q[0]-4,q[1]+18],[q[0]+6,q[1]+32]])}}
  else if(tipo==="notas"){x.font="30px serif";x.textAlign="center";for(let i=0;i<7;i++){const u=Math.min(1,Math.max(0,t*1.6-i*.09)),q=entre(u);x.fillText(i%2?"♪":"♫",q[0]+Math.sin(u*9+i)*20,q[1]-Math.sin(u*Math.PI)*50-i*4)}}
  else if(tipo==="faixas"){x.lineWidth=7;for(let i=0;i<4;i++){const u=Math.min(1,Math.max(0,t*2.5-i*.3)),y=B[1]+(i-1.5)*alt*.22,inc=(i%2?1:-1)*16;if(u)linha([[B[0]-larg/2,y-inc],[B[0]-larg/2+larg*u,y-inc+2*inc*u]])}}
  else if(tipo==="fogo"){for(let i=0;i<26;i++){const u=(t*1.6+i*.137)%1;x.fillStyle=i%3?"#ff7b2e":"#ffd23d";x.beginPath();x.arc(B[0]+Math.sin(i*2.3)*larg*.4+Math.sin(u*9+i)*6,B[1]+alt*.4-u*alt*.7,11*(1-u),0,7);x.fill()}}
  else if(tipo==="neve"){x.font="26px serif";x.textAlign="center";for(let i=0;i<18;i++)x.fillText("❄",B[0]+Math.sin(i*2.7+t*4)*larg*.5,B[1]-alt*.5+((t+i*.13)%1)*alt);if(t>.4){x.lineWidth=5;x.strokeRect(B[0]-larg/2,B[1]-alt/2,larg,alt)}}
  else if(tipo==="optica"){const o=[A[0],A[1]-alt*.25],f=[o[0]+(B[0]-o[0])*ida,o[1]+(B[1]-o[1])*ida];x.lineWidth=18*(1-t)+4;linha([o,f]);x.strokeStyle="#fff";x.lineWidth=4;linha([o,f]);if(ida===1)estouro(B,22+t*30)}
  else if(tipo==="ricochete"){ /* quica no alto, no canto e volta por trás */
   const R=cards[0].parentElement.getBoundingClientRect();let P=[A,[R.left+R.width/2,R.top-40],[B[0]>A[0]?R.right-4:R.left+4,B[1]-alt*.1],[B[0],R.bottom-6],B];
   if(G?.livre){ /* na arena: bate numa parede do lado, passa do alvo e volta nas costas dele */
    const d=Math.hypot(B[0]-A[0],B[1]-A[1])||1,v=[(B[0]-A[0])/d,(B[1]-A[1])/d],l=A[0]+B[0]>W?-1:1,n=[-v[1]*l,v[0]*l],dentro=p=>[Math.max(8,Math.min(W-8,p[0])),Math.max(8,Math.min(H-8,p[1]))];
    P=[A,dentro([(A[0]+B[0])/2+n[0]*150,(A[1]+B[1])/2+n[1]*150]),dentro([B[0]+v[0]*alt*.7,B[1]+v[1]*alt*.7]),B]}
   const u=Math.min(1,t*1.4)*(P.length-1),n=Math.min(P.length-2,u|0),r=u-n;
   const q=[P[n][0]+(P[n+1][0]-P[n][0])*r,P[n][1]+(P[n+1][1]-P[n][1])*r];linha([...P.slice(0,n+1),q]);for(let i=1;i<=n;i++)estouro(P[i],16)}
  else if(tipo==="duplofeixe"){for(const d of[-22,22]){x.lineWidth=7;linha([[A[0]+d,A[1]],[A[0]+d+(B[0]-A[0])*ida,A[1]+(B[1]-A[1])*ida]])}if(ida===1)circ(B,(t-.5)*120)}
  else if(tipo==="orbe"){const u=Math.min(1,t*1.5),q=entre(u);x.beginPath();x.arc(...q,8+u*20,0,7);x.fill();x.fillStyle="#fff";x.beginPath();x.arc(...q,4+u*9,0,7);x.fill();if(t>.66)for(let i=0;i<2;i++)circ(B,(t-.66)*(260+i*140))}
  else if(tipo==="solar"){const o=[A[0],A[1]-alt*.35];x.fillRect(o[0]-5,o[1]-5,10,10);if(t>.2){x.lineWidth=26*(1-t)+4;linha([o,B]);for(let i=0;i<3;i++)circ(entre((t*2+i*.3)%1),14)}else circ(o,40*(1-t*5))}
  else if(tipo==="mira"){if(t<.45){const r=60-t*80;circ(B,r);linha([[B[0]-r-12,B[1]],[B[0]+r+12,B[1]]]);linha([[B[0],B[1]-r-12],[B[0],B[1]+r+12]])}else seta(Math.min(1,(t-.45)*4))}
  else if(tipo==="flecha"){const u=Math.min(1,t*2.2);seta(u);if(u===1){const r=(t-.45)*190;x.globalAlpha*=.6;x.beginPath();x.arc(...B,Math.max(0,r*.6),0,7);x.fill();estouro(B,Math.max(1,r))}}
  else if(tipo==="fumaca"){const u=Math.min(1,t*2.5);if(u<1)seta(u);else{x.shadowBlur=0;x.fillStyle="#8a90a8";x.globalAlpha=Math.min(.75,(1-t)*1.6);for(let i=0;i<11;i++){x.beginPath();x.arc(B[0]+Math.cos(i*2.4)*larg*.35*t,B[1]+Math.sin(i*1.9)*alt*.35*t-t*20,16+t*28,0,7);x.fill()}}}
  else if(tipo==="tiros"){for(let i=0;i<8;i++){const u=(t-i*.08)/.25;if(u>0&&u<1){const d=(i%2?14:-14),a=entre(u),b=entre(Math.max(0,u-.18));linha([[a[0],a[1]+d],[b[0],b[1]+d]])}else if(u>=1&&u<1.5)estouro([B[0]+Math.cos(i*2)*larg*.25,B[1]+Math.sin(i*3)*alt*.25],10)}}
  else if(tipo==="xis"){x.lineWidth=7;const u=Math.min(1,t*3),v=Math.min(1,Math.max(0,t*3-1)),w=larg*.45,h=alt*.35;linha([[B[0]-w,B[1]-h],[B[0]-w+2*w*u,B[1]-h+2*h*u]]);if(v)linha([[B[0]+w,B[1]-h],[B[0]+w-2*w*v,B[1]-h+2*h*v]])}
  else if(tipo==="tornado"){for(let i=0;i<9;i++){const y=B[1]+alt*.4-i*alt*.1,r=12+i*7,g=t*22+i;x.beginPath();x.ellipse(B[0]+Math.sin(t*9+i*.6)*10,y,r,r*.3,0,g,g+4.8);x.stroke()}}
  else if(tipo==="corrente"){
   const elo=(px,py,g,i)=>{x.save();x.translate(px,py);x.rotate(g);x.lineWidth=3.5;x.strokeStyle="#c9ccd6";x.shadowColor="#ff6a00";x.beginPath();x.ellipse(0,0,9,i%2?2:6,0,0,7);x.stroke();x.restore()};
   const chama=(px,py,i)=>{const u=(t*3+i*.23)%1;x.fillStyle=i%2?"#ffd23d":"#ff6a00";x.beginPath();x.arc(px+Math.sin(i*5)*5,py-u*22,6*(1-u),0,7);x.fill()};
   const u=Math.min(1,t*2.4),curva=v=>{const q=entre(v);return[q[0],q[1]-Math.sin(v*Math.PI)*90*(1.4-u)]};
   for(let i=0;i<=22*u;i++){const q=curva(i/22),n=curva(i/22+.02);elo(q[0],q[1],Math.atan2(n[1]-q[1],n[0]-q[0]),i);if(i%2)chama(q[0],q[1],i)}
   if(u===1){const v=Math.min(1,(t-.42)*4);for(let f=0;f<3;f++)for(let i=0;i<=20*v;i++){const g=i/20*Math.PI*2,aperto=1.15-v*.15,px=B[0]+Math.cos(g)*larg*.55*aperto,py=B[1]+(f-1)*alt*.24+Math.sin(g)*14;elo(px,py,g+1.57,i);if(i%3===0)chama(px,py,i+f)}}}
  else if(tipo==="olhar"){const olhos=p=>{for(const d of[-16,16]){x.beginPath();x.ellipse(p[0]+d,p[1]-alt*.15,11,5,d>0?-.4:.4,0,7);x.fill()}};olhos(A);if(t>.3){olhos(B);for(let i=0;i<20;i++){const u=(t*2+i*.17)%1;x.beginPath();x.arc(B[0]+Math.sin(i*2.1)*larg*.45,B[1]+alt*.45-u*alt*.8,10*(1-u),0,7);x.fill()}}}
  else if(tipo==="erguer"){for(let i=0;i<4;i++){x.beginPath();x.ellipse(B[0],B[1]+alt*.4-((t*1.5+i*.25)%1)*alt*.9,larg*.55,12,0,0,7);x.stroke()}circ(A,20+Math.sin(t*20)*6)}
  else if(tipo==="palmas"){const u=Math.min(1,t*2.5),d=larg*.7*(1-u);for(const l of[-1,1]){x.lineWidth=9;x.beginPath();x.arc(B[0]+l*(d+34),B[1],34,l<0?-1.2:Math.PI-1.2,l<0?1.2:Math.PI+1.2);x.stroke()}if(u===1)for(let i=0;i<3;i++){x.beginPath();x.ellipse(...B,(t-.4)*(200+i*90),(t-.4)*(90+i*40),0,0,7);x.stroke()}}
  else if(tipo==="nova"){if(t<.45){for(let i=0;i<14;i++){const g=i*.45,d=90*(1-t/.45)+12;linha([[A[0]+d*Math.cos(g),A[1]+d*Math.sin(g)],[A[0]+(d+18)*Math.cos(g),A[1]+(d+18)*Math.sin(g)]])}x.beginPath();x.arc(...A,t*60,0,7);x.fill()}else{const u=(t-.45)/.55;x.lineWidth=30*(1-u)+3;linha([A,B]);x.globalAlpha=(1-u)*.8;x.beginPath();x.arc(...B,u*150,0,7);x.fill()}}
  else if(tipo==="diamante"){const q=(p,r)=>{linha([[p[0],p[1]-r],[p[0]+r*.7,p[1]],[p[0],p[1]+r],[p[0]-r*.7,p[1]],[p[0],p[1]-r]])};q(entre(ida),34);if(ida===1)for(let i=0;i<6;i++){const g=i*1.05,d=(t-.5)*200;q([B[0]+d*Math.cos(g),B[1]+d*Math.sin(g)],14)}}
  else if(tipo==="cratera"){const chao=B[1]+alt*.45,u=Math.min(1,t*3);if(u<1){x.beginPath();x.arc(B[0],chao-alt*(1-u),24,0,7);x.fill()}else{x.lineWidth=6;x.beginPath();x.ellipse(B[0],chao,(t-.33)*230,(t-.33)*60,0,0,7);x.stroke();for(let i=0;i<9;i++){const d=(t-.33)*150,g=Math.PI+i*.39;linha([[B[0],chao],[B[0]+d*.5*Math.cos(g)+8,chao+d*.5*Math.sin(g)],[B[0]+d*Math.cos(g),chao+d*Math.sin(g)]]);x.fillRect(B[0]+d*1.2*Math.cos(g),chao+d*1.4*Math.sin(g),9,9)}}}
  else if(tipo==="bastoes"){for(let i=0;i<6;i++){const u=(t-i*.12)/.25;if(u>0&&u<1){const p=[B[0]+PONTOS[i][0]*larg,B[1]+PONTOS[i][1]*alt],g=u*5+i;x.lineWidth=7;linha([[p[0]-28*Math.cos(g),p[1]-28*Math.sin(g)],[p[0]+28*Math.cos(g),p[1]+28*Math.sin(g)]]);if(u>.6)estouro(p,16)}}}
  else if(tipo==="pulso"){for(let i=0;i<3;i++){const u=t*1.8-i*.25;if(u>0&&u<1){const p=entre(u);x.beginPath();x.arc(...p,18+u*22,Math.atan2(B[1]-A[1],B[0]-A[0])-1.3,Math.atan2(B[1]-A[1],B[0]-A[0])+1.3);x.stroke()}}if(t>.55)estouro(B,(t-.4)*90)}
  else if(tipo==="espiral"){x.beginPath();for(let i=0;i<90*ida;i++){const g=i*.28+t*9,r=i*.8;x.lineTo(B[0]+r*Math.cos(g),B[1]+r*Math.sin(g))}x.stroke()}
  else if(tipo==="adagas"){for(let i=0;i<5;i++){const u=Math.min(1,Math.max(0,t*2.4-i*.18));if(u>0){const q=entre(u),g=u<1?u*14+i:Math.PI/2+i*.2,o=(i-2)*16,p=[q[0]+o,q[1]+Math.abs(o)*.5];x.beginPath();x.moveTo(p[0]+18*Math.cos(g),p[1]+18*Math.sin(g));x.lineTo(p[0]+6*Math.cos(g+1.8),p[1]+6*Math.sin(g+1.8));x.lineTo(p[0]-14*Math.cos(g),p[1]-14*Math.sin(g));x.lineTo(p[0]+6*Math.cos(g-1.8),p[1]+6*Math.sin(g-1.8));x.fill()}}}
  else if(tipo==="clones"){x.lineWidth=3;for(let i=-2;i<=2;i++){if(!i)continue;const d=i*larg*.3*Math.sin(Math.min(1,t*1.6)*Math.PI);x.strokeRect(B[0]-larg*.3+d,B[1]-alt*.35,larg*.6,alt*.7)}if(t>.55)estouro(B,(t-.45)*90)}
  else if(tipo==="metal"){x.shadowBlur=4;for(let i=0;i<14;i++){const u=Math.min(1,Math.max(0,t*2.2-i*.07));if(u>0&&u<1){const q=entre(u),px=q[0]+Math.sin(i*7)*60*(1-u*.6),py=q[1]+Math.cos(i*5)*60*(1-u*.6);x.save();x.translate(px,py);x.rotate(u*9+i);x.fillRect(-9,-4,18,8+i%3*3);x.restore()}else if(u===1&&t<.85)estouro([B[0]+Math.sin(i*4)*larg*.3,B[1]+Math.cos(i*3)*alt*.3],8)}}
  else if(tipo==="gaiola"){const u=Math.min(1,t*2.5),topo=B[1]-alt*.55;x.lineWidth=6;for(let i=0;i<6;i++){const px=B[0]-larg*.5+i*larg*.2;linha([[px,topo-(1-u)*200],[px,topo-(1-u)*200+alt*1.1]])}if(u===1){linha([[B[0]-larg*.55,topo],[B[0]+larg*.55,topo]]);linha([[B[0]-larg*.55,topo+alt*1.1],[B[0]+larg*.55,topo+alt*1.1]])}}
  else if(tipo==="mordida"){const fecha=Math.min(1,Math.max(0,(t-.15)*3)),vao=alt*.4*(1-fecha)+8;for(const l of[-1,1])for(let i=0;i<7;i++){const px=B[0]-larg*.45+i*larg*.15,py=B[1]+l*vao+l*Math.abs(i-3)*-3;x.beginPath();x.moveTo(px-10,py+l*26);x.lineTo(px+10,py+l*26);x.lineTo(px,py);x.fill()}}
  else if(tipo==="tentaculos"){x.strokeStyle="#15122e";for(let i=0;i<5;i++){const u=Math.min(1,Math.max(0,t*2.2-i*.12)),pts=[];for(let j=0;j<=16*u;j++){const q=entre(j/16);pts.push([q[0],q[1]+Math.sin(j/16*Math.PI)*(i-2)*55+Math.sin(j+t*14+i)*6])}if(pts.length>1){x.lineWidth=10;linha(pts)}if(u===1&&t<.85)estouro([B[0],B[1]+(i-2)*14],14)}}
  else if(tipo==="bomba"){const u=Math.min(1,t*2);if(u<1){const q=entre(u);q[1]-=Math.sin(u*Math.PI)*110;x.beginPath();x.arc(...q,13,0,7);x.fill();x.fillStyle="#4cc43a";x.fillRect(q[0]-3,q[1]-20,6,9)}else{const r=(t-.5)*220;x.globalAlpha*=.7;x.beginPath();x.arc(...B,r*.55,0,7);x.fill();estouro(B,r)}}
  else if(tipo==="corte"){const u=Math.min(1,t*4),w=larg*.6,h=alt*.45;x.lineWidth=12*(1-t)+2;linha([[B[0]-w,B[1]+h],[B[0]-w+2*w*u,B[1]+h-2*h*u]]);if(t>.3){const d=(t-.3)*50;x.lineWidth=2;linha([[B[0]-w-d,B[1]+h-d],[B[0]+w-d,B[1]-h-d]]);linha([[B[0]-w+d,B[1]+h+d],[B[0]+w+d,B[1]-h+d]])}}
  else if(tipo==="formigas"){x.shadowBlur=0;for(let i=0;i<34;i++){const u=Math.min(1,Math.max(0,t*2-i*.025)),q=entre(u),px=q[0]+Math.sin(i*3+u*8)*26+(u===1?Math.sin(i*9+t*30)*larg*.4:0),py=q[1]+Math.cos(i*4+u*7)*18+(u===1?Math.cos(i*7+t*26)*alt*.4:0);for(const d of[-6,0,6]){x.beginPath();x.arc(px+d,py,3.5,0,7);x.fill()}}}
  else{for(let i=0;i<10;i++){const g=i*Math.PI/5,a=15+t*30,b=30+t*70;linha([[B[0]+a*Math.cos(g),B[1]+a*Math.sin(g)],[B[0]+b*Math.cos(g),B[1]+b*Math.sin(g)]])}}
  x.restore();
  if(t<1)requestAnimationFrame(quadro);else c.remove();
 }
 requestAnimationFrame(quadro);
 if(FISICOS.includes(golpe)){cards[de].style.zIndex=2;cards[de].animate([{transform:"none"},{transform:G?.livre?`translate(${(B[0]-A[0])*.18}px,${(B[1]-A[1])*.18}px)`:`translateX(${(B[0]-A[0])*.18}px)`},{transform:"none"}],{duration:350,delay:Math.max(0,hit-175)})}
 return hit;
}
