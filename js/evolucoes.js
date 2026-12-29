/* ===== EVOLUÇÕES (só na batalha por turnos, uma por time) =====
   A forma evoluída é um herói à parte, com .evo = nome do original. Herda arenas,
   sinergias, tipo, passiva e raridade. Golpe: [nome, força, texto, bônus, custo, penalidade] */
const id=h=>h.evo||h.n;
const JOIAS="Eu sou o Homem de Ferro",LIBERA="Liberação de vibranium",PARASITA="Simbionte parasita",OLHAR="Olhar da Vingança",
 SAM="Capitão Sam Wilson",REI_PRETO="Rei de Preto",GRANDES=["Hulk","Thanos","Thor","Rhino","Homem-Areia","Ossos Cruzados"],CAPITAES=["Capitão América","Capitã Carter"];
const ESTALO="Estalar de dedos",SEXTETO=["Doutor Octopus","Abutre","Electro","Homem-Areia","Rhino"];
const EVOLUCOES={
 "Homem-Aranha":{n:"Aranha de Ferro",tema:"aranha",s:[9,9,8,9,8,8],quando:"2 nocautes, ou 1 em alguém do Sexteto Sinistro",pronto:c=>c.kos>=2||c.sexteto>0,golpes:[
  ["Garras de ferro",9,"os quatro braços mecânicos estocam ao mesmo tempo",{"Doutor Octopus":8},0,0,"ferro","#ffc93d"],
  ["Teia de impacto",11,"a cápsula estoura e 50% de chance de enfraquecer o rival",{"Rhino":8,"Homem-Areia":8},3,6,"impacto2","#e8f4ff"],
  ["Enxame nanotec",16,"a armadura se desfaz num enxame que atravessa qualquer defesa",{"Venom":8},5,0,"nanotec","#ff4d4d"]]},
 "Jean Grey":{n:"Fênix Negra",tema:"negra",s:[4,7,5,8,5,10],piso:.35,bonus:0,quando:"ficar com menos de 30% de vida",pronto:c=>c.hp<c.max*.3,golpes:[
  ["Chama sombria",7,"uma língua de fogo cósmico",{},0,0,"sombria","#ff4a6a"],
  ["Devorar estrela",8,"consome a energia do rival e recupera metade do dano em vida",{"Magneto":6},3,6,"devorar","#ff9a3d"],
  ["Supernova da Fênix",15,"o fogo consome tudo e 50% de chance de queimar",{"Magneto":6},6,4,"supernova","#ff5a1a"]]},
 "Thor":{n:"Rei Thor",tema:"rei",s:[10,8,10,7,9,10],quando:"vencer 2 duelos",pronto:c=>c.kos>=2,golpes:[
  ["Gungnir",9,"a lança de Odin nunca erra",{},0,0,"gungnir","#ffe27a"],
  ["Bênção de Odin",11,"golpeia com a Força Odin e 50% de chance de se proteger",{},3,6,"odin","#ffd23d"],
  ["Tempestade do Rei",17,"todos os relâmpagos de Asgard caem de uma vez",{},6,0,"reinado","#9fd8ff"]]},
 "Thanos":{n:"Thanos com a Manopla",tema:"manopla",s:[10,5,9,9,8,9],piso:.45,bonus:0,energia:0,quando:"sobreviver 8 turnos em campo",pronto:c=>c.turnos>=8,golpes:null},
 "Capitão América":{n:"Capitão Digno",tema:"digno",s:[7,6,8,8,10,6],quando:"estar em campo com 2 aliados caídos",pronto:c=>c.caidos>=2,golpes:[
  ["Escudo e martelo",9,"arremessa o escudo e o rebate com o Mjolnir",{"Homem de Ferro":6},0,0,"bigorna","#cfe3ff"],
  ["Relâmpago digno",11,"chama o trovão e ganha 1 de energia",{"Thanos":6},3,4,"digno","#8fd0ff"],
  ["Avante, Vingadores",15,"o golpe final: +4 de dano por aliado caído",{"Thanos":8},5,0,"avante","#ffe9a0"]]},
 "Falcão":{n:SAM,tema:"sam",rar:"epico",nova:1,s:[7,8,7,8,9,6],quando:"o Capitão América ou a Capitã Carter do seu time cair",pronto:c=>c.capCaiu,
  passiva:["Asas de vibranium","guarda metade do dano dos golpes que recebe (até 40) para soltar na Liberação de vibranium"],golpes:[
  ["Escudo ricochete",9,"o escudo quica e volta para a mão",{},0,0,"escudosam","#cfe3ff"],
  ["Rasante alado",11,"corta o rival com as asas e 50% de chance de enfraquecer",{"Abutre":8},3,5,"rasante","#ff5a5a"],
  [LIBERA,13,"as asas soltam de uma vez toda a energia guardada",{},5,0,"liberacao","#b06bff"]]},
 "Homem de Ferro":{n:"Homem de Ferro das Joias",tema:"joias",nova:1,s:[9,7,8,10,6,10],quando:"encarar o Thanos com menos de 50% de vida",pronto:c=>c.rival==="Thanos"&&c.hp<c.max*.5,golpes:null,
  extra:[JOIAS,0,"uma vez: 70% de chance de nocautear o rival na hora. O Tony cai junto, acertando ou não",{}]},
 "Venom":{n:REI_PRETO,tema:"preto",nova:1,s:[10,7,9,6,8,9],quando:"encarar um grandão (Hulk, Thanos, Thor, Rhino, Homem-Areia ou Ossos Cruzados)",pronto:c=>GRANDES.includes(c.rival),golpes:[
  ["Garras do abismo",9,"garras de simbionte com 25% de chance de enfraquecer",{},0,0,"abismo","#c9c9ff"],
  [PARASITA,8,"gruda um simbionte no rival, que drena a vida dele",{},3,6,"parasita","#8b5cff"],
  ["Exército de Klyntar",16,"a escuridão viva engole o campo inteiro",{"Thor":8,"Hulk":8},5,0,"klyntar","#d8d8ff"]]},
 "Rocket":{n:"Rocket e Groot",tema:"groot",rar:"epico",nova:1,piso:1,s:[8,3,10,5,7,6],quando:"Rocket chega a 50% de vida e sobrevive mais 3 rodadas em campo",pronto:c=>c.groot===0,golpes:[
  ["Galhos e chumbo",9,"o Groot segura e o Rocket atira",{},0,0,"galhos","#9fdc6a"],
  ["Arremesso de guaxinim",11,"o Groot joga o Rocket, que desce atirando e 50% de chance de enfraquecer",{},3,5,"guaxinim","#ffb23d"],
  ["Nós somos Groot",14,"raízes cercam o rival e o canhão faz o resto; 50% de chance de prender",{"Thanos":8},5,0,"nossomos","#b8ff7a"]]},
 "Motoqueiro Fantasma":{n:"Espírito da Vingança",tema:"vinganca",nova:1,s:[10,7,9,5,7,10],quando:"ser o último vivo do time",pronto:c=>c.ultimo,golpes:[
  ["Correntes da condenação",9,"correntes em chamas cercam o rival",{},0,0,"condenacao","#ff8a2a"],
  ["Moto do inferno",11,"atropela deixando fogo e 50% de chance de queimar",{},3,5,"motoinferno","#ff5a1a"],
  [OLHAR,13,"+10 de dano por cada nocaute que o rival já fez",{},5,0,"olharvinganca","#ffd23d"]]},
};
const EVO_DE={},EVO_NOMES=[];
for(const [base,e] of Object.entries(EVOLUCOES)){
 const b=HEROIS.find(h=>h.n===base),h={n:e.n,evo:base,var:base,s:e.s,t:b.t};
 HEROIS.push(h);EVO_DE[base]=h;EVO_NOMES.push(e.n);
 if(e.golpes){
  SKILLS[e.n]=e.golpes.map(g=>g.slice(0,4));
  for(const [n,,,,c,pena,fx,cor] of e.golpes){CUSTOS[n]=c;if(pena)PENA[n]=pena;FX[n]=[fx,cor];if(c)RECARGA[n]=c>4?3:2}
 }else SKILLS[e.n]=[...SKILLS[base],e.extra||[ESTALO,0,"uma vez: todos os rivais, até os do banco, perdem metade da vida",{}]];
 ARENAS.forEach(a=>{if(a.m[base])a.m[e.n]=a.m[base]});
 SINERGIAS.forEach(s=>{if(s.m.includes(base))s.m.push(e.n)});
 Object.values(DE_TIPO).forEach(l=>{if(l.includes(base))l.push(e.n)});
 if(PASSIVAS[base])PASSIVAS[e.n]=PASSIVAS[base];
 if(AJUSTE[base])AJUSTE[e.n]=AJUSTE[base];
 RAR_VAR[e.n]=e.rar||raridade(b);TEMAS[e.n]=e.tema;SIMBOLO[e.n]="✦";
 if(e.passiva){const p=PASSIVAS[base];PASSIVAS[e.n]=p?[`${p[0]} + ${e.passiva[0]}`,`${p[1]}; ${e.passiva[1]}`]:e.passiva}
 if(e.nova)NOVIDADES.push(e.n,...(e.golpes?e.golpes.map(g=>g[0]):[e.extra[0]]),...(e.passiva?[PASSIVAS[e.n][0]]:[]));
}
/* molduras das evoluções: desenho do canto (vale para os 4), brasão do topo e laterais */
const P=(d,f,w=1.5,c="#1a0d12")=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="#fff6d0" stroke-width="1.5"/>`;
const svg=(cls,vb,d)=>`<svg class="${cls}" viewBox="${vb}">${d}</svg>`;
const moldar=(canto,topo,lado,cima,baixo)=>["a","b","c","d"].map(q=>svg("canto "+q,"0 0 60 60",canto)).join("")+svg("brasao","0 0 100 36",topo)+svg("lado e","0 0 20 80",lado)+svg("lado d","0 0 20 80",lado)+`<i class="ev">${cima}</i><i class="ev baixo">${baixo}</i>`;
Object.assign(ENFEITES,{
 aranha:moldar( /* patas mecânicas douradas sobre teia */
  `<path d="M2 2L44 8M2 2L34 34M2 2L8 44M22 5Q20 20 5 22M36 7Q30 30 7 36" fill="none" stroke="#fff" stroke-width="1"/>`+P("M2 2H58L40 9H9V40L2 58Z","#c1121f")+P("M10 10L34 14L52 30L36 23L22 22L23 36L30 52L14 34Z","#ffc93d")+C(11,11,4,"#8fe9ff"),
  P("M50 4L62 18L50 32L38 18Z","#c1121f")+P("M38 18L20 8L2 20L22 15L38 26ZM62 18L80 8L98 20L78 15L62 26Z","#ffc93d")+C(50,18,6,"#8fe9ff"),
  P("M10 8L18 30L8 40L18 50L10 72L4 40Z","#ffc93d"),"✦ ARMADURA NANOTEC ✦","HERDEIRO STARK"),
 negra:moldar( /* asas de fogo */
  P("M2 58C4 36 0 20 2 2C20 0 36 4 58 2C46 8 44 12 50 16C36 12 30 16 34 24C24 18 18 24 24 34C14 28 10 36 16 46C8 42 6 46 2 58Z","#d1123f")+P("M4 40C6 24 4 14 5 5C16 4 26 6 40 5C28 10 26 14 30 18C20 14 16 18 18 26C10 22 8 28 4 40Z","#ff9a1a",0)+P("M6 22L6 6L22 7C14 10 10 14 6 22Z","#fff2a8",0),
  P("M50 34C40 26 40 16 50 2C60 16 60 26 50 34Z","#ff5a1a")+P("M46 30C30 30 20 20 2 14C20 14 24 8 34 14C38 18 40 26 46 30ZM54 30C70 30 80 20 98 14C80 14 76 8 66 14C62 18 60 26 54 30Z","#d1123f")+P("M50 30C45 24 45 18 50 11C55 18 55 24 50 30Z","#fff2a8",0),
  P("M10 4C22 20 2 28 14 40C2 52 22 60 10 76C8 62 0 54 6 40C0 26 8 18 10 4Z","#ff5a1a"),"✦ FORÇA DEVORADORA ✦","FÊNIX"),
 rei:moldar( /* ouro de Asgard: chifres e coroa */
  P("M2 2H58V8L50 11H22L11 22V50L8 58H2Z","#f2b705")+P("M11 22C30 24 30 10 44 4C36 20 26 30 11 22Z","#ffe27a")+P("M6 6H20L6 20Z","#1f4fa8")+C(11,11,3.5,"#9fd8ff"),
  P("M28 34L24 10L38 20L50 2L62 20L76 10L72 34Z","#f2b705")+P("M28 30C10 30 6 18 2 4C12 18 20 20 27 20ZM72 30C90 30 94 18 98 4C88 18 80 20 73 20Z","#ffe27a")+C(50,23,5,"#3fa9ff")+P("M28 30H72V35H28Z","#c8930a"),
  P("M10 2L17 14L10 22L17 40L10 58L17 66L10 78L3 66L8 40L3 14Z","#f2b705")+C(10,40,4,"#3fa9ff"),"♛ PAI DE TODOS ♛","ᚨᛊᚷᚨᚱᛞ"),
 manopla:moldar( /* placas de ouro pesado com as joias */
  P("M0 0L60 2L48 9L26 10L22 16L16 22L10 26L9 48L2 60Z","#c8930a")+P("M4 4L40 5L22 9L9 22L5 40Z","#ffe27a",0)+P("M14 14L30 12L24 24L12 30Z","#7a5600")+C(12,12,6,"#b84dff"),
  P("M24 34L18 14L32 18L38 6L50 14L62 6L68 18L82 14L76 34Z","#c8930a")+P("M30 30L32 22H68L70 30Z","#ffe27a",0)+C(50,23,8,"#b84dff")+C(33,25,4,"#3d8bff")+C(67,25,4,"#ff3b3b"),
  P("M4 6L17 14V66L4 74L8 40Z","#c8930a")+C(11,22,5,"#ffd23d")+C(11,40,5,"#37d67a")+C(11,58,5,"#ff8c1a"),"✦ INEVITÁVEL ✦","6 JOIAS"),
 digno:moldar( /* prata com asas e raios */
  P("M2 2H58L50 10H24L10 24V50L2 58Z","#cfe3ff")+P("M10 10H44L36 16H30L34 19L20 20L19 34L16 30V36L10 44Z","#2454b8")+P("M6 6H20L15 11H11V15L6 20Z","#c0392b")+P("M20 14L30 16L23 23L29 25L16 34L19 25L13 24Z","#fff27a",1),
  P("M36 18C24 16 14 4 2 2C8 8 8 12 14 14C8 14 8 16 12 20C20 18 20 22 18 24C26 22 30 26 38 26ZM64 18C76 16 86 4 98 2C92 8 92 12 86 14C92 14 92 16 88 20C80 18 80 22 82 24C74 22 70 26 62 26Z","#eef4ff")+P("M50 2L56 13L68 14L59 22L62 34L50 28L38 34L41 22L32 14L44 13Z","#c0392b")+P("M50 10L53 17L60 18L55 22L56 29L50 25L44 29L45 22L40 18L47 17Z","#fff",0),
  P("M14 2L4 34H11L5 78L18 30H10Z","#fff27a"),"✦ SE FOR DIGNO ✦","AVANTE"),
});
CUSTOS[JOIAS]=4;FX[JOIAS]=["joiastony","#ffd23d"];RECARGA[JOIAS]=0;
FX["Chamado do Groot"]=["chamado","#9fdc6a"];FX["Drenagem"]=["drenagem","#8b5cff"];
CUSTOS[ESTALO]=6;FX[ESTALO]=["estalo","#e9b3ff"];RECARGA[ESTALO]=0;
FX["Evolução"]=["evolucao","#ffe9a0"];
PERFURA.push("Enxame nanotec");CERTEIRO.push("Gungnir");
METAL.push("Garras de ferro","Gungnir","Escudo ricochete","Rasante alado","Correntes da condenação");ENERGIA.push(LIBERA);ENERGIA.push("Supernova da Fênix","Relâmpago digno","Tempestade do Rei",ESTALO);
PRIORIDADE["Teia de impacto"]=1;
Object.assign(EXTRA,{"Enxame nanotec":"atravessa escudos e armaduras","Gungnir":"nunca erra","Devorar estrela":"recupera vida igual a metade do dano",
 "Relâmpago digno":"ganha 1 de energia","Avante, Vingadores":"+4 de dano por aliado caído","Estalar de dedos":"uma vez por partida; ignora qualquer defesa e não derruba ninguém"});
/* pode evoluir agora? c = {kos,sexteto,turnos,hp,max,caidos} */
const podeEvoluir=(h,c)=>G.evolui&&EVO_DE[h.n]&&EVOLUCOES[h.n].pronto(c);
/* cura: vai a pelo menos 60% (piso próprio em alguns) ou ganha 10% se já estava acima */
const bonusEvo=h=>h.evo?EVOLUCOES[h.evo].bonus??4:0;
const vidaEvoluida=(h,hp)=>Math.round(vidaMax(EVO_DE[h.n])*Math.max(EVOLUCOES[h.n].piso??.6,Math.min(1,hp/vidaMax(h)+(h.n==="Thanos"?0:.1))));
const limpar=st=>Object.assign(st,{fogo:0,maldicao:0,preso:false,fraco:false,confuso:false,cego:false,recarga:{},ultima:"",seguidas:0});
const textoEvo=(h,hp)=>`✨ <b>${h.n}</b> evoluiu para <b>${EVO_DE[h.n].n}</b>! Vida: ${hp}.`;
const fxEvo=(h,p)=>({golpe:"Evolução",titulo:EVO_DE[h.n].n+"!",de:p,dano:null});
const linhaEvo=h=>EVO_DE[h.n]?`<p>✨ Evolui para <b>${EVO_DE[h.n].n}</b>${novidade(EVO_DE[h.n].n)}: ${EVOLUCOES[h.n].quando}.</p>`:h.evo?`<p>✨ Evolução de <b>${h.evo}</b>: ${EVOLUCOES[h.evo].quando}.</p>`:"";
const fundoCena=(x,W,H,t,cor,a=.75)=>{const f=Math.min(1,t*6,(1-t)*5);x.shadowBlur=0;x.globalAlpha=f*a;x.fillStyle=cor;x.fillRect(0,0,W,H);x.globalAlpha=f;x.shadowBlur=20;return f};
const zig=(linha,a,b,n,amp)=>linha(Array.from({length:n+1},(_,i)=>[a[0]+(b[0]-a[0])*i/n+(i&&i<n?(Math.random()-.5)*amp:0),a[1]+(b[1]-a[1])*i/n]));
