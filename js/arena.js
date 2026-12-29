/* ===== ARENA LIVRE: 3 ou 4 jogadores, 3 personagens cada, todos contra todos =====
   Separada do 1x1. As regras de cada golpe são as mesmas (resolver/posTurno), aplicadas a uma dupla por vez.
   AR.srv = partida (só no anfitrião) · AR.visao = o que este jogador pode ver */
const AR_VIDA=1.2,AR_MAO=3,AR_TIME=3,AR_PREFIXO="leilao-arena-",AR_LIMITE=20,AR_ABANDONO=30000,AR_PARTE=.4,AR_MUDO=6;
/* passivas que na Arena funcionam de outro jeito */
const arPassiva=n=>n===DINASTIA?[PASSIVAS[n][0],`ao cair, apaga a passiva de todos os rivais por ${AR_MUDO} rodadas`]:n===BRANCO?[PASSIVAS[n][0],"ao entrar em campo e antes de cada ataque, muda para um tipo com vantagem sobre o alvo"]:PASSIVAS[n];
let AR=null;
const arBase=h=>h.var||h.n;

/* ---------- motor da batalha ---------- */
function* motorArena(ev){
 const N=G.time.length,T=[...Array(N).keys()];
 const S=G.time.map(t=>t.map(h=>({h,hp:vidaMax(h),en:2,st:novoEstado(),jogou:false}))),idx=Array(N).fill(0),voltou=new Set(),feitos={};
 const at=p=>S[p][idx[p]],h=T.map(p=>at(p).h),hp=T.map(p=>at(p).hp),est=T.map(p=>at(p).st);
 const conta=n=>feitos[n]??={kos:0};
 const vivo=p=>S[p].some((x,i)=>(i===idx[p]?hp[p]:x.hp)>0);
 const rivais=p=>T.filter(q=>q!==p&&hp[q]>0);
 const reservas=p=>S[p].map((x,i)=>({n:x.h.n,hp:x.hp,max:vidaMax(x.h),en:x.en,ativo:i===idx[p]})).filter(x=>!x.ativo&&x.hp>0);
 const foto=(txt,fx)=>ev.push({txt,fx,h:h.map(x=>x.n),hp:[...hp],en:T.map(p=>at(p).en),de3:S.map((t,p)=>t.filter((x,i)=>(i===idx[p]?hp[p]:x.hp)>0).length),
  marcas:T.map(p=>marcas(est[p],h[p])),preso:est.map(e=>e.preso),oculto:T.map(p=>oculto(est[p])),adapt:{...G.adapt},arena:G.arena.n,mudo:G.mudo&&[...G.mudo]});
 const pendente=Array(N).fill(true);
 const chegou=p=>{est[p].novo=true;est[p].invisivel=pas(h[p])===MILES;pendente[p]=true};
 const entrar=(p,n)=>{
  const sai=at(p);sai.hp=hp[p];
  Object.assign(sai.st,{fogo:0,maldicao:0,preso:false,fraco:false,confuso:false,refletir:false,escudo:false,esquiva:false,cego:false,intangivel:false,recebido:0,ultima:"",herdado:false,invisivel:false,novo:false});
  const passa=pas(sai.h)==="Capitã Carter"&&sai.hp>0;
  idx[p]=S[p].findIndex(x=>x.h.n===n);h[p]=at(p).h;hp[p]=at(p).hp;est[p]=at(p).st;est[p].herdado=passa;chegou(p);
 };
 const adaptarTodos=()=>{for(const p of T){const r=rivais(p).sort((a,b)=>hp[b]-hp[a])[0];if(pendente[p]&&hp[p]&&r!==undefined){pendente[p]=false;const t=adaptar(h[p],h[r]);if(t)foto(t,{golpe:"Adaptação",de:p,para:p,dano:null})}}};
 /* roda uma parte das regras do 1x1 só com quem ataca (0) e o alvo (1) */
 /* quanto cada um tirou de cada um (queimadura e maldição contam para quem colocou): Hulk e Supremo dependem disso */
 const feridas={},fonte={};
 const ferida=(vitima,autor,n)=>{if(n>0&&autor&&autor!==vitima)(feridas[vitima]??={})[autor]=(feridas[vitima][autor]||0)+n};
 const EFEITOS=["fogo","maldicao","parasita"];
 const dupla=(a,d,f,turno)=>{
  const na=h[a].n,nd=h[d].n,antesA=hp[a],antesD=hp[d],marcas0=EFEITOS.map(k=>est[d][k]||0);
  const par=[a,d],h2=[h[a],h[d]],hp2=[hp[a],hp[d]],est2=[est[a],est[d]];
  const marca=(txt,fx)=>{[hp[a],hp[d]]=hp2;foto(txt,fx&&{...fx,de:fx.de===undefined?undefined:par[fx.de],para:fx.de===undefined?undefined:par[1-fx.de]})};
  f(h2,hp2,est2,marca);[hp[a],hp[d]]=hp2;at(a).hp=hp[a];at(d).hp=hp[d];
  if(turno)return ferida(na,fonte[na],antesA-hp[a]);
  EFEITOS.forEach((k,i)=>{if((est[d][k]||0)>marcas0[i])fonte[nd]=na});
  ferida(nd,na,antesD-hp[d]);ferida(na,nd,antesA-hp[a]);
 };
 const derrubou=Array(N).fill(null);
 for(const p of T)est[p].invisivel=pas(h[p])===MILES;
 foto("A arena abriu! Todos escolhem ao mesmo tempo.");adaptarTodos();
 for(let rodada=1;;rodada++){
  const pedidos=T.map(p=>{
   if(!hp[p])return null;
   const me=at(p),eu=est[p];
   if(me.jogou)me.en=Math.min(EMAX,me.en+1);me.jogou=true;
   const trancado=rivais(p).some(q=>pas(h[q])===COSMICO)&&reservas(p).length>0;
   return eu.preso?null:{quem:p,nome:h[p].n,recebido:eu.recebido,energia:me.en,ataques:opcoesTurno(h[p],eu,me.en),reservas:trancado?[]:reservas(p),trancado,alvos:rivais(p)};
  });
  ev[ev.length-1].en=T.map(p=>at(p).en);
  const esc=pedidos.some(Boolean)?yield{pedidos}:T.map(()=>null);
  const pri=T.map(p=>prioridade(h[p],esc[p]?.split("|")[0]));
  const ordem=T.filter(p=>hp[p]).map(p=>[p,Math.random()]).sort(([a,x],[b,y])=>pri[b]-pri[a]||h[b].s[1]-h[a].s[1]||x-y).map(x=>x[0]);
  for(const a of ordem){
   if(!hp[a])continue;
   if(T.filter(vivo).length<2)break;
   const eu=est[a],me=at(a);
   let[escolha,alvo]=(esc[a]||"").split("|"),cura="",d=alvo===undefined?null:+alvo;
   const regen={"Wolverine":5,"Velho Logan":2,"Deadpool":2,"Venom":4}[pas(h[a])];
   if(regen&&hp[a]<vidaMax(h[a])){const n=Math.min(regen,vidaMax(h[a])-hp[a]);hp[a]+=n;cura=` 💚 Fator de cura: +${n}.`}
   if(eu.preso){const como=eu.preso;eu.preso=false;eu.recebido=0;usar(eu);foto(`⛓ <b>${h[a].n}</b> está ${como} e perde a vez.${cura}`,{travado:como,quem:a,nome:h[a].n})}
   else if(!escolha){usar(eu)}
   else if(escolha==="@concentrar"){const antes=me.en;me.en=Math.min(EMAX,me.en+2);eu.recebido=0;usar(eu);foto(`🧘 <b>${h[a].n}</b> se concentra (+${me.en-antes} de energia extra).${cura}`)}
   else if(escolha.startsWith("@trocar:")){const saiu=h[a].n;entrar(a,escolha.slice(8));foto(`🔄 <b>${saiu}</b> sai e <b>${h[a].n}</b> entra.${cura}`)}
   else{
    if(custo(h[a],escolha)>me.en)escolha=SKILLS[h[a].n].find(k=>!custo(h[a],k[0]))[0];
    const k=golpe(h[a],escolha);me.en-=custo(h[a],k[0]);usar(eu,k[0]);
    if(!hp[d])foto(`💨 <b>${h[a].n}</b> mirou em quem já tinha caído e <b>perdeu a vez</b>.${cura}`);
    else{
     /* Visão Branco se adapta ao alvo escolhido antes de bater */
     const mudou=adaptar(h[a],h[d]);if(mudou)foto(mudou,{golpe:"Adaptação",de:a,para:a,dano:null});
     eu.vidaRival=hp[d]/vidaMax(h[d]);eu.ultimo=!reservas(a).length;eu.caidos=S[a].filter(y=>y.hp<=0).length;eu.contraNovo=est[d].novo;eu.kosRival=conta(h[d].n).kos;
     const r=calcular(h[a],h[d],k,hp[a],G.time[a],eu);eu.recebido=0;
     if(h[a].n===SUPREMO&&k[0]===G.roubado)G.roubado=null;
     const alvoNome=h[d].n;
     dupla(a,d,(h2,hp2,est2,marca)=>resolver(h2,hp2,est2,0,k,r,cura,(txt,fx)=>marca(fx?.golpe===k[0]?`🎯 em <b>${alvoNome}</b> · ${txt}`:txt,fx),(p,v)=>{const q=p?d:a;at(q).en=Math.max(0,Math.min(EMAX,at(q).en+v))}));
     if(!hp[d])derrubou[d]=a;if(!hp[a]&&d!==a)derrubou[a]=d;
    }
   }
   /* queimadura, maldição e Olho de Agamotto */
   const outro=d!==null&&d!==a&&(hp[d]||(pas(h[d])==="Doutor Estranho"&&!voltou.has(d)))?d:rivais(a)[0];
   if(outro!==undefined){
    const par=[a,outro],selo2={has:x=>voltou.has(par[x]),add:x=>voltou.add(par[x])};
    dupla(a,outro,(h2,hp2,est2,marca)=>posTurno(h2,hp2,est2,0,selo2,marca),true);
   }
   at(a).hp=hp[a];
  }
  for(const p of T)est[p].novo=false;
  /* arena longa demais: ela se fecha e machuca todo mundo */
  if(rodada>=AR_LIMITE&&T.filter(vivo).length>1){const dano=10+3*(rodada-AR_LIMITE);for(const p of T)if(hp[p]){hp[p]=Math.max(0,hp[p]-dano);at(p).hp=hp[p]}foto(`🔥 A arena está se fechando: todos em campo perdem <b>${dano} de vida</b>.`);
   for(const p of T)if(!hp[p]&&at(p).jogou!==null&&pas(h[p])==="Doutor Estranho"&&!voltou.has(p)){voltou.add(p);hp[p]=at(p).hp=25;foto(`⏳ <b>${h[p].n}</b> usa o <b>Olho de Agamotto</b>, volta no tempo e fica com 25 de vida.`,{golpe:"Olho de Agamotto",de:p,para:p,dano:null})}}
  const caidos=T.filter(p=>!hp[p]&&at(p).jogou!==null);
  for(const p of caidos){
   let fim=`💥 ${h[p].n} caiu.`;
   if(pas(h[p])===DINASTIA){G.mudo=T.map(q=>q===p?0:AR_MUDO);for(const q of T)if(q!==p)for(const x of G.time[q])delete G.adapt[x.n];foto(`♕ <b>${h[p].n}</b>: “<b>Chega de mutantes!</b>” Os rivais perdem as passivas por ${AR_MUDO} rodadas.`,{golpe:"Chega de mutantes!",de:p,para:p,dano:null})}
   const v=derrubou[p];
   if(v!==null&&hp[v])conta(h[v].n).kos++;
   /* Hulk e Supremo: não precisa do último golpe, precisa ter tirado boa parte da vida de quem caiu */
   for(const q of T)if(q!==p&&hp[q]&&(feridas[h[p].n]?.[h[q].n]||0)>=vidaMax(h[p])*AR_PARTE){
    if(pas(h[q])==="Hulk"){hp[q]=Math.min(vidaMax(h[q]),hp[q]+25);at(q).hp=hp[q];fim+=" Hulk se regenera (+25 de vida)."}
    fim+=roubar(h[q],h[p]);
   }
   derrubou[p]=null;at(p).hp=0;at(p).jogou=null;foto(fim);
   if(!reservas(p).length)foto(`☠ Jogador eliminado: <b>${G.nomes[p]}</b>.`);
  }
  const restam=T.filter(vivo);
  if(restam.length<2){G.venc=restam[0]??ordem[0];foto(`🏆 <b>${G.nomes[G.venc]}</b> venceu a arena!`);return}
  const precisa=T.filter(p=>!hp[p]&&reservas(p).length);
  if(precisa.length){
   const novos=T.map(p=>precisa.includes(p)?{quem:p,forcada:true,nome:h[p].n,ataques:[],reservas:reservas(p),alvos:[]}:null);
   const esc2=yield{pedidos:novos};
   for(const p of precisa){entrar(p,esc2[p].slice(8));foto(`🔄 <b>${h[p].n}</b> entra na luta.`)}
  }
  passarRodada();adaptarTodos();
 }
}
const arValida=(e,v)=>{
 if(typeof v!=="string")return false;
 if(v.startsWith("@trocar:"))return e.reservas.some(x=>x.n===v.slice(8));
 if(e.forcada)return false;
 if(v==="@concentrar")return true;
 const[g,a]=v.split("|");return e.ataques.some(x=>x.nome===g&&!x.motivo)&&e.alvos.includes(+a);
};
function arBot(e,ult){
 const h=ult.h.map(H),eu=h[e.quem],melhor=l=>l.map(x=>[x,x.v+Math.random()*10]).sort((a,b)=>b[1]-a[1])[0][0];
 if(e.forcada)return"@trocar:"+melhor(e.reservas.map(x=>({n:x.n,v:x.hp/5}))).n;
 const l=[];
 for(const a of e.ataques.filter(a=>!a.motivo))for(const q of e.alvos){
  const k=golpe(eu,a.nome),r=relGolpe(eu,h[q],k),base=a.nome==="Contragolpe aranha"?e.recebido:(danoAv(eu,a.nome)+bonusAlvo(k,h[q]))*(r>0?1.25:r<0?.8:1);
  l.push({n:`${a.nome}|${q}`,c:a.custo,v:base+(base>=ult.hp[q]?22:0)+(CONTROLE.includes(a.nome)?10:0)+(e.alvos.length>1?(vidaMax(h[q])-ult.hp[q])/12:0)});
 }
 if(!l.length)return"@concentrar";
 if(l.every(x=>!x.c)&&e.energia<4&&Math.random()<.2)return"@concentrar";
 return melhor(l).n;
}

