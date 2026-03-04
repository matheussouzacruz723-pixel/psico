const cores = ["red", "blue", "green", "yellow"];
const nomes = {
    red: "VERMELHO",
    blue: "AZUL",
    green: "VERDE",
    yellow: "AMARELO"
};

let slideAtual = 0;

let tempoInicial;
let rodadas = 0;
let totalRodadas = 8;
let dados = [];

const slides = [
{
titulo: "Mapa Interativo da Psicologia",
conteudo: `
<p style="font-size:28px;">1º ao 5º Período</p>
<p style="font-size:22px;">Base teórica + aplicação prática</p>
`
},
{
titulo: "Fundamentos",
conteudo: `
<ul>
<li>Wundt – Método Experimental</li>
<li>Freud – Inconsciente</li>
<li>Skinner – Comportamento</li>
<li>Rogers – Humanismo</li>
</ul>
`
},
{
titulo: "Desenvolvimento",
conteudo: `
<ul>
<li>Piaget – Estruturas cognitivas</li>
<li>Vygotsky – Mediação social</li>
<li>Erikson – Conflitos psicossociais</li>
</ul>
`
},
{
titulo: "Psicologia Cognitiva – Experimento Stroop",
conteudo: `
<p>Ignore a palavra. Clique na COR.</p>
<div id="stroop-word" style="font-size:60px; margin:20px 0;"></div>
<div id="stroop-buttons"></div>
<p id="stroop-info"></p>
`
},
{
titulo: "Psicopatologia",
conteudo: `
<ul>
<li>Depressão</li>
<li>Ansiedade</li>
<li>Esquizofrenia</li>
</ul>
`
},
{
titulo: "Avaliação Psicológica",
conteudo: `
<ul>
<li>Validade</li>
<li>Confiabilidade</li>
<li>Ética</li>
</ul>
`
}
];

function renderizarSlide() {
    const slide = document.getElementById("slide");
    slide.style.opacity = 0;

    setTimeout(() => {
        document.getElementById("titulo").innerHTML = slides[slideAtual].titulo;
        document.getElementById("conteudo").innerHTML = slides[slideAtual].conteudo;
        slide.style.opacity = 1;
        atualizarProgresso();

        if (slideAtual === 3) {
            iniciarStroop();
        }
    }, 200);
}

function atualizarProgresso() {
    const progresso = ((slideAtual + 1) / slides.length) * 100;
    document.getElementById("progress").style.width = progresso + "%";
}

function proximo() {
    if (slideAtual < slides.length - 1) {
        slideAtual++;
        renderizarSlide();
    }
}

function anterior() {
    if (slideAtual > 0) {
        slideAtual--;
        renderizarSlide();
    }
}

/* ------------------ STROOP AVANÇADO ------------------ */

function iniciarStroop() {
    rodadas = 0;
    dados = [];
    proximaRodada();
}

function proximaRodada() {
    if (rodadas >= totalRodadas) {
        finalizarTeste();
        return;
    }

    rodadas++;

    const wordDiv = document.getElementById("stroop-word");
    const buttonsDiv = document.getElementById("stroop-buttons");

    buttonsDiv.innerHTML = "";

    const congruente = Math.random() < 0.5;

    let corTexto = cores[Math.floor(Math.random() * cores.length)];
    let palavra = congruente ? corTexto : cores[Math.floor(Math.random() * cores.length)];

    if (!congruente) {
        while (palavra === corTexto) {
            palavra = cores[Math.floor(Math.random() * cores.length)];
        }
    }

    wordDiv.innerText = nomes[palavra];
    wordDiv.style.color = corTexto;

    cores.forEach(cor => {
        const btn = document.createElement("button");
        btn.innerText = nomes[cor];
        btn.style.backgroundColor = cor;
        btn.style.color = "white";
        btn.style.margin = "10px";
        btn.onclick = () => verificarResposta(corTexto, cor, congruente);
        buttonsDiv.appendChild(btn);
    });

    tempoInicial = Date.now();
}

function verificarResposta(correta, escolhida, congruente) {
    const tempoReacao = Date.now() - tempoInicial;

    dados.push({
        congruente: congruente,
        tempo: tempoReacao
    });

    setTimeout(proximaRodada, 500);
}

function finalizarTeste() {
    const congruentes = dados.filter(d => d.congruente);
    const incongruentes = dados.filter(d => !d.congruente);

    const mediaCong = media(congruentes);
    const mediaIncong = media(incongruentes);

    document.getElementById("stroop-info").innerHTML = `
    <h3>Resultado:</h3>
    <p>Média Congruente: ${mediaCong} ms</p>
    <p>Média Incongruente: ${mediaIncong} ms</p>
    <p><strong>Interferência Cognitiva:</strong> ${mediaIncong - mediaCong} ms</p>
    <br>
    <p>O aumento do tempo nas condições incongruentes demonstra conflito entre leitura automática e identificação de cor.</p>
    `;
}

function media(arr) {
    if (arr.length === 0) return 0;
    return Math.round(arr.reduce((a,b)=>a+b.tempo,0) / arr.length);
}

renderizarSlide();
