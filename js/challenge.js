let currentQuestion = 0;
let score = 0;
const questions = [
    {
        question: "What is the primary benefit of using the Consoft ERP?",
        options: ["It eliminates data silos", "It increases complexity", "It requires more staff", "It costs less"],
        correct: 0
    },
    {
        question: "How often should you backup your ERP data?",
        options: ["Never", "Daily", "Monthly", "Yearly"],
        correct: 1
    },
    {
        question: "What does 'Single Source of Truth' mean?",
        options: ["One person handles all data", "All data is centralized in one place", "Only one backup exists", "Manual processes are preferred"],
        correct: 1
    },
    {
        question: "Which module is used for managing inventory?",
        options: ["Finance", "Warehouse", "HR", "Sales"],
        correct: 1
    },
    {
        question: "What is the benefit of role-based training?",
        options: ["Everyone learns the same", "Users learn only what they need", "It takes longer", "It costs more"],
        correct: 1
    },
    {
        question: "How can you reduce ERP adoption resistance?",
        options: ["Ignore user feedback", "Provide proper training", "Use only spreadsheets", "Reduce system features"],
        correct: 1
    },
    {
        question: "What does ADKAR stand for?",
        options: ["Awareness, Desire, Knowledge, Ability, Reinforcement", "Advanced Digital Knowledge And Reporting", "All Departments Keep And Record", "Automated Data Knowledge Archive"],
        correct: 0
    },
    {
        question: "What is a Super-User in ERP implementation?",
        options: ["System administrator", "Trained peer support lead", "Executive manager", "IT director"],
        correct: 1
    },
    {
        question: "What does 'shadow IT' refer to?",
        options: ["Official ERP use", "Unauthorized spreadsheets and manual systems", "IT department backup", "Night shift operations"],
        correct: 1
    },
    {
        question: "What KPI measures ERP adoption success?",
        options: ["Cost reduction only", "Login frequency and module engagement", "Number of employees", "System downtime"],
        correct: 1
    }
];

function startChallenge() {
    document.getElementById('challengeStart').style.display = 'none';
    document.getElementById('challengeQuiz').style.display = 'block';
    currentQuestion = 0;
    score = 0;
    loadQuestion();
}

function loadQuestion() {
    const q = questions[currentQuestion];
    document.getElementById('questionNum').textContent = currentQuestion + 1;
    document.getElementById('questionText').textContent = q.question;
    
    const container = document.getElementById('optionsContainer');
    container.innerHTML = q.options.map((opt, idx) => `
        <label class="option">
            <input type="radio" name="answer" value="${idx}" onchange="selectAnswer(${idx})">
            ${opt}
        </label>
    `).join('');

    document.getElementById('quizProgress').style.width = ((currentQuestion + 1) / 10) * 100 + '%';
    document.getElementById('prevBtn').style.display = currentQuestion > 0 ? 'block' : 'none';
}

function selectAnswer(idx) {
    document.querySelectorAll('.option').forEach((opt, i) => {
        opt.classList.toggle('selected', i === idx);
    });
}

function nextQuestion() {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (!selected) {
        alert('Please select an answer');
        return;
    }

    if (parseInt(selected.value) === questions[currentQuestion].correct) {
        score += 10;
    }

    currentQuestion++;
    if (currentQuestion >= 10) {
        showResults();
    } else {
        loadQuestion();
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

function showResults() {
    document.getElementById('challengeQuiz').style.display = 'none';
    document.getElementById('challengeResults').style.display = 'block';
    
    const correct = score / 10;
    document.getElementById('finalScore').textContent = score;
    document.getElementById('correctCount').textContent = correct;
    document.getElementById('accuracy').textContent = (correct * 10);
    
    let feedback = '';
    if (score >= 90) feedback = '🌟 Excellent! You are an ERP master!';
    else if (score >= 80) feedback = '👍 Great job! You have strong ERP knowledge!';
    else if (score >= 70) feedback = '📈 Good! Keep practicing to improve!';
    else feedback = '💪 Keep learning! Review the training modules!';
    
    document.getElementById('resultFeedback').textContent = feedback;
    loadLeaderboard();
}

function loadLeaderboard() {
    const tbody = document.getElementById('leaderboardTable');
    const leaderboard = [
        { rank: 1, user: 'You', score: score },
        { rank: 2, user: 'Jane Smith', score: 95 },
        { rank: 3, user: 'Mike Johnson', score: 88 },
        { rank: 4, user: 'Sarah Williams', score: 85 }
    ];
    
    tbody.innerHTML = leaderboard.map(l => `
        <tr>
            <td>${l.rank}</td>
            <td>${l.user}</td>
            <td>${l.score}/100</td>
        </tr>
    `).join('');
}

function retakeChallenge() {
    document.getElementById('challengeResults').style.display = 'none';
    document.getElementById('challengeStart').style.display = 'block';
}

function goToTraining() {
    window.location.href = 'training.html';
}