const MAX_TEXT_LENGTH = 300;
const questionsData = [
  { id: 1, text: "Фишинг дегеніміз не?", type: "SINGLE_CHOICE", difficulty: "EASY",
    options: ["Пайдаланушыны алдап құпиясөз немесе жеке дерек алу", "Компьютердің жедел жадын тазалау", "Файлдарды архивтеу әдісі"],
    answer: "Пайдаланушыны алдап құпиясөз немесе жеке дерек алу" },
  { id: 2, text: "Қауіпсіз құпиясөзге қойылатын талаптарды таңдаңыз:", type: "MULTIPLE_CHOICE", difficulty: "MEDIUM",
    options: ["Кемінде 12 таңба", "Әріптер, сандар және арнайы белгілер", "Тек туған күнін жазу"],
    answer: ["Кемінде 12 таңба", "Әріптер, сандар және арнайы белгілер"] },
  { id: 3, text: "HTTPS хаттамасы деректерді шифрлап тасымалдайды.", type: "TRUE_FALSE", difficulty: "EASY",
    options: ["Рас", "Жалған"], answer: "Рас" },
  { id: 4, text: "SQL Injection шабуылынан қорғанудың ең тиімді жолы қандай?", type: "SINGLE_CHOICE", difficulty: "HARD",
    options: ["Параметрлендірілген сұраныстар (Prepared Statements)", "Парольді экранға шығару", "Антивирусты өшіру"],
    answer: "Параметрлендірілген сұраныстар (Prepared Statements)" },
  { id: 5, text: "Екі факторлы аутентификация (2FA) қауіпсіздікті арттырады.", type: "TRUE_FALSE", difficulty: "MEDIUM",
    options: ["Рас", "Жалған"], answer: "Рас" }
];
function normalize(v) { return String(v ?? "").trim().replace(/\s+/g, " ").toLowerCase(); }
function evaluateAnswer(u, e) {
  if (Array.isArray(e)) {
    const nu = (Array.isArray(u) ? u : []).map(normalize).sort();
    const ne = e.map(normalize).sort();
    return nu.length === ne.length && nu.every((val, i) => val === ne[i]);
  }
  return normalize(u) === normalize(e);
}
function calculateScore(results) {
  if (!results.length) return 0;
  return Math.round((results.filter(Boolean).length * 100) / results.length);
}
const difficultyFilter = document.getElementById("difficultyFilter");
const startBtn = document.getElementById("startBtn");
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");
const quizContainer = document.getElementById("quizContainer");
const actions = document.getElementById("actions");
const resultBox = document.getElementById("resultBox");
let currentQuestions = [];
function renderQuiz() {
  const diff = difficultyFilter.value;
  currentQuestions = questionsData.filter(q => q.text.trim().length > 0 && q.text.trim().length <= MAX_TEXT_LENGTH && (diff === "ALL" || q.difficulty === diff));
  quizContainer.innerHTML = "";
  resultBox.classList.add("hidden");
  currentQuestions.forEach((q, idx) => {
    const card = document.createElement("div");
    card.className = "question-card";
    const inputType = q.type === "MULTIPLE_CHOICE" ? "checkbox" : "radio";
    card.innerHTML = `<div class="question-meta">Сұрақ ${idx + 1} • ${q.type} • ${q.difficulty}</div>
      <div class="question-text">${q.text}</div>
      <div class="options">${q.options.map(opt => `<label class="option"><input type="${inputType}" name="q-${q.id}" value="${opt}">${opt}</label>`).join("")}</div>`;
    quizContainer.appendChild(card);
  });
  quizContainer.classList.remove("hidden");
  actions.classList.remove("hidden");
}
function checkQuiz() {
  const results = currentQuestions.map(q => {
    const checked = Array.from(document.querySelectorAll(`input[name="q-${q.id}"]:checked`)).map(el => el.value);
    return evaluateAnswer(q.type === "MULTIPLE_CHOICE" ? checked : checked[0] || "", q.answer);
  });
  const ok = results.filter(Boolean).length;
  const pct = calculateScore(results);
  resultBox.classList.remove("hidden", "bad");
  if (pct < 50) resultBox.classList.add("bad");
  resultBox.innerHTML = `<h3>Нәтиже: ${ok} / ${currentQuestions.length} (${pct}%)</h3><p>${pct >= 50 ? "Жарайсыз! Тесттен өттіңіз." : "Қайталап көріңіз — нәтиже 50%-дан төмен."}</p>`;
}
startBtn.addEventListener("click", renderQuiz);
submitBtn.addEventListener("click", checkQuiz);
resetBtn.addEventListener("click", () => { quizContainer.innerHTML = ""; quizContainer.classList.add("hidden"); actions.classList.add("hidden"); resultBox.classList.add("hidden"); });
