/* ===== VARIANTES NOVAS (v27). Golpe: [nome, força, texto, bônus, custo, penalidade, efeito, cor] ===== */
const BRANCO="Visão Branco",DINASTIA="Wanda Dinastia M",COSMICO="Motoqueiro Cósmico",MILES="Miles Morales";
/* passivas anuladas pela Dinastia M: G.mudo[p] = rodadas que faltam para o time p */
const calado=h=>!!G?.mudo&&[0,1].some(p=>G.mudo[p]>0&&G.time[p].some(x=>x.n===id(h)));
/* nome que vale para as passivas */
const pas=h=>calado(h)?"":id(h);
const NOVAS={
 [BRANCO]:{de:"Visão",tema:"branco",rar:"epico",s:[7,6,8,10,6,8],simbolo:"◈",passiva:["Adaptação","ao entrar em campo, muda para um tipo com vantagem sobre o rival (vale a partir do turno dele)"],golpes:[
  ["Feixe branco",7,"um raio frio e preciso",{},0,0,"feixe","#eef6ff"],
  ["Análise tática",9,"calcula o ponto fraco e às vezes enfraquece o rival",{"Visão":6},3,5,"analise","#8fe9ff"],
  ["Protocolo de eliminação",13,"atravessa o rival com densidade variável",{"Ultron":8},5,0,"protocolo","#8fe9ff"]]},
 "Ronin":{de:"Gavião Arqueiro",tema:"ronin",rar:"raro",s:[4,8,4,7,10,2],simbolo:"⚔",golpes:[
  ["Lâmina do Ronin",7,"um corte seco de katana",{},0,0,"katana1","#ff5a5a"],
  ["Emboscada",8,"+14 de dano em quem acabou de entrar em campo",{},3,3,"emboscada","#b06bff"],
  ["Dança das lâminas",13,"uma sequência de cortes sem piedade",{"Mercenário":8},5,0,"danca","#ff3355"]]},
 [DINASTIA]:{de:"Feiticeira Escarlate",tema:"dinastia",rar:"lend",s:[3,5,4,8,4,10],simbolo:"♕",passiva:["Chega de mutantes","ao cair, apaga a passiva de todos os rivais por 10 rodadas"],golpes:[
  ["Hex",7,"um feitiço de probabilidade",{},0,0,"hex","#ff4a8d"],
  ["Realidade alterada",9,"reescreve o que o rival vê e às vezes confunde",{"Magneto":6},3,5,"realidade","#ff2a6d"],
  ["Reescrever o mundo",14,"o mundo inteiro muda em volta do rival",{"Doutor Estranho":8},6,0,"mundo","#ff1f4f"]]},
 [COSMICO]:{de:"Justiceiro",tema:"cosmico",rar:"epico",s:[7,7,7,6,9,8],simbolo:"☠",passiva:["Sem saída","enquanto está em campo, o rival não pode trocar"],golpes:[
  ["Corrente cósmica",6,"chicoteia com uma corrente feita de estrelas",{},0,0,"corrente","#59e1ff"],
  ["Moto estelar",7,"atropela deixando um rastro de fogo azul e às vezes queima",{},3,5,"moto","#3fa9ff"],
  ["Julgamento cósmico",11,"a penitência do universo cai sobre o rival",{"Thanos":8},5,0,"julgamento","#8ff0ff"]]},
 [MILES]:{de:"Homem-Aranha",tema:"miles",rar:"epico",s:[7,8,6,7,7,7],simbolo:"🕷",passiva:["Camuflagem","ao entrar em campo fica invisível: o próximo golpe contra ele erra"],golpes:[
  ["Disparo de teia",4,"um tiro rápido de teia",{},0,0,"disparo","#ffffff"],
  ["Choque venom",5,"descarga bioelétrica que às vezes paralisa",{"Venom":6},3,8,"venom1","#ffe23d"],
  ["Mega choque venom",8,"solta toda a bioeletricidade de uma vez",{"Rhino":8},5,0,"venom2","#ff2a2a"]]},
};
for(const [n,v] of Object.entries(NOVAS)){
 const b=HEROIS.find(h=>h.n===v.de),h={n,var:v.de,s:v.s,t:b.t};
 HEROIS.push(h);VARIANTES[v.de]=n;RAR_VAR[n]=v.rar;TEMAS[n]=v.tema;SIMBOLO[n]=v.simbolo;
 if(v.passiva)PASSIVAS[n]=v.passiva;
 SKILLS[n]=v.golpes.map(g=>g.slice(0,4));
 for(const [g,,,,c,pena,fx,cor] of v.golpes){CUSTOS[g]=c;if(pena)PENA[g]=pena;FX[g]=[fx,cor];if(c)RECARGA[g]=c>4?3:2;NOVIDADES.push(g)}
 ARENAS.forEach(a=>{if(a.m[v.de])a.m[n]=a.m[v.de]});
 SINERGIAS.forEach(s=>{if(s.m.includes(v.de))s.m.push(n)});
 Object.values(DE_TIPO).forEach(l=>{if(l.includes(v.de))l.push(n)});
 NOVIDADES.push(n);
}
CONTROLE.push("Choque venom");
Object.assign(EXTRA,{"Emboscada":"+14 contra quem acabou de entrar"});
FX["Adaptação"]=["adaptacao","#8fe9ff"];FX["Chega de mutantes!"]=["mutantes","#ff2a6d"];
/* Visão Branco: escolhe um tipo forte contra o rival (se o dele já for, mantém) */
const tipoContra=(h,rival)=>{const r=tipoDe(rival.n),eu=RODA.find(t=>DE_TIPO[t].includes(h.n));return forteContra(eu).includes(r)?eu:RODA.find(t=>forteContra(t).includes(r))};
/* mudou de tipo? devolve o aviso para a tela */
function adaptar(h,rival){
 if(pas(h)!==BRANCO)return null;
 const antes=tipoDe(h.n),novo=tipoContra(h,rival);
 if(!novo||novo===antes)return null;
 (G.adapt??={})[h.n]=novo;return`◈ <b>${h.n}</b> se adaptou: agora é do tipo <b>${TIPOS[novo][0]}</b>.`;
}
/* ao cair, a Dinastia M apaga as passivas do outro time */
function chegaDeMutantes(caida,p,rodadas){
 if(pas(caida)!==DINASTIA)return null;
 (G.mudo??=[0,0])[1-p]=rodadas;if(G.adapt)for(const x of G.time[1-p])delete G.adapt[x.n];
 return`♕ <b>${caida.n}</b>: “<b>Chega de mutantes!</b>” Os rivais perdem as passivas por 10 rodadas.`;
}
const passarRodada=()=>{if(G.mudo)G.mudo=G.mudo.map(n=>Math.max(0,n-1))};
/* o que aparece por cima da carta */
const oculto=(e,h)=>e.invisivel?"invisível":e.intangivel?"intangível":"";

