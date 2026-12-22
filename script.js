
const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlink Text Management Language",
            "Home Tool Markup Language"
        ],
        correct: 0
    },
    {
        question: "What does CSS stand for?",
        answers: [
            "Computer Style Sheets",
            "Cascading Style Sheets",
            "Creative Style System",
            "Colorful Style Sheets"
        ],
        correct: 1
    },
    {
        question: "Which language is used to make web pages interactive?",
        answers: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],
        correct: 2
    }
];

// 2. Récupération des éléments HTML
let questionElement = document.getElementById("question");
let answersElement = document.getElementById("answers");
let selectedElement = document.getElementById("selected");
let scoreElement = document.getElementById("score");
let nextButton = document.getElementById("next");

// 3. Variables
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let answered = false;

// 4. Afficher une question
function showQuestion() {

    let q = questions[currentQuestion];

    questionElement.textContent = q.question;

    answersElement.innerHTML = "";

    selectedElement.textContent = "";
    selectedAnswer = null;
    answered = false;

    // Créer les boutons des réponses
    q.answers.forEach((answer, index) => {

        let button = document.createElement("button");

        button.textContent = answer;
        button.className = "answer";

        // Sélectionner une réponse
        button.addEventListener("click", function() {

            if (answered) return;

            selectedAnswer = index;

            selectedElement.textContent =
                "Your answer: " + answer;

            // Afficher la réponse sélectionnée
            let buttons = document.querySelectorAll(".answer");

            buttons.forEach(btn => {
                btn.style.backgroundColor = "";
            });

            button.style.backgroundColor = "lightblue";
        });

        answersElement.appendChild(button);
    });
}

// 5. Passer à la question suivante
nextButton.addEventListener("click", function() {

    // Vérifier si une réponse est sélectionnée
    if (selectedAnswer === null) {
        alert("Please select an answer!");
        return;
    }

    // Vérifier si la réponse est correcte
    if (selectedAnswer === questions[currentQuestion].correct) {
        score++;
    }

    // Mettre à jour le score
    scoreElement.textContent = "Score: " + score;

    answered = true;

    // Question suivante
    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        // Fin du quiz
        questionElement.textContent = "Quiz Finished!";

        answersElement.innerHTML = "";

        selectedElement.textContent = "";

        nextButton.style.display = "none";

        scoreElement.textContent =
            "Final Score: " + score + " / " + questions.length;
    }

});

// 6. Afficher la première question
showQuestion();
