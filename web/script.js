const questionsDB = [
    {
        text: "Фишинг (Phishing) дегеніміз не?",
        options: [
            "Жалған хат немесе сайт арқылы жеке деректерді ұрлау әрекеті",
            "Компьютердің жедел жадын тазалау бағдарламасы",
            "Деректерді қысу алгоритмі",
            "Wi-Fi сигналын күшейту әдісі"
        ],
        correct: 0,
        difficulty: 1,
        explanation: "Фишинг — пайдаланушыны алдап, құпиясөздері мен банк деректерін алуға бағытталған әлеуметтік инженерия түрі."
    },
    {
        text: "Қайсысы ең сенімді құпиясөз болып саналады?",
        options: [
            "12345678",
            "qwerty2026",
            "Sabyr@2026",
            "K9!vX#2mQ8$zL4&p"
        ],
        correct: 3,
        difficulty: 1,
        explanation: "Ұзын (12+ таңба), бас/кіші әріптер, сандар және арнайы таңбалар араласқан құпиясөздер ең қауіпсіз."
    },
    {
        text: "2FA (екі факторлы аутентификация) не үшін қолданылады?",
        options: [
            "Интернет жылдамдығын арттыру үшін",
            "Құпиясөзден бөлек қосымша растау қабатын қосу үшін",
            "Файлдарды автоматты жою үшін",
            "Браузер тарихын жасыру үшін"
        ],
        correct: 1,
        difficulty: 1,
        explanation: "2FA тіпті құпиясөз ұрланған жағдайда да аккаунтқа рұқсатсыз кіруді тоқтатады."
    },
    {
        text: "HTTPS протоколы HTTP-ден несімен ерекшеленеді?",
        options: [
            "Тек суреттерді жүктейді",
            "SSL/TLS арқылы деректерді шифрлайды",
            "Тегін интернет береді",
            "Браузерге кэш сақтамайды"
        ],
        correct: 1,
        difficulty: 2,
        explanation: "HTTPS клиент пен сервер арасындағы трафикті шифрлап, оны ұстап алудан (MITM) қорғайды."
    },
    {
        text: "SQL Injection шабуылынан қорғанудың ең тиімді жолы қайсы?",
        options: [
            "Дайындалған сұрауларды (Prepared Statements / Parameterized Queries) қолдану",
            "Сайттың түсін өзгерту",
            "HTML файлдарын архивтеу",
            "Қолданушыдан IP мекенжайын сұрамау"
        ],
        correct: 0,
        difficulty: 2,
        explanation: "Параметрленген сұраулар қолданушы енгізген мәліметті SQL командасы ретінде орындатпайды."
    },
    {
        text: "Git репозиторийінде бинарлық файлдарда (мысалы, threat-model.png) merge conflict шықса, оны қалай шешкен дұрыс?",
        options: [
            "Файлды Мәтіндік редакторда ашып <<<<<<< маркерлерін өшіру",
            "Қажетті нұсқаны --ours немесе --theirs арқылы таңдап, git add және git commit жасау",
            "Барлық тармақтарды бірден өшіру",
            "Компьютерді қайта қосу"
        ],
        correct: 1,
        difficulty: 3,
        explanation: "Бинарлық файлдарда жол бойынша біріктіру жүрмейді, сондықтан бір нұсқаны толық таңдау керек."
    },
    {
        text: "XSS (Cross-Site Scripting) шабуылының негізгі мақсаты не?",
        options: [
            "Сервердің қатты дискісін толтыру",
            "Құрбанның браузерінде зиянды JavaScript кодын орындату",
            "Маршрутизаторды өшіру",
            "Git commit хабарламасын өзгерту"
        ],
        correct: 1,
        difficulty: 3,
        explanation: "XSS арқылы шабуылдаушы cookie файлдарын ұрлай алады немесе пайдаланушы атынан әрекет жасай алады."
    }
];

