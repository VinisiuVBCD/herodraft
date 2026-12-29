const INI=20,MAX=5;
let G,timer;
const app=document.getElementById("app");
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const base=h=>h.s.reduce((a,b)=>a+b)/6*10;
/* o nome vai para o HTML e vem também do outro jogador: sem caracteres de marcação */
const limpo=s=>String(s||"").replace(/[&"'`]/g,"").slice(0,48);
const CORES_NOME={rainbow:"arco",arcoiris:"arco",fogo:"fogo",gelo:"gelo",ouro:"ouro",neon:"neon",venom:"venom",cosmico:"cosmico",sangue:"sangue",toxico:"toxico",sombra:"sombra",galaxia:"galaxia",prata:"prata",doce:"doce",matrix:"matrix"};
const MOVE_NOME={onda:"onda",treme:"treme",pula:"pula",gira:"gira",glitch:"glitch",pisca:"pisca",zoom:"zoom",balanco:"balanco",escreve:"escreve",some:"some",cambalhota:"cambalhota"};
const ICONE_NOME={coroa:"👑",caveira:"💀",estrela:"⭐",raio:"⚡",coracao:"❤️",aranha:"🕷️",diamante:"💎",trofeu:"🏆",alien:"👽",robo:"🤖",lobo:"🐺",dragao:"🐉"};
const FONTE_NOME={runas:"runas",gotica:"gotica",medieval:"medieval",quadrinho:"quadrinho",pixel:"pixel",cursiva:"cursiva",terror:"terror",tech:"tech",grafite:"grafite",classica:"classica",maquina:"maquina"};
/* as runas trocam as letras pelas do Futhark, como na carta do Thor */
const RUNAS={a:"ᚨ",b:"ᛒ",c:"ᚲ",d:"ᛞ",e:"ᛖ",f:"ᚠ",g:"ᚷ",h:"ᚺ",i:"ᛁ",j:"ᛃ",k:"ᚲ",l:"ᛚ",m:"ᛗ",n:"ᚾ",o:"ᛟ",p:"ᛈ",q:"ᚲ",r:"ᚱ",s:"ᛊ",t:"ᛏ",u:"ᚢ",v:"ᚹ",w:"ᚹ",x:"ᛉ",y:"ᛇ",z:"ᛉ"};
/* devolve o nome pronto para a tela; só sai texto sem marcação e classes da lista */
function enfeitar(cru){
 const cods=[...String(cru||"").matchAll(/<([^<>]*)>/g)].map(m=>m[1].trim().toLowerCase().normalize("NFD").replace(/[^a-z]/g,""));
 const texto=limpo(cru).replace(/<[^<>]*>?/g,"").replace(/>/g,"").trim().slice(0,14);
 if(!texto)return "";
 const de=t=>cods.map(c=>Object.hasOwn(t,c)?t[c]:"").filter(Boolean),cor=de(CORES_NOME)[0],mov=de(MOVE_NOME)[0],ic=de(ICONE_NOME)[0]||"",fonte=de(FONTE_NOME)[0];
 if(!cor&&!mov&&!fonte)return ic+texto;
 const visto=fonte==="runas"?Array.from(texto,l=>RUNAS[l.normalize("NFD")[0].toLowerCase()]||l).join(""):texto;
 const letras=Array.from(visto).map((l,i)=>`<i style="--i:${i}"><u>${l}</u></i>`).join("");
 return `${ic}<span class="nm ${cor?"c-"+cor:""} ${mov?"m-"+mov:""} ${fonte?"t-"+fonte:""}" role="img" aria-label="${texto}">${letras}</span>`;
}
let MEU_NOME="";try{MEU_NOME=limpo(localStorage.getItem("leilao-nome"))}catch{}
const campoNome=()=>`<p><label for="meunome"><b>Seu nome</b></label><br><input id="meunome" maxlength="48" autocomplete="nickname" placeholder="como quer aparecer" value="${MEU_NOME}"></p>`;
function nome(i){
 if(NET)return enfeitar((NET.host?[MEU_NOME,NET.rival]:G.nomes||[])[i])||["Anfitrião","Convidado"][i];
 if(G.bot)return i?"Claude (bot)":enfeitar(MEU_NOME)||"Você";
 return !i&&enfeitar(MEU_NOME)||`Jogador ${i+1}`;
}

function menu(){
 fundo("");document.getElementById("info")?.remove();
 clearTimeout(timer);sair();sairArena();
 app.innerHTML=`<div class="card" style="width:100%"><h2>Como vai jogar?</h2>
 ${campoNome()}
 <p>Depois do leilão vem a batalha em turnos: cada ataque é uma das 3 habilidades, sorteada. Quem vence o duelo continua com a vida que sobrou. A <b>arena</b> é sorteada.</p>
 ${seletor()}<p><b>Jogar</b></p><div class="row"><button class="go" data-a="bot">Contra o bot</button><button data-a="duo">2 no mesmo aparelho</button><button data-a="online">Jogar online</button><button data-a="galeria">Galeria</button><button data-a="fotos">Imagens das cartas</button></div></div>
 <div class="card" style="width:100%"><h3>Arena livre <span class="mut">3 ou 4 jogadores</span></h3><p class="mut">Todos contra todos, com 3 personagens cada.</p><button class="go" data-a="ar-menu">Entrar na arena</button></div>
 <div class="card" style="width:100%;border-style:dashed"><h3>Modo de teste</h3><p class="mut">Contra o bot e sem leilão: 10 heróis sorteados, 5 para cada. Usa a batalha escolhida acima.</p><button data-a="teste">Testar</button></div>`;
}
function novo(bot){
 G={bot,modo:MODO,evolui:EVOLUI==="sim",fase:"leilao",pronto:[false,false],fila:POOL.map(h=>[h,Math.random()**(1/RARIDADES[raridade(h)].peso)]).sort((a,b)=>b[1]-a[1]).slice(0,10).map(x=>talvezVariante(x[0])),i:0,n:0,skip:[1,1],din:[INI,INI],time:[[],[]],log:[],pago:{}};
 lote();
}
/* teste: igual ao modo contra o bot, mas os times são sorteados (todos com a mesma chance) */
function teste(){
 const h=shuffle(POOL).slice(0,MAX*2).map(talvezVariante);
 G={bot:true,teste:true,modo:MODO,evolui:EVOLUI==="sim",fase:"ordem",pronto:[false,false],fila:h,i:h.length,n:0,skip:[1,1],din:[INI,INI],time:[h.slice(0,MAX),h.slice(MAX)],log:["🧪 Modo de teste: times sorteados"],pago:{}};
 render();
}
const vaga=p=>G.time[p].length<MAX;
function dar(p,h,preco){
 G.din[p]-=preco;G.time[p].push(h);G.pago[h.n]=preco;
 G.log.unshift(preco?`🔨 ${h.n} vai para ${nome(p)} por $${preco}`:`🎲 ${h.n} vai de graça para ${nome(p)}`);
}
function lote(){
 clearTimeout(timer);
 /* quem não pode mais disputar (time cheio ou os dois sem dinheiro): o resto vai para quem tem vaga */
 while(G.i<G.fila.length&&(!vaga(0)||!vaga(1)||(!G.din[0]&&!G.din[1]))){
  const com=[0,1].filter(vaga).sort((a,b)=>G.time[a].length-G.time[b].length);
  dar(com[0],G.fila[G.i++],0);
 }
 if(G.i>=G.fila.length){G.fase="ordem";if(G.bot)G.time[1]=shuffle(G.time[1]);return render()}
 G.preco=0;G.lider=null;G.recusou=[];G.vez=G.n++%2;G.gosto=Math.random()*3-1;
 if(!G.din[G.vez])G.vez=1-G.vez;
 passo();
}
const pode=p=>vaga(p)&&G.din[p]>G.preco;
function passo(){
 if(!pode(G.vez))return vender();
 render();
 if(G.bot&&G.vez===1)timer=setTimeout(jogadaBot,porRevelar().length?4200:900);
}
function lance(v){
 if(!pode(G.vez)||v<=G.preco||v>G.din[G.vez])return;
 G.log.unshift(`${nome(G.vez)} ofereceu $${v}`);
 G.preco=v;G.lider=G.vez;G.vez=1-G.vez;passo();
}
function vender(){dar(G.lider,G.fila[G.i],G.preco);G.i++;lote()}
function passar(){
 if(G.lider!==null)return vender(); /* desistir de um lance é livre */
 if(!G.skip[G.vez])return;          /* sem lance, só com o Skip */
 G.skip[G.vez]--;G.recusou.push(G.vez);
 const h=G.fila[G.i],outro=1-G.vez;
 G.log.unshift(`⏭ ${nome(G.vez)} usou o Skip em ${h.n}`);
 if(!G.din[outro]){dar(outro,h,0);G.i++;return lote()}
 if(G.recusou.includes(outro)){G.fila.splice(G.i,1);G.fila.push(h);G.log.unshift(`${h.n} volta no fim da fila`);return lote()}
 G.vez=outro;passo();
}
/* O bot calcula o máximo que vale pagar: força do herói, confrontos contra seu time e sinergia */
function teto(){
 const h=G.fila[G.i];
 let v=(base(h)-48)/5+G.gosto+(bonus(h)-1)*40;
 G.time[0].forEach(o=>{if(vantagens(h.n).includes(o.n))v+=1.5});
 SINERGIAS.forEach(s=>{if(s.m.includes(h.n)&&!ativa(s,G.time[1])&&ativa(s,[...G.time[1],h]))v+=2});
 const vagas=MAX-G.time[1].length,restam=G.fila.length-G.i;
 v=Math.max(v,Math.floor(G.din[1]/Math.max(1,Math.min(vagas,restam))));
 return Math.max(1,Math.min(G.din[1],Math.round(v)));
}
function jogadaBot(){
 const t=teto();
 if(G.lider===null&&G.skip[1]&&t<=2)passar();
 else if(G.preco<t)lance(G.preco+(t-G.preco>3&&Math.random()<.35?2:1));else passar();
}
