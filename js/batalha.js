/* ===== BATALHA ===== */
const vidaMax=h=>Math.round((80+h.s[2]*6)*bonus(h)*(G?.livre?AR_VIDA:1));
/* habilidades de controle não podem ser repetidas em seguida; as outras, no máximo 2 vezes */
const CONTROLE=["Rosnado do velho","Armadilha elétrica","Sono profundo","Gaiola de metal","Teia simbionte","Nevasca","Quarta parede","Flecha de fumaça","Intangível","Teia","Faixas de Cyttorak","Canção de ninar"];
const GOLPE_COMUM=["Golpe comum",3,"um ataque simples enquanto as habilidades recarregam",{}];
const limite=k=>semRepetir(k)?1:2;
const semRepetir=k=>CONTROLE.includes(k)||k==="Salto mortal";
/* ===== TIPOS: cada um é forte contra os dois seguintes na roda ===== */
const TIPOS={forca:["Força","💪","#b4451f"],tec:["Tecnologia","⚙","#1b7f8e"],mutante:["Mutante","🧬","#2e8b3d"],magia:["Magia","🔮","#8434c4"],cosmico:["Cósmico","🌌","#3450c4"],combate:["Combate","🎯","#8a6a14"]};
const RODA=Object.keys(TIPOS);
const forteContra=t=>[1,2].map(i=>RODA[(RODA.indexOf(t)+i)%6]);
const DE_TIPO={forca:["Rhino","Homem-Areia","Hulk","Venom","Homem-Aranha","Ossos Cruzados"],
 tec:["Falcão","Electro","Abutre","Ultron","Homem de Ferro","Homem-Formiga","Duende Verde","Doutor Octopus","Visão"],
 mutante:["Velho Logan","Mercúrio","Jean Grey","Wolverine","Deadpool","Tempestade","Ciclope","Magneto"],
 magia:["Doutor Estranho Supremo","Loki Antigo","Wong","Doutor Estranho","Feiticeira Escarlate","Loki","Motoqueiro Fantasma","Doutor Destino"],
 cosmico:["Thor Sapo","Rocket","Mantis","Surfista Prateado","Capitã Marvel","Nova","Thanos","Thor","Gamora"],
 combate:["Capitã Carter","Mercenário","Capitão América","Viúva Negra","Gavião Arqueiro","Demolidor","Justiceiro","Pantera Negra"]};
const tipoDe=n=>G?.fase==="luta"&&G.adapt?.[n]||RODA.find(t=>DE_TIPO[t].includes(n));
/* golpes com tipo diferente do dono */
const OUTRO_TIPO={forca:["Força proporcional","Força asgardiana","Armadura Hulkbuster","Soco cósmico","Investida berserker","Densidade máxima","Punho do titã","Gigante","Arremesso de destroços"],
 tec:["Tiro de blaster","Armadilha elétrica","Canhão enorme","Teia","Ferrão da Viúva","Traje de vibranium","Descarga cinética","Flecha explosiva","Manoplas de choque","Granada","Bomba abóbora","Raios de Destino","Campo de força","Intangível"],
 combate:["Golpe empático","Artes de Kamar-Taj","Contragolpe aranha","Faro de caçador","Instinto de pantera","Katanas","Pistolas","Treino de combate","Adagas","Espada","Assassina treinada","Corrente infernal","Rajada de fuzil","Faca de combate"],
 mutante:["Quarta parede"],cosmico:["Força Fênix","Martelo Mjolnir","Relâmpago","Raio solar"],magia:[]};
const tipoGolpe=(h,n)=>n==="Golpe comum"?null:RODA.find(t=>OUTRO_TIPO[t].includes(n))||tipoDe(h.n);
/* 1 = vantagem, -1 = desvantagem */
const relacao=(ataque,alvo)=>!ataque||!tipoDe(alvo.n)?0:forteContra(ataque).includes(tipoDe(alvo.n))?1:forteContra(tipoDe(alvo.n)).includes(ataque)?-1:0;
/* bônus contra um alvo específico vale mais que o tipo: anula a desvantagem */
const relGolpe=(h,alvo,k)=>{if(k[0]==="Estalar de dedos"||k[0]==="Eu sou o Homem de Ferro")return 0;const r=relacao(tipoGolpe(h,k[0]),alvo);return r<0&&bonusAlvo(k,alvo)?0:r};
const chip=t=>t?`<span class="tipo" style="background:${TIPOS[t][2]}">${TIPOS[t][1]} ${TIPOS[t][0]}</span>`:"";
const marcaTipo=r=>r>0?'<b class="vant">▲ vantagem</b>':r<0?'<b class="desv">▼ desvantagem</b>':"";
const rodaTexto=()=>`<details class="roda"><summary>Tabela de tipos</summary>${RODA.map(t=>`<p>${chip(t)} forte contra ${forteContra(t).map(chip).join(" ")}</p>`).join("")}<p class="mut">Vantagem: +25% de dano. Desvantagem: -20%. Golpe forte contra um herói específico ignora a desvantagem contra ele.</p></details>`;