/* ---------- servidor (no anfitrião, ou local contra bots) ---------- */
const arHumano=j=>!j.bot;
function arSortearPacotes(){
 const s=AR.srv,fora=new Set(s.times.flat().map(arBase));
 s.pacotes=s.J.map(()=>{
  const l=POOL.filter(h=>!fora.has(h.n)).map(h=>[h,Math.random()**(1/RARIDADES[raridade(h)].peso)]).sort((a,b)=>b[1]-a[1]).slice(0,AR_MAO).map(x=>x[0]);
  l.forEach(h=>fora.add(h.n));return l.map(talvezVariante);
 });
 s.picks=s.J.map(()=>null);
}
function arComecar(){
 const s=AR.srv,n=s.J.length;
 s.fase="draft";s.rodada=1;s.times=s.J.map(()=>[]);s.ev=[];s.venc=null;s.partida=(s.partida||0)+1;s.J.forEach(j=>j.env=0);
 G={livre:true,fase:"draft",modo:"turno",evolui:false,adapt:{},mudo:Array(n).fill(0),roubado:null,arena:ARENAS[0],time:s.times,pago:{}};
 arSortearPacotes();arDraftBots();
}
function arDraftBots(){
 const s=AR.srv;
 s.J.forEach((j,p)=>{if(j.bot&&s.picks[p]===null)s.picks[p]=s.pacotes[p].map((h,i)=>[i,base(h)*bonus(h)+Math.random()*8]).sort((a,b)=>b[1]-a[1])[0][0]});
 if(s.picks.every(x=>x!==null)){
  s.picks.forEach((i,p)=>s.times[p].push(s.pacotes[p][i]));
  if(s.rodada<AR_TIME){s.rodada++;arSortearPacotes();return arDraftBots()}
  arLutar();
 }else arAtualizar();
}
function arLutar(){
 const s=AR.srv;s.fase="luta";
 Object.assign(G,{fase:"luta",arena:ARENAS[Math.random()*ARENAS.length|0],time:s.times,nomes:s.J.map((j,p)=>arNome(p))});
 s.motor=motorArena(s.ev);arAndar();
}
/* avança até precisar de alguma pessoa */
function arAndar(esc){
 const s=AR.srv;
 for(let voltas=0;voltas<500;voltas++){
  const r=s.motor.next(esc);
  if(r.done){s.ped=null;s.fase="fim";s.venc=G.venc;break}
  s.ped=r.value.pedidos;s.esc=s.J.map(()=>null);
  s.ped.forEach((e,p)=>{if(e&&s.J[p].bot)s.esc[p]=arBot(e,s.ev[s.ev.length-1])});
  if(s.ped.some((e,p)=>e&&!s.esc[p]))break;
  esc=s.esc;
 }
 arAtualizar();
}
function arJogada(p,m){
 const s=AR?.srv;if(!s)return;
 if(m.t==="pick"&&s.fase==="draft"&&s.picks[p]===null&&[0,1,2].includes(m.i)&&m.r===s.rodada){s.picks[p]=m.i;arDraftBots()}
 else if(m.t==="golpe"&&s.fase==="luta"&&s.ped?.[p]&&!s.esc[p]&&arValida(s.ped[p],m.v)){
  s.esc[p]=m.v;
  if(s.ped.every((e,q)=>!e||s.esc[q]))arAndar(s.esc);else arAtualizar();
 }
}
/* cada jogador recebe só o que é dele: o próprio pacote e a própria escolha */
function arVisao(p,desde){
 const s=AR.srv;
 return{fase:s.fase,eu:p,codigo:AR.codigo,partida:s.partida,J:s.J.map((j,i)=>({nome:arNome(i),bot:!!j.bot,fora:!!j.fora})),
  rodada:s.rodada,pacote:s.fase==="draft"?s.pacotes[p].map(h=>h.n):[],pick:s.picks?.[p]??null,escolheram:s.fase==="draft"?s.picks.map(x=>x!==null):s.ped?.map((e,i)=>!e||!!s.esc[i]),
  times:s.fase==="sala"?[]:s.times.map((t,i)=>i===p||s.fase!=="draft"?t.map(h=>h.n):t.map(()=>null)),
  de:desde,ev:s.ev?.slice(desde)||[],ped:s.ped?.[p]||null,feito:!!s.esc?.[p],venc:s.venc};
}
function arAtualizar(){
 const s=AR.srv;
 s.J.forEach((j,p)=>{
  if(p&&j.conn?.open){const v=arVisao(p,j.env||0);j.env=s.ev?.length||0;j.conn.send(JSON.stringify({t:"visao",v}))}
 });
 const d=AR.enviado||0;AR.enviado=s.ev?.length||0;arReceber(arVisao(0,s.partida===AR.partidaVista?d:0));
}
/* nome para a tela: quem não digitou vira Jogador N */
function arNome(p){
 const j=AR.srv.J[p];return j.bot&&!j.cid?`Bot ${p}`:enfeitar(j.cru)||`Jogador ${p+1}`;
}

