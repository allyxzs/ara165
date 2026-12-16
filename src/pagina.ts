// pagina.ts — dashboard escuro ameixa, vidro, neon rosa; balança de
// prós/contras como herói, matriz ponderada editável e diário de decisões.

export const PAGINA = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 165 — Decisões Melhores</title>
<style>
:root{--fundo:#180b20;--vidro:rgba(244,114,182,.08);--borda:rgba(244,114,182,.28);
--neon:#f472b6;--texto:#fdf2f8;--suave:#c4a3bd}
*{box-sizing:border-box}body{margin:0;font-family:system-ui,Segoe UI,sans-serif;color:var(--texto);
background:radial-gradient(900px 520px at 90% -10%,#5b1745 0,transparent 60%),
radial-gradient(700px 500px at -10% 110%,#33103f 0,transparent 55%),var(--fundo);min-height:100vh}
header{display:flex;align-items:center;gap:16px;padding:22px 34px;flex-wrap:wrap}
.logo{width:46px;height:46px;border-radius:14px;background:linear-gradient(145deg,#f472b6,#a21caf);
display:grid;place-items:center;font-weight:800;color:#2b0a1e;box-shadow:0 0 24px rgba(244,114,182,.55)}
h1{font-size:22px;margin:0}header p{margin:2px 0 0;color:var(--suave);font-size:13px}
.grande{margin-left:auto;text-align:right}.grande b{font-size:44px;line-height:1;
background:linear-gradient(90deg,#f9a8d4,#f472b6,#e879f9);-webkit-background-clip:text;
background-clip:text;color:transparent}.grande span{display:block;color:var(--suave);font-size:12px}
main{padding:4px 34px 30px;max-width:1240px;margin:auto;display:grid;
grid-template-columns:minmax(320px,1fr) minmax(360px,1.2fr);gap:20px}
@media(max-width:900px){main{grid-template-columns:1fr}}
.cartao{border:1px solid var(--borda);border-radius:22px;padding:20px 22px;background:var(--vidro);
backdrop-filter:blur(12px)}
.cartao h2{margin:0 0 6px;font-size:16px}.cartao small{color:var(--suave)}
.balanca{position:relative;height:250px;margin-top:8px}
.poste{position:absolute;left:50%;top:52px;width:8px;height:150px;margin-left:-4px;border-radius:4px;
background:linear-gradient(#f472b6,#86198f)}
.base{position:absolute;left:50%;bottom:34px;width:150px;height:12px;margin-left:-75px;border-radius:6px;
background:linear-gradient(90deg,#86198f,#f472b6,#86198f)}
.trave{position:absolute;left:8%;right:8%;top:52px;height:7px;border-radius:4px;
background:linear-gradient(90deg,#e879f9,#f472b6,#e879f9);transform-origin:50% 50%;
transition:transform .6s cubic-bezier(.34,1.4,.64,1);box-shadow:0 0 18px rgba(244,114,182,.55)}
.pivo{position:absolute;left:50%;top:40px;width:26px;height:26px;margin-left:-13px;border-radius:50%;
background:radial-gradient(circle at 35% 35%,#fbcfe8,#db2777);box-shadow:0 0 20px rgba(244,114,182,.7)}
.prato{position:absolute;top:64px;width:170px;margin-left:-85px;text-align:center;
transition:transform .6s cubic-bezier(.34,1.4,.64,1)}
.prato:before{content:"";display:block;width:2px;height:52px;margin:0 auto;
background:linear-gradient(rgba(244,114,182,.9),rgba(244,114,182,.25))}
.prato .cuba{border:1px solid var(--borda);border-top:0;border-radius:0 0 90px 90px;
background:linear-gradient(rgba(244,114,182,.22),rgba(162,28,175,.12));padding:12px 10px 16px}
.prato b{font-size:30px;display:block;line-height:1.1}
.prato span{font-size:12px;color:var(--suave);display:block;line-height:1.35}
#pratoA{left:14%}#pratoB{left:86%}
table{width:100%;border-collapse:collapse;font-size:14px;margin-top:10px}
th,td{padding:8px 6px;border-bottom:1px solid rgba(244,114,182,.14);text-align:center}
th:first-child,td:first-child{text-align:left}
input{width:58px;background:rgba(24,8,28,.65);border:1px solid var(--borda);border-radius:9px;
color:var(--texto);padding:6px;font:inherit;text-align:center}
button{background:linear-gradient(90deg,#ec4899,#a21caf);border:0;color:#fff;font-weight:700;
padding:12px 24px;border-radius:999px;cursor:pointer;box-shadow:0 0 20px rgba(244,114,182,.5)}
.pilulas{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.pilula{border:1px solid var(--borda);background:rgba(24,8,28,.5);color:var(--texto);
padding:8px 14px;border-radius:999px;cursor:pointer;font-size:13px}
.pilula.marcada{background:linear-gradient(90deg,#ec4899,#a21caf);border-color:transparent;
box-shadow:0 0 16px rgba(244,114,182,.55)}
.colunas{display:grid;grid-template-columns:1fr 1fr;gap:16px}
ul{margin:8px 0 0;padding-left:18px;font-size:14px;line-height:1.55}
#diario{white-space:pre-wrap;font-size:14px;line-height:1.6;background:rgba(24,8,28,.55);
border:1px solid var(--borda);border-radius:14px;padding:14px 16px;margin-top:10px}
#alerta{margin-top:14px;font-size:14px;color:#fbcfe8}
footer{padding:0 34px 26px;color:var(--suave);font-size:12px;max-width:1240px;margin:auto}
.largo{grid-column:1/-1}
</style></head><body>
<header><div class="logo">165</div>
<div><h1>Decisões Melhores</h1><p>vieses, prós e contras e registro de decisões — 100% local</p></div>
<div class="grande"><b id="margem">–</b><span>pontos de margem</span></div></header>
<main>
<section class="cartao">
<h2 id="tituloDecisao">Aceitar a proposta de trabalho híbrido?</h2>
<small>A balança pende para a opção mais bem pontuada na matriz.</small>
<div class="balanca">
<div class="poste"></div><div class="trave" id="trave"></div><div class="pivo"></div>
<div class="prato" id="pratoA"><div class="cuba"><b>–</b><span></span></div></div>
<div class="prato" id="pratoB"><div class="cuba"><b>–</b><span></span></div></div>
<div class="base"></div></div>
<div id="alerta"></div>
</section>
<section class="cartao">
<h2>Matriz de decisão ponderada</h2>
<small>Edite pesos e notas (0–10); a balança e o diário recalculam.</small>
<div id="matriz"></div>
<div style="margin-top:16px"><button id="recalcular">Recalcular decisão</button></div>
</section>
<section class="cartao">
<h2>Prós e contras do vencedor</h2>
<div class="colunas"><div><small>A FAVOR</small><ul id="pros"></ul></div>
<div><small>CONTRA</small><ul id="contras"></ul></div></div>
</section>
<section class="cartao">
<h2>Checagem de vieses</h2>
<small>Marque o que pode estar te influenciando — entra no alerta e no registro.</small>
<div class="pilulas" id="vieses"></div>
</section>
<section class="cartao largo">
<h2>Diário de decisões</h2>
<small>Registro gerado com motivos e data de revisão (+30 dias). Guarde e confira depois se a expectativa se confirmou.</small>
<div id="diario"></div>
</section>
</main>
<footer>ARA 165 · 127.0.0.1:1650 · nota = média ponderada dos critérios (0–100) · nada sai da máquina</footer>
<script>
let entrada={
 decisao:"Aceitar a proposta de trabalho híbrido?",data:"2026-12-16",
 criterios:[{nome:"Salário",peso:3},{nome:"Qualidade de vida",peso:3},
  {nome:"Crescimento",peso:2},{nome:"Estabilidade",peso:2}],
 opcoes:[
  {nome:"Ficar onde estou",notas:{"Salário":6,"Qualidade de vida":7,"Crescimento":4,"Estabilidade":9},
   pros:["Equipe conhecida","Rotina previsível"],contras:["Teto de crescimento próximo","Reajuste abaixo da inflação"]},
  {nome:"Aceitar a proposta",notas:{"Salário":9,"Qualidade de vida":8,"Crescimento":9,"Estabilidade":5},
   pros:["Salário 35% maior","Híbrido 3x por semana","Escopo maior"],contras:["Período de experiência","Nova cultura a aprender"]},
  {nome:"Negociar antes de decidir",notas:{"Salário":8,"Qualidade de vida":8,"Crescimento":7,"Estabilidade":6},
   pros:["Pode melhorar a oferta","Ganha tempo para pensar"],contras:["Risco de a vaga fechar","Mais uma semana de incerteza"]}],
 vieses:["status_quo"]};
function desenharMatriz(){
 let html="<table><tr><th>Critério</th><th>Peso</th>"+
  entrada.opcoes.map(o=>"<th>"+o.nome+"</th>").join("")+"</tr>";
 entrada.criterios.forEach((c,ci)=>{
  html+="<tr><td>"+c.nome+'</td><td><input type="number" min="1" max="9" value="'+c.peso+
   '" data-peso="'+ci+'"></td>'+
   entrada.opcoes.map((o,oi)=>'<td><input type="number" min="0" max="10" value="'+
    o.notas[c.nome]+'" data-nota="'+oi+":"+ci+'"></td>').join("")+"</tr>";});
 document.getElementById("matriz").innerHTML=html+"</table>";
 document.querySelectorAll("[data-peso]").forEach(i=>i.onchange=()=>{
  entrada.criterios[Number(i.dataset.peso)].peso=Math.max(1,Number(i.value)||1);recalcular();});
 document.querySelectorAll("[data-nota]").forEach(i=>i.onchange=()=>{
  const [oi,ci]=i.dataset.nota.split(":").map(Number);
  entrada.opcoes[oi].notas[entrada.criterios[ci].nome]=
   Math.min(10,Math.max(0,Number(i.value)||0));recalcular();});
}
async function recalcular(){
 const r=await fetch("/api/decidir",{method:"POST",headers:{"Content-Type":"application/json"},
  body:JSON.stringify(entrada)});
 const d=await r.json();
 if(!r.ok){document.getElementById("alerta").textContent=d.erro;return;}
 const [a,b]=d.ranking;
 document.getElementById("margem").textContent=d.margem;
 const angulo=Math.max(-11,Math.min(11,(b.nota-a.nota)*0.7));
 document.getElementById("trave").style.transform="rotate("+angulo+"deg)";
 const pa=document.getElementById("pratoA"),pb=document.getElementById("pratoB");
 pa.querySelector("b").textContent=a.nota;pa.querySelector("span").textContent=a.nome;
 pb.querySelector("b").textContent=b.nota;pb.querySelector("span").textContent=b.nome;
 pa.style.transform="translateY("+(-angulo*2.6)+"px)";
 pb.style.transform="translateY("+(angulo*2.6)+"px)";
 document.getElementById("pros").innerHTML=a.pros.map(p=>"<li>"+p+"</li>").join("");
 document.getElementById("contras").innerHTML=a.contras.map(p=>"<li>"+p+"</li>").join("");
 document.getElementById("alerta").textContent=d.alertas.join(" ");
 document.getElementById("diario").textContent=d.diario.texto;
 document.getElementById("vieses").innerHTML=d.vieses.map(v=>
  '<button class="pilula'+(v.marcado?" marcada":"")+'" data-vies="'+v.id+'" title="'+
  v.pergunta+'">'+v.nome+"</button>").join("");
 document.querySelectorAll("[data-vies]").forEach(btn=>btn.onclick=()=>{
  const id=btn.dataset.vies;
  entrada.vieses=entrada.vieses.includes(id)
   ?entrada.vieses.filter(x=>x!==id):[...entrada.vieses,id];
  recalcular();});
}
document.getElementById("recalcular").onclick=recalcular;
desenharMatriz();recalcular();
</script></body></html>
`;
