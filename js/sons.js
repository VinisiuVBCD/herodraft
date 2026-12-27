/* ===== SONS: gerados na hora, sem arquivos ===== */
let SOM=true,AC=null,RUIDO=null;
try{SOM=localStorage.getItem("leilao-som")!=="0"}catch{}
function contexto(){
 if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C();
  RUIDO=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=RUIDO.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 if(AC.state==="suspended")AC.resume();return AC;
}
/* nota com deslizamento de f até fim; ruído filtrado */
function tom(f,fim,dur,onda="sine",vol=.2,em=0){const t=AC.currentTime+em,o=AC.createOscillator(),g=AC.createGain();o.type=onda;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,fim),t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+dur)}
function chiado(f,fim,dur,vol=.25,em=0,tipo="lowpass"){const t=AC.currentTime+em,s=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain();s.buffer=RUIDO;q.type=tipo;q.frequency.setValueAtTime(f,t);q.frequency.exponentialRampToValueAtTime(Math.max(40,fim),t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(q).connect(g).connect(AC.destination);s.start(t);s.stop(t+dur)}
const SONS={
 soco(){chiado(900,120,.14,.4);tom(150,50,.16,"sine",.4)},
 corte(){chiado(6000,1500,.12,.25,0,"highpass");chiado(6000,1500,.12,.2,.09,"highpass")},
 tiro(){for(let i=0;i<3;i++){chiado(3500,300,.07,.3,i*.09);tom(220,60,.07,"square",.1,i*.09)}},
 explosao(){chiado(2500,60,.7,.5);tom(90,30,.6,"sine",.45)},
 eletrico(){for(let i=0;i<7;i++)tom(200+Math.random()*1500,100+Math.random()*900,.05,"sawtooth",.09,i*.04);chiado(5000,2000,.3,.15,0,"highpass")},
 feixe(){tom(900,180,.4,"sawtooth",.12);tom(1350,270,.4,"square",.05)},
 magia(){[523,659,784,1046].forEach((f,i)=>tom(f,f*1.02,.3,"triangle",.11,i*.06))},
 fogo(){chiado(400,2400,.25,.3);chiado(2400,300,.45,.25,.2)},
 vento(){chiado(300,2600,.35,.3,0,"bandpass");chiado(2600,300,.35,.25,.25,"bandpass")},
 escudo(){tom(880,860,.35,"triangle",.18);tom(1320,1290,.3,"sine",.1)},
 /* "fuosh" do golpe no vazio: o ar sobe, passa e some */
 erro(){const n=AC.currentTime,s=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain();s.buffer=RUIDO;q.type="bandpass";q.Q.value=1.4;
  q.frequency.setValueAtTime(350,n);q.frequency.exponentialRampToValueAtTime(2200,n+.16);q.frequency.exponentialRampToValueAtTime(300,n+.45);
  g.gain.setValueAtTime(.001,n);g.gain.exponentialRampToValueAtTime(.8,n+.15);g.gain.exponentialRampToValueAtTime(.001,n+.45);
  s.connect(q).connect(g).connect(AC.destination);s.start(n);s.stop(n+.46)},
 queda(){tom(220,40,.6,"sawtooth",.18);chiado(600,60,.4,.3,.25)},
 vitoria(){[392,523,659,784].forEach((f,i)=>tom(f,f,i===3?.5:.14,"square",.09,i*.13))},
 lance(){tom(660,990,.09,"triangle",.14)},
 martelo(){chiado(1800,200,.09,.4);tom(190,90,.12,"square",.2);chiado(1800,200,.09,.3,.14);tom(190,90,.12,"square",.15,.14)},
 asgard(){[262,330,392,523,659].forEach((f,i)=>tom(f,f,.9,"triangle",.09,i*.08))},
};
function som(n){if(!SOM)return;try{if(contexto())SONS[n]()}catch{}}
/* qual som combina com cada desenho */
const SOM_DE={cosmico:"feixe",esmagar:"explosao",asgard:"asgard",nuvem:"eletrico",raio:"eletrico",choque:"eletrico",faisca:"eletrico",sobrecarga:"eletrico",armadilha:"eletrico",
 fogo:"fogo",fenix:"fogo",canhao:"explosao",nova:"explosao",colapso:"explosao",sobrevivente:"corte",garras:"corte",gastas:"corte",adamantium:"corte",furia:"corte",adagas:"corte",penas:"corte",punhalada:"corte",cartas:"corte",
 tiros:"tiro",mira:"tiro",duplofeixe:"feixe",prancha:"vento",ciclone:"vento",neve:"vento",sonico:"vento",veloz:"vento",
 pancada:"escudo",formacao:"escudo",rainha:"escudo",onda:"escudo",empatia:"magia",runa:"magia",duplicata:"magia",espiral:"magia",sono:"magia",abissal:"magia",erguer:"magia",toque:"magia"};
document.addEventListener("click",()=>{if(SOM)try{contexto()}catch{}},{once:true});
const botaoSom=document.createElement("button");botaoSom.id="som";
const rotuloSom=()=>{botaoSom.textContent=SOM?"🔊 Som":"🔇 Mudo";botaoSom.setAttribute("aria-pressed",SOM)};
botaoSom.onclick=()=>{SOM=!SOM;try{localStorage.setItem("leilao-som",SOM?"1":"0")}catch{}rotuloSom();som("lance")};
rotuloSom();document.querySelector("header")?.append(botaoSom);
/* leilão: toca quando sobe o lance ou quando o lote é vendido (vale também para o convidado) */
let OUVIDO=null;
function somLeilao(){
 const agora={fase:G.fase,i:G.i,preco:G.preco};
 if(OUVIDO?.fase==="leilao"){if(agora.i>OUVIDO.i)som("martelo");else if(agora.fase==="leilao"&&agora.preco>OUVIDO.preco)som("lance")}
 OUVIDO=agora;
}
