// ========== DATOS DEL QUIZ ==========
const quizData = [
  {
    question: "¿Qué significa HTML?",
    options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlinks Text Markup Language", "Home Tool Markup Language"],
    correct: 0
  },
  {
    question: "¿Cuál es el lenguaje principal para dar estilo a las páginas web?",
    options: ["JavaScript", "CSS", "HTML", "Python"],
    correct: 1
  },
  {
    question: "¿Qué método de JavaScript selecciona un elemento por su ID?",
    options: ["getElementByClass", "querySelectorAll", "getElementById", "selectById"],
    correct: 2
  },
  {
    question: "¿Qué es React?",
    options: ["Una base de datos", "Un framework de CSS", "Una biblioteca de JavaScript para interfaces de usuario", "Un lenguaje de programación"],
    correct: 2
  },
  {
    question: "¿Cuál es la etiqueta correcta para un párrafo en HTML?",
    options: ["<para>", "<p>", "<paragraph>", "<text>"],
    correct: 1
  }
];

// ========== ESTADO ==========
const app = document.getElementById("app");
let current = 0;
let score = 0;
let answers = [];
let timer = 60;
let timerId = null;
let answered = false;

// ========== ICONOS ICONOIR (SVG inline) ==========
const icons = {
  code: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#7c5cbf" stroke-width="1.5"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4"/></svg>`,
  book: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 19.5v-15A2.5 2.5 0 016.5 2H20v20H6.5a2.5 2.5 0 010-5H20"/></svg>`,
  clock: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>`,
  target: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
  check: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>`,
  xmark: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>`,
  arrowRight: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  trophy: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="1.5"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0V4zM5 4H3v2a3 3 0 003 3M19 4h2v2a3 3 0 01-3 3"/></svg>`,
  restart: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 2v6h-6M3 12a9 9 0 0115-6.7L21 8M3 22v-6h6M21 12a9 9 0 01-15 6.7L3 16"/></svg>`
};

// ========== AUXILIAR ==========
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// ========== LÓGICA ==========
function startQuiz() {
  current = 0;
  score = 0;
  answers = [];
  answered = false;
  startTimer();
  renderQuiz();
}

function startTimer() {
  clearInterval(timerId);
  timer = 60;
  timerId = setInterval(() => {
    timer--;
    if (timer <= 0) {
      clearInterval(timerId);
      handleTimeout();
    }
    updateTimer(); // Solo actualiza el número, no todo el HTML
  }, 1000);
}

function updateTimer() {
  const el = document.querySelector(".timer-number");
  if (el) el.textContent = timer + "s";
}

function handleTimeout() {
  if (answered) return;
  answered = true;
  score -= 1;
  const q = quizData[current];
  answers.push({ question: q.question, selected: null, correct: q.correct, status: "timeout" });
  renderQuiz();
}

function selectAnswer(index) {
  if (answered) return;
  clearInterval(timerId);
  answered = true;
  const q = quizData[current];
  const isCorrect = index === q.correct;
  if (isCorrect) score++;
  answers.push({
    question: q.question,
    selected: index,
    correct: q.correct,
    status: isCorrect ? "correct" : "incorrect"
  });
  renderQuiz();
}

function nextQuestion() {
  current++;
  answered = false;
  if (current >= quizData.length) {
    renderResults();
  } else {
    startTimer();
    renderQuiz();
  }
}

function restart() {
  clearInterval(timerId);
  renderStart();
}


// ========== RENDER ==========
function renderStart() {
  app.innerHTML = `
    <div class="container">
      <div class="logo-icon">${icons.code}</div>
      <h1>Quiz de<br>Desarrollo Web</h1>
      <p class="subtitle">Pon a prueba tus conocimientos sobre desarrollo web, HTML, CSS, JavaScript y más.</p>
      <div class="stats">
        <div class="stat">${icons.book} 5 preguntas</div>
        <div class="stat">${icons.clock} 5 min</div>
        <div class="stat">${icons.target} Desafía tus habilidades</div>
      </div>
      <button class="btn" id="start-btn">${icons.arrowRight} Comenzar Quiz</button>
    </div>
  `;
  document.getElementById("start-btn").addEventListener("click", startQuiz);
}


function renderQuiz() {
 // Vamos a trabajar solamente aqui
}



function renderResults() {
  clearInterval(timerId);
  let resultsHTML = answers.map((a, i) => {
    const isCorrect = a.status === "correct";
    const icon = isCorrect ? icons.check : icons.xmark;
    const color = isCorrect ? "#16a34a" : "#dc2626";
    return `
      <div class="result-item">
        <div class="result-left" style="color:${color}">${icon} ${i + 1}. ${escapeHtml(a.question)}</div>
        <div style="color:${color}; font-weight:600">${isCorrect ? "Correcta" : a.status === "timeout" ? "Timeout" : "Incorrecta"}</div>
      </div>
    `;
  }).join("");

  app.innerHTML = `
    <div class="container">
      <div class="trophy">${icons.trophy}</div>
      <h1>Quiz Complete!</h1>
      <p class="subtitle">¡Buen trabajo! Así te fue:</p>
      <div class="score-big">${score} / ${quizData.length}</div>
      <div class="score-label">Puntaje final</div>
      ${resultsHTML}
      <button class="btn" id="restart-btn" style="margin-top:32px">${icons.restart} Jugar de nuevo</button>
    </div>
  `;
  document.getElementById("restart-btn").addEventListener("click", restart);
}

// Iniciar
renderStart();
