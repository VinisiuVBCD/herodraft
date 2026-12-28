/* ===== RARIDADES: peso = chance de ser sorteado; mult = bônus de vida e dano ===== */
const RARIDADES={lend:{n:"Lendário",peso:4,mult:1.06},epico:{n:"Épico",peso:6,mult:1.03},raro:{n:"Raro",peso:8,mult:1},comum:{n:"Comum",peso:10,mult:1},mitico:{n:"Mítico",peso:4,mult:1.06}};
const LENDARIOS={"Doutor Estranho":"estranho","Pantera Negra":"pantera","Thanos":"thanos","Thor":"thor","Doutor Destino":"destino"};
const EPICOS=["Jean Grey","Ultron","Surfista Prateado","Nova","Loki","Capitã Marvel","Feiticeira Escarlate","Magneto","Hulk"];
const COMUNS=["Falcão","Mercúrio","Electro","Rhino","Homem-Areia","Abutre","Mercenário","Rocket","Mantis","Wong","Ossos Cruzados","Viúva Negra","Gavião Arqueiro","Demolidor","Ciclope","Duende Verde"];
/* variantes: entram no lugar do original com 20% de chance e têm uma raridade acima */
const VARIANTES=Object.fromEntries(HEROIS.filter(h=>h.var).map(h=>[h.var,h.n]));
const RAR_VAR={"Loki Antigo":"lend","Velho Logan":"epico","Capitã Carter":"epico","Doutor Estranho Supremo":"mitico","Thor Sapo":"mitico"};
const TEMAS={"Loki Antigo":"antigo","Velho Logan":"logan","Capitã Carter":"carter","Doutor Estranho Supremo":"supremo","Thor Sapo":"sapo"};
const SIMBOLO={"Loki Antigo":"👑","Velho Logan":"🥃","Capitã Carter":"🛡","Doutor Estranho Supremo":"👁","Thor Sapo":"🐸"};
const POOL=HEROIS.filter(h=>!h.var);
const talvezVariante=h=>VARIANTES[h.n]&&Math.random()<.2?HEROIS.find(x=>x.n===VARIANTES[h.n]):h;
/* bônus contra um herói vale também para a variante dele */
const bonusAlvo=(k,d)=>k[3][d.n]||k[3][d.var]||0;
const raridade=h=>RAR_VAR[h.n]||(LENDARIOS[h.n]?"lend":EPICOS.includes(h.n)?"epico":COMUNS.includes(h.n)?"comum":"raro");
const bonus=h=>RARIDADES[raridade(h)].mult;
const TETO={mitico:75,comum:45,raro:58,epico:66,lend:75};
const tema=h=>LENDARIOS[h.n]||TEMAS[h.n];
const moldura=h=>`m-${raridade(h)} ${tema(h)?"f-"+tema(h):""}`;
/* enfeites que só os lendários têm */
const ENFEITES={
 antigo:'<i class="faixa cima">✦ PROPÓSITO GLORIOSO ✦</i><i class="ponta e">⚜</i><i class="ponta d">⚜</i>',
 logan:'<i class="rasgo e"></i><i class="rasgo d"></i><i class="faixa baixo">O ÚLTIMO</i>',
 carter:'<i class="estrela e">★</i><i class="estrela d">★</i><i class="faixa cima">CAPITÃ</i>',
 supremo:'<i class="olho">👁</i><i class="orbita a"></i><i class="orbita b"></i><i class="faixa baixo">SUPREMO</i>',
 sapo:'<i class="bolha b1"></i><i class="bolha b2"></i><i class="bolha b3"></i><i class="bolha b4"></i><i class="faixa baixo">RIBBIT ϟ</i>',
 estranho:'<i class="mandala a"></i><i class="mandala b"></i>',
 thanos:["#b84dff","#3d8bff","#ff3b3b","#ffd23d","#37d67a","#ff8c1a"].map((c,i)=>`<i class="joia j${i}" style="--j:${c}"></i>`).join(""),
 thor:'<i class="runas cima">ᚦᚢᚱᛊ</i><i class="runas baixo">ᛗᛃᛟᛚᚾᛁᚱ</i><i class="raio e">ϟ</i><i class="raio d">ϟ</i>',
 pantera:'<i class="colar">▼▼▼▼▼▼▼</i><i class="unhas e"></i><i class="unhas d"></i>',
 aranha:'<i class="ev">✦ EVOLUÇÃO ✦</i><i class="fa e">✣</i><i class="fa d">✣</i><i class="ev baixo">NANOTEC</i>',
 negra:'<i class="ev">✦ EVOLUÇÃO ✦</i><i class="fa e">🔥</i><i class="fa d">🔥</i><i class="ev baixo">FÊNIX</i>',
 rei:'<i class="ev">♛ PAI DE TODOS ♛</i><i class="fa e">ᛟ</i><i class="fa d">ᛟ</i><i class="ev baixo">ᚨᛊᚷᚨᚱᛞ</i>',
 manopla:'<i class="ev">✦ INEVITÁVEL ✦</i><i class="fa e">◆</i><i class="fa d">◆</i><i class="ev baixo">6 JOIAS</i>',
 digno:'<i class="ev">✦ SE FOR DIGNO ✦</i><i class="fa e">★</i><i class="fa d">★</i><i class="ev baixo">AVANTE</i>',
 destino:'<i class="rebite r1"></i><i class="rebite r2"></i><i class="rebite r3"></i><i class="rebite r4"></i><i class="placa">DOOM</i>',
};
const enfeite=h=>tema(h)?`<span class="enfeite" aria-hidden="true">${ENFEITES[tema(h)]}</span>`:"";
const seloVar=h=>h.evo?'<span class="rar r-var">✨ Evolução</span>':h.var?'<span class="rar r-var">✨ Variante</span>':"";
const selo=(h,t)=>`<span class="rar r-${raridade(h)}">${raridade(h)==="comum"?"":"★ "}${RARIDADES[raridade(h)].n}</span><span class="linha-tipo">${chip(t||RODA.find(x=>DE_TIPO[x].includes(h.n)))}</span>`;
const vantagens=n=>[...new Set(SKILLS[n].flatMap(k=>Object.keys(k[3])))];
/* Arenas: herói: [% no dano, motivo] */
const ARENAS=[
 {n:"Latvéria",m:{"Doutor Destino":[25,"é o seu país, cheio de armadilhas"],"Feiticeira Escarlate":[10,"tem raízes na região"],"Magneto":[10,"conhece bem o leste europeu"],"Ultron":[10,"controla os robôs do castelo"],"Homem de Ferro":[-10,"o castelo bloqueia os sinais"],"Falcão":[-10,"as defesas antiaéreas atrapalham o voo"],"Deadpool":[-10,"não é levado a sério no castelo"],"Doutor Estranho Supremo":[10,"rivaliza com o feiticeiro local"],"Mercenário":[10,"já fez muito serviço por ali"]}},
 {n:"Sakaar",m:{"Hulk":[25,"é o campeão da arena dos gladiadores"],"Loki":[15,"sabe agradar quem manda no lugar"],"Thor":[-10,"foi capturado e está desarmado"],"Gamora":[10,"sobrevive em qualquer planeta"],"Rocket":[10,"monta armas com a sucata"],"Rhino":[15,"arena de pancadaria é com ele"],"Deadpool":[10,"adora uma plateia"],"Thor Sapo":[-10,"é pequeno demais para os gladiadores"],"Doutor Estranho":[-10,"os portais de lixo confundem a magia"]}},
 {n:"Genosha",m:{"Magneto":[25,"é a nação que ele governou"],"Ciclope":[15,"luta pelo povo mutante"],"Tempestade":[10,"protege os mutantes"],"Jean Grey":[15,"sente as mentes da ilha"],"Wolverine":[10,"conhece as ruínas"],"Mercúrio":[15,"cresceu em meio à causa do pai"],"Feiticeira Escarlate":[10,"está em família"],"Capitão América":[-10,"é estrangeiro e se contém"],"Justiceiro":[-10,"não conhece o terreno"],"Velho Logan":[-10,"as lembranças pesam"]}},
 {n:"Knowhere",m:{"Thanos":[20,"veio buscar o que quer"],"Gamora":[20,"já negociou por ali muitas vezes"],"Rocket":[20,"conhece cada oficina"],"Mantis":[10,"o lugar já é sua casa"],"Surfista Prateado":[10,"se move bem no espaço"],"Capitã Marvel":[10,"viaja pelas estrelas"],"Nova":[15,"patrulha essa parte da galáxia"],"Demolidor":[-10,"os ecos da caveira gigante confundem o radar"],"Homem-Aranha":[-10,"está longe demais de casa"],"Electro":[-10,"a energia do lugar é instável"]}},
 {n:"Torre dos Vingadores",m:{"Homem de Ferro":[25,"a torre obedece a ele"],"Capitão América":[10,"treina ali todo dia"],"Viúva Negra":[15,"conhece cada corredor"],"Gavião Arqueiro":[15,"sabe onde se posicionar"],"Visão":[15,"está ligado aos sistemas"],"Capitã Carter":[10,"se entende com a equipe"],"Homem-Formiga":[10,"usa os dutos"],"Ultron":[10,"invade os sistemas"],"Loki":[-10,"a torre traz péssimas lembranças"],"Homem-Areia":[-10,"os filtros de ar prendem a areia"],"Abutre":[-10,"as defesas da torre o perseguem"]}},
 {n:"Cozinha do Inferno",m:{"Demolidor":[20,"é o bairro dele"],"Justiceiro":[20,"faz a ronda ali toda noite"],"Mercenário":[15,"usa qualquer objeto da rua"],"Ossos Cruzados":[10,"briga suja é com ele"],"Homem-Areia":[10,"tem obras por toda parte"],"Abutre":[10,"conhece o mercado clandestino"],"Motoqueiro Fantasma":[15,"o bairro está cheio de culpados"],"Surfista Prateado":[-10,"os becos são apertados"],"Thanos":[-10,"subestima um bairro pequeno"],"Capitã Marvel":[-10,"se segura para não derrubar prédios"]}},
 {n:"Nova York",m:{"Capitã Carter":[10,"conhece a cidade de outras missões"],"Rhino":[10,"derruba tudo pelas ruas"],"Abutre":[10,"planeja assaltos do alto"],"Electro":[15,"a cidade inteira é uma tomada"],"Falcão":[10,"patrulha o céu da cidade"],"Justiceiro":[10,"conhece o submundo da cidade"],"Doutor Octopus":[10,"usa os prédios como apoio"],"Duende Verde":[15,"voa entre os prédios"],"Venom":[10,"conhece a cidade"],"Demolidor":[20,"conhece cada beco"],"Homem-Aranha":[20,"tem prédios de sobra para se balançar"],"Capitão América":[10,"está lutando em casa"],"Hulk":[-10,"se segura por causa dos civis"]}},
 {n:"Wakanda",m:{"Falcão":[10,"ganhou asas novas ali"],"Electro":[-10,"o vibranium absorve a energia"],"Tempestade":[10,"já foi rainha ali"],"Pantera Negra":[25,"é o rei e conhece cada canto"],"Homem de Ferro":[-10,"as defesas de vibranium atrapalham a armadura"],"Wolverine":[-10,"enfrenta um terreno cheio de vibranium"]}},
 {n:"Asgard",m:{"Loki Antigo":[20,"recria o lar de memória"],"Thor Sapo":[25,"também é o reino dele"],"Surfista Prateado":[10,"vem das estrelas"],"Rocket":[10,"está acostumado ao espaço"],"Mantis":[10,"está acostumada a outros mundos"],"Nova":[10,"está acostumado ao espaço"],"Loki":[20,"conhece todas as passagens do palácio"],"Capitã Marvel":[10,"se sente em casa fora da Terra"],"Thor":[25,"está no seu reino"],"Hulk":[10,"já encarou gigantes por lá"],"Homem de Ferro":[-10,"a magia asgardiana confunde os sensores"],"Viúva Negra":[-10,"está fora do seu mundo"]}},
 {n:"Sanctum Sanctorum",m:{"Doutor Estranho Supremo":[20,"tomou a casa para si"],"Wong":[20,"é o guardião da casa"],"Ultron":[-10,"a magia confunde os circuitos"],"Venom":[-10,"os sinos e ecos incomodam o simbionte"],"Motoqueiro Fantasma":[10,"o misticismo alimenta o fogo"],"Visão":[-10,"a magia interfere na joia"],"Doutor Estranho":[25,"a casa obedece a ele"],"Feiticeira Escarlate":[10,"o lugar amplifica a magia"],"Hulk":[-15,"se perde nos corredores mágicos"],"Homem de Ferro":[-15,"a tecnologia falha com tanta magia"]}},
 {n:"Floresta canadense",m:{"Velho Logan":[20,"ainda lembra o caminho"],"Thor Sapo":[10,"adora um lago"],"Homem-Areia":[10,"tem terra de sobra"],"Jean Grey":[10,"conhece a região"],"Electro":[-10,"não há onde recarregar"],"Mercúrio":[-10,"as árvores atrapalham a corrida"],"Justiceiro":[10,"monta armadilhas na mata"],"Ossos Cruzados":[10,"treinado para combate na selva"],"Homem-Formiga":[15,"tem um exército de insetos à disposição"],"Magneto":[-15,"quase não há metal"],"Tempestade":[10,"controla a natureza ao redor"],"Ciclope":[-10,"as árvores bloqueiam a visão"],"Wolverine":[25,"é o território dele"],"Viúva Negra":[10,"tem onde se esconder"],"Pantera Negra":[10,"caça bem na mata"],"Homem-Aranha":[-20,"quase não há onde prender a teia"]}},
];
/* Sinergia: só quem está em "m" recebe o bônus, e precisa de "min" deles no mesmo time */
const SINERGIAS=[
 {n:"Sexteto Sinistro",b:5,min:2,m:["Doutor Octopus","Abutre","Electro","Homem-Areia","Rhino"]},
 {n:"Guardiões da Galáxia",b:5,min:2,m:["Gamora","Rocket","Mantis"]},
 {n:"Parceiros de missão",b:5,min:2,m:["Capitão América","Falcão"]},
 {n:"Vingadores reunidos",b:5,min:3,m:["Capitã Carter","Thor Sapo","Falcão","Mercúrio","Homem de Ferro","Capitão América","Thor","Hulk","Viúva Negra","Capitã Marvel","Gavião Arqueiro","Visão","Homem-Formiga"]},
 {n:"Círculo místico",b:7,min:2,m:["Doutor Estranho Supremo","Wong","Doutor Estranho","Feiticeira Escarlate"]},
 {n:"Mentor e pupilo",b:7,min:2,m:["Homem de Ferro","Homem-Aranha"]},
 {n:"Comando tático",b:5,min:2,m:["Capitã Carter","Capitão América","Viúva Negra","Pantera Negra","Gavião Arqueiro","Ciclope","Justiceiro"]},
 {n:"X-Men",b:5,min:2,m:["Velho Logan","Jean Grey","Wolverine","Tempestade","Ciclope"]},
 {n:"Vilões reunidos",b:5,min:3,m:["Loki Antigo","Electro","Rhino","Homem-Areia","Abutre","Mercenário","Ultron","Loki","Magneto","Venom","Thanos","Duende Verde","Doutor Destino","Doutor Octopus","Ossos Cruzados"]},
 {n:"Pai e filha",b:5,min:2,m:["Thanos","Gamora"]},
 {n:"Família Maximoff",b:5,min:2,m:["Mercúrio","Magneto","Feiticeira Escarlate"]},
 {n:"Amor sintético",b:7,min:2,m:["Visão","Feiticeira Escarlate"]},
];
const ativa=(s,t)=>t.filter(h=>s.m.includes(h.n)).length>=s.min;
const STATS=["Força","Velocidade","Resistência","Inteligência","Combate","Poder"];
