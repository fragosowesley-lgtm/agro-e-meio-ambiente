const inicio = document.getElementById("inicio");
const jogo = document.getElementById("jogo");
const resultado = document.getElementById("resultado");

const btnIniciar = document.getElementById("btnIniciar");

const pergunta = document.getElementById("pergunta");
const imagemEvento = document.getElementById("imagemEvento");

const opcao1 = document.getElementById("opcao1");
const opcao2 = document.getElementById("opcao2");

let agua = 100;
let solo = 100;
let bio = 100;
let producao = 100;
let lucro = 100;

let fase = 0;

let historico = [];

const eventos = [

{
imagem:"https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0",
pergunta:"💧 Como irrigar a plantação?",

opcao1:"Usar irrigação inteligente",
opcao2:"Irrigação sem controle",

efeito1(){
agua -= 10;
producao += 15;
lucro += 10;
},

efeito2(){
agua -= 30;
bio -= 10;
}
},

{
imagem:"https://images.unsplash.com/photo-1464226184884-fa280b87c399",
pergunta:"🌱 Como cuidar do solo?",

opcao1:"Rotação de culturas",
opcao2:"Monocultura",

efeito1(){
solo += 10;
bio += 10;
},

efeito2(){
solo -= 20;
}
},

{
imagem:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
pergunta:"🌳 O que fazer com a mata nativa?",

opcao1:"Preservar",
opcao2:"Desmatar",

efeito1(){
bio += 15;
},

efeito2(){
bio -= 30;
producao += 20;
}
},

{
imagem:"https://images.unsplash.com/photo-1509391366360-2e959784a276",
pergunta:"☀️ Como gerar energia?",

opcao1:"Painéis solares",
opcao2:"Geradores antigos",

efeito1(){
lucro += 15;
bio += 10;
},

efeito2(){
bio -= 15;
}
},

{
imagem:"https://images.unsplash.com/photo-1473448912268-2022ce9509d8",
pergunta:"🚁 Como monitorar a lavoura?",

opcao1:"Drones",
opcao2:"Métodos tradicionais",

efeito1(){
producao += 20;
lucro += 10;
},

efeito2(){
producao -= 10;
}
},

{
imagem:"https://images.unsplash.com/photo-1500382017468-9049fed747ef",
pergunta:"🌾 Como controlar pragas?",

opcao1:"Controle biológico",
opcao2:"Excesso de agrotóxicos",

efeito1(){
bio += 10;
},

efeito2(){
bio -= 20;
}
},

{
imagem:"https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
pergunta:"💦 Recuperar nascentes?",

opcao1:"Sim",
opcao2:"Não",

efeito1(){
agua += 20;
bio += 10;
},

efeito2(){
agua -= 10;
}
},

{
imagem:"https://images.unsplash.com/photo-1523741543316-beb7fc7023d8",
pergunta:"♻️ Como tratar resíduos?",

opcao1:"Reciclar",
opcao2:"Descartar inadequadamente",

efeito1(){
bio += 10;
},

efeito2(){
bio -= 15;
}
},

{
imagem:"https://images.unsplash.com/photo-1586771107445-d3ca888129ff",
pergunta:"📡 Utilizar agricultura de precisão?",

opcao1:"Sim",
opcao2:"Não",

efeito1(){
lucro += 20;
producao += 15;
},

efeito2(){
lucro -= 10;
}
},

{
imagem:"https://images.unsplash.com/photo-1473773508845-188df298d2d1",
pergunta:"🐝 Proteger a biodiversidade?",

opcao1:"Sim",
opcao2:"Não",

efeito1(){
bio += 20;
},

efeito2(){
bio -= 25;
}
}

];

btnIniciar.onclick = () => {

inicio.classList.remove("ativa");
jogo.classList.add("ativa");

atualizar();
carregarFase();

};

function atualizar(){

document.getElementById("agua").style.width = agua + "%";
document.getElementById("solo").style.width = solo + "%";
document.getElementById("bio").style.width = bio + "%";
document.getElementById("producao").style.width = producao + "%";
document.getElementById("lucro").style.width = lucro + "%";

document.getElementById("txtAgua").innerHTML = agua;
document.getElementById("txtSolo").innerHTML = solo;
document.getElementById("txtBio").innerHTML = bio;
document.getElementById("txtProducao").innerHTML = producao;
document.getElementById("txtLucro").innerHTML = lucro;

}

function carregarFase(){

imagemEvento.src = eventos[fase].imagem;

pergunta.innerHTML = eventos[fase].pergunta;

opcao1.innerHTML = eventos[fase].opcao1;
opcao2.innerHTML = eventos[fase].opcao2;

}

opcao1.onclick = () => responder(1);
opcao2.onclick = () => responder(2);

function responder(opcao){

if(opcao === 1){

historico.push(eventos[fase].opcao1);

eventos[fase].efeito1();

}else{

historico.push(eventos[fase].opcao2);

eventos[fase].efeito2();

}

eventoAleatorio();

fase++;

atualizar();

if(fase < eventos.length){

carregarFase();

}else{

finalizar();

}

}

function eventoAleatorio(){

const sorteio = Math.floor(Math.random()*5);

if(sorteio === 0){

agua -= 10;
alert("☀️ Seca atingiu a fazenda!");

}

else if(sorteio === 1){

producao += 10;
alert("🌧️ Chuva favorável!");

}

else if(sorteio === 2){

lucro += 10;
alert("🚜 Nova tecnologia disponível!");

}

else if(sorteio === 3){

bio -= 10;
alert("🔥 Pequena queimada afetou a área!");

}

else{

producao -= 5;
alert("🐛 Ataque de pragas!");

}

}

function finalizar(){

jogo.classList.remove("ativa");
resultado.classList.add("ativa");

let pontuacao =
agua + solo + bio + producao + lucro;

let titulo = "";

if(pontuacao >= 520){

titulo = "🥇 Fazenda Modelo Mundial";

}
else if(pontuacao >= 450){

titulo = "🏆 Fazenda Sustentável";

}
else if(pontuacao >= 380){

titulo = "🌱 Produtor Consciente";

}
else if(pontuacao >= 300){

titulo = "⚠️ Produção em Risco";

}
else{

titulo = "💀 Colapso Ambiental";

}

document.getElementById("tituloFinal").innerHTML = titulo;

document.getElementById("dadosFinais").innerHTML = `
<p>💧 Água: ${agua}</p>
<p>🌱 Solo: ${solo}</p>
<p>🌳 Biodiversidade: ${bio}</p>
<p>🌾 Produção: ${producao}</p>
<p>💰 Lucro: ${lucro}</p>
`;

let lista = "<h2>📜 Histórico das Escolhas</h2>";

historico.forEach(item=>{
lista += `<p>✅ ${item}</p>`;
});

document.getElementById("historico").innerHTML = lista;

}