/* ===== efeitos das variantes novas ===== */
Object.assign(NOVOS,{
 adaptacao({x,t,A,larg,alt,linha,circ}){
  const y=A[1]-alt*.6+t*alt*1.2;x.lineWidth=4;linha([[A[0]-larg*.6,y],[A[0]+larg*.6,y]]);
  x.lineWidth=2;for(let i=0;i<14;i++){const g=i*.449+t*5,r=larg*.62;x.strokeRect(A[0]+r*Math.cos(g)-6,A[1]+r*Math.sin(g)*1.3-6,12,12)}
  if(t>.5)circ(A,(t-.5)*larg*1.6);
  x.font="26px Anton,Impact,sans-serif";x.textAlign="center";x.lineJoin="round";x.lineWidth=6;x.strokeStyle="#14182e";x.strokeText("ADAPTAÇÃO",A[0],A[1]-alt*.62);x.fillStyle="#8fe9ff";x.fillText("ADAPTAÇÃO",A[0],A[1]-alt*.62)},
 mutantes({x,t,A,B,W,H,larg,linha,circ}){
  const f=fundoCena(x,W,H,t,"#1c0010",.85),c=[W/2,H*.4];
  if(t<.45){x.fillStyle="#ff2a6d";for(let i=0;i<60;i++){const g=i*.7+t*9,r=(1-t/.45)*220+(i%5)*8+10;x.beginPath();x.arc(c[0]+r*Math.cos(g),c[1]+r*Math.sin(g),4,0,7);x.fill()}}
  else{const u=(t-.45)/.55;x.strokeStyle="#ff2a6d";for(let i=0;i<5;i++){x.lineWidth=14*(1-u)+1;circ(c,Math.max(0,u*1.5-i*.1)*Math.max(W,H))}
   x.font=`${Math.min(58,W/7.5)}px Anton,Impact,sans-serif`;x.textAlign="center";x.fillStyle="#fff";x.shadowColor="#ff2a6d";x.shadowBlur=30;
   const s=u<.12?2-u/.12:1;x.save();x.translate(...c);x.scale(s,s);x.fillText("CHEGA DE",0,-6);x.fillText("MUTANTES!",0,Math.min(58,W/7.5));x.restore()}
  x.globalAlpha=f},
 feixe({x,t,A,B,linha,circ,estouro}){
  const u=Math.min(1,t/.4),p=[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u];x.lineWidth=16*(1-t*.5);linha([A,p]);x.strokeStyle="#8fe9ff";x.lineWidth=5;linha([A,p]);if(u===1){circ(B,(t-.4)*180);estouro(B,16)}},
 analise({x,t,A,B,larg,alt,linha,circ}){
  const u=Math.min(1,t/.45),s=1.8-u;x.lineWidth=3;x.strokeRect(B[0]-larg*.35*s,B[1]-alt*.35*s,larg*.7*s,alt*.7*s);circ(B,30*s);linha([[B[0]-larg*.5,B[1]],[B[0]+larg*.5,B[1]]]);linha([[B[0],B[1]-alt*.5],[B[0],B[1]+alt*.5]]);
  if(u===1){const fx=x.fillStyle;x.font="17px Anton,Impact,sans-serif";x.textAlign="center";x.lineWidth=5;x.strokeStyle="#14182e";const tx=Math.max(80,Math.min(innerWidth-80,B[0]));x.strokeText("FALHA ENCONTRADA",tx,B[1]+alt*.44);x.fillText("FALHA ENCONTRADA",tx,B[1]+alt*.44);x.fillStyle=fx;x.globalAlpha=Math.max(0,1-(t-.45)*2);x.fillRect(B[0]-10,B[1]-10,20,20)}},
 protocolo({x,t,A,B,W,H,larg,alt,linha,circ,estouro}){
  for(let i=0;i<4;i++){const u=Math.min(1,Math.max(0,t*2.4-i*.18));if(!u)continue;x.globalAlpha=.3+i*.23;const p=[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u];x.save();x.translate(...p);x.rotate(.78+t*4);x.lineWidth=3;x.strokeRect(-30,-30,60,60);x.strokeRect(-14,-14,28,28);x.restore()}
  x.globalAlpha=1;if(t>.55){const v=(t-.55)/.45;x.lineWidth=20*(1-v)+2;linha([[B[0]-200,B[1]-200*v],[B[0]+200,B[1]+200*v]]);linha([[B[0]-200,B[1]+200*v],[B[0]+200,B[1]-200*v]]);estouro(B,30+v*130);circ(B,v*220)}},
 katana1({x,t,B,larg,linha,estouro}){
  const u=Math.min(1,t/.4),a=[B[0]+larg*.7,B[1]-larg*.7],b=[B[0]-larg*.7,B[1]+larg*.7];x.strokeStyle="#fff";x.lineWidth=12*(1-t)+2;linha([a,[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]]);if(u===1){x.strokeStyle="#ff5a5a";estouro(B,14+(t-.4)*90)}},
 emboscada({x,t,A,B,larg,alt,linha,circ}){
  x.fillStyle="#12071c";for(let i=0;i<22;i++){const v=Math.min(1,t*3);x.globalAlpha=Math.max(0,.8-t);x.beginPath();x.arc(B[0]+Math.sin(i*2.4)*larg*.7*v,B[1]+Math.cos(i*3.1)*alt*.5*v,26-i%5*3,0,7);x.fill()}
  if(t>.45){const v=Math.min(1,(t-.45)*5);x.globalAlpha=1-Math.max(0,t-.7)*3;x.strokeStyle="#fff";x.lineWidth=8;linha([[B[0]-larg*.7,B[1]],[B[0]-larg*.7+larg*1.4*v,B[1]-12]]);x.strokeStyle="#b06bff";x.lineWidth=3;circ(B,v*larg*.6)}},
 danca({x,t,B,W,H,larg,alt,linha,estouro}){
  for(let i=0;i<9;i++){const d=t-.08-i*.075;if(d<0||d>.35)continue;const g=i*2.3,r=larg*.9,u=Math.min(1,d*9);x.globalAlpha=1-d/.35;x.strokeStyle=i%2?"#fff":"#ff3355";x.lineWidth=7;const a=[B[0]+r*Math.cos(g),B[1]+r*Math.sin(g)];linha([a,[a[0]-2*r*Math.cos(g)*u,a[1]-2*r*Math.sin(g)*u]])}
  x.globalAlpha=1;if(t>.7){x.strokeStyle="#ff3355";estouro(B,40+(t-.7)*400)}},
 hex({x,t,A,B,larg,linha,circ,entre,estouro}){
  const u=Math.min(1,t/.45);for(let i=0;i<14;i++){const p=entre(Math.max(0,u-i*.035));x.fillStyle=i%2?"#ff4a8d":"#ff1f4f";x.beginPath();x.arc(p[0]+Math.sin(i+t*14)*18,p[1]+Math.cos(i+t*14)*18,15-i*.8,0,7);x.fill()}
  if(u===1){const v=(t-.45)/.55,r=larg*.3+v*larg*.35;x.lineWidth=5;for(const d of[0,.524])linha(Array.from({length:7},(_,i)=>{const g=i*1.047+d+v*2.5;return[B[0]+r*Math.cos(g),B[1]+r*Math.sin(g)]}));circ(B,r*.55);estouro(B,20+v*40)}},
 realidade({x,t,B,larg,alt,linha}){
  const v=Math.min(1,t*2);x.lineWidth=3;for(let i=0;i<9;i++){const y=B[1]-alt*.55+i*alt*.13,d=Math.sin(t*22+i*1.7)*34*v*(1-t*.5);x.globalAlpha=.9-t*.4;x.fillStyle=i%2?"#ff2a6d55":"#8a2be255";x.fillRect(B[0]-larg*.5+d,y,larg,alt*.09);linha([[B[0]-larg*.5-d,y],[B[0]+larg*.5-d,y]])}},
 mundo({x,t,A,B,W,H,larg,linha,circ,estouro}){
  const f=fundoCena(x,W,H,t,"#170008",.82);x.strokeStyle="#ff1f4f";
  for(let i=0;i<14;i++){const g=i*.449+t,L=Math.max(W,H)*Math.min(1,t*2.2),p=[B[0],B[1]];const q=Array.from({length:6},(_,k)=>[p[0]+L*k/5*Math.cos(g)+(k?Math.sin(i*k*3.7)*30:0),p[1]+L*k/5*Math.sin(g)+(k?Math.cos(i*k*2.1)*30:0)]);x.lineWidth=2+i%3;linha(q)}
  if(t>.55){const v=(t-.55)/.45;for(let i=0;i<40;i++){const g=i*2.39,d=v*(90+i%7*45);x.save();x.translate(B[0]+d*Math.cos(g),B[1]+d*Math.sin(g)+v*v*90);x.rotate(g+v*6);x.fillStyle=i%3?"#ff4a8d":"#fff";x.globalAlpha=(1-v)*f;x.beginPath();x.moveTo(-14,-8);x.lineTo(16,0);x.lineTo(-4,14);x.fill();x.restore()}x.fillStyle="#fff";estouro(B,30+v*160)}
  x.globalAlpha=f},
 corrente({x,t,A,B,circ,estouro}){
  const u=Math.min(1,t/.42);x.lineWidth=4;for(let i=0;i<=22*u;i++){const k=i/22,p=[A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k+Math.sin(k*9-t*16)*28*(1-k*.6)];x.beginPath();x.ellipse(p[0],p[1],11,6,i%2?.6:-.6,0,7);x.stroke()}if(u===1){x.strokeStyle="#fff";estouro(B,14+(t-.42)*100)}},
 moto({x,t,A,B,W,larg,linha,circ,estouro}){
  const u=Math.min(1,t/.55),s=A[0]<B[0]?1:-1,de=s>0?-60:W+60,px=de+(B[0]-de)*u,py=B[1]+20,f=1-Math.max(0,t-.6)*2.5;
  for(let i=0;i<30;i++){x.globalAlpha=(1-i/30)*f*.85;x.fillStyle=i%2?"#3fa9ff":"#c9f4ff";x.beginPath();x.arc(px-s*(34+i*7),py+10+Math.sin(i*2+t*30)*(3+i*.4),Math.max(0,15-i*.42),0,7);x.fill()}
  x.globalAlpha=Math.max(0,f);x.shadowBlur=6;const P=(a,b)=>[px+s*a,py+b];
  for(const o of[-42,44]){x.fillStyle="#0b1630";x.beginPath();x.arc(...P(o,14),23,0,7);x.fill();x.lineWidth=5;circ(P(o,14),23);x.lineWidth=2;for(let i=0;i<4;i++){const g=i*.785+t*40;linha([P(o+20*Math.cos(g),14+20*Math.sin(g)),P(o-20*Math.cos(g),14-20*Math.sin(g))])}x.fillStyle="#fff";x.beginPath();x.arc(...P(o,14),5,0,7);x.fill()}
  x.fillStyle="#59c8ff";x.beginPath();[[-46,-12],[-18,-6],[-6,-18],[20,-16],[34,-2],[14,10],[-16,10]].forEach((q,i)=>x[i?"lineTo":"moveTo"](...P(...q)));x.closePath();x.strokeStyle="#14182e";x.lineWidth=4;x.stroke();x.fill();x.strokeStyle="#c9f4ff";x.lineWidth=5;
  linha([P(20,-16),P(44,14)]);linha([P(20,-16),P(24,-32),P(38,-34)]);x.fillStyle="#fff";x.beginPath();x.arc(...P(34,-10),7,0,7);x.fill();x.shadowBlur=18;
  if(t>.55){x.globalAlpha=Math.max(0,1-(t-.55)*2);estouro(B,30+(t-.55)*220);circ(B,(t-.55)*200)}},
 julgamento({x,t,A,B,W,H,larg,alt,linha,circ,estouro}){
  const f=fundoCena(x,W,H,t,"#020916",.86);x.fillStyle="#fff";for(let i=0;i<70;i++){x.globalAlpha=f*(.3+.7*Math.abs(Math.sin(t*6+i)));x.fillRect(i*97%W,i*53%H,2,2)}x.globalAlpha=f;
  const c=[B[0],Math.max(130,B[1]-alt*1.1)];x.strokeStyle="#59e1ff";x.lineWidth=5;const r=Math.min(1,t*2.5)*70;circ(c,r);circ(c,r*.55);for(let i=0;i<8;i++){const g=i*.785+t*3;linha([[c[0]+r*.55*Math.cos(g),c[1]+r*.55*Math.sin(g)],[c[0]+r*Math.cos(g),c[1]+r*Math.sin(g)]])}
  if(t>.55){const v=(t-.55)/.45;x.lineWidth=60*(1-v)+6;linha([c,B]);x.strokeStyle="#fff";x.lineWidth=18*(1-v)+2;linha([c,B]);x.globalAlpha=(1-v)*.7;x.fillStyle="#bff6ff";x.fillRect(0,0,W,H);x.globalAlpha=1-v;estouro(B,50+v*200);circ(B,v*280)}
  x.globalAlpha=f},
 disparo({x,t,A,B,linha,circ,entre}){
  const u=Math.min(1,t/.4),p=entre(u);x.lineWidth=4;linha([A,p]);x.beginPath();x.arc(...p,11,0,7);x.fill();
  if(u===1){const r=18+Math.min(1,(t-.4)*5)*34;x.lineWidth=3;for(let i=0;i<8;i++){const g=i*.785;linha([B,[B[0]+r*Math.cos(g),B[1]+r*Math.sin(g)]])}for(const k of[.45,.8])linha(Array.from({length:9},(_,i)=>[B[0]+r*k*Math.cos(i*.785),B[1]+r*k*Math.sin(i*.785)]))}},
 venom1({x,t,A,B,larg,alt,linha,circ}){
  if(t<.35){x.lineWidth=4;for(let i=0;i<3;i++)zig(linha,A,B,11,60)}
  else{x.lineWidth=3;for(let i=0;i<6;i++){const g=Math.random()*7;zig(linha,B,[B[0]+larg*.6*Math.cos(g),B[1]+alt*.45*Math.sin(g)],7,30)}circ(B,(t-.35)*170)}},
 venom2({x,t,A,B,W,H,larg,alt,linha,circ,estouro}){
  const f=fundoCena(x,W,H,t,"#0b0303",.84);
  if(t<.5){const u=t/.5;for(let i=0;i<10;i++){const g=i*.628+t*8,r=(1-u)*200+40;x.strokeStyle=i%2?"#ff2a2a":"#ffe23d";x.lineWidth=3;zig(linha,[A[0]+r*Math.cos(g),A[1]+r*Math.sin(g)],A,7,28)}x.fillStyle="#ffe23d";x.beginPath();x.arc(...A,10+u*38,0,7);x.fill()}
  else{const v=(t-.5)/.5;for(let i=0;i<5;i++){x.strokeStyle=i%2?"#fff":i%4?"#ffe23d":"#ff2a2a";x.lineWidth=(11-i*2)*(1-v)+2;zig(linha,A,B,14,90)}x.fillStyle="#ff3b2a";x.globalAlpha=(1-v)*.5;x.fillRect(0,0,W,H);x.globalAlpha=1-v;x.fillStyle="#fff2a8";estouro(B,50+v*180);circ(B,v*260)}
  x.globalAlpha=f},
});
Object.assign(ACERTO,{adaptacao:.3,mutantes:.45,feixe:.4,analise:.45,protocolo:.56,katana1:.4,emboscada:.47,danca:.7,hex:.45,realidade:.4,mundo:.56,corrente:.42,moto:.55,julgamento:.58,disparo:.4,venom1:.35,venom2:.52});
Object.assign(SAIDA,{adaptacao:"magia",mutantes:"magia",feixe:"magia",analise:"magia",protocolo:"vento",katana1:"vento",emboscada:"vento",danca:"vento",hex:"magia",realidade:"magia",mundo:"magia",corrente:"vento",moto:"fogo",julgamento:"asgard",disparo:"vento",venom1:"eletrico",venom2:"eletrico"});
Object.assign(IMPACTO,{adaptacao:"escudo",mutantes:"asgard",feixe:"explosao",analise:"escudo",protocolo:"corte",katana1:"corte",emboscada:"corte",danca:"corte",hex:"explosao",realidade:"explosao",mundo:"explosao",corrente:"soco",moto:"explosao",julgamento:"explosao",disparo:"soco",venom1:"eletrico",venom2:"explosao"});
CENAS.push("mutantes","danca","mundo","julgamento","venom2");
EPICAS.push("Chega de mutantes!","Protocolo de eliminação","Dança das lâminas","Reescrever o mundo","Julgamento cósmico","Mega choque venom");

