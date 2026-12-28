const ORDEM=["mitico","lend","epico","raro","comum"];
/* seções da galeria: começam fechadas; as que você abrir continuam abertas ao voltar de uma carta */
const ABERTAS=new Set();
app.addEventListener("toggle",e=>{const s=e.target.dataset?.sec;if(s)ABERTAS[e.target.open?"add":"delete"](s)},true);
function telaGaleria(){
 fundo("");
 clearTimeout(timer);
 app.innerHTML=`<button data-a="menu">Voltar</button>`+["evo",...ORDEM].map(r=>{const l=HEROIS.filter(h=>r==="evo"?h.evo:!h.evo&&raridade(h)===r);return`<details class="secao" data-sec="${r}" ${ABERTAS.has(r)?"open":""}><summary><h2>${r==="evo"?"Evoluções":RARIDADES[r].n} (${l.length})</h2></summary><div class="gal">${l.map(h=>`<button class="tcg ${moldura(h)}" style="--c:${cor(h)}" data-a="ver" data-v="${HEROIS.indexOf(h)}">${enfeite(h)}<b>${h.n}${heroiNovo(h)}</b><span>${chip(tipoDe(h.n))}</span>${arte(h)}${seloVar(h)}</button>`).join("")}</div></details>`}).join("");
}
/* Simulador: o que dá para variar ao testar uma carta */
const BONECO={n:"Alvo de treino",s:[5,5,5,5,5,5]};
let SIM={};
/* condição que muda o dano de alguns heróis */
const CONDICAO={"Thor":"Thor com menos de 40% de vida","Hulk":"Hulk muito ferido (30% de vida)","Viúva Negra":"Primeiro ataque do duelo","Justiceiro":"Rival com menos de 35% de vida",
"Velho Logan":"É o último herói vivo do time","Homem-Aranha":"Levou 30 de dano antes","Pantera Negra":"Levou 30 de dano antes","Motoqueiro Fantasma":"Levou 30 de dano antes"};
function comSim(f){
 const antes=G;G={modo:"turno",arena:ARENAS.find(a=>a.n===SIM.arena)||{m:{}}};
 try{return f()}finally{G=antes}
}
function prever(h,k){
 if(k[0]===ESTALO)return{dano:SIM.alvo?Math.floor(vidaMax(H(SIM.alvo))/2):50,rel:0,texto:"Metade da vida de todos os rivais, uma vez"};
 if(k[0]===JOIAS)return{dano:SIM.alvo?vidaMax(H(SIM.alvo)):100,rel:0,texto:"70% de chance de nocautear. O Tony cai junto"};
 return comSim(()=>{
  const d=SIM.alvo?H(SIM.alvo):BONECO,c=SIM.cond;
  const um=(v,crit)=>{
   const eu={recebido:c?30:0,agiu:!c,vidaRival:c?.2:1,ultimo:c,cego:false,fixo:{v,crit,sin:SIM.sin}};
   const n=calcular(h,d,k,vidaMax(h)*(c?.3:1),[h],eu).dano;
   return PERFURA.includes(k[0])?n:defesa(d,k[0],n)[0];
  };
  if(k[0]==="Contragolpe aranha")return{dano:c?30:null,rel:0,texto:c?"Devolve 30":"Devolve o dano que levar"};
  const dano=um(1,false),rel=saldo(h,d,k);
  return{dano,rel,texto:`Dano ${dano} (varia ${um(.85,false)} a ${um(1.15,false)} · crítico até ${um(1.15,true)})`};
 });
}
function telaCarta(i){
 if(SIM.i!==i)SIM={i,arena:"",alvo:"",sin:[],cond:false,escolhendo:false,vida:null};
 fundo(SIM.arena);
 const h=HEROIS[i],p=PASSIVAS[h.n],alvo=SIM.alvo?H(SIM.alvo):null;
 const arenas=ARENAS.filter(a=>a.m[h.n]).map(a=>`${a.m[h.n][0]>0?"▲":"▼"} ${a.n}: ${a.m[h.n][0]}% (${a.m[h.n][1]})`);
 const times=SINERGIAS.filter(s=>s.m.includes(h.n));
 const barra=n=>`<div class="vida"><i style="width:100%;background:#2e9e5b"></i></div><div class="hp">${n} / ${n}</div>`;
 const mini=c=>`<button class="mini ${moldura(c)}" data-a="alvo" data-v="${c.n}" style="--c:${cor(c)}" aria-pressed="${SIM.alvo===c.n}">${arte(c)}<b>${c.n}</b>${chip(tipoDe(c.n))}<small>${vidaMax(c)} de vida</small></button>`;
 app.innerHTML=`<button data-a="galeria">Voltar à galeria</button>
 <div class="palco"></div>
 <div class="two placar"><div class="card lutador p1"><b>${h.n}${heroiNovo(h)}</b>${selo(h)}<div class="quadro ${moldura(h)}">${enfeite(h)}${arte(h)}</div>${seloVar(h)}<div class="mut">${vidaMax(h)} de vida</div></div>
 <div class="card lutador p2">${alvo?`<b>${alvo.n}</b>${selo(alvo)}<div class="quadro ${moldura(alvo)}">${enfeite(alvo)}${arte(alvo)}</div>${seloVar(alvo)}${barra(vidaMax(alvo))}`:`<b>Alvo de treino</b><span class="rar">Teste</span><div class="quadro"><div class="arte" style="--c:#555">?</div></div><div class="mut">sem tipo nem defesa</div>`}</div></div>
 <div class="card sim" style="width:100%"><h3>Simulador</h3>
 <p class="mut">Dano da batalha por turnos.</p>
 <label>Arena <select id="simarena"><option value="">Nenhuma</option>${ARENAS.map(a=>`<option ${SIM.arena===a.n?"selected":""}>${a.n}</option>`).join("")}</select></label>
 ${times.length?`<p><b>Bônus de equipe</b></p>${times.map(s=>`<label><input type="checkbox" data-sin="${s.n}" ${SIM.sin.includes(s.n)?"checked":""}>${s.n} <span class="mut">(${s.m.filter(n=>n!==h.n&&!EVO_NOMES.includes(n)).join(", ")})</span></label>`).join("")}`:'<p class="mut">Sem bônus de equipe.</p>'}
 ${CONDICAO[id(h)]?`<p><b>Situação</b></p><label><input type="checkbox" id="simcond" ${SIM.cond?"checked":""}>${CONDICAO[id(h)]}</label>`:""}
 <div class="row" style="margin-top:8px"><button data-a="escolheralvo">${SIM.escolhendo?"Fechar":"🔄 Trocar alvo"}</button></div>
 ${SIM.escolhendo?`<div class="banco"><button class="mini" data-a="alvo" data-v=""><div class="arte" style="--c:#555">?</div><b>Alvo de treino</b></button>${HEROIS.filter(c=>c!==h).sort((a,b)=>a.n.localeCompare(b.n,"pt")).map(mini).join("")}</div>`:""}</div>
 <div class="card" style="width:100%"><h3>Ataques (toque para ver)</h3>${rodaTexto()}
 ${SKILLS[h.n].map(k=>{const x=prever(h,k),c=custo(h,k[0]),t=tipoGolpe(h,k[0]);return`<button class="golpe" data-a="demo" data-v="${k[0]}"><b>${k[0]}${novidade(k[0])} ${PRIORIDADE[k[0]]?`<span class="custo">⏩ +${PRIORIDADE[k[0]]}</span>`:""}<span class="custo">${c?"⚡"+c:"grátis"}</span></b><span>${chip(t)}</span><span><b style="font-size:.95rem">${x.texto}</b> ${x.rel>0?'<b class="vant">▲</b>':x.rel<0?'<b class="desv">▼</b>':""}</span><span class="mut">${k[2]}${EXTRA[k[0]]?` · ✨ ${EXTRA[k[0]]}`:""}${Object.keys(k[3]).length?` · forte contra ${Object.keys(k[3]).join(", ")}`:""}</span></button>`}).join("")}
 ${linhaEvo(h)}
 ${p?`<p>★ <b>${p[0]}</b>${novidade(p[0])} (passiva): ${p[1]}</p>`:'<p class="mut">Sem passiva.</p>'}
 ${bonus(h)>1?`<p class="mut">Bônus de raridade: +${Math.round((bonus(h)-1)*100)}% de vida e dano.</p>`:""}
 <div class="stats">${h.s.map((v,j)=>`<span>${STATS[j]}</span><span class="bar"><i style="width:${v*10}%"></i></span><b>${v}</b>`).join("")}</div>
 <p><b>Arenas</b><br>${arenas.join("<br>")||"Nenhuma arena muda o desempenho."}</p>
 <p><b>Sinergias</b> <span class="mut">(+2% de dano; duas ou mais: +3%)</span><br>${times.map(s=>`${s.n}: ${s.min} de ${s.m.filter(n=>!EVO_NOMES.includes(n)).join(", ")}`).join("<br>")||"Nenhuma."}</p></div>`;
}
/* redesenha sem perder a posição na tela */
function atualizarCarta(){const y=scrollY;telaCarta(SIM.i);scrollTo(0,y)}
function demo(golpe){
 const cards=document.querySelector(".two.placar");if(!cards)return;
 const h=HEROIS[SIM.i],k=SKILLS[h.n].find(k=>k[0]===golpe),x=prever(h,k);
 document.querySelector(".palco").scrollIntoView({block:"start"});
 requestAnimationFrame(()=>{
  const atraso=efeito({golpe,de:0,dano:x.dano,rel:x.rel});letreiro(golpe,(FX[golpe]||[0,"#fff"])[1],EPICAS.includes(golpe)?"epico":BASICAS.includes(golpe)?"basico":"",Math.max(1500,DUR[(FX[golpe]||[])[0]]||0));
  /* barra de vida do alvo escolhido */
  if(SIM.alvo){const m=vidaMax(H(SIM.alvo)),v=Math.max(0,m-(x.dano||0)),i=cards.querySelector(".vida i");
   const hp=cards.querySelector(".hp");i.style.transition="none";i.style.width="100%";i.style.background="#2e9e5b";hp.textContent=`${m} / ${m}`;i.offsetWidth;i.style.transition="";
    setTimeout(()=>{i.style.width=v/m*100+"%";i.style.background=v/m>.5?"#2e9e5b":v/m>.2?"#f2b705":"#d64545";hp.textContent=`${v} / ${m}`},atraso)}
 });
}
app.addEventListener("change",e=>{
 const x=e.target;
 if(x.id==="simarena")SIM.arena=x.value;
 else if(x.id==="simcond")SIM.cond=x.checked;
 else if(x.dataset.vaga){const[p,i]=x.dataset.vaga.split(",");return trocarHeroi(+p,+i,x.value)}
 else if(x.dataset.sin)SIM.sin=x.checked?[...SIM.sin,x.dataset.sin]:SIM.sin.filter(n=>n!==x.dataset.sin);
 else return;
 atualizarCarta();
});
