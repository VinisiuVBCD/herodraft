let TROCA=false;
const infoGolpe=(h,n)=>n===JOIAS?"⚡ 4 · 70% de nocautear · o Tony cai junto":n===ESTALO?"⚡ 6 · metade da vida de todos os rivais · uma vez":`⚡ ${custo(h,n)||"grátis"} · dano ${n==="Contragolpe aranha"?"devolvido":danoAv(h,n)}`;
const pips=n=>`<span class="energia" aria-label="${n} de energia">${"⚡".repeat(n)}<i>${"⚡".repeat(EMAX-n)}</i></span>`;
function painel(){
 const s=G.escolha,ev=G.ev[G.k-1],caixa=t=>`<div class="card escolha mut">${t}</div>`;
 if(!s||G.k<G.ev.length)return caixa("Acompanhe a jogada…");
 const eu=NET?EU():G.bot?0:[0,1].find(p=>s.pedidos[p]&&!G.feitas[p]);
 const e=s.pedidos[eu];
 if(!e)return caixa(s.pedidos[1-eu]?.forcada?"Esperando o rival escolher quem entra…":"Seu herói não pode agir nesta rodada. Esperando o rival…");
 if(G.feitas[eu])return caixa(`✔ Escolha feita. Esperando ${G.bot?"o bot":"o outro jogador"}…`);
 if(!NET&&!G.bot&&eu===1&&G.feitas[0]&&!G.passou)return `<div class="card escolha p2"><b>Passe o aparelho para ${nome(1)}</b><p class="mut">${nome(0)} já escolheu. O ataque só acontece depois das duas escolhas.</p><button class="go" data-a="passei">Sou ${nome(1)}, mostrar meus golpes</button></div>`;
 const h=ev.h[e.quem],rival=ev.h[1-e.quem],quem=NET||G.bot?"Sua escolha":nome(e.quem);
 const av=e.energia!==undefined;
 const banco=e.trancado?`<p>🔒 <b>Sem saída:</b> o ${COSMICO} não deixa você trocar.</p>`:`<div class="banco">${(e.reservas||[]).map(x=>{const c=H(x.n),r=relacao(tipoDe(c.n),rival);return`<button class="mini ${moldura(c)}" data-a="golpe" data-p="${e.quem}" data-v="@trocar:${c.n}" style="--c:${cor(c)}">${arte(c)}<b>${c.n}</b>${chip(tipoDe(c.n))}<span class="vida"><i style="width:${x.hp/x.max*100}%;background:#2e9e5b"></i></span><small>${x.hp}/${x.max} · ⚡${x.en}</small>${marcaTipo(r)}</button>`}).join("")}</div>`;
 if(e.forcada)return `<div class="card escolha p${e.quem+1}"><b>${quem}: ${e.nome} caiu. Quem entra?</b>${banco}</div>`;
 return `<div class="card escolha p${e.quem+1}"><b>${quem}: ${e.nome}</b>
 <div class="mut">Velocidade ${h.s[1]} · rival (${rival.n}) ${rival.s[1]}${h.n==="Pantera Negra"?" · você tem prioridade +5":rival.n==="Pantera Negra"?" · o rival tem prioridade +5":""}</div>
 ${TROCA&&e.reservas?.length?`<p class="mut">Trocar gasta o turno.</p>${banco}<button data-a="troca">Voltar aos ataques</button>`:
 e.ataques.map(a=>{const k=golpe(h,a.nome),x=bonusAlvo(k,rival),t=tipoGolpe(h,a.nome);return`<button class="golpe" data-a="golpe" data-p="${e.quem}" data-v="${a.nome}" ${a.motivo?"disabled":""}><b>${a.nome} ${PRIORIDADE[a.nome]?`<span class="custo">⏩ +${PRIORIDADE[a.nome]}</span>`:""}${av?`<span class="custo">${a.custo?"⚡"+a.custo:"grátis"}</span>`:""}</b>${av?`<span>${chip(t)} ${marcaTipo(relGolpe(h,rival,k))}</span>`:""}<span class="mut">${a.motivo||`${a.nome==="Contragolpe aranha"?`Devolve o último dano levado (agora ${e.recebido})`:`Dano base ${(av?danoAv(h,a.nome):10+k[1]*2)+x}`}${x?" · forte contra este rival":""}${!av&&RECARGA[a.nome]?` · recarga ${RECARGA[a.nome]}`:""} · ${k[2]}${av&&EXTRA[a.nome]?` · ✨ ${EXTRA[a.nome]}`:""}`}</span></button>`}).join("")+
 (av?`<div class="row" style="margin-top:8px"><button data-a="golpe" data-p="${e.quem}" data-v="@concentrar">🧘 Concentrar (+3 ⚡)</button><button data-a="troca" ${e.reservas.length?"":"disabled"}>🔄 Trocar</button></div>`:"")}</div>`;
}
function telaLuta(){
 const e=G.ev[G.k-1],fim=G.k>=G.ev.length&&G.venc!=null;
 const final=fim?`<div class="card" style="width:100%"><h2>${NET?(G.venc===EU()?"Você venceu!":"Você perdeu!"):G.venc===0&&G.bot?"Você venceu!":`${nome(G.venc)} venceu!`}</h2>${resumo()}${NET?(NET.host?`<button class="go" data-a="revanche">Revanche</button> `:`<p class="mut">O anfitrião pode pedir revanche.</p>`)+`<button data-a="menu">Sair</button>`:`${G.teste?`<button class="go" data-a="repetir">Mesmos times</button> <button data-a="teste">Outro teste</button> <button data-a="menu">Menu</button>`:`<button class="go" data-a="menu">Jogar de novo</button>`}`}</div>`:"";
 if(!e)return final;
 const arena=ARENAS.find(a=>a.n===e.arena)||G.arena;
 fundo(arena.n);
 const efeitos=e.h.map(h=>{const m=arena.m[h.n];return`${h.n}: ${m?`${m[0]>0?"▲ +":"▼ "}${m[0]}% de dano, ${m[1]}`:"arena sem efeito"}`});
 const linhas=(G.modo==="turno"?G.ev.slice(Math.max(0,G.k-8),G.k):G.ev.slice(0,G.k).filter(x=>x.duelo===e.duelo)).map(x=>x.txt).reverse();
 return `${final}<div style="width:100%"><h2>Arena: ${arena.n}</h2><div class="mut">${G.modo==="turno"?"Batalha por turnos":`Duelo ${e.duelo}`}</div>${rodaTexto()}</div>
 <div class="palco"></div>
 <div class="two placar">${[0,1].map(p=>{const h=e.h[p],m=vidaMax(h),pc=e.hp[p]/m*100;return`<div class="card lutador p${p+1}"><div class="mut">${nome(p)}</div><b>${h.n}</b>${selo(h,e.adapt?.[h.n])}<div class="quadro ${moldura(h)} ${e.oculto?.[p]?"sumido":""}">${enfeite(h)}${arte(h)}${e.preso[p]||e.fx?.travado&&e.fx.quem===p?`<span class="selo">⛓ ${(e.preso[p]||e.fx.travado).toUpperCase()}<small>perde a vez</small></span>`:e.oculto?.[p]?`<span class="selo fantasma">🫥 ${e.oculto[p].toUpperCase()}<small>o próximo golpe erra</small></span>`:""}</div>
 ${seloVar(h)}<div class="vida"><i style="width:${pc}%;background:${pc>50?"#2e9e5b":pc>20?"#f2b705":"#d64545"}"></i></div><div>${e.hp[p]} / ${m}</div>${e.en?`<div>${pips(e.en[p])}</div><div class="mut">Em pé: ${e.banco[p]} de 5</div>`:""}<div class="mut">${PASSIVAS[h.n]?`<button class="passiva" data-a="info" data-t="${PASSIVAS[h.n][0]}" data-v="${PASSIVAS[h.n][1]}">★ ${PASSIVAS[h.n][0]}</button>`:"&nbsp;"}</div><div class="mut marcas">${marcasBotoes(e.marcas[p])}</div></div>`}).join("")}</div>
 ${fim?"":G.modo==="turno"?painel():NET?"":`<div class="row" style="width:100%"><button class="go" data-a="auto">${G.auto?"Pausar":"Continuar"}</button><button data-a="prox">Próximo ataque</button><button data-a="pular">Pular tudo</button></div>`}
 <div class="card agora" style="width:100%">${linhas[0]}</div>
 <div class="mut" style="width:100%">${efeitos.join("<br>")}</div>
 <div class="mut" style="width:100%">${linhas.slice(1).map(t=>`<p>${t}</p>`).join("")}</div>`;
}
