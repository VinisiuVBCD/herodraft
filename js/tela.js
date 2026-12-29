/* ===== TELA ===== */
/* teste: troca qualquer vaga por qualquer herói, inclusive variantes */
const seletorHeroi=(p,i,atual)=>`<select class="troca" data-vaga="${p},${i}" aria-label="Trocar ${atual.n}">${HEROIS.filter(h=>!h.evo).sort((a,b)=>a.n.localeCompare(b.n,"pt")).map(h=>`<option value="${h.n}" ${h===atual?"selected":""}>${h.n}${h.var?" (variante)":""}</option>`).join("")}</select>`;
function trocarHeroi(p,i,nomeNovo){
 const novoH=H(nomeNovo),antigo=G.time[p][i];
 /* se ele já está em outra vaga, os dois trocam de lugar */
 for(const t of G.time){const j=t.indexOf(novoH);if(j>=0)t[j]=antigo}
 G.time[p][i]=novoH;render();
}
function placar(){
 return `<div class="two placar ${G.fase==="leilao"?"fixo":""}">${[0,1].map(p=>`<div class="card p${p+1}">
 ${G.teste?"":`<div class="mut">Skip: ${G.skip[p]?"disponível":"usado"}</div>`}<div class="topo"><b>${nome(p)}${NET&&p===EU()?" · você":""}</b>${G.teste?"":`<span class="money">$${G.din[p]}</span>`}</div>
 ${Array.from({length:MAX},(_,i)=>{const h=G.time[p][i];return h?`<div class="vaga v-${raridade(h)}"><span>${TIPOS[tipoDe(h.n)][1]} ${h.n}</span><b>${G.teste?"":G.pago[h.n]?"$"+G.pago[h.n]:"grátis"}</b></div>`:`<div class="vaga livre">vaga ${i+1}</div>`}).join("")}</div>`).join("")}</div>`;
}
/* a variante chega como o herói normal e se transforma na frente de todos */
const VISTAS=new Set(),FILA_REVELA=[];
const chaveVar=h=>(G.fila||[]).map(x=>x.n).join()+h.n;
const porRevelar=()=>(G.fase==="leilao"?[G.fila[G.i]]:G.fase==="ordem"?G.time.flat():[]).filter(h=>h&&h.var&&!h.evo&&!VISTAS.has(chaveVar(h)));
function revelar(){
 for(const h of porRevelar()){VISTAS.add(chaveVar(h));FILA_REVELA.push(h)}
 if(!document.querySelector(".revela"))proximaRevelacao();
}
function proximaRevelacao(){
 const h=FILA_REVELA.shift();if(!h)return;
 const carta=x=>`<div class="tcg ${moldura(x)}" style="--c:${cor(x)}">${enfeite(x)}${selo(x)}<h2>${x.n}</h2>${arte(x)}${seloVar(x)}</div>`;
 const d=document.createElement("div");d.className="revela";d.innerHTML=`<p>Algo está errado no multiverso…</p><div class="palco-var">${carta(H(h.var))}</div>`;
 document.body.append(d);som("magia");
 let fim=false;const fechar=()=>{if(fim)return;fim=true;d.remove();proximaRevelacao()};
 setTimeout(()=>d.classList.add("rompe"),700);
 setTimeout(()=>{if(fim)return;d.querySelector(".palco-var").innerHTML=carta(h);d.querySelector("p").textContent="✨ VARIANTE!";d.classList.add("virou");som("asgard")},1700);
 setTimeout(fechar,3900);d.addEventListener("click",()=>{if(d.classList.contains("virou"))fechar()});
}
function render(){
 setTimeout(revelar);
 sincronizar();
 somLeilao();if(G.fase!=="luta")document.getElementById("info")?.remove();
 if(G.fase!=="luta")fundo("");
 if(G.fase==="luta"){app.innerHTML=telaLuta();return}
 let x=placar();
 if(G.fase==="leilao"){
  const h=G.fila[G.i],meu=NET?G.vez===EU():!(G.bot&&G.vez===1),d=G.din[G.vez];
  x+=`<div class="card p${G.vez+1}" style="width:100%"><div class="mut">Lote ${G.i+1} de ${G.fila.length}</div>
  <div class="tcg ${moldura(h)}" style="--c:${cor(h)}">${enfeite(h)}${selo(h)}<h2>${h.n}</h2>${arte(h)}${seloVar(h)}${bonus(h)>1?`<div class="mut">+${Math.round((bonus(h)-1)*100)}% de vida e dano</div>`:""}</div>
  <div class="stats">${h.s.map((v,i)=>`<span>${STATS[i]}</span><span class="bar"><i style="width:${v*10}%"></i></span><b>${v}</b>`).join("")}</div>
  <ul class="skills">${SKILLS[h.n].map(k=>`<li><b>${k[0]}</b>: ${k[2]}${PRIORIDADE[k[0]]?` <span class="custo">⏩ +${PRIORIDADE[k[0]]}</span>`:""}<div>${chip(tipoGolpe(h,k[0]))}</div> <span class="mut">(${infoGolpe(h,k[0])})</span>${EXTRA[k[0]]?`<div>✨ ${EXTRA[k[0]]}</div>`:""}${Object.keys(k[3]).length?`<div class="mut">Forte contra ${Object.keys(k[3]).join(", ")}</div>`:""}</li>`).join("")}</ul>
  ${linhaEvo(h)}
  ${PASSIVAS[h.n]?`<p>★ <b>${PASSIVAS[h.n][0]}</b> (passiva): ${PASSIVAS[h.n][1]}</p>`:""}
  <div class="mut">${SINERGIAS.filter(s=>s.m.includes(h.n)).map(s=>`${s.n}: com ${s.min} de ${s.m.filter(n=>!EVO_NOMES.includes(n)).join(", ")}`).join("<br>")}</div>
  <p><b>${G.lider===null?"Sem lances ainda":`Lance atual: $${G.preco} (${nome(G.lider)})`}</b><br>${meu?`Vez de ${nome(G.vez)}`:NET?"Esperando o outro jogador…":"Claude (bot) está pensando…"}</p>
  <div class="row">${meu?[1,3,5].map(n=>`<button class="go" data-a="lance" data-v="${G.preco+n}" ${G.preco+n>d?"disabled":""}>Dar $${G.preco+n}</button>`).join("")+`<button data-a="passar" ${G.lider===null&&!G.skip[G.vez]?"disabled":""}>${G.lider!==null?"Desistir":G.skip[G.vez]?"Usar meu Skip":"Skip já usado: dê um lance"}</button>`:""}</div></div>
  <div class="chips">${G.fila.map((f,i)=>`<span class="chip ${i<G.i?"done":i===G.i?"now":""}">${i<=G.i?f.n:"???"}</span>`).join("")}</div>
  <div class="mut" style="width:100%">${G.log.slice(0,4).join("<br>")}</div>`;
 }else if(G.fase==="ordem"){
  const quem=G.teste?[0,1]:G.bot?[0]:NET?[EU()]:[0,1],pronto=NET&&G.pronto[EU()];
  x+=`<div class="card" style="width:100%"><h2>Ordem de entrada</h2><p class="mut">${G.log.slice(0,4).join("<br>")}</p><p>A arena é sorteada quando a batalha começa. ${G.teste?"Toque num nome para trocar o herói. ":""}Escolha a ordem de entrada. O primeiro da lista luta primeiro.</p>
  ${quem.map(p=>`<h3>${nome(p)}</h3>${G.time[p].map((h,i)=>`<div class="row" style="margin:6px 0"><button data-a="sobe" data-p="${p}" data-v="${i}" ${i&&!pronto?"":"disabled"} aria-label="Subir ${h.n}">↑</button><span>${i+1}. ${G.teste?"":h.n}</span>${G.teste?seletorHeroi(p,i,h):""}</div>`).join("")||'<p class="mut">sem heróis</p>'}`).join("")}
  ${NET?`<p>A batalha começa quando os dois tocarem em Pronto.<br>Você: <b>${pronto?"✔ pronto":"ainda não"}</b> · Outro jogador: <b>${G.pronto[1-EU()]?"✔ pronto":"ainda não"}</b></p><button class="go" data-a="pronto" ${pronto?"disabled":""}>${pronto?"Esperando o outro jogador…":"Pronto"}</button>`:`<button class="go" data-a="lutar">Começar a batalha</button>${G.teste?` <button data-a="teste">Sortear de novo</button> <button data-a="menu">Voltar</button>`:""}`}</div>`;
 }
 app.innerHTML=x;
 focarLote();
}
/* só quando aparece outra carta no leilão, não a cada lance */
let LOTE_VISTO="";
function focarLote(){
 if(G.fase!=="leilao"){LOTE_VISTO="";return}
 const chave=G.i+"|"+G.fila[G.i].n;if(chave===LOTE_VISTO)return;LOTE_VISTO=chave;
 const c=app.querySelector(".tcg")?.closest(".card");if(!c)return;
 scrollTo(0,c.getBoundingClientRect().top+scrollY-(app.querySelector(".placar.fixo")?.offsetHeight||0)-8);
}
app.addEventListener("input",e=>{
 if(e.target.id!=="meunome")return;
 MEU_NOME=limpo(e.target.value);try{localStorage.setItem("leilao-nome",MEU_NOME)}catch{}
});
/* quem entra numa sala precisa de nome; o código digitado continua na tela */
function pedirNome(){
 const campo=document.getElementById("meunome");
 if(!document.getElementById("faltanome"))campo.parentElement.insertAdjacentHTML("beforeend",'<b id="faltanome" role="alert" style="display:block;color:#d64545">Digite seu nome para entrar.</b>');
 campo.focus();campo.scrollIntoView({block:"center"});
}
app.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b||b.disabled)return;
 const {a,v,p}=b.dataset;
 if(a?.startsWith("ar-"))return cliqueArena(a,v,b);
 if(a==="modo"||a==="evolui"){if(a==="modo")MODO=v;else EVOLUI=v;app.querySelectorAll(`[data-a="${a}"]`).forEach(x=>{x.className=x.dataset.v===v?"go":"";x.setAttribute("aria-pressed",x.dataset.v===v)});return}
 if(a==="info")return explicar(b.dataset.t,v);
 if(a==="troca"){TROCA=!TROCA;return render()}
 if(a==="golpe")TROCA=false;
 if(a==="golpe"&&!NET)return escolher(+p,v);
 if(a==="passei"){G.passou=true;return render()}
 if(a==="galeria")return telaGaleria();
 if(a==="ver"){SIM.i=null;telaCarta(+v);return scrollTo(0,0)}
 if(a==="escolheralvo"){SIM.escolhendo=!SIM.escolhendo;return atualizarCarta()}
 if(a==="alvo"){SIM.alvo=v;SIM.escolhendo=false;atualizarCarta();return document.querySelector(".palco").scrollIntoView()}
 if(a==="demo")return demo(v);
 if(a==="online")return telaOnline();
 if(a==="criar")return conectar();
 if(a==="entrar"&&!enfeitar(MEU_NOME))return pedirNome();
 if(a==="entrar"){const c=document.getElementById("codigo").value.trim().toUpperCase();return c.length===5?conectar(c):telaOnline("O código tem 5 caracteres.")}
 if(a==="copiar"){navigator.clipboard?.writeText(v).then(()=>b.textContent="Copiado").catch(()=>b.textContent="Copie o link acima");return}
 if(a==="revanche"){if(NET?.host)novo(false);return}
 if(NET&&["lance","passar","sobe","pronto","golpe"].includes(a)){if(NET.host)acao(0,a,v);else NET.conn.send(JSON.stringify({t:"acao",a,v}));return}
 if(a==="bot"||a==="duo")novo(a==="bot");
 else if(a==="teste")teste();
 else if(a==="repetir"){G.fase="ordem";G.roubado=null;render();scrollTo(0,0)}
 else if(a==="fotos")telaFotos();
 else if(a==="lance")lance(+v);
 else if(a==="passar")passar();
 else if(a==="sobe"){const t=G.time[p],i=+v;[t[i-1],t[i]]=[t[i],t[i-1]];render()}
 else if(a==="lutar")lutar();
 else if(a==="prox")avancar();
 else if(a==="auto"){G.auto=!G.auto;render();auto()}
 else if(a==="pular"){clearTimeout(timer);G.k=G.ev.length;render()}
 else menu();
});
if(location.hash.startsWith("#sala-"))telaOnline();else if(location.hash.startsWith("#arena-"))telaArena();else menu();
