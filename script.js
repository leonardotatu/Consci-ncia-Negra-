/* ==========================================================================
   BANCO DE DADOS DO QUIZ (7 PERGUNTAS CONCEITUAIS)
   ========================================================================== */

const questions = [
    {
        question: "1. Por que o dia 20 de Novembro foi escolhido como o Dia Nacional da Consciência Negra?",
        options: [
            "Data da assinatura oficial da Lei Áurea em 1888.",
            "Homenagem à morte de Zumbi dos Palmares e símbolo da resistência ativa.",
            "Aniversário do nascimento de Machado de Assis.",
            "Data da criação do primeiro partido político negro no Brasil."
        ],
        correct: 1,
        explanation: "O 20 de Novembro marca a morte de Zumbi dos Palmares em 1695. A data foi escolhida para destacar o protagonismo e a luta dos próprios negros pela autolibertação."
    },
    {
        question: "2. Qual Lei Federal tornou o dia 20 de Novembro oficialmente FERIADO NACIONAL em todo o Brasil?",
        options: [
            "Lei nº 10.639/2003",
            "Lei nº 12.711/2012",
            "Lei nº 14.759/2023",
            "Lei nº 7.716/1989"
        ],
        correct: 2,
        explanation: "Sancionada no final de 2023, a Lei nº 14.759 unificou e declarou a data como Feriado Nacional em todos os municípios brasileiros."
    },
    {
        question: "3. Quem foi Dandara dos Palmares no contexto da resistência colonial?",
        options: [
            "Uma poetisa abolicionista do século XIX.",
            "Guerreira e liderança estratégica no Quilombo dos Palmares.",
            "Primeira médica diplomada no Brasil colonial.",
            "Autora da Lei do Ventre Livre."
        ],
        correct: 1,
        explanation: "Dandara participou ativamente das batalhas e das decisões políticas em Palmares, recusando propostas de paz que mantivessem parte dos negros escravizados."
    },
    {
        question: "4. A Lei nº 10.639/2003 trouxe qual avanço histórico para a educação brasileira?",
        options: [
            "Tornou obrigatório o ensino de História e Cultura Afro-Brasileira no ensino básico.",
            "Criou o fundo de financiamento de bolsas para ensino superior privado.",
            "Isentou alunos negros de taxas em exames vestibulares.",
            "Substituiu o currículo tradicional de disciplinas exatas."
        ],
        correct: 0,
        explanation: "A Lei 10.639/03 determinou a inclusão da história afro-brasileira nas escolas, sendo uma das principais ferramentas pedagógicas antirracistas."
    },
    {
        question: "5. O que define o conceito de 'Racismo Estrutural'?",
        options: [
            "Atos isolados de ofensas verbais entre dois indivíduos.",
            "Apenas o preconceito disseminado em redes sociais.",
            "O funcionamento normalizado de instituições e leis que perpetuam desigualdades raciais.",
            "Discriminação voltada exclusivamente a estrangeiros."
        ],
        correct: 2,
        explanation: "O racismo estrutural decorre da própria organização social, econômica e política, distribuindo recursos e privilégios desigualmente ao longo da história."
    },
    {
        question: "6. Qual foi a contribuição central do abolicionista Luiz Gama (1830 – 1882)?",
        options: [
            "Foi o fundador do Quilombo dos Palmares.",
            "Advogado autodidata que usou o direito para libertar mais de 500 escravizados nos tribunais.",
            "Foi o primeiro presidente negro da República.",
            "Escreveu o Hino da Abolição no Brasil."
        ],
        correct: 1,
        explanation: "Luiz Gama provou perante a Justiça que centenas de pessoas haviam sido trazidas e mantidas ilegalmente sob o cativeiro, concedendo a liberdade a elas."
    },
    {
        question: "7. O conceito de 'Amefricanidade', formulado por Lélia Gonzalez, refere-se a quê?",
        options: [
            "À criação de uma nova língua oficial no continente americano.",
            "À identidade e experiência histórica compartilhada pelos negros nas Américas.",
            "A um tratado de comércio entre países africanos e latino-americanos.",
            "A um estilo arquitetônico colonial do século XVIII."
        ],
        correct: 1,
        explanation: "Lélia Gonzalez criou o conceito para valorizar a forte presença e influência negra na construção cultural e social das sociedades de toda a América."
    }
];

