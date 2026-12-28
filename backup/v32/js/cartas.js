/* ===== CARTAS: imagens escolhidas por você ficam só neste navegador ===== */

let FOTOS={};try{FOTOS=JSON.parse(localStorage.getItem("fotos"))||{}}catch{}
const cor=h=>h.t.includes("magia")?"#7b3fc4":h.t.includes("tech")?"#1f7a8c":h.t.includes("divino")?"#b8860b":h.t.includes("furia")?"#2e7d32":h.t.includes("cura")?"#a65a1e":"#3d4a7a";
const imagem=h=>FOTOS[h.n]||ARTE[h.n];
/* evolução sem imagem própria usa a do original, tingida */
const arte=h=>`<div class="arte ${h.var&&!imagem(h)?"prov-"+tema(h):""}" style="--c:${cor(h)}">${imagem(h)?`<img src="${imagem(h)}" alt="${h.n}">`:h.var&&imagem(H(h.var))?`<img class="provisoria" src="${imagem(H(h.var))}" alt="${h.n}">`:SIMBOLO[h.n]||h.n.split(/[ -]/).map(w=>w[0]).join("")}</div>`;
function telaFotos(){
 app.innerHTML=`<div class="card" style="width:100%"><h2>Imagens das cartas</h2><p class="mut">Escolha uma imagem do aparelho para cada herói. Ela fica salva só neste navegador.</p>
 ${HEROIS.map((h,i)=>`<div class="linha">${arte(h)}<label>${h.n}<input type="file" accept="image/*" data-i="${i}" id="foto${i}"></label></div>`).join("")}
 <button class="go" data-a="menu">Voltar</button></div>`;
}
app.addEventListener("change",e=>{
 const f=e.target.files?.[0];if(!f)return;
 const h=HEROIS[e.target.dataset.i],img=new Image(),url=URL.createObjectURL(f);
 img.onload=()=>{const c=document.createElement("canvas"),k=Math.min(1,360/img.width);c.width=img.width*k;c.height=img.height*k;
  c.getContext("2d").drawImage(img,0,0,c.width,c.height);FOTOS[h.n]=c.toDataURL("image/jpeg",.8);URL.revokeObjectURL(url);
  try{localStorage.setItem("fotos",JSON.stringify(FOTOS))}catch{}telaFotos()};
 img.src=url;
});

/* ===== GALERIA ===== */
/* novidades: nomes de golpes, passivas ou heróis novos. Ganham * verde só na galeria; o herói também, se algo dele for novo */
const NOVIDADES=[]; /* só o que é da versão atual */
