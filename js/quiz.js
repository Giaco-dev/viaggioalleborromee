const quizData = [
  {
    difficulty: 'facile',
    question: 'Quale isola è nota per i suoi giardini a terrazze?',
    options: ['Isola Bella', 'Isola Madre', 'Isola dei Pescatori'],
    answer: 'Isola Bella',
    explanation: 'L’Isola Bella è celebre per i giardini a terrazze e il palazzo barocco.'
  },
  {
    difficulty: 'facile',
    question: 'Quale famiglia trasformò le isole in luoghi di prestigio?',
    options: ['Borromeo', 'Visconti', 'Savoia'],
    answer: 'Borromeo',
    explanation: 'La famiglia Borromeo rese le isole simboli di potere e splendore.'
  },
  {
    difficulty: 'medio',
    question: 'Quale pianta è particolarmente associata ai giardini di Isola Madre?',
    options: ['Camelia', 'Pino silvestre', 'Quercia'],
    answer: 'Camelia',
    explanation: 'Le camelie sono tra le specie più rappresentative dei giardini dell’isola.'
  },
  {
    difficulty: 'medio',
    question: 'Quale animale è simbolo delle acque calme del lago?',
    options: ['Cigno', 'Lupo', 'Tartaruga'],
    answer: 'Cigno',
    explanation: 'Il cigno è un animale emblematico delle aree lacustri tranquille.'
  },
  {
    difficulty: 'difficile',
    question: 'Perché le terrazze dell’Isola Bella erano importanti?',
    options: ['Per creare spettacolo e prospettiva', 'Per evitare il vento', 'Per produrre cibo'],
    answer: 'Per creare spettacolo e prospettiva',
    explanation: 'Le terrazze non erano soltanto decorative: servivano a costruire un paesaggio teatrale.'
  }
];

let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let timer = 0;
let timerId;

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startTimer() {
  clearInterval(timerId);
  timer = 30;
  const container = document.getElementById('quiz-container');
  if (!container) return;
  const timerElement = document.createElement('p');
  timerElement.className = 'quiz-feedback';
  timerElement.id = 'timer';
  timerElement.textContent = `Tempo residuo: ${timer} s`;
  container.prepend(timerElement);
  timerId = setInterval(() => {
    timer -= 1;
    const el = document.getElementById('timer');
    if (el) {
      el.textContent = `Tempo residuo: ${timer} s`;
    }
    if (timer <= 0) {
      clearInterval(timerId);
      showSummary();
    }
  }, 1000);
}

function renderQuestion() {
  const container = document.getElementById('quiz-container');
  if (!container) return;
  const question = currentQuestions[currentIndex];
  if (!question) {
    showSummary();
    return;
  }
  container.innerHTML = `
    <div class="quiz-question">
      <p class="eyebrow">${question.difficulty}</p>
      <h3>${question.question}</h3>
      <div class="quiz-options">
        ${question.options.map((option) => `<button class="quiz-option" data-option="${option}">${option}</button>`).join('')}
      </div>
    </div>
  `;
  container.querySelectorAll('.quiz-option').forEach((button) => {
    button.addEventListener('click', () => handleAnswer(button.dataset.option));
  });
  startTimer();
}

function handleAnswer(selected) {
  const question = currentQuestions[currentIndex];
  const container = document.getElementById('quiz-container');
  if (!container || !question) return;
  const correct = selected === question.answer;
  if (correct) score += 1;
  const feedback = document.createElement('div');
  feedback.className = 'quiz-feedback';
  feedback.textContent = correct ? 'Risposta corretta!' : `Non proprio: ${question.answer}`;
  feedback.innerHTML += `<p>${question.explanation}</p>`;
  container.appendChild(feedback);
  currentIndex += 1;
  clearInterval(timerId);
  setTimeout(() => {
    if (currentIndex < currentQuestions.length) {
      renderQuestion();
    } else {
      showSummary();
    }
  }, 900);
}

function showSummary() {
  const container = document.getElementById('quiz-container');
  if (!container) return;
  clearInterval(timerId);
  const state = window.__islandStorage?.loadState?.() || { completedQuiz: [] };
  const completedQuiz = new Set(state.completedQuiz || []);
  completedQuiz.add(`${score}-${currentQuestions.length}`);
  window.__islandStorage?.updateState?.({ completedQuiz: Array.from(completedQuiz), xp: (state.xp || 0) + score * 5 });
  container.innerHTML = `
    <div class="quiz-summary">
      <h3>Quiz completato</h3>
      <p>Punteggio: ${score}/${currentQuestions.length}</p>
      <p>Livello raggiunto: ${score >= 4 ? 'Esperto' : score >= 2 ? 'Avanzato' : 'Principiante'}</p>
      <button id="restart-quiz" class="button button-primary">Riprova</button>
    </div>
  `;
  document.getElementById('restart-quiz')?.addEventListener('click', startQuiz);
}

function startQuiz() {
  const level = document.getElementById('difficulty').value;
  currentQuestions = shuffle(quizData.filter((item) => item.difficulty === level)).slice(0, 5);
  currentIndex = 0;
  score = 0;
  renderQuestion();
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('start-quiz')?.addEventListener('click', startQuiz);
  document.getElementById('restart-quiz')?.addEventListener('click', startQuiz);
});