/*AV*/
/* ===== MODO AVANÇADO: custo de energia; o dano cresce com o custo ===== */
const EMAX=6;
const CUSTOS={"Adaga do veterano":0,"Duplicata perfeita":2,"Ilusão de Asgard":4,"Garras gastas":0,"Rosnado do velho":2,"Fúria do sobrevivente":5,"Pancada de escudo":0,"Formação defensiva":2,"Escudo da rainha":4,"Tentáculo dimensional":0,"Runa devoradora":3,"Colapso do multiverso":6,"Pulo do sapo":0,"Frogjolnir":3,"Trovãozinho":5,"Asas cortantes":0,"Ataque do Redwing":2,"Mergulho aéreo":4,"Soco supersônico":0,"Corrida em círculos":2,"Mil golpes":4,"Faísca":0,"Descarga paralisante":2,"Sobrecarga":5,"Chifrada":0,"Pele blindada":2,"Investida do Rino":4,"Punho de areia":0,"Tempestade de areia":2,"Onda de areia":4,"Garras do Abutre":0,"Roubo de tecnologia":2,"Rasante":4,"Carta afiada":0,"Alvo na mosca":3,"Chuva de facas":4,"Tiro de blaster":0,"Armadilha elétrica":4,"Canhão enorme":5,"Golpe empático":0,"Empatia":2,"Sono profundo":4,"Artes de Kamar-Taj":0,"Escudo místico":2,"Chicote místico":4,"Empurrão telecinético":0,"Domínio mental":2,"Força Fênix":6,"Raio de energia":0,"Exército de drones":3,"Canhão de concussão":5,"Golpe de prancha":0,"Restaurar matéria":3,"Rajada cósmica":5,"Força proporcional":0,"Teia":2,"Contragolpe aranha":3,"Repulsores":0,"Mísseis incendiários":3,"Armadura Hulkbuster":5,"Soldado veterano":0,"Arremesso de escudo":3,"Sequência de socos":4,"Força asgardiana":0,"Martelo Mjolnir":3,"Relâmpago":5,"Palma trovejante":0,"Fúria crescente":3,"Esmagar":5,"Ferrão da Viúva":0,"Canção de ninar":2,"Ataque furtivo":4,"Portais":0,"Dimensão Espelhada":3,"Faixas de Cyttorak":4,"Faro de caçador":0,"Investida berserker":3,"Garras de adamantium":5,"Ilusão mental":0,"Telecinese":3,"Magia do caos":6,"Instinto de pantera":0,"Traje de vibranium":2,"Descarga cinética":4,"Soco cósmico":0,"Rajada fotônica":3,"Forma Binária":6,"Tiro certeiro":0,"Flecha de fumaça":2,"Flecha explosiva":4,"Pistolas":0,"Quarta parede":2,"Katanas":4,"Vendaval":0,"Fúria dos céus":3,"Nevasca":4,"Treino de combate":0,"Rajada ricochete":3,"Rajada óptica":5,"Bastões":0,"Ataque no escuro":2,"Golpe do diabo":4,"Corrente infernal":0,"Fogo infernal":3,"Olhar de penitência":5,"Densidade máxima":0,"Intangível":2,"Raio solar":4,"Adagas":0,"Truque de Loki":2,"Cetro":4,"Chuva de metal":0,"Controle do metal":3,"Gaiola de metal":4,"Tentáculos":0,"Teia simbionte":2,"Mordida":4,"Lâmina dupla":0,"Punho do titã":3,"Joia do Poder":6,"Lâminas morcego":0,"Bomba abóbora":3,"Planador":4,"Feitiço sombrio":0,"Campo de força":2,"Raios de Destino":5,"Salto mortal":0,"Assassina treinada":3,"Espada":4,"Exército de formigas":0,"Encolher e socar":2,"Gigante":5,"Faca de combate":0,"Rajada de fuzil":3,"Manoplas de choque":4,"Metralhadora":0,"Granada":3,"Sentença do Justiceiro":5,"Pulso gravitacional":0,"Força Nova":3,"Meteoro humano":5,"Tentáculos mecânicos":0,"Aperto de aço":2,"Arremesso de destroços":4};
const DANO_CUSTO={0:16,2:26,3:31,4:38,5:45,6:52};
/* quanto o golpe perde de dano por causa do efeito que carrega */
const PENA={"Duplicata perfeita":6,"Ilusão de Asgard":14,"Rosnado do velho":12,"Formação defensiva":6,"Runa devoradora":4,"Corrida em círculos":8,"Pele blindada":6,"Tempestade de areia":6,"Roubo de tecnologia":4,"Armadilha elétrica":18,"Empatia":6,"Sono profundo":18,"Escudo místico":6,"Domínio mental":6,"Restaurar matéria":6,"Faixas de Cyttorak":18,"Nevasca":18,"Gaiola de metal":18,"Teia":12,"Canção de ninar":12,"Flecha de fumaça":12,"Quarta parede":12,"Intangível":12,"Teia simbionte":10,
"Mísseis incendiários":6,"Traje de vibranium":6,"Ataque no escuro":6,"Truque de Loki":6,"Bomba abóbora":6,"Campo de força":6,"Aperto de aço":6,"Fogo infernal":10};
/*AJ*/const AJUSTE={"Loki Antigo":3,"Doutor Estranho Supremo":2,"Thor Sapo":-11,"Falcão":1,"Electro":1,"Abutre":1,"Rocket":1,"Mantis":1,"Wong":1,"Ultron":-2,"Surfista Prateado":-2,"Homem-Aranha":3,"Homem de Ferro":3,"Capitão América":-3,"Doutor Estranho":-3,"Wolverine":-3,"Feiticeira Escarlate":3,"Pantera Negra":-1,"Tempestade":3,"Visão":-2,"Magneto":3,"Duende Verde":3,"Gamora":-6,"Homem-Formiga":-3,"Nova":3,"Doutor Octopus":3,"Deadpool":-2,"Capitã Marvel":1,"Motoqueiro Fantasma":3,"Ossos Cruzados":2,"Ciclope":3,"Loki":-1,"Justiceiro":2,"Hulk":1,"Viúva Negra":1,"Thanos":1,"Demolidor":2,"Gavião Arqueiro":1};
const custo=(h,n)=>CUSTOS[n]||0;
/* [golpe grátis, golpes pagos] */
const RAR_DANO={mitico:[2,4],lend:[2,4],epico:[1,3],raro:[0,0],comum:[0,-1]};
const danoAv=(h,n)=>Math.max(8,DANO_CUSTO[custo(h,n)]-(PENA[n]||0)+RAR_DANO[raridade(h)][custo(h,n)?1:0]+(AJUSTE[h.n]||0)+bonusEvo(h));
/* efeitos extras que só existem no modo avançado */
const EXTRA={
"Runa devoradora":"recupera vida igual a um terço do dano",
"Fúria do sobrevivente":"atravessa escudos e armaduras; mais forte quanto mais ferido",
"Escudo da rainha":"50% de chance: o rival perde 1 de energia",
"Ataque do Redwing":"nunca erra: o drone persegue",
"Corrida em círculos":"vira um borrão: 50% de chance de o próximo golpe contra ele errar",
"Descarga paralisante":"50% de chance: o rival perde 1 de energia",
"Investida do Rino":"atravessa escudos e armaduras",
"Roubo de tecnologia":"50% de chance: o rival perde 1 de energia e você ganha 1",
"Alvo na mosca":"nunca erra, mesmo cego",
"Empatia":"recupera vida igual a metade do dano",
"Exército de drones":"50% de chance: o rival perde 1 de energia",
"Restaurar matéria":"recupera vida igual a metade do dano",
"Feitiço sombrio":"maldição: o rival sofre 4 de dano nas 2 próximas vezes dele",
"Faro de caçador":"nunca erra, mesmo cego","Tiro certeiro":"nunca erra","Rajada ricochete":"nunca erra: pega pelas costas",
"Garras de adamantium":"atravessa escudos e armaduras","Joia do Poder":"atravessa escudos e armaduras","Gigante":"atravessa escudos e armaduras",
"Relâmpago":"50% de chance: sobrecarrega: o rival perde 1 de energia","Ferrão da Viúva":"50% de chance: choque: o rival perde 1 de energia","Exército de formigas":"50% de chance: distrai: o rival perde 1 de energia","Canção de ninar":"50% de chance: dá sono: o rival perde 2 de energia",
"Soldado veterano":"experiência: ganha 1 de energia","Arremesso de escudo":"o escudo volta: 50% de chance de bloquear metade do próximo golpe",
"Mordida":"recupera vida igual a um terço do dano","Encolher e socar":"some de vista: 50% de chance de o próximo golpe contra ele errar","Salto mortal":"acrobacia: 35% de chance de o próximo golpe contra ela errar (não repete seguido)",
"Olhar de penitência":"soma metade do dano que o rival acabou de causar",
"Rasante alado":"50% de chance: o rival fica enfraquecido",
"Liberação de vibranium":"soma toda a energia guardada nas asas",
"Garras do abismo":"25% de chance: o rival fica enfraquecido",
"Simbionte parasita":"enfraquece o rival e drena 7 de vida nas 3 próximas vezes dele, mesmo que saia e volte",
"Arremesso de guaxinim":"50% de chance: o rival fica enfraquecido",
"Nós somos Groot":"50% de chance: o rival perde a vez",
"Moto do inferno":"50% de chance: o rival pega fogo",
"Olhar da Vingança":"+10 de dano por cada nocaute que o rival fez"};
const CERTEIRO=["Ataque do Redwing","Alvo na mosca","Faro de caçador","Tiro certeiro","Rajada ricochete"],PERFURA=["Fúria do sobrevivente","Investida do Rino","Garras de adamantium","Joia do Poder","Gigante"];
const DRENA={"Escudo da rainha":1,"Descarga paralisante":1,"Roubo de tecnologia":1,"Exército de drones":1,"Relâmpago":1,"Ferrão da Viúva":1,"Exército de formigas":1,"Canção de ninar":2};
const opcoesTurno=(h,st,en)=>golpesDe(h).map(k=>{const c=custo(h,k[0]);return{nome:k[0],custo:c,motivo:semAsgard(k[0])||(k[0]===ESTALO&&st.estalou?"já usado":k[0]==="Contragolpe aranha"&&!st.recebido?"só depois de levar dano":semRepetir(k[0])&&st.ultima===k[0]?"não pode repetir agora":c>en?`falta energia (⚡${c})`:"")}});
function usar(st,n){for(const x in st.recarga)st.recarga[x]--;if(n){st.recarga[n]=RECARGA[n]||0}st.ultima=n||""}
const opcoes=(h,st)=>{
 const l=golpesDe(h).map(k=>({nome:k[0],motivo:semAsgard(k[0])||(k[0]===ESTALO&&st.estalou?"já usado":st.recarga[k[0]]>0?`⏳ recarga: ${st.recarga[k[0]]}`:k[0]==="Contragolpe aranha"&&!st.recebido?"só depois de levar dano":st.ultima===k[0]&&st.seguidas>=limite(k[0])?"não pode repetir agora":"")}));
 if(l.every(a=>a.motivo))l.push({nome:GOLPE_COMUM[0],motivo:""});
 return l;
};
const golpe=(h,nome)=>SKILLS[h.n].find(k=>k[0]===nome)||Object.values(SKILLS).flat().find(k=>k[0]===nome)||GOLPE_COMUM;
const SUPREMO="Doutor Estranho Supremo";
/* os 3 golpes do herói, mais o roubado pelo Supremo */
const golpesDe=h=>h.n===SUPREMO&&G?.roubado?[...SKILLS[h.n],golpe(h,G.roubado)]:SKILLS[h.n];
const semAsgard=n=>n==="Ilusão de Asgard"&&G?.arena?.n==="Asgard"?"já estamos em Asgard":"";
function roubar(vencedor,caido){
 if(pas(vencedor)!==SUPREMO)return"";
 const k=SKILLS[caido.n].filter(x=>x[0]!=="Contragolpe aranha"&&x[0]!==ESTALO&&x[0]!==JOIAS).sort((a,b)=>custo(caido,b[0])-custo(caido,a[0]))[0];
 G.roubado=k[0];return` 👁 Ele roubou o golpe ${k[0]}.`;
}
/* sem nome (modo automático), sorteia entre os disponíveis */
function sortear(h,st,nome){
 const ok=opcoes(h,st).filter(a=>!a.motivo).map(a=>a.nome);
 const k=golpe(h,nome||ok[Math.random()*ok.length|0]);
 for(const n in st.recarga)st.recarga[n]--;
 st.recarga[k[0]]=RECARGA[k[0]]||0;
 st.seguidas=st.ultima===k[0]?st.seguidas+1:1;st.ultima=k[0];
 return k;
}
const novoEstado=()=>({recarga:{},esquiva:false,cego:false,intangivel:false,agiu:false,ultima:"",seguidas:0,recebido:0,fogo:0,maldicao:0,preso:false,fraco:false,confuso:false,refletir:false,escudo:false,herdado:false,invisivel:false,novo:false});
marcas=(st,h)=>[h&&calado(h)&&"🚫 passiva anulada",st.guardado&&`🪽 energia guardada (${st.guardado})`,st.parasita&&`🕷 parasita (${st.parasita})`,st.groot>0&&h?.n==="Rocket"&&`🌱 Groot a caminho (${st.groot})`,st.invisivel&&"🫥 invisível",st.herdado&&"🛡 escudo da Carter",st.fogo&&`🔥 queimando (${st.fogo})`,st.maldicao&&`🟢 amaldiçoado (${st.maldicao})`,st.preso&&"⛓ "+st.preso,st.fraco&&"🕸 enfraquecido",st.confuso&&"🌀 confuso",st.refletir&&"🔁 golpe vai voltar",st.escudo&&"🛡 protegido",st.cego&&"💨 cego",st.esquiva&&"🌫 esquivo",st.intangivel&&"👻 intangível"].filter(Boolean).join(" · ");
function calcular(a,d,k,hpA,time,eu){
 const recebido=eu.recebido,surpresa=!eu.agiu;eu.agiu=true;
 /* contragolpe: exatamente o que levou, sem esquiva nem modificadores */
 if(k[0]==="Contragolpe aranha")return{dano:recebido,notas:["mesmo dano que levou"]};
 /* combate dá esquiva ao defensor, inteligência dá golpe crítico ao atacante */
 const certo=CERTEIRO.includes(k[0]);
 const cego=eu.cego&&!certo;eu.cego=false;
 if(cego&&Math.random()<.5)return{dano:0,errou:true,notas:["estava cego"]};
 const fixo=eu.fixo;
 if(!fixo&&!certo&&pas(a)!=="Gavião Arqueiro"&&Math.random()<Math.max(0,d.s[4]-5)*.03+(pas(d)==="Homem-Aranha"||pas(d)==="Homem-Formiga"||pas(d)==="Mercúrio"?.12:pas(d)==="Thor Sapo"?.38:0))return{dano:0,errou:true,notas:[`${d.n} desviou`]};
 if(!fixo&&!certo&&pas(a)!=="Gavião Arqueiro"&&pas(d)==="Loki"&&Math.random()<.15)return{dano:0,errou:true,notas:["acertou só uma ilusão"]};
 const notas=[],extra=bonusAlvo(k,d);
 const base=G.modo==="turno"?danoAv(a,k[0]):10+k[1]*2;
 let dano=(G.modo==="turno"?danoAv(a,k[0]):10+k[1]*2)+extra;
 if(k[0]==="Olhar de penitência"&&recebido){dano+=Math.round(recebido/2);notas.push("a dor volta")}if(extra)notas.push(`forte contra ${d.n}`);
 if(k[0]==="Fúria crescente"||k[0]==="Fúria do sobrevivente")dano+=Math.round((1-hpA/vidaMax(a))*20);
 if(k[0]==="Descarga cinética"&&recebido){dano+=Math.round(recebido/2);notas.push("energia devolvida")}
 if(k[0]==="Emboscada"&&eu.contraNovo){dano+=14;notas.push("pegou na entrada")}
 if(k[0]==="Avante, Vingadores"&&eu.caidos){dano+=4*eu.caidos;notas.push("pelos que caíram")}
 let pct=(G.arena.m[a.n]||[0])[0];
 const conj=SINERGIAS.filter(s=>s.m.includes(a.n)&&(fixo?fixo.sin.includes(s.n):ativa(s,time)));if(conj.length){pct+=conj.length>1?3:2;notas.push(...conj.map(s=>s.n))}
 if(pas(a)==="Thor"&&hpA<vidaMax(a)*.4){pct+=25;notas.push("Deus do trovão")}
 if(pas(a)==="Viúva Negra"&&surpresa){pct+=20;notas.push("Elemento surpresa")}
 if(pas(a)==="Velho Logan"&&eu.ultimo){pct+=25;notas.push("Último de pé")}
 if(pas(a)==="Justiceiro"&&eu.vidaRival<.35){pct+=30;notas.push("Sem piedade")}
 const rt=relGolpe(a,d,k);let mult=1+pct/100;if(rt){mult*=rt>0?1.25:.8;notas.push(rt>0?"vantagem de tipo":"desvantagem de tipo")}
 if(fixo?fixo.crit:Math.random()<a.s[3]*.015){mult*=1.3;notas.push("golpe crítico")}
 dano*=bonus(a)*Math.min(1.35,mult)*(fixo?fixo.v:.85+Math.random()*.3);
 /* teto: somando tudo, nenhum golpe passa de 50% acima do dano dele */
 dano=Math.min(dano,base*1.5);
 /* comuns: no máximo 25% acima do golpe */
 if(raridade(a)==="comum")dano=Math.min(dano,base*1.25);
 /* teto por raridade: quanto mais comum, menor o golpe mais forte possível */
 dano=Math.min(dano,TETO[raridade(a)]+(bonusEvo(a)?8:0));
 /* bônus que passam do teto: foram conquistados durante a luta */
 if(k[0]===LIBERA&&eu.guardado){dano+=eu.guardado;notas.push(`+${eu.guardado} guardados nas asas`)}
 if(k[0]===OLHAR&&eu.kosRival){dano+=10*eu.kosRival;notas.push("os pecados do rival")}
 return{dano:Math.round(dano),notas};
}
function lutar(){
 G.arena=ARENAS[Math.random()*ARENAS.length|0];
 G.ev=[];G.roubado=null;G.adapt={};G.mudo=[0,0];G.venc=null;G.escolha=null;G.fase="luta";G.k=1;G.auto=true;
 G.motor=G.modo==="turno"?motorTurno(G.ev):motor(G.ev);rodar();
 render();document.querySelector(".palco")?.scrollIntoView();auto();
}
function rodar(esc){const r=G.motor.next(esc);G.escolha=r.done?null:r.value;G.feitas=[null,null];G.passou=false}
/* ===== PRIORIDADE (só por turnos): maior age primeiro; empate vai na velocidade; empate de novo, sorteio ===== */
const PRIORIDADE={"Formação defensiva":2,"Pulo do sapo":1,"Frogjolnir":1,"Trovãozinho":1,"Soco supersônico":1,"Pele blindada":2,"Tempestade de areia":1,"Carta afiada":1,"Escudo místico":2,"Golpe de prancha":1,"Teia":2,"Intangível":2,"Tiro certeiro":1,"Faro de caçador":1,"Pistolas":1,"Ferrão da Viúva":1,"Adagas":1,"Bastões":1,"Flecha de fumaça":1,"Ataque no escuro":1,"Encolher e socar":1};
/* como em Pokémon: troca vem antes de tudo, depois concentrar, depois os golpes */
const prioridade=(h,v)=>v?.startsWith("@trocar:")?7:v==="@concentrar"?6:pas(h)==="Pantera Negra"?5:PRIORIDADE[v]||0;
function ordenar(h,esc){
 const p=[0,1].map(i=>prioridade(h[i],esc[i])),vel=h.map(x=>x.s[1]);
 const a=p[0]!==p[1]?(p[0]>p[1]?0:1):vel[0]!==vel[1]?(vel[0]>vel[1]?0:1):(Math.random()<.5?0:1);
 let aviso="";
 if(esc[0]&&esc[1]&&p[a]<6)aviso=`⏱ ${h[a].n} age primeiro (${p[0]!==p[1]?`prioridade +${p[a]}`:vel[0]!==vel[1]?"mais rápido":"sorteio"}). `;
 return{ordem:[a,1-a],aviso};
}
/* defesas passivas fixas de quem recebe o golpe */
function defesa(d,golpe,dano){
 if(dano&&pas(d)==="Capitã Marvel"&&ENERGIA.includes(golpe))return[Math.round(dano/2),"ela absorveu parte da energia"];
 if(dano&&pas(d)==="Magneto"&&METAL.includes(golpe))return[Math.round(dano*.7),"o campo magnético desviou parte"];
 if(dano&&pas(d)==="Homem-Areia"&&METAL.includes(golpe))return[Math.round(dano*.7),"atravessou a areia"];
 if(dano&&pas(d)==="Ultron")return[Math.max(1,dano-3),"armadura -3"];
 if(dano&&pas(d)==="Rhino")return[Math.max(1,dano-2),"couraça -2"];
 if(dano&&pas(d)==="Doutor Destino")return[Math.max(1,dano-5),"armadura -5"];
 return[dano,""];
}
/* 1 = o confronto aumenta o dano, -1 = diminui (tipo e bônus contra o alvo) */
function saldo(a,d,k){
 if(k[0]==="Contragolpe aranha"||k[0]===ESTALO||k[0]===JOIAS)return 0;
 const base=G.modo==="turno"?danoAv(a,k[0]):10+k[1]*2,m=relGolpe(a,d,k);
 return Math.sign(Math.round((base+bonusAlvo(k,d))*(m>0?1.25:m<0?.8:1))-base);
}
/* a batalha é um gerador: no modo por turnos ele para e espera a escolha */
function resolver(h,hp,est,a,k,r,cura,foto,energia){
 const d=1-a,eu=est[a],rival=est[d],T=G.time,ferir=(alvo,n)=>{hp[alvo]=Math.max(0,hp[alvo]-n)};
    if(k[0]===ESTALO){
     /* r.estalar() tira metade do banco e devolve [[nome, perdido]] */
     const n=Math.floor(hp[d]/2),banco=r.estalar();ferir(d,n);eu.estalou=true;
     foto(`<b>${h[a].n}</b> estala os dedos: <b>todos os rivais perdem metade da vida</b>.${cura}`,{golpe:ESTALO,de:a,dano:n,banco});
     return;
    }
    if(k[0]===JOIAS){
     const ok=Math.random()<.7,dano=ok?hp[d]:0;if(ok)ferir(d,dano);ferir(a,hp[a]);eu.joias=true;
     foto(`<b>${h[a].n}</b>: “<b>Eu sou o Homem de Ferro</b>”. ${ok?`O estalo apaga <b>${h[d].n}</b>`:"O estalo <b>falhou</b>"}, e o Tony cai.${cura}`,{golpe:JOIAS,de:a,dano});
     return;
    }
    let dano=r.dano;
    /* a ilusão muda a arena mesmo que o golpe erre, seja esquivado ou volte */
    if(k[0]==="Ilusão de Asgard"){G.arena=ARENAS.find(x=>x.n==="Asgard");cura+=" 🏰 A arena agora é Asgard."}
    if(eu.fraco&&dano){dano=Math.round(dano/2);r.notas.push("enfraquecido")}
    eu.fraco=false;
    const volta=dano&&(eu.refletir||(eu.confuso&&Math.random()<.5));
    eu.refletir=eu.confuso=false;
    if(volta){
     ferir(a,dano);
     foto(`<b>${h[a].n}</b> usou <b>${k[0]}</b>, mas o golpe voltou contra ele: <b>${dano} de dano</b>.${cura}`,{golpe:"Golpe devolvido",de:d,dano});
    }else{
     const perf=PERFURA.includes(k[0]),certo=CERTEIRO.includes(k[0]);
     if(rival.esquiva&&dano&&!certo){const chance=rival.esquiva;rival.esquiva=false;if(Math.random()<chance){dano=0;r.errou=true;r.notas.push(`${h[d].n} esquivou`)}}
     if(!perf&&rival.escudo&&dano){dano=Math.round(dano/2);rival.escudo=false;r.notas.push("bloqueado pela metade")}
     if(!perf&&pas(h[d])==="Capitã Carter"&&dano&&Math.random()<.2){dano=Math.round(dano/2);r.notas.push("o escudo de Carter bloqueou metade")}
     if(!perf&&rival.herdado&&dano&&Math.random()<.2){dano=Math.round(dano/2);r.notas.push("o escudo herdado bloqueou metade")}
     if(!perf&&pas(h[d])==="Capitão América"&&dano&&Math.random()<.2){dano=Math.round(dano/2);r.notas.push("o escudo do Capitão bloqueou metade")}
     if(!certo&&rival.invisivel&&dano){dano=0;rival.invisivel=false;r.errou=true;r.notas.push(`não achou ${h[d].n}, que estava invisível`)}
     if(!certo&&rival.intangivel&&dano){dano=0;rival.intangivel=false;r.notas.push(`atravessou ${h[d].n}`);r.errou=true}
     if(!perf){const[n,nota]=defesa(h[d],k[0],dano);dano=n;if(nota)r.notas.push(nota)}
     ferir(d,dano);rival.recebido=dano;
     if(dano&&h[d].n===SAM&&pas(h[d])==="Falcão")rival.guardado=Math.min(40,(rival.guardado||0)+Math.round(dano/2));
     if(k[0]===LIBERA&&!r.errou)eu.guardado=0;
     if(k[0]===PARASITA&&!r.errou){rival.parasita=3;rival.fraco=true;r.notas.push("o simbionte grudou e enfraqueceu o rival")}
     if(k[0]==="Garras do abismo"&&!r.errou&&Math.random()<.25){rival.fraco=true;r.notas.push("o rival ficou enfraquecido")}
     if(!r.errou){
      const n=k[0];
      const drenou=DRENA[n]&&energia&&Math.random()<.5;
      if(drenou){energia(d,-DRENA[n]);r.notas.push(`-${DRENA[n]} de energia no rival`)}
      if(n==="Feitiço sombrio")rival.maldicao=2;
      if((n==="Soldado veterano"||n==="Relâmpago digno"||(n==="Roubo de tecnologia"&&drenou))&&energia){energia(a,1);r.notas.push("+1 de energia")}
      if(n==="Arremesso de escudo"&&Math.random()<.5){eu.escudo=true;r.notas.push("o escudo voltou")}
      const div={"Runa devoradora":3,"Mordida":3,"Empatia":2,"Restaurar matéria":2,"Devorar estrela":2}[n];
      if(div){const c=Math.min(vidaMax(h[a])-hp[a],Math.round(dano/div));if(c>0){hp[a]+=c;r.notas.push(`+${c} de vida`)}}
      if(n==="Encolher e socar"||n==="Salto mortal"||["Corrida em círculos"].includes(n))eu.esquiva=n==="Salto mortal"?.35:.5;
     }
     if(!r.errou){
      if(k[0]==="Fogo infernal")rival.fogo=3;
      const meio=(nomes,aviso,f)=>{if(nomes.includes(k[0])&&Math.random()<.5){f();r.notas.push(aviso)}};
      meio(["Moto estelar","Supernova da Fênix","Mísseis incendiários","Força Fênix","Bomba abóbora","Moto do inferno"],"o rival pegou fogo",()=>rival.fogo=2);
      meio(["Portais"],"o próximo golpe do rival vai voltar",()=>rival.refletir=true);
      meio(["Realidade alterada","Ilusão mental","Duplicata perfeita","Domínio mental","Truque de Loki"],"o rival ficou confuso",()=>{if(pas(h[d])!=="Jean Grey")rival.confuso=true});
      meio(["Traje de vibranium","Formação defensiva","Pele blindada","Escudo místico","Campo de força","Bênção de Odin"],"ficou protegido",()=>eu.escudo=true);
      meio(["Análise tática","Teia de impacto","Aperto de aço","Rasante alado","Arremesso de guaxinim"],"o rival ficou enfraquecido",()=>rival.fraco=true);
      meio(["Ataque no escuro","Tempestade de areia"],"o rival ficou cego",()=>{if(pas(h[d])!=="Demolidor"&&pas(h[d])!=="Jean Grey")rival.cego=true});
      meio(["Nós somos Groot"],"o rival ficou preso nas raízes",()=>rival.preso="preso");
      meio(["Choque venom"],"o rival ficou paralisado",()=>rival.preso="paralisado");
      if(k[0]==="Teia simbionte")rival.fraco=true;
      if(k[0]==="Nevasca")rival.preso="congelado";
      if(k[0]==="Gaiola de metal")rival.preso="enjaulado";
      if(k[0]==="Quarta parede"&&pas(h[d])!=="Jean Grey")rival.confuso=true;
      if(k[0]==="Flecha de fumaça"&&pas(h[d])!=="Demolidor"&&pas(h[d])!=="Jean Grey")rival.cego=true;
      if(k[0]==="Intangível")eu.intangivel=true;
      if(k[0]==="Teia"||k[0]==="Canção de ninar"||k[0]==="Rosnado do velho")rival.fraco=true;
      if(k[0]==="Faixas de Cyttorak")rival.preso="preso";
      if(k[0]==="Armadilha elétrica")rival.preso="preso";
      if(k[0]==="Sono profundo")rival.preso="dormindo";

     }
     foto(`<b>${h[a].n}</b> usou <b>${k[0]}</b>: ${k[2]}. ${r.errou?"Errou":`<b>${dano} de dano</b>`}${r.notas.length?` (${r.notas.join(", ")})`:""}.${cura}`,{golpe:k[0],de:a,dano,rel:saldo(h[a],h[d],k)});
    }
}
function posTurno(h,hp,est,a,voltou,foto){
 const d=1-a,eu=est[a],ferir=(alvo,n)=>{hp[alvo]=Math.max(0,hp[alvo]-n)};
   /* queimadura no fim do turno de quem está queimando */
   if(hp[a]&&hp[d]&&eu.fogo){eu.fogo--;ferir(a,8);foto(`🔥 <b>${h[a].n}</b> sofre <b>8 de dano</b> da queimadura.`,{golpe:"Queimadura",de:d,dano:8})}
   if(hp[a]&&hp[d]&&eu.maldicao){eu.maldicao--;ferir(a,4);foto(`🟢 <b>${h[a].n}</b> sofre <b>4 de dano</b> da maldição.`,{golpe:"Maldição",de:d,dano:4})}
   if(hp[a]&&hp[d]&&eu.parasita){eu.parasita--;const n=Math.min(7,hp[a]);ferir(a,n);
    foto(`🕷 O simbionte drena <b>${n} de vida</b> de <b>${h[a].n}</b>.`,{golpe:"Drenagem",de:d,dano:n})}
   for(const x of[0,1])if(!hp[x]&&pas(h[x])==="Doutor Estranho"&&!voltou.has(x)){
    voltou.add(x);hp[x]=25;
    foto(`⏳ <b>${h[x].n}</b> usa o <b>Olho de Agamotto</b>, volta no tempo e fica com 25 de vida.`,{golpe:"Olho de Agamotto",de:1-x,dano:null});
   }
}
/* modo por turnos: energia, concentrar e troca */
function* motorTurno(ev){
 const S=G.time.map(t=>t.map(h=>({h,hp:vidaMax(h),en:2,st:novoEstado(),jogou:false}))),idx=[0,0],voltou=new Set(),evoluiu=[false,false],feitos={};
 const conta=n=>feitos[n]??={kos:0,sexteto:0,turnos:0};
 const at=p=>S[p][idx[p]];
 const h=[at(0).h,at(1).h],hp=[at(0).hp,at(1).hp],est=[at(0).st,at(1).st];let duelo=1;
 const foto=(txt,fx)=>ev.push({adapt:{...G.adapt},oculto:est.map(oculto),duelo,arena:G.arena.n,h:[...h],hp:[...hp],en:[at(0).en,at(1).en],banco:S.map(t=>t.filter((x,i)=>hp&&x.hp>0).length),marcas:est.map((e,i)=>marcas(e,h[i])),preso:est.map(e=>e.preso),txt,fx});
 const reservas=p=>S[p].map((x,i)=>({n:x.h.n,hp:x.hp,max:vidaMax(x.h),en:x.en,ativo:i===idx[p]})).filter(x=>!x.ativo&&x.hp>0);
 const entrar=(p,n)=>{
  const sai=at(p);sai.hp=hp[p];
  Object.assign(sai.st,{fogo:0,maldicao:0,preso:false,fraco:false,confuso:false,refletir:false,escudo:false,esquiva:false,cego:false,intangivel:false,recebido:0,ultima:"",herdado:false,invisivel:false,novo:false});
  const passa=pas(sai.h)==="Capitã Carter"&&sai.hp>0;
  idx[p]=S[p].findIndex(x=>x.h.n===n);h[p]=at(p).h;hp[p]=at(p).hp;est[p]=at(p).st;duelo++;
  est[p].herdado=passa;chegou(p);
 };
 /* quem entra: Miles some; o Ronin sabe que acabou de chegar */
 const chegou=p=>{est[p].novo=true;est[p].invisivel=pas(h[p])===MILES;pendente[p]=true};
 const pendente=[true,true];
 /* a adaptação vale a partir do turno dele: acontece no fim da rodada em que entrou */
 const adaptarTodos=()=>{for(const p of[0,1])if(pendente[p]&&hp[p]&&hp[1-p]){pendente[p]=false;const t=adaptar(h[p],h[1-p]);if(t)foto(t,{golpe:"Adaptação",de:p,dano:null})}};
 const evoluir=p=>{
  const me=at(p),x=h[p];
  if(evoluiu[p]||!hp[p]||!podeEvoluir(x,{...conta(x.n),hp:hp[p],max:vidaMax(x),caidos:S[p].filter(y=>y.hp<=0).length,
   capCaiu:S[p].some(y=>y.hp<=0&&CAPITAES.includes(y.h.n)),rival:id(h[1-p]),ultimo:!reservas(p).length,groot:me.st.groot}))return;
  evoluiu[p]=true;const vida=vidaEvoluida(x,hp[p]),txt=textoEvo(x,vida),fx=fxEvo(x,p);
  me.h=h[p]=EVO_DE[x.n];me.hp=hp[p]=vida;me.en=Math.min(EMAX,me.en+(EVOLUCOES[x.n].energia??2));limpar(est[p]);foto(txt,fx);
 };
 /* o Rocket ferido chama o Groot: a contagem só anda com ele em campo */
 const chamarGroot=p=>{
  const st=at(p).st;
  if(!G.evolui||evoluiu[p]||h[p].n!=="Rocket"||!hp[p])return;
  if(st.groot>0)st.groot--;
  else if(st.groot===undefined&&hp[p]<=vidaMax(h[p])*.5){st.groot=3;foto(`📣 <b>Rocket</b> chama o Groot! Ele chega depois de 3 rodadas com o Rocket em campo.`,{golpe:"Chamado do Groot",de:p,dano:null})}
 };
 for(const p of[0,1])est[p].invisivel=pas(h[p])===MILES;
 foto("A batalha começou! Os dois escolhem ao mesmo tempo.");adaptarTodos();
 for(;;){
  const pedidos=[0,1].map(p=>{
   const me=at(p),eu=est[p];
   if(me.jogou)me.en=Math.min(EMAX,me.en+1);me.jogou=true;
   const trancado=pas(h[1-p])===COSMICO&&reservas(p).length>0;
   return eu.preso?null:{quem:p,nome:h[p].n,recebido:eu.recebido,energia:me.en,ataques:opcoesTurno(h[p],eu,me.en),reservas:trancado?[]:reservas(p),trancado};
  });
  /* a tela mostra a energia da rodada já na hora da escolha */
  ev[ev.length-1].en=[at(0).en,at(1).en];
  const esc=pedidos.some(Boolean)?yield{pedidos}:[null,null];
  let{ordem,aviso}=ordenar(h,esc);
  const marca=(txt,fx)=>{foto(aviso+txt,fx);aviso=""};
  for(const a of ordem){
   if(!hp[0]||!hp[1])break;
   const d=1-a,eu=est[a],me=at(a);
   let escolha=esc[a],cura="";
   const regen={"Wolverine":5,"Velho Logan":2,"Deadpool":2,"Venom":4}[pas(h[a])];
   if(regen&&hp[a]<vidaMax(h[a])){const n=Math.min(regen,vidaMax(h[a])-hp[a]);hp[a]+=n;cura=` 💚 Fator de cura: +${n}.`}
   if(eu.preso){const como=eu.preso;eu.preso=false;eu.recebido=0;usar(eu);marca(`⛓ <b>${h[a].n}</b> está ${como} e perde a vez.${cura}`,{travado:como,quem:a,nome:h[a].n})}
   else if(escolha==="@concentrar"){const antes=me.en;me.en=Math.min(EMAX,me.en+2);eu.recebido=0;usar(eu);marca(`🧘 <b>${h[a].n}</b> se concentra (+${me.en-antes} de energia extra).${cura}`)}
   else if(escolha.startsWith("@trocar:")){const saiu=h[a].n;entrar(a,escolha.slice(8));marca(`🔄 <b>${saiu}</b> sai e <b>${h[a].n}</b> entra.${cura}`)}
   else{
    /* se drenaram a energia antes da vez dele, sai o golpe grátis */
    if(custo(h[a],escolha)>me.en){const g=SKILLS[h[a].n].find(k=>!custo(h[a],k[0]))[0];aviso+=`${h[a].n} ficou sem energia para ${escolha} e usou o golpe grátis. `;escolha=g}
    const k=golpe(h[a],escolha);me.en-=custo(h[a],k[0]);usar(eu,k[0]);
    eu.vidaRival=hp[d]/vidaMax(h[d]);eu.ultimo=!reservas(a).length;eu.caidos=S[a].filter(y=>y.hp<=0).length;eu.contraNovo=est[d].novo;eu.kosRival=conta(h[d].n).kos+(h[d].evo?conta(h[d].evo).kos:0);
    const r=k[0]===JOIAS?{notas:[]}:k[0]===ESTALO?{notas:[],estalar:()=>S[d].filter((y,i)=>i!==idx[d]&&y.hp>0).map(y=>{const n=Math.floor(y.hp/2);y.hp-=n;return[y.h.n,n]})}:calcular(h[a],h[d],k,hp[a],G.time[a],eu);eu.recebido=0;
    if(h[a].n===SUPREMO&&k[0]===G.roubado)G.roubado=null;
    resolver(h,hp,est,a,k,r,cura,marca,(p,v)=>{at(p).en=Math.max(0,Math.min(EMAX,at(p).en+v))});
   }
   posTurno(h,hp,est,a,voltou,marca);
   at(0).hp=hp[0];at(1).hp=hp[1];
  }
  for(const p of[0,1])est[p].novo=false;
  /* estalo do Tony derrubou os dois últimos: vence quem estalou */
  if(!hp[0]&&!hp[1]&&!reservas(0).length&&!reservas(1).length){G.venc=est[0].joias?0:1;at(0).hp=at(1).hp=0;foto(`💥 Os dois caíram. O sacrifício do Tony decide a luta.`);return}
  for(const p of[0,1].filter(p=>!hp[p])){
   const v=1-p;let fim=`💥 ${h[p].n} caiu.`;
   const grito=chegaDeMutantes(h[p],p,11);if(grito)foto(grito,{golpe:"Chega de mutantes!",de:p,dano:null});
   if(pas(h[v])==="Hulk"&&hp[v]){hp[v]=Math.min(vidaMax(h[v]),hp[v]+25);at(v).hp=hp[v];fim+=" Hulk se regenera (+25 de vida)."}
   if(hp[v]){fim+=roubar(h[v],h[p]);const c=conta(h[v].n);c.kos++;if(SEXTETO.includes(h[p].n))c.sexteto++}
   at(p).hp=0;
   foto(fim,hp[v]?{vence:h[v].n}:undefined);
   if(!reservas(p).length){G.venc=v;return}
   const novos=[null,null];novos[p]={quem:p,forcada:true,nome:h[p].n,ataques:[],reservas:reservas(p)};
   const esc2=yield{pedidos:novos};
   entrar(p,esc2[p].slice(8));foto(`🔄 <b>${h[p].n}</b> entra na luta.`);
  }
  passarRodada();adaptarTodos();
  for(const p of[0,1]){if(hp[p])conta(h[p].n).turnos++;chamarGroot(p);evoluir(p)}
 }
}
function* motor(ev){
 const T=G.time,ix=[0,0];let hp=[null,null],est=[null,null],duelo=0;
 const voltou=new Set(),forma={},feitos={},evoluiu=[false,false],estalou=[false,false],metade=[false,false];
 const conta=n=>feitos[n]??={kos:0,sexteto:0,turnos:0},antes=[null,null],sumido=[false,false];
 while(ix[0]<T[0].length&&ix[1]<T[1].length){
  const h=[0,1].map(p=>forma[T[p][ix[p]].n]||T[p][ix[p]]);duelo++;
  hp=hp.map((v,i)=>v??Math.ceil(vidaMax(h[i])/(metade[i]?2:1)));est=[novoEstado(),novoEstado()];
  const chegou=[0,1].map(p=>antes[p]!==T[p][ix[p]].n);
  for(const p of[0,1]){antes[p]=T[p][ix[p]].n;if(chegou[p]){sumido[p]=pas(h[p])===MILES;est[p].novo=duelo>1}est[p].invisivel=sumido[p]}
  const foto=(txt,fx)=>ev.push({adapt:{...G.adapt},oculto:est.map(oculto),duelo,arena:G.arena.n,h:[...h],hp:[...hp],marcas:est.map((e,i)=>marcas(e,h[i])),preso:est.map(e=>e.preso),txt,fx});
  const turnos=G.modo==="turno";
  let a=h[0].s[1]===h[1].s[1]?(Math.random()<.5?0:1):h[0].s[1]>h[1].s[1]?0:1;
  const evoluir=p=>{
   const x=h[p];
   if(!turnos||evoluiu[p]||!hp[p]||!podeEvoluir(x,{...conta(x.n),hp:hp[p],max:vidaMax(x),caidos:ix[p]}))return;
   evoluiu[p]=true;const vida=vidaEvoluida(x,hp[p]),txt=textoEvo(x,vida),fx=fxEvo(x,p);
   forma[x.n]=h[p]=EVO_DE[x.n];hp[p]=vida;limpar(est[p]);foto(txt,fx);
  };
  foto(turnos?"Novo duelo! Os dois escolhem ao mesmo tempo.":`${h[a].n} é mais rápido e ataca primeiro.`);
  evoluir(0);evoluir(1);
  for(const p of[0,1])if(chegou[p]){const t=adaptar(h[p],h[1-p]);if(t)foto(t,{golpe:"Adaptação",de:p,dano:null})}
  for(let fim=false;!fim;){
   let ordem=[a],esc=[],aviso="";
   if(turnos){
    for(const p of[0,1])est[p].estalou=estalou[p];
    const pedidos=[0,1].map(p=>est[p].preso?null:{quem:p,nome:h[p].n,recebido:est[p].recebido,ataques:opcoes(h[p],est[p])});
    if(pedidos.some(Boolean))esc=yield{pedidos};
    ({ordem,aviso}=ordenar(h,esc));
   }else a=1-a;
   const marca=(txt,fx)=>{foto(aviso+txt,fx);aviso=""};
   for(const q of ordem){
    const d=1-q,eu=est[q];
    let cura="";
    const regen={"Wolverine":5,"Velho Logan":2,"Deadpool":2,"Venom":4}[pas(h[q])];
    if(regen&&hp[q]<vidaMax(h[q])){const n=Math.min(regen,vidaMax(h[q])-hp[q]);hp[q]+=n;cura=` 💚 Fator de cura: +${n}.`}
    if(eu.preso){const como=eu.preso;eu.preso=false;eu.recebido=0;marca(`⛓ <b>${h[q].n}</b> está ${como} e perde a vez.${cura}`,{travado:como,quem:q,nome:h[q].n})}
    else{
     eu.vidaRival=hp[d]/vidaMax(h[d]);eu.ultimo=ix[q]===T[q].length-1;
     eu.caidos=ix[q];eu.estalou=estalou[q];eu.contraNovo=est[d].novo;
     const k=sortear(h[q],eu,esc[q]),r=k[0]===ESTALO?{notas:[],estalar:()=>{estalou[q]=true;metade[d]=true;return T[d].slice(ix[d]+1).map(y=>[y.n,Math.floor(vidaMax(y)/2)])}}:calcular(h[q],h[d],k,hp[q],T[q],eu);eu.recebido=0;
     if(h[q].n===SUPREMO&&k[0]===G.roubado)G.roubado=null;
     resolver(h,hp,est,q,k,r,cura,marca);
    }
    posTurno(h,hp,est,q,voltou,marca);
    const caiu=!hp[d]?d:!hp[q]?q:null;
    if(caiu!==null){
     const v=1-caiu;let txt=`💥 ${h[caiu].n} caiu. ${h[v].n} venceu o duelo.`;
     if(pas(h[v])==="Hulk"){hp[v]=Math.min(vidaMax(h[v]),hp[v]+25);txt+=" Ele se regenera (+25 de vida)."}
     const grito=chegaDeMutantes(h[caiu],caiu,10);if(grito)foto(grito,{golpe:"Chega de mutantes!",de:caiu,dano:null});
     est=[novoEstado(),novoEstado()];
     txt+=roubar(h[v],h[caiu]);
     const c=conta(h[v].n);c.kos++;if(SEXTETO.includes(h[caiu].n))c.sexteto++;
     sumido[v]=false;foto(txt,{vence:h[v].n});evoluir(v);ix[caiu]++;hp[caiu]=null;fim=true;break;
    }
   }
   if(!fim){passarRodada();for(const p of[0,1]){sumido[p]=est[p].invisivel;est[p].novo=false}}
   if(!fim&&turnos)for(const p of[0,1]){conta(h[p].n).turnos++;evoluir(p)}
  }
 }
 G.venc=ix[0]<T[0].length?0:1;
}
const valida=(e,v)=>v.startsWith("@trocar:")?e.reservas?.some(x=>x.n===v.slice(8)):!e.forcada&&(v==="@concentrar"&&e.energia!==undefined||e.ataques.some(x=>x.nome===v&&!x.motivo));
function escolher(p,v){
 if(G.fase!=="luta"||G.k<G.ev.length||!G.escolha||typeof v!=="string")return;
 const e=G.escolha.pedidos[p];if(!e||G.feitas[p]||!valida(e,v))return;
 G.feitas[p]=v;if(!(G.bot&&p===1))TROCA=false;
 /* nada acontece até os dois escolherem */
 if(G.escolha.pedidos.some((x,i)=>x&&!G.feitas[i])){
  if(NET?.host&&NET.conn?.open)NET.conn.send(JSON.stringify({t:"escolheu",f:G.feitas.map(Boolean)}));
  if(!(G.bot&&p===1))render();
  return auto();
 }
 const n=G.ev.length;rodar(G.feitas);
 if(NET?.host&&NET.conn?.open)NET.conn.send(JSON.stringify({t:"mais",ev:G.ev.slice(n).map(x=>({...x,h:nomes(x.h)})),escolha:G.escolha,venc:G.venc}));
 avancar();
}
function escolhaBot(){
 const e=G.escolha.pedidos[1],h=G.ev[G.ev.length-1].h,eu=h[e.quem],rival=h[1-e.quem],av=e.energia!==undefined;
 const melhor=l=>l.map(x=>[x,x.v+Math.random()*8]).sort((a,b)=>b[1]-a[1])[0][0];
 const nota=x=>{const c=H(x.n),r=relacao(tipoDe(c.n),rival)-relacao(tipoDe(rival.n),c);return{n:x.n,r,v:x.hp/5+r*20}};
 if(e.forcada)return"@trocar:"+melhor(e.reservas.map(nota)).n;
 const boas=(e.reservas||[]).map(nota).filter(x=>x.r>0);
 if(av&&relacao(tipoDe(rival.n),eu)>0&&boas.length&&Math.random()<.25)return"@trocar:"+melhor(boas).n;
 const l=e.ataques.filter(a=>!a.motivo).map(a=>{const k=golpe(eu,a.nome),r=av?relGolpe(eu,rival,k):0;
  const base=a.nome==="Contragolpe aranha"?e.recebido:a.nome===ESTALO||a.nome===JOIAS?70:((av?danoAv(eu,a.nome):10+k[1]*2)+bonusAlvo(k,rival))*(r>0?1.25:r<0?.8:1);
  return{n:a.nome,c:a.custo||0,v:base+(CONTROLE.includes(a.nome)?14:0)+(av&&EXTRA[a.nome]?5:0)}});
 if(av&&e.energia<6&&e.ataques.some(x=>x.nome===ESTALO&&x.motivo!=="já usado")&&Math.random()<.4)return"@concentrar";
 /* às vezes guarda energia para o golpe grande */
 if(!l.length)return"@concentrar";
 if(av&&l.every(x=>x.c===0)&&e.energia<4&&Math.random()<.2)return"@concentrar";
 return melhor(l).n;
}
const ESPERA=2000,ESPERA_VITORIA=3000;
function auto(){
 clearTimeout(timer);
 if(G.fase!=="luta"||(NET&&!NET.host))return;
 if(G.k<G.ev.length){if(G.auto)timer=setTimeout(avancar,G.ev[G.k-1].fx?.vence?ESPERA_VITORIA:Math.max(ESPERA+(CENAS.includes((FX[G.ev[G.k-1].fx?.golpe]||[])[0])?800:0),(DUR[(FX[G.ev[G.k-1].fx?.golpe]||[])[0]]||0)+800))}
 else if(G.bot&&G.escolha?.pedidos[1]&&!G.feitas[1])timer=setTimeout(()=>escolher(1,escolhaBot()),600);
}
function avancar(){
 if(G.fase!=="luta"||G.k>=G.ev.length)return;
 const antes=G.ev[G.k-1];G.k++;
 if(NET?.host&&NET.conn?.open)NET.conn.send(JSON.stringify({t:"passo",k:G.k}));
 render();
 /* os dois escolheram: mostra as cartas (antes do efeito, que mede a posição delas) */
 if(G.ev.length!==G.rolou){G.rolou=G.ev.length;document.querySelector(".palco")?.scrollIntoView()}
 const e=G.ev[G.k-1];
 let atraso=0;
 if(e.fx?.travado){letreiro(`${e.fx.travado==="congelado"?"❄":"⛓"} ${e.fx.nome} está ${e.fx.travado}!`,"#7fdcff","epico",1900);document.querySelectorAll(".lutador")[e.fx.quem]?.classList.add("travado")}
 else if(e.fx?.vence){som(G.k>=G.ev.length&&G.venc!=null?"vitoria":"queda");letreiro(e.fx.vence+" vence!","#ffd23d","epico",2600)}
 else if(e.fx){atraso=efeito(e.fx);letreiro(e.fx.titulo||e.fx.golpe,(FX[e.fx.golpe]||[0,"#fff"])[1],EPICAS.includes(e.fx.golpe)?"epico":BASICAS.includes(e.fx.golpe)?"basico":"",Math.max(1500,DUR[(FX[e.fx.golpe]||[])[0]]||0))}
 /* a vida só desce quando o golpe acerta */
 document.querySelectorAll(".lutador .vida i").forEach((b,i)=>{
  if(antes.duelo!==e.duelo)return;
  const m=vidaMax(e.h[i]),novo=b.style.width,texto=b.parentElement.nextElementSibling,final=texto.textContent;
  b.style.transition="none";b.style.width=antes.hp[i]/m*100+"%";b.offsetWidth;b.style.transition="";
  texto.textContent=`${antes.hp[i]} / ${m}`;
  setTimeout(()=>{b.style.width=novo;texto.textContent=final},atraso||0);
 });
 auto();
}
