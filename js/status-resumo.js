/* ===== STATUS: toque para saber o que faz ===== */
const STATUS=[["energia guardada","Metade do dano que ele recebeu. Sai toda de uma vez na Liberação de vibranium."],["parasita","O simbionte drena 7 de vida no fim de cada vez dele. O número é quantas vezes ainda faltam."],["Groot a caminho","Rodadas que o Rocket ainda precisa sobreviver em campo. No banco a contagem pausa."],["queimando","Perde 8 de vida no fim de cada vez dele. O número é quantas vezes ainda faltam."],["amaldiçoado","Perde 4 de vida no fim de cada vez dele. O número é quantas vezes ainda faltam."],
 ["escudo da Carter","Herdado da Capitã Carter: 20% de chance de bloquear metade do dano, enquanto ele continuar em campo."],["congelado","Perde a próxima vez."],["enjaulado","Perde a próxima vez."],["dormindo","Perde a próxima vez."],["preso","Perde a próxima vez."],
 ["enfraquecido","O próximo ataque dele causa metade do dano."],["confuso","O próximo ataque dele tem 50% de chance de voltar contra ele."],["vai voltar","O próximo ataque dele volta contra ele."],
 ["protegido","O próximo golpe que ele receber causa metade do dano."],["cego","O próximo ataque dele tem 50% de chance de errar."],["esquivo","Pode desviar do próximo golpe (a chance depende do ataque)."],["intangível","O próximo golpe atravessa sem causar dano."],["invisível","O próximo golpe contra ele erra."],["passiva anulada","A Dinastia M apagou a passiva dele por algumas rodadas."],["paralisado","Perde a próxima vez."]];
const marcasBotoes=s=>s?s.split(" · ").map(m=>`<button class="st" data-a="info" data-t="${m}" data-v="${(STATUS.find(x=>m.includes(x[0]))||[0,""])[1]}">${m}</button>`).join(" "):"";
function explicar(titulo,texto){
 document.getElementById("info")?.remove();
 const d=document.createElement("div");d.id="info";d.className="card";d.setAttribute("role","status");
 const b=document.createElement("b");b.textContent=titulo;const p=document.createElement("p");p.textContent=texto;const f=document.createElement("small");f.className="mut";f.textContent="Toque para fechar";
 d.append(b,p,f);d.onclick=()=>d.remove();document.body.append(d);
}

/* ===== RESUMO DA PARTIDA: calculado pelas mudanças de vida de cada jogada ===== */
function resumo(){
 const dados={},vida={},queda={};
 const de=h=>dados[h.n]??={dano:0,quedas:[]};
 for(const e of G.ev){
  for(const [n,v] of e.fx?.banco||[]){const b=H(n);vida[n]=(vida[n]??vidaMax(b))-v;de({n:id(e.h[e.fx.de])}).dano+=v}
  e.h.forEach((f,p)=>{const h={n:id(f),s:f.s,var:f.var};
   const agora=e.hp[p];if(agora==null)return;
   const antes=vida[h.n]??vidaMax(f),autor={n:id(e.h[1-p])};vida[h.n]=agora;
   if(agora<antes){de(autor).dano+=antes-agora;if(!agora){de(autor).quedas.push(h.n);queda[h.n]=autor.n}}
   /* o Olho de Agamotto desfaz a queda */
   else if(agora>0&&!antes&&queda[h.n]){const q=dados[queda[h.n]].quedas;q.splice(q.lastIndexOf(h.n),1);delete queda[h.n]}
  });
 }
 const nota=h=>(dados[h.n]?.dano||0)+(dados[h.n]?.quedas.length||0)*40;
 const mvp=G.time.flat().reduce((a,b)=>nota(b)>nota(a)?b:a);
 return `<details class="resumo" open><summary><b>Resumo da partida</b></summary><p>🏅 Destaque: <b>${mvp.n}</b></p>${[0,1].map(p=>`<h3>${nome(p)}</h3><table><tr><th>Herói</th><th>Dano</th><th>Derrubou</th>${G.teste?"":"<th>$</th>"}</tr>${G.time[p].map(h=>{const x=dados[h.n]||{dano:0,quedas:[]};return`<tr><td>${h===mvp?"🏅 ":""}${h.n}</td><td>${x.dano}</td><td>${x.quedas.join(", ")||"—"}</td>${G.teste?"":`<td>${G.pago[h.n]||0}</td>`}</tr>`}).join("")}</table>`).join("")}</details>`;
}