/* ---------- rede ---------- */
function sairArena(){
 if(!AR)return;const a=AR;AR=null;clearTimeout(a.timer);clearTimeout(a.prazo);
 try{a.peer?.destroy()}catch{}
 G=null;
}
const arCid=()=>{try{let c=sessionStorage.getItem("arena-cid");if(!c)sessionStorage.setItem("arena-cid",c=Math.random().toString(36).slice(2));return c}catch{return arCid.c??=Math.random().toString(36).slice(2)}};
const arNovaSessao=host=>{sair();sairArena();clearTimeout(timer);AR={host,k:0,ev:[],partidaVista:0,sel:null};return AR};
function arTreino(n){
 arNovaSessao(true);AR.srv={fase:"sala",J:[{cru:MEU_NOME},...Array.from({length:n-1},()=>({bot:true}))]};
 arComecar();
}
async function arCriar(){
 const eu=arNovaSessao(true);app.innerHTML=arCaixa("Criando a sala…");
 try{await carregarPeer()}catch{return AR===eu&&telaArena("Não consegui carregar a parte online. Confira a internet.")}
 if(AR!==eu)return;
 const abc="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
 eu.codigo=Array.from({length:5},()=>abc[Math.random()*abc.length|0]).join("");
 eu.srv={fase:"sala",J:[{cru:MEU_NOME,cid:"host"}]};
 const peer=eu.peer=new Peer(AR_PREFIXO+eu.codigo);
 peer.on("error",e=>{if(AR===eu&&!["peer-unavailable","network","disconnected"].includes(e.type))telaArena(`Não consegui criar a sala (${e.type}).`)});
 peer.on("disconnected",()=>{if(AR===eu)try{peer.reconnect()}catch{}});
 peer.on("open",()=>{if(AR===eu)arAtualizar()});
 peer.on("connection",c=>c.on("data",d=>{if(AR===eu)arDoConvidado(c,JSON.parse(d))}));
}
function arDoConvidado(c,m){
 const s=AR.srv;
 if(m.t==="entrar"){
  const recusar=t=>c.send(JSON.stringify({t:"nao",motivo:t}));
  if(m.v!==VERSAO)return recusar("Vocês estão com versões diferentes do jogo.");
  let p=s.J.findIndex(j=>j.cid===m.cid&&m.cid!=="host");
  if(p<0){
   if(s.fase!=="sala")return recusar("A partida já começou.");
   if(s.J.length>=4)return recusar("A sala está cheia (4 jogadores).");
   p=s.J.push({cid:m.cid})-1;
  }
  const j=s.J[p];Object.assign(j,{cru:limpo(m.n),conn:c,env:0,fora:false,bot:false});clearTimeout(j.prazo);
  const caiu=()=>{
   if(AR?.srv!==s||j.conn!==c)return;
   if(s.fase==="sala"){s.J.splice(s.J.indexOf(j),1);return arAtualizar()}
   j.fora=true;arAtualizar();
   /* se não voltar, o bot assume o lugar dele até ele reconectar */
   j.prazo=setTimeout(()=>{if(AR?.srv!==s||!j.fora)return;j.bot=true;const i=s.J.indexOf(j);
    if(s.fase==="draft")arDraftBots();else if(s.fase==="luta"&&s.ped?.[i]&&!s.esc[i])arJogada(i,{t:"golpe",v:arBot(s.ped[i],s.ev[s.ev.length-1])});else arAtualizar()},AR_ABANDONO);
  };
  c.on("close",caiu);
  return arAtualizar();
 }
 const p=s.J.findIndex(j=>j.conn===c);if(p>0)arJogada(p,m);
}
async function arEntrar(codigo,tentativa=0){
 let eu=AR;
 if(!tentativa){eu=arNovaSessao(false);eu.codigo=codigo;app.innerHTML=arCaixa("Conectando…")}
 try{await carregarPeer()}catch{return AR===eu&&telaArena("Não consegui carregar a parte online. Confira a internet.")}
 if(AR!==eu)return;
 try{eu.peer?.destroy()}catch{}
 const peer=eu.peer=new Peer();
 const denovo=()=>{
  if(AR!==eu||eu.peer!==peer)return;clearTimeout(eu.prazo);
  if(!eu.visao)return telaArena("Não consegui entrar. Confira o código, ou tente outra rede.");
  if(tentativa>=8)return telaArena("A conexão com a sala caiu.");
  app.innerHTML=arCaixa("Reconectando…");eu.prazo=setTimeout(()=>arEntrar(codigo,tentativa+1),3000);
 };
 eu.prazo=setTimeout(denovo,15000);
 peer.on("error",denovo);
 peer.on("open",()=>{
  const c=eu.conn=peer.connect(AR_PREFIXO+codigo,{reliable:true});
  c.on("open",()=>{clearTimeout(eu.prazo);tentativa=0;eu.ev=[];eu.k=0;eu.partidaVista=0;c.send(JSON.stringify({t:"entrar",n:MEU_NOME,cid:arCid(),v:VERSAO}))});
  c.on("data",d=>{if(AR!==eu)return;const m=JSON.parse(d);if(m.t==="nao")return telaArena(m.motivo);arReceber(m.v)});
  c.on("close",denovo);
 });
}
function arEnviar(m){
 if(AR.host)arJogada(0,m);else if(AR.conn?.open)AR.conn.send(JSON.stringify(m));
}

