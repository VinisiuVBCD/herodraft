/* ===== ONLINE (PeerJS): o anfitrião roda as regras e envia o estado ao convidado ===== */
let NET=null,MODO="auto",EVOLUI="sim";
const grupo=(titulo,acao,atual,ops)=>`<p><b>${titulo}</b></p><div class="row">${ops.map(([v,t])=>`<button data-a="${acao}" data-v="${v}" class="${atual===v?"go":""}" aria-pressed="${atual===v}">${t}</button>`).join("")}</div>`;
const seletor=()=>grupo("Batalha","modo",MODO,[["auto","Automática"],["turno","Por turnos"]])+'<p class="mut">Por turnos: os dois escolhem ao mesmo tempo. Age primeiro quem tiver prioridade; sem ela, o mais rápido.</p>'+grupo("Evoluções","evolui",EVOLUI,[["sim","Ligadas"],["nao","Desligadas"]])+'<p class="mut">Só na batalha por turnos. Uma evolução por time.</p>';
const PREFIXO="leilao-herois-",VERSAO=32;
const EU=()=>NET.host?0:1;
const carregarPeer=()=>new Promise((ok,erro)=>{if(window.Peer)return ok();const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js";s.onload=ok;s.onerror=erro;document.head.append(s)});
function sair(){const n=NET;NET=null;try{n?.peer?.destroy()}catch{}}
function telaOnline(aviso){
 clearTimeout(timer);sair();
 const sala=(location.hash.match(/^#sala-([A-Za-z0-9]{5})$/)||[])[1]||"";
 app.innerHTML=`<div class="card" style="width:100%"><h2>Jogar online</h2>${aviso?`<p role="alert"><b>${aviso}</b></p>`:""}
 ${campoNome()}
 <p>Um cria a sala e manda o convite. O outro entra com o código.</p>
 <p class="mut">Funciona no site publicado (arquivo index.html). Dentro da prévia do Claude a conexão é bloqueada.</p>
 ${seletor()}<p class="mut">Quem cria a sala define o tipo.</p><div class="row"><button class="go" data-a="criar">Criar sala</button></div>
 <p><label for="codigo">Código do convite</label></p>
 <div class="row"><input id="codigo" maxlength="5" autocomplete="off" value="${sala.toUpperCase()}"><button data-a="entrar">Entrar</button></div>
 <p><button data-a="menu">Voltar</button></p></div>`;
}
const espera=(titulo,corpo="")=>{app.innerHTML=`<div class="card" style="width:100%"><h2>${titulo}</h2>${corpo}<p><button data-a="menu">Cancelar</button></p></div>`};
async function conectar(codigo){
 const host=!codigo;
 espera("Conectando…");
 const meu=NET={host};
 try{await carregarPeer()}catch{if(NET===meu)telaOnline("Não consegui carregar a parte online. Confira a internet.");return}
 if(NET!==meu)return;
 const abc="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
 const code=host?Array.from({length:5},()=>abc[Math.random()*abc.length|0]).join(""):codigo;
 const peer=meu.peer=host?new Peer(PREFIXO+code):new Peer();
 const falhou=m=>{if(NET===meu)telaOnline(m)};
 const prazo=setTimeout(()=>{if(!meu.conn?.open&&(!host||!meu.aberto))falhou("A conexão demorou demais. Confira o código, ou tente outra rede.")},20000);
 const ligar=c=>{meu.conn=c;
  c.on("open",()=>{clearTimeout(prazo);if(host){c.send(JSON.stringify({t:"ola",v:VERSAO}));novo(false)}else{c.send(JSON.stringify({t:"nome",n:MEU_NOME}));espera("Conectado!","<p>Começando…</p>")}});
  c.on("data",d=>{if(NET===meu)receber(JSON.parse(d))});
  c.on("close",()=>falhou("A conexão com o outro jogador caiu."));
 };
 peer.on("error",e=>falhou(e.type==="peer-unavailable"?"Não achei essa sala. Confira o código.":`Não consegui conectar (${e.type}).`));
 peer.on("open",()=>{
  if(!host)return ligar(peer.connect(PREFIXO+code,{reliable:true}));
  meu.aberto=true;
  const link=location.protocol.startsWith("http")?location.href.split("#")[0]+"#sala-"+code:"";
  espera("Sala criada",`<p>Mande este código para seu amigo:</p><p class="codigo">${code}</p>${link?`<p>Ou o link: <span class="link">${link}</span></p><button data-a="copiar" data-v="${link}">Copiar link</button>`:""}<p class="mut">Esperando ele entrar…</p>`);
 });
 if(host)peer.on("connection",c=>{if(meu.conn?.open)c.on("open",()=>c.close());else ligar(c)});
}
const H=n=>HEROIS.find(h=>h.n===n),nomes=l=>l.map(h=>h.n);
function sincronizar(){
 if(!NET?.host||!NET.conn?.open)return;
 if(G.fase==="luta"){if(G.enviada)return;G.enviada=true}else G.enviada=false;
 const e={...G,motor:undefined,nomes:[MEU_NOME,NET.rival],fila:nomes(G.fila),time:G.time.map(nomes),arena:G.arena?.n,ev:G.ev?.map(x=>({...x,h:nomes(x.h)}))};
 NET.conn.send(JSON.stringify({t:"estado",G:e}));
}
function receber(m){
 if(!NET.host){
  if(m.t==="ola"&&m.v!==VERSAO)return telaOnline("Vocês estão com versões diferentes do jogo.");
  if(m.t==="passo"){if(G?.fase==="luta"){G.k=m.k-1;avancar()}return}
  if(m.t==="mais"){G.ev.push(...m.ev.map(x=>({...x,h:x.h.map(H)})));G.escolha=m.escolha;G.venc=m.venc;G.feitas=[null,null];return}
  if(m.t==="escolheu"){G.feitas=m.f;if(G.k>=G.ev.length)render();return}
  if(m.t!=="estado")return;
  const e=m.G;clearTimeout(timer);
  G={...e,fila:e.fila.map(H),time:e.time.map(t=>t.map(H)),arena:ARENAS.find(a=>a.n===e.arena),ev:e.ev?.map(x=>({...x,h:x.h.map(H)}))};
  if(G.fase==="luta"){G.k=1;G.auto=true;render();document.querySelector(".palco")?.scrollIntoView()}else render();
 }else if(m.t==="acao")acao(1,m.a,m.v);
 else if(m.t==="nome"){NET.rival=limpo(m.n);if(G){G.enviada=false;render()}}
}
/* toda jogada online passa por aqui, no anfitrião, que confere se é válida */
function acao(p,a,v){
 if(G.fase==="luta"){if(a==="golpe")escolher(p,v);return}
 v=+v;
 if(G.fase==="leilao"&&G.vez===p){if(a==="lance")lance(v);else if(a==="passar")passar()}
 else if(G.fase==="ordem"&&!G.pronto[p]){
  const t=G.time[p];
  if(a==="sobe"&&Number.isInteger(v)&&v>0&&v<t.length){[t[v-1],t[v]]=[t[v],t[v-1]];render()}
  else if(a==="pronto"){G.pronto[p]=true;if(G.pronto[0]&&G.pronto[1])lutar();else render()}
 }
}
