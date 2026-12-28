/* ===== FUNDOS DAS ARENAS: cenários desenhados em SVG, bem transparentes ===== */
const ret=(x,y,w,h,c,extra="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${extra}/>`;
const cir=(x,y,r,c,extra="")=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${extra}/>`;
const pol=(p,c,extra="")=>`<polygon points="${p}" fill="${c}" ${extra}/>`;
const via=(d,c,w,extra="")=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${extra}/>`;
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
/* largura do desenho: 400 no celular, mais larga no PC, para não precisar esticar nem cortar */
let LW=400;
const sobra=()=>(LW-400)/2;
const centro=s=>`<g transform="translate(${sobra()},0)">${s}</g>`;
/* repete o trecho para os dois lados até cobrir a tela */
const mosaico=(periodo,s)=>{const n=Math.ceil(sobra()/periodo);return rep(n*2+1,k=>`<g transform="translate(${sobra()+(k-n)*periodo},0)">${s}</g>`)};
const estrelas=c=>rep(70,i=>cir((i*97)%400,(i*53)%520,i%7?1.2:2.4,c));
const predios=(base,cor,luz,alturas)=>alturas.map((h,i)=>{const x=i*44-4;return ret(x,base-h,40,h+200,cor)+rep(Math.floor(h/26),j=>ret(x+7,base-h+10+j*24,8,11,(i+j)%3?luz:cor)+ret(x+24,base-h+10+j*24,8,11,(i*j)%4?luz:cor))}).join("");
const CENARIOS={
 "Nova York":()=>[["#1d3b72","#f29c52"],centro(cir(310,190,46,"#ffd27a"))+mosaico(440,predios(640,"#2b3358","#ffd970",[210,330,260,420,230,360,190,300,250,340]))],
 "Wakanda":()=>[["#3b1670","#ff9a3d"],centro(cir(200,260,80,"#ffd05a"))+mosaico(400,pol("0,520 90,330 170,520","#2f1a52")+pol("120,540 260,300 400,540","#241244")+rep(5,i=>{const x=40+i*80,h=150+(i%3)*60;return pol(`${x-18},640 ${x-7},${640-h} ${x},${610-h} ${x+7},${640-h} ${x+18},640`,"#120a26")+ret(x-3,660-h,6,h-30,"#b46bff")})+ret(0,630,400,70,"#160d2c"))],
 "Asgard":()=>[["#0f2a66","#ffd9a0"],mosaico(400,estrelas("#fff"))+(LW>500?mosaico(400,rep(3,i=>ret(8+i*22,560-i%2*40,16,90+i%2*40,"#a8781a")+pol(`${4+i*22},${560-i%2*40} ${16+i*22},${530-i%2*40} ${28+i*22},${560-i%2*40}`,"#d9b552"))):"")+centro(rep(9,i=>{const d=Math.abs(i-4),h=330-d*52,x=200+(i-4)*40;return ret(x-15,600-h,30,h,d%2?"#c48a10":"#f2bd2e")+pol(`${x-20},${600-h} ${x},${540-h} ${x+20},${600-h}`,"#ffdd6e")}))+["#ff4d4d","#ffb02e","#ffe94d","#4dd96a","#3fc4ff","#8a5cff"].map((c,i)=>via(`M-20 ${640+i*9} Q${LW/2} ${560+i*9} ${LW+20} ${640+i*9}`,c,9)).join("")],
 "Sanctum Sanctorum":()=>[["#2a0f3f","#8a3b16"],mosaico(390,rep(3,i=>via(`M${30+i*130} 640 V300 Q${70+i*130} 210 ${110+i*130} 300 V640`,"#e8a13a",8))+rep(12,i=>ret(34+(i%3)*130,340+Math.floor(i/3)*70,72,9,"#6b3410")+rep(6,j=>ret(38+(i%3)*130+j*11,304+Math.floor(i/3)*70+(j%3)*5,8,36-(j%3)*5,["#a8322c","#2f6b8a","#c9a227"][(i+j)%3])))+rep(9,i=>{const x=30+i*43,y=120+(i*67)%140;return ret(x,y,7,26,"#f3e6c4")+cir(x+3.5,y-7,6,"#ffb02e")}))],
 "Floresta canadense":()=>[["#0e2b45","#7fb3a0"],centro(cir(90,150,42,"#f4f7ff"))+mosaico(400,pol("0,430 110,250 230,430","#48708a")+pol("150,430 290,220 420,430","#3a5d78")+[["#1f4a3f",500,13,1],["#12332b",590,10,1.4],["#081f1a",690,8,1.9]].map(([c,y,n,s],k)=>rep(n,i=>{const x=i*400/(n-1)+(k%2)*14;return rep(3,j=>pol(`${x-24*s+j*4},${y-j*28*s} ${x},${y-(62+j*28)*s} ${x+24*s-j*4},${y-j*28*s}`,c))})+ret(0,y,400,200,c)).join(""))],
 "Latvéria":()=>[["#0b1210","#3f7a55"],mosaico(480,rep(6,i=>`<ellipse cx="${i*80}" cy="${90+(i%2)*40}" rx="80" ry="30" fill="#24332c"/>`))+mosaico(400,pol("-10,700 60,540 150,700","#0d1512")+pol("250,700 350,520 420,700","#0d1512"))+centro(via("M300 90 L270 170 L295 170 L262 260","#c9ffd8",5)+pol("20,700 80,470 320,470 380,700","#101a16")+ret(90,360,220,130,"#1b2a23")+rep(4,i=>{const x=80+i*72,h=i%3?190:250;return ret(x,490-h,36,h,"#22342b")+pol(`${x-7},${490-h} ${x+18},${430-h} ${x+43},${490-h}`,"#0e1813")+ret(x+13,515-h,10,18,"#8dffb0")})+rep(8,i=>ret(92+i*28,350,16,14,"#1b2a23")))],
 "Sakaar":()=>[["#3a1c5c","#d9772f"],centro(cir(90,140,50,"#ff6f91")+cir(320,210,28,"#8fe3ff")+`<ellipse cx="230" cy="100" rx="52" ry="24" fill="none" stroke="#b8fff2" stroke-width="8"/>`)+mosaico(432,rep(8,i=>{const x=i*54-10,h=120+(i*71)%180;return pol(`${x},640 ${x+9},${640-h} ${x+28},${660-h} ${x+40},${625-h} ${x+52},640`,i%2?"#4a2b33":"#633626")+cir(x+25,650-h*.6,9,"#ffcf4d")}))+centro(`<ellipse cx="200" cy="660" rx="260" ry="60" fill="#2c1620"/>`+via("M20 650 Q200 560 380 650","#ffcf4d",7))],
 "Genosha":()=>[["#2a1a2e","#c65a3a"],centro(cir(290,230,60,"#ff8a4d"))+mosaico(434,rep(7,i=>{const x=i*62-8,h=130+(i*83)%200;return pol(`${x},640 ${x},${640-h} ${x+14},${660-h} ${x+22},${630-h} ${x+34},${670-h} ${x+48},${645-h} ${x+48},640`,"#2b1f2c")+rep(3,j=>ret(x+10,665-h+j*34,10,16,"#e0763f"))})+rep(5,i=>via(`M${40+i*90} 640 l${30-i*13} -${90+i*18}`,"#130d15",9))+ret(-10,625,460,80,"#170f19"))],
 "Knowhere":()=>[["#06061c","#3b1f66"],mosaico(400,estrelas("#cfe0ff"))+centro(cir(70,110,34,"#2fbfa8")+`<ellipse cx="200" cy="420" rx="170" ry="190" fill="#57506e"/>`+ret(110,540,180,110,"#57506e")+cir(140,400,46,"#160f2b")+cir(260,400,46,"#160f2b")+pol("200,440 178,505 222,505","#160f2b")+rep(7,i=>ret(122+i*23,570,10,60,"#160f2b"))+rep(40,i=>ret(60+(i*73)%290,260+(i*41)%340,5,5,i%3?"#ffc14d":"#6ff0ff")))],
 "Torre dos Vingadores":()=>[["#12365f","#9fd4f5"],mosaico(440,predios(660,"#33507a","#cfeaff",[150,200,120,160,110,180,170,230,140,190]))+centro(pol("140,660 158,180 222,120 262,200 270,660","#1d2f4d")+rep(17,i=>ret(160,220+i*26,98,9,i%4?"#7fd6ff":"#e8f8ff"))+pol("222,120 222,60 226,60 226,124","#1d2f4d")+pol("100,330 160,318 160,340 100,346","#1d2f4d"))],
 "Cozinha do Inferno":()=>[["#150a16","#8c2a1e"],mosaico(420,rep(5,i=>{const x=i*84-10,y=270+(i*97)%180;return ret(x,y,78,450,i%2?"#4a1f1c":"#5c2a20")+rep(20,j=>ret(x+10+(j%3)*23,y+18+Math.floor(j/3)*44,13,22,(i+j)%4?"#1c0d10":"#ffb84d"))+rep(5,j=>via(`M${x+6} ${y+48+j*44} h64 l-64 44`,"#0e0708",3))}))+centro(ret(300,150,56,62,"#2a1512")+pol("296,150 328,122 360,150","#2a1512")+via("M308 212 v70 M348 212 v70","#2a1512",6))+mosaico(420,rep(60,i=>via(`M${(i*67)%420} ${(i*113)%640} l-9 24`,"#b9d4ff",1.5)))],
};
const fundoDiv=document.createElement("div");fundoDiv.id="fundo";fundoDiv.setAttribute("aria-hidden","true");document.body.append(fundoDiv);
function fundo(n){
 if(!fundoDiv.isConnected)document.body.append(fundoDiv);
 const larg=Math.max(400,Math.round(700*innerWidth/innerHeight));
 if((fundoDiv.dataset.n||"")===(n||"")&&larg===LW)return;
 const mesma=fundoDiv.dataset.n===n;LW=larg;
 fundoDiv.dataset.n=n||"";
 if(!CENARIOS[n])return void(fundoDiv.style.backgroundImage="");
 const[[topo,baixo],corpo]=CENARIOS[n]();
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${LW} 700" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${topo}"/><stop offset="1" stop-color="${baixo}"/></linearGradient></defs>${ret(0,0,LW,700,"url(#c)")}${corpo}</svg>`;
 fundoDiv.style.backgroundImage=`url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
 if(!mesma){fundoDiv.classList.remove("entra");fundoDiv.offsetWidth;fundoDiv.classList.add("entra")}
}
/* janela redimensionada: redesenha o cenário na nova proporção */
addEventListener("resize",()=>fundo(fundoDiv.dataset.n));