/* ---------- telas ---------- */
const arCaixa=(t,corpo="")=>`<div class="card" style="width:100%"><h2>${t}</h2>${corpo}<p><button data-a="menu">Sair</button></p></div>`;
function telaArena(aviso){
 clearTimeout(timer);sair();sairArena();fundo("");
 const sala=(location.hash.match(/^#arena-([A-Za-z0-9]{5})$/)||[])[1]||"";
 app.innerHTML=`<div class="card" style="width:100%"><h2>Arena livre</h2>${aviso?`<p role="alert"><b>${aviso}</b></p>`:""}
 <p>3 ou 4 jogadores, todos contra todos. Cada um monta 3 personagens: a cada rodada aparecem 3 cartas e você fica com 1. Todos têm ${Math.round((AR_VIDA-1)*100)}% mais vida. Se o alvo cair antes do seu golpe, você perde a vez. A partir da rodada ${AR_LIMITE} a arena se fecha. Hulk e Doutor Estranho Supremo só ativam a passiva se tiraram pelo menos ${AR_PARTE*100}% da vida de quem caiu. Sem evoluções.</p>
 ${campoNome()}
 <p><b>Online</b></p><div class="row"><button class="go" data-a="ar-criar">Criar sala</button></div>
 <p><label for="codigoarena">Código do convite</label></p><div class="row"><input id="codigoarena" class="codigoarena" maxlength="5" autocomplete="off" value="${sala.toUpperCase()}"><button data-a="ar-entrar">Entrar</button></div>
 <p><b>Treinar contra bots</b></p><div class="row"><button data-a="ar-treino" data-v="3">Contra 2 bots</button><button data-a="ar-treino" data-v="4">Contra 3 bots</button></div>
 <p><button data-a="menu">Voltar</button></p></div>`;
}
function cliqueArena(a,v,b){
 if(a==="ar-menu")return telaArena();
 if(a==="ar-criar")return enfeitar(MEU_NOME)?arCriar():pedirNome();
 if(a==="ar-entrar"){if(!enfeitar(MEU_NOME))return pedirNome();const c=document.getElementById("codigoarena").value.trim().toUpperCase();return c.length===5?arEntrar(c):telaArena("O código tem 5 caracteres.")}
 if(a==="ar-treino")return arTreino(+v);
 if(!AR)return telaArena();
 if(a==="ar-bot"&&AR.host&&AR.srv.J.length<4){AR.srv.J.push({bot:true});return arAtualizar()}
 if(a==="ar-tirar"&&AR.host){const i=AR.srv.J.findLastIndex(j=>j.bot);if(i>0)AR.srv.J.splice(i,1);return arAtualizar()}
 if((a==="ar-comecar"||a==="ar-revanche")&&AR.host&&AR.srv.J.length>2){
  if(a==="ar-revanche")AR.srv.J.forEach(j=>{if(j.fora)j.bot=true});
  AR.enviado=0;return arComecar();
 }
 if(a==="ar-pick"){b.disabled=true;return arEnviar({t:"pick",i:+v,r:AR.visao.rodada})}
 if(a==="ar-golpe"){
  const e=AR.visao.ped;
  if(e.alvos.length===1)return arAgir(`${v}|${e.alvos[0]}`);
  AR.sel=v;return arDesenhar();
 }
 if(a==="ar-alvo")return arAgir(`${AR.sel}|${v}`);
 if(a==="ar-agir")return arAgir(v);
 if(a==="ar-troca"){AR.troca=!AR.troca;AR.sel=null;return arDesenhar()}
 if(a==="ar-voltar"){AR.sel=null;return arDesenhar()}
 if(a==="ar-pular"){clearTimeout(AR.timer);AR.tocando=false;AR.k=AR.ev.length;return arDesenhar()}
}
function arAgir(v){AR.sel=null;AR.troca=false;AR.visao.feito=true;arDesenhar();arEnviar({t:"golpe",v})}
function arReceber(v){
 if(v.partida!==AR.partidaVista){AR.partidaVista=v.partida;AR.ev=[];AR.k=0;AR.sel=null;clearTimeout(AR.timer);AR.tocando=false}
 AR.ev.length=v.de;AR.ev.push(...v.ev);AR.visao=v;
 /* o convidado monta o mínimo que as regras de tela precisam */
 if(!AR.host)G={livre:true,fase:v.fase==="draft"?"draft":"luta",modo:"turno",evolui:false,adapt:{},mudo:null,roubado:null,arena:ARENAS[0],pago:{},time:v.times.map(t=>t.filter(Boolean).map(H))};
 if(v.fase==="luta"||v.fase==="fim"){
  if(!AR.k&&AR.ev.length){AR.k=1;arDesenhar()}
  /* não redesenha no meio de uma animação só porque alguém escolheu */
  if(!AR.tocando){arDesenhar();arTocar(true)}
 }else arDesenhar();
}
/* cada aparelho passa as jogadas no seu ritmo */
function arTocar(primeira){
 clearTimeout(AR.timer);
 if(AR.k>=AR.ev.length){AR.tocando=false;return arDesenhar()}
 AR.tocando=true;
 const espera=e=>e.fx?Math.max(1700,(DUR[(FX[e.fx.golpe]||[])[0]]||0)+800):1300;
 AR.timer=setTimeout(()=>{
  const antes=AR.ev[AR.k-1],e=AR.ev[AR.k++];arDesenhar();
  let atraso=0;
  if(e.fx?.travado){letreiro(`⛓ ${e.fx.nome} está ${e.fx.travado}!`,"#7fdcff","epico",1700);document.querySelectorAll(".lutador")[e.fx.quem]?.classList.add("travado")}
  else if(e.fx){atraso=efeito(e.fx);letreiro(e.fx.golpe,(FX[e.fx.golpe]||[0,"#fff"])[1],EPICAS.includes(e.fx.golpe)?"epico":BASICAS.includes(e.fx.golpe)?"basico":"",Math.max(1500,DUR[(FX[e.fx.golpe]||[])[0]]||0))}
  document.querySelectorAll(".lutador .vida i").forEach((b,p)=>{
   if(antes.h[p]!==e.h[p])return;
   const m=vidaMax(H(e.h[p])),novo=b.style.width,texto=b.parentElement.nextElementSibling,final=texto.textContent;
   b.style.transition="none";b.style.width=antes.hp[p]/m*100+"%";b.offsetWidth;b.style.transition="";texto.textContent=`${antes.hp[p]} / ${m}`;
   setTimeout(()=>{b.style.width=novo;texto.textContent=final},atraso||0);
  });
  arTocar();
 },primeira?900:espera(AR.ev[AR.k-1]));
}
const arCarta=(h,extra="")=>`<div class="tcg ${moldura(h)}" style="--c:${cor(h)}">${enfeite(h)}${selo(h)}<h2>${h.n}</h2>${arte(h)}${seloVar(h)}<div class="mut">${vidaMax(h)} de vida · velocidade ${h.s[1]}</div>${extra}</div>`;
const arGolpes=h=>`<details><summary>Golpes e passiva</summary><ul class="skills">${SKILLS[h.n].map(k=>`<li><b>${k[0]}</b>: ${k[2]} <span class="mut">(⚡${custo(h,k[0])||"grátis"} · dano ${danoAv(h,k[0])})</span>${EXTRA[k[0]]?`<div>✨ ${EXTRA[k[0]]}</div>`:""}</li>`).join("")}</ul>${PASSIVAS[h.n]?`<p>★ <b>${arPassiva(h.n)[0]}</b>: ${arPassiva(h.n)[1]}</p>`:""}</details>`;
function arDesenhar(){
 const v=AR?.visao;if(!v)return;
 if(v.fase==="sala")return arSala(v);
 if(v.fase==="draft")return arDraft(v);
 /* desenha como as coisas estavam naquela jogada, sem mexer no que o motor do anfitrião está usando */
 const real=G&&{adapt:G.adapt,mudo:G.mudo,arena:G.arena};
 try{arLuta(v)}finally{if(real)Object.assign(G,real)}
}
function arSala(v){
 const link=location.protocol.startsWith("http")?location.href.split("#")[0]+"#arena-"+v.codigo:"";
 app.innerHTML=arCaixa("Sala da arena",`<p>Código para os amigos:</p><p class="codigo">${v.codigo}</p>${link?`<p>Ou o link: <span class="link">${link}</span></p><button data-a="copiar" data-v="${link}">Copiar link</button>`:""}
 <p><b>Na sala (${v.J.length}/4)</b></p>${v.J.map((j,i)=>`<p class="artag" style="--j:var(--ar${i})">${j.nome}${i===v.eu?" · você":""}${j.bot?" 🤖":""}</p>`).join("")}
 ${AR.host?`<div class="row"><button data-a="ar-bot" ${v.J.length<4?"":"disabled"}>Adicionar bot</button><button data-a="ar-tirar" ${v.J.some(j=>j.bot)?"":"disabled"}>Tirar bot</button></div><div class="row"><button class="go" data-a="ar-comecar" ${v.J.length>2?"":"disabled"}>Começar</button></div><p class="mut">Precisa de pelo menos 3. Não feche esta tela: a sala vive no seu aparelho.</p>`:'<p class="mut">Esperando o anfitrião começar…</p>'}`);
}
function arDraft(v){
 const chave=v.partida+"|"+v.rodada+"|"+v.pick;
 const meu=v.times[v.eu].map(n=>H(n));
 const topo=`<div class="card" style="width:100%"><h2>Escolha ${v.rodada} de ${AR_TIME}</h2><div class="mut">Seu time: ${meu.map(h=>h.n).join(", ")||"ainda vazio"}</div><div class="mut">${v.J.map((j,i)=>`${v.escolheram[i]?"✔":"…"} ${j.nome}`).join(" · ")}</div></div>`;
 if(v.pick!==null)app.innerHTML=topo+`<div class="card" style="width:100%"><p>✔ Você ficou com <b>${H(v.pacote[v.pick]).n}</b>. Esperando os outros…</p><button data-a="menu">Sair</button></div>`;
 /* não redesenha as cartas quando só outro jogador escolhe */
 else if(app.querySelector(`[data-chave="${chave}"]`))app.firstElementChild.outerHTML=topo;
 else{app.innerHTML=topo+`<div class="pacote" data-chave="${chave}">${v.pacote.map((n,i)=>{const h=H(n);return arCarta(h,`${arGolpes(h)}<button class="go" data-a="ar-pick" data-v="${i}">Escolher</button>`)}).join("")}</div><button data-a="menu">Sair</button>`;scrollTo(0,0)}
}
function arLuta(v){
 const e=AR.ev[AR.k-1];if(!e)return;
 const em=AR.k>=AR.ev.length,fim=em&&v.fase==="fim",rolagem=scrollY;
 G.adapt=e.adapt;G.mudo=e.mudo;G.arena=ARENAS.find(a=>a.n===e.arena);
 fundo(e.arena);
 /* losango: você embaixo, os outros em volta, na ordem da mesa */
 const N=v.J.length,lugar=p=>(N===4?["baixo","esq","cima","dir"]:["baixo","esq","dir"])[(p-v.eu+N)%N];
 const cartas=v.J.map((j,p)=>{const h=H(e.h[p]),m=vidaMax(h),pc=e.hp[p]/m*100,fora=!e.de3[p];return`<div class="card lutador jog${p} l-${lugar(p)} ${fora?"fora":""}"><div class="artag" style="--j:var(--ar${p})">${j.nome}${p===v.eu?" · você":""}${j.fora?" 📵":""}</div><b>${h.n}</b><div>${chip(e.adapt?.[h.n]||tipoDe(h.n))}</div><div class="quadro ${moldura(h)} ${e.oculto[p]?"sumido":""}">${enfeite(h)}${arte(h)}${fora?'<span class="selo">☠ FORA</span>':e.preso[p]?`<span class="selo">⛓ ${e.preso[p].toUpperCase()}</span>`:""}</div>
  <div class="vida"><i style="width:${pc}%;background:${pc>50?"#2e9e5b":pc>20?"#f2b705":"#d64545"}"></i></div><div>${e.hp[p]} / ${m}</div><div>${pips(e.en[p])}</div><div class="mut">Em pé: ${e.de3[p]} de ${AR_TIME}</div>${PASSIVAS[h.n]?`<button class="passiva" data-a="info" data-t="${arPassiva(h.n)[0]}" data-v="${arPassiva(h.n)[1]}">★ ${arPassiva(h.n)[0]}</button>`:""}<div class="mut marcas">${marcasBotoes(e.marcas[p])}</div></div>`}).join("");
 const final=fim?`<div class="card" style="width:100%"><h2>${v.venc===v.eu?"Você venceu!":`${v.J[v.venc].nome} venceu!`}</h2>${v.J.map((j,i)=>`<p><span class="artag" style="--j:var(--ar${i})">${j.nome}</span> <span class="mut">${v.times[i].join(", ")}</span></p>`).join("")}${AR.host?'<button class="go" data-a="ar-revanche">Jogar de novo</button> ':'<p class="mut">O anfitrião pode começar outra.</p>'}<button data-a="menu">Sair</button></div>`:"";
 app.innerHTML=`${final}<div style="width:100%"><h2>Arena: ${e.arena}</h2>${rodaTexto()}</div><div class="palco"></div><div class="losango n${N}">${cartas}</div>
 ${fim?"":arPainel(v,e,em)}
 <div class="card agora" style="width:100%">${e.txt}</div>
 <div class="mut" style="width:100%">${AR.ev.slice(Math.max(0,AR.k-9),AR.k-1).reverse().map(x=>`<p>${x.txt}</p>`).join("")}</div>`;
 scrollTo(0,rolagem);
 /* quando chega a sua vez, mostra as cartas e os golpes */
 if(em&&!fim&&v.ped&&!v.feito&&AR.focado!==v.partida+"|"+AR.ev.length){AR.focado=v.partida+"|"+AR.ev.length;document.querySelector(".palco").scrollIntoView()}
}
function arRel(h,c,k){
 if(pas(h)!==BRANCO)return relGolpe(h,c,k);
 const antes=G.adapt[h.n];G.adapt[h.n]=tipoContra(h,c);const r=relGolpe(h,c,k);
 if(antes)G.adapt[h.n]=antes;else delete G.adapt[h.n];return r;
}
function arPainel(v,ult,em){
 const caixa=t=>`<div class="card escolha mut">${t}</div>`;
 if(!em)return `<div class="card escolha mut">Acompanhe a jogada… <button data-a="ar-pular">Pular</button></div>`;
 const e=v.ped;
 if(v.feito)return caixa(`✔ Escolha feita. Esperando: ${v.J.filter((j,i)=>!v.escolheram?.[i]&&i!==v.eu).map(j=>j.nome).join(", ")||"os outros"}…`);
 if(!e)return caixa(ult.de3[v.eu]?"Você não pode agir nesta rodada. Esperando os outros…":"Você foi eliminado. Agora é só assistir.");
 const h=H(ult.h[e.quem]),adv=e.alvos.map(q=>[q,H(ult.h[q])]);
 const banco=e.trancado?"<p>🔒 <b>Sem saída:</b> um Motoqueiro Cósmico não deixa você trocar.</p>":`<div class="banco">${e.reservas.map(x=>{const c=H(x.n);return`<button class="mini ${moldura(c)}" data-a="ar-agir" data-v="@trocar:${c.n}" style="--c:${cor(c)}">${arte(c)}<b>${c.n}</b>${chip(tipoDe(c.n))}<span class="vida"><i style="width:${x.hp/x.max*100}%;background:#2e9e5b"></i></span><small>${x.hp}/${x.max} · ⚡${x.en}</small></button>`}).join("")}</div>`;
 const caixaDe=c=>`<div class="card escolha jog" style="--j:var(--ar${v.eu})">${c}</div>`;
 if(e.forcada)return caixaDe(`<b>${e.nome} caiu. Quem entra?</b>${banco}`);
 if(AR.troca)return caixaDe(`<p class="mut">Trocar gasta o turno.</p>${banco}<button data-a="ar-troca">Voltar aos golpes</button>`);
 if(AR.sel){const k=golpe(h,AR.sel);return caixaDe(`<b>${AR.sel}: em quem?</b>${adv.map(([q,c])=>`<button class="golpe" data-a="ar-alvo" data-v="${q}"><b>${c.n}</b><span class="mut">${v.J[q].nome} · ${ult.hp[q]} de vida ${marcaTipo(arRel(h,c,k))}${bonusAlvo(k,c)?" · forte contra":""}</span></button>`).join("")}<button data-a="ar-voltar">Voltar</button>`)}
 return caixaDe(`<b>Sua vez: ${h.n}</b><div class="mut">Velocidade ${h.s[1]}</div>${e.ataques.map(a=>{const k=golpe(h,a.nome);return`<button class="golpe" data-a="ar-golpe" data-v="${a.nome}" ${a.motivo?"disabled":""}><b>${a.nome} ${PRIORIDADE[a.nome]?`<span class="custo">⏩ +${PRIORIDADE[a.nome]}</span>`:""}<span class="custo">${a.custo?"⚡"+a.custo:"grátis"}</span></b><span>${chip(tipoGolpe(h,a.nome))}</span><span class="mut">${a.motivo||`Dano base ${a.nome==="Contragolpe aranha"?e.recebido:danoAv(h,a.nome)} · ${k[2]}${EXTRA[a.nome]?` · ✨ ${EXTRA[a.nome]}`:""}`}</span></button>`}).join("")}
  <div class="row" style="margin-top:8px"><button data-a="ar-agir" data-v="@concentrar">🧘 Concentrar (+3 ⚡)</button><button data-a="ar-troca" ${e.reservas.length||e.trancado?"":"disabled"}>🔄 Trocar</button></div>`);
}