/* efeitos destas variantes: miram a imagem da carta e têm contorno escuro, para aparecer no fundo claro */
const MIRA_ARTE=["adaptacao","feixe","analise","protocolo","katana1","emboscada","danca","hex","realidade","mundo","corrente","moto","julgamento","disparo","venom1","venom2"];
const contornar=(x,f)=>(...a)=>{x.save();x.strokeStyle="#14182e";x.lineWidth+=4;x.shadowBlur=0;f(...a);x.restore();f(...a)};

/* ===== molduras (mesmo estilo das outras variantes) ===== */
Object.assign(ENFEITES,{
 branco:'<i class="faixa cima">◈ SINTOZOIDE ◈</i><i class="joia-b e"></i><i class="joia-b d"></i>',
 ronin:'<i class="lamina e"></i><i class="lamina d"></i><i class="faixa baixo">RONIN ⚔</i>',
 dinastia:'<i class="coroa">♛</i><i class="hex e">✦</i><i class="hex d">✦</i><i class="faixa baixo">DINASTIA M</i>',
 cosmico:'<i class="caveira">☠</i><i class="elos e"></i><i class="elos d"></i><i class="faixa baixo">SEM SAÍDA</i>',
 miles:'<i class="teia a"></i><i class="teia b"></i><i class="zap e">⚡</i><i class="zap d">⚡</i><i class="faixa cima">BROOKLYN</i>',
});
