/* ===== LETREIRO no meio da tela ===== */
const EPICAS=["Ilusão de Asgard","Fúria do sobrevivente","Escudo da rainha","Colapso do multiverso","Sobrecarga","Canhão enorme","Força Fênix","Canhão de concussão","Rajada cósmica","Sentença do Justiceiro","Meteoro humano","Dimensão Espelhada","Magia do caos","Joia do Poder","Punho do titã","Gigante","Gaiola de metal","Forma Binária","Nevasca","Olhar de penitência","Densidade máxima","Olho de Agamotto","Martelo Mjolnir","Relâmpago","Esmagar","Armadura Hulkbuster","Magia do caos","Dimensão Espelhada","Descarga cinética","Garras de adamantium"];
function letreiro(texto,cor,nivel,ms){
 const palco=document.querySelector(".palco");if(!palco)return;
 document.querySelectorAll(".letreiro.topo-fx").forEach(n=>n.remove());
 if(CENAS.includes(FX[texto]?.[0]))nivel="epico";
 if(nivel==="epico")ms=Math.max(ms,2300);
 const d=document.createElement("div");d.className="letreiro "+nivel;d.textContent=texto;
 d.style.setProperty("--c",cor);d.style.animationDuration=ms+"ms";d.setAttribute("role","status");
 if(nivel==="epico"){
  palco.replaceChildren();d.classList.add("topo-fx");
  /* se o palco estiver fora da tela, o nome continua visível */
  d.style.top=Math.min(Math.max(palco.getBoundingClientRect().top,14),innerHeight*.4)+"px";
  document.body.append(d);
 }else palco.replaceChildren(d);
 setTimeout(()=>d.remove(),ms);
}
const FISICOS=["Garras gastas","Fúria do sobrevivente","Pancada de escudo","Pulo do sapo","Asas cortantes","Mergulho aéreo","Soco supersônico","Mil golpes","Chifrada","Investida do Rino","Garras do Abutre","Rasante","Golpe empático","Artes de Kamar-Taj","Golpe de prancha","Faca de combate","Aperto de aço","Mordida","Punho do titã","Lâmina dupla","Planador","Espada","Assassina treinada","Salto mortal","Encolher e socar","Golpe comum","Soco cósmico","Katanas","Treino de combate","Bastões","Golpe do diabo","Densidade máxima","Força proporcional","Contragolpe aranha","Soldado veterano","Sequência de socos","Ataque furtivo","Instinto de pantera","Garras de adamantium","Investida berserker","Força asgardiana","Esmagar","Fúria crescente","Armadura Hulkbuster","Traje de vibranium","Descarga cinética"];
const BASICAS=["Adaga do veterano","Garras gastas","Pancada de escudo","Tentáculo dimensional","Pulo do sapo","Asas cortantes","Soco supersônico","Faísca","Chifrada","Punho de areia","Garras do Abutre","Carta afiada","Tiro de blaster","Golpe empático","Artes de Kamar-Taj","Empurrão telecinético","Raio de energia","Golpe de prancha","Maldição","Golpe comum","Treino de combate","Bastões","Pistolas","Queimadura","Golpe devolvido","Força proporcional","Contragolpe aranha","Soldado veterano","Sequência de socos","Ataque furtivo","Instinto de pantera"];
