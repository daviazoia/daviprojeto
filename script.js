let caminho = "";
let perguntaAtual = 0;

const perguntas = {

    inicio: {
        pergunta: "Qual é o seu estilo de jogador?",
        respostas: [
            {
                texto: "⚡ Atacante",
                proxima: "atacante"
            },
            {
                texto: "🧠 Meio-campista",
                proxima: "meia"
            },
            {
                texto: "🧤 Goleiro",
                proxima: "goleiro"
            }
        ]
    },

    atacante: {
        pergunta: "Você recebe a bola na entrada da área. O que faz?",
        respostas: [
            {
                texto: "🎯 Chuto para o gol",
                proxima: "finalizador"
            },
            {
                texto: "🤝 Passo para um companheiro",
                proxima: "garcom"
            },
            {
                texto: "🏃 Driblo o marcador",
                proxima: "driblador"
            }
        ]
    },

    meia: {
        pergunta: "Você está no meio-campo e tem espaço. Qual sua decisão?",
        respostas: [
            {
                texto: "🎯 Dou um passe em profundidade",
                proxima: "criador"
            },
            {
                texto: "🏃 Avanço com a bola",
                proxima: "condutor"
            },
            {
                texto: "🛡️ Volto para ajudar na defesa",
                proxima: "lider"
            }
        ]
    },

    goleiro: {
        pergunta: "Um atacante está cara a cara com você. O que faz?",
        respostas: [
            {
                texto: "🧤 Saio rapidamente do gol",
                proxima: "corajoso"
            },
            {
                texto: "🧍 Espero o atacante finalizar",
                proxima: "calmo"
            },
            {
                texto: "⚡ Tento antecipar a jogada",
                proxima: "reflexo"
            }
        ]
    },

    finalizador: {
        pergunta: "O chute entrou! Qual comemoração você escolheria?",
        respostas: [
            {
                texto: "🙌 Comemoro com a torcida",
                proxima: "fim1"
            },
            {
                texto: "🤫 Faço silêncio para a torcida adversária",
                proxima: "fim2"
            },
            {
                texto: "🕺 Faço uma dança",
                proxima: "fim3"
            }
        ]
    },

    garcom: {
        pergunta: "Seu companheiro recebeu o passe. O que você faz depois?",
        respostas: [
            {
                texto: "⚡ Corro para receber de volta",
                proxima: "fim1"
            },
            {
                texto: "📍 Procuro espaço na área",
                proxima: "fim2"
            },
            {
                texto: "🛡️ Fico mais atrás",
                proxima: "fim3"
            }
        ]
    },

    driblador: {
        pergunta: "Você passou pelo primeiro marcador. E agora?",
        respostas: [
            {
                texto: "🎯 Tento finalizar",
                proxima: "fim1"
            },
            {
                texto: "🤝 Passo a bola",
                proxima: "fim2"
            },
            {
                texto: "🔥 Tento driblar outro jogador",
                proxima: "fim3"
            }
        ]
    },

    criador: {
        pergunta: "Seu passe deixou o atacante na cara do gol. O que você sente?",
        respostas: [
            {
                texto: "😎 Confiança",
                proxima: "fim1"
            },
            {
                texto: "😁 Alegria",
                proxima: "fim2"
            },
            {
                texto: "🔥 Vontade de fazer outro",
                proxima: "fim3"
            }
        ]
    },

    condutor: {
        pergunta: "Você avançou bastante. O defensor está chegando. O que faz?",
        respostas: [
            {
                texto: "🎯 Chuto",
                proxima: "fim1"
            },
            {
                texto: "🤝 Passo",
                proxima: "fim2"
            },
            {
                texto: "🏃 Tento mais um drible",
                proxima: "fim3"
            }
        ]
    },

    lider: {
        pergunta: "Seu time perdeu a bola. Qual é sua reação?",
        respostas: [
            {
                texto: "🛡️ Pressiono imediatamente",
                proxima: "fim1"
            },
            {
                texto: "📢 Organizo meus companheiros",
                proxima: "fim2"
            },
            {
                texto: "🏃 Volto rapidamente para defender",
                proxima: "fim3"
            }
        ]
    },

    corajoso: {
        pergunta: "Você saiu do gol e defendeu! Como comemora?",
        respostas: [
            {
                texto: "🙌 Com a torcida",
                proxima: "fim1"
            },
            {
                texto: "😎 Com os companheiros",
                proxima: "fim2"
            },
            {
                texto: "💪 Apenas volto para o gol",
                proxima: "fim3"
            }
        ]
    },

    calmo: {
        pergunta: "Você defendeu com calma. Qual é sua próxima atitude?",
        respostas: [
            {
                texto: "⚡ Faço um lançamento rápido",
                proxima: "fim1"
            },
            {
                texto: "🧠 Organizo a defesa",
                proxima: "fim2"
            },
            {
                texto: "⏱️ Seguro um pouco a bola",
                proxima: "fim3"
            }
        ]
    },

    reflexo: {
        pergunta: "Você fez uma defesa incrível! O que acontece depois?",
        respostas: [
            {
                texto: "🚀 Contra-ataque rápido",
                proxima: "fim1"
            },
            {
                texto: "🛡️ Organizo a defesa",
                proxima: "fim2"
            },
            {
                texto: "👏 A torcida comemora",
                proxima: "fim3"
            }
        ]
    }
};


// Resultados finais

const finais = {
    fim1: "🏆 Você é um jogador decisivo! Sempre aparece nos momentos importantes.",
    fim2: "⭐ Você é um jogador inteligente! Suas escolhas fazem a diferença.",
    fim3: "🔥 Você é um jogador criativo! Gosta de arriscar e surpreender."
};


// Elementos HTML

const perguntaElemento = document.getElementById("pergunta");
const respostasElemento = document.getElementById("respostas");
const numeroElemento = document.getElementById("numero");
const resultadoElemento = document.getElementById("resultado");
const botaoReiniciar = document.getElementById("reiniciar");


// Mostrar pergunta

function mostrarPergunta(id) {

    const pergunta = perguntas[id];

    perguntaElemento.textContent = pergunta.pergunta;

    respostasElemento.innerHTML = "";

    pergunta.respostas.forEach(resposta => {

        const botao = document.createElement("button");

        botao.classList.add("resposta");

        botao.textContent = resposta.texto;

        botao.onclick = () => escolherResposta(resposta.proxima);

        respostasElemento.appendChild(botao);
    });

    perguntaAtual++;

    numeroElemento.textContent = perguntaAtual;
}


// Escolher resposta

function escolherResposta(proxima) {

    if (proxima.startsWith("fim")) {
        mostrarResultado(proxima);
        return;
    }

    mostrarPergunta(proxima);
}


// Mostrar resultado

function mostrarResultado(resultado) {

    perguntaElemento.textContent = "🏁 Quiz terminado!";

    respostasElemento.innerHTML = "";

    resultadoElemento.textContent = finais[resultado];

    botaoReiniciar.style.display = "inline-block";
}


// Reiniciar

function reiniciarQuiz() {

    perguntaAtual = 0;

    resultadoElemento.textContent = "";

    botaoReiniciar.style.display = "none";

    mostrarPergunta("inicio");
}


// Começar o quiz

mostrarPergunta("inicio");