let activeQuestions = [];
let currentIndex = 0;
let score = 0;
let maxScore = 0;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const difficultySelect = document.getElementById("difficulty-select");
const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionCounter = document.getElementById("question-counter");
const difficultyBadge = document.getElementById("difficulty-badge");
const scoreLive = document.getElementById("score-live");
const progressFill = document.getElementById("progress-fill");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const feedback = document.getElementById("feedback");

const finalScore = document.getElementById("final-score");
const maxScoreEl = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");

function getDifficultyLabel(level) {
    if (level === 1) return { text: "Оңай (10 ұпай)", cls: "easy" };
    if (level === 2) return { text: "Орташа (20 ұпай)", cls: "medium" };
    return { text: "Қиын (30 ұпай)", cls: "hard" };
}

startBtn.addEventListener("click", () => {
    const selected = difficultySelect.value;
    activeQuestions = selected === "all"
        ? [...questionsDB]
        : questionsDB.filter(q => String(q.difficulty) === selected);

    currentIndex = 0;
    score = 0;
    maxScore = activeQuestions.reduce((acc, q) => acc + q.difficulty * 10, 0);

    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    showQuestion();
});

function showQuestion() {
    const q = activeQuestions[currentIndex];
    const diff = getDifficultyLabel(q.difficulty);

    questionCounter.textContent = `Сұрақ ${currentIndex + 1} / ${activeQuestions.length}`;
    difficultyBadge.textContent = diff.text;
    difficultyBadge.className = `badge ${diff.cls}`;
    scoreLive.textContent = `Ұпай: ${score}`;
    progressFill.style.width = `${(currentIndex / activeQuestions.length) * 100}%`;

    questionText.textContent = q.text;
    optionsContainer.innerHTML = "";
    feedback.classList.add("hidden");
    nextBtn.classList.add("hidden");

    q.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.textContent = opt;
        btn.addEventListener("click", () => selectAnswer(idx, btn));
        optionsContainer.appendChild(btn);
    });
}

function selectAnswer(selectedIdx, selectedBtn) {
    const q = activeQuestions[currentIndex];
    const buttons = optionsContainer.querySelectorAll(".option-btn");
    buttons.forEach(b => b.disabled = true);

    if (selectedIdx === q.correct) {
        selectedBtn.classList.add("correct");
        score += q.difficulty * 10;
        feedback.textContent = "✅ Дұрыс! " + q.explanation;
        feedback.className = "feedback correct";
    } else {
        selectedBtn.classList.add("wrong");
        buttons[q.correct].classList.add("correct");
        feedback.textContent = "❌ Қате. " + q.explanation;
        feedback.className = "feedback wrong";
    }

    scoreLive.textContent = `Ұпай: ${score}`;
    feedback.classList.remove("hidden");
    nextBtn.classList.remove("hidden");
    nextBtn.textContent = currentIndex === activeQuestions.length - 1 ? "Нәтижені көру" : "Келесі сұрақ";
}

nextBtn.addEventListener("click", () => {
    currentIndex++;
    if (currentIndex < activeQuestions.length) {
        showQuestion();
    } else {
        showResults();
    }
});

function showResults() {
    progressFill.style.width = "100%";
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    finalScore.textContent = score;
    maxScoreEl.textContent = `/ ${maxScore} ұпай`;

    const pct = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
    if (pct >= 80) {
        resultMessage.textContent = `Тамаша нәтиже (${pct}%)! Сіз киберқауіпсіздік негіздерін өте жақсы меңгергенсіз.`;
    } else if (pct >= 50) {
        resultMessage.textContent = `Жақсы нәтиже (${pct}%). Тағы біраз дайындалсаңыз, жоғары балл аласыз!`;
    } else {
        resultMessage.textContent = `Нәтиже: ${pct}%. Қате жауаптардың түсіндірмесін қарап, қайта тапсырып көріңіз.`;
    }
}

restartBtn.addEventListener("click", () => {
    resultScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
});