/* ==========================================================================
   CONTROLE DE ESTADO DO QUIZ
   ========================================================================== */

let currentIndex = 0;
let score = 0;
let isAnswered = false;

// Seleção de elementos do DOM
const questionNumberEl = document.getElementById('question-number');
const scoreCountEl = document.getElementById('score-count');
const quizProgressEl = document.getElementById('quiz-progress');
const questionTextEl = document.getElementById('question-text');
const optionsListEl = document.getElementById('options-list');
const explanationBoxEl = document.getElementById('explanation-box');
const explanationTextEl = document.getElementById('explanation-text');
const btnNextEl = document.getElementById('btn-next');
const quizCardEl = document.getElementById('quiz-card');
const resultBoxEl = document.getElementById('result-box');
const finalScoreTextEl = document.getElementById('final-score-text');
const finalFeedbackTextEl = document.getElementById('final-feedback-text');
const btnRestartEl = document.getElementById('btn-restart');

/* ==========================================================================
   FUNÇÕES DO QUIZ
   ========================================================================== */

function renderQuestion() {
    isAnswered = false;
    explanationBoxEl.classList.add('hidden');
    btnNextEl.classList.add('hidden');

    const currentQ = questions[currentIndex];

    // Atualiza cabeçalho do quiz
    questionNumberEl.textContent = currentIndex + 1;
    quizProgressEl.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;

    questionTextEl.textContent = currentQ.question;
    optionsListEl.innerHTML = '';

    currentQ.options.forEach((opt, idx) => {
        const button = document.createElement('button');
        button.classList.add('option-btn');
        button.textContent = opt;
        button.addEventListener('click', () => handleOptionClick(idx));
        optionsListEl.appendChild(button);
    });
}

function handleOptionClick(selectedIndex) {
    if (isAnswered) return;
    isAnswered = true;

    const currentQ = questions[currentIndex];
    const buttons = optionsListEl.querySelectorAll('.option-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (selectedIndex === currentQ.correct) {
        buttons[selectedIndex].classList.add('correct');
        score++;
        scoreCountEl.textContent = score;
        explanationTextEl.textContent = `Correto! ${currentQ.explanation}`;
    } else {
        buttons[selectedIndex].classList.add('wrong');
        buttons[currentQ.correct].classList.add('correct');
        explanationTextEl.textContent = `Incorreto. ${currentQ.explanation}`;
    }

    explanationBoxEl.classList.remove('hidden');
    btnNextEl.classList.remove('hidden');
}

function handleNextQuestion() {
    currentIndex++;
    if (currentIndex < questions.length) {
        renderQuestion();
    } else {
        renderResults();
    }
}

function renderResults() {
    quizCardEl.classList.add('hidden');
    btnNextEl.classList.add('hidden');
    resultBoxEl.classList.remove('hidden');

    finalScoreTextEl.textContent = `${score}/7`;

    if (score === 7) {
        finalFeedbackTextEl.textContent = "Excelente! Você possui um conhecimento aprofundado sobre a história, personalidades e conquistas da pauta antirracista.";
    } else if (score >= 4) {
        finalFeedbackTextEl.textContent = "Muito bem! Você compreende os pilares fundamentais da Consciência Negra e das lutas históricas no Brasil.";
    } else {
        finalFeedbackTextEl.textContent = "Obrigado por responder! Aproveite os artigos explicativos no topo da página para aprofundar seus estudos sobre o tema.";
    }
}

function resetQuiz() {
    currentIndex = 0;
    score = 0;
    scoreCountEl.textContent = score;
    resultBoxEl.classList.add('hidden');
    quizCardEl.classList.remove('hidden');
    renderQuestion();
}

/* Event Listeners */
btnNextEl.addEventListener('click', handleNextQuestion);
btnRestartEl.addEventListener('click', resetQuiz);

/* Barra de leitura da página no topo */
window.addEventListener('scroll', () => {
    const scroll = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scroll / height) * 100;
    document.getElementById('progress-bar').style.width = `${progress}%`;
});

/* Inicialização */
document.addEventListener('DOMContentLoaded', renderQuestion);