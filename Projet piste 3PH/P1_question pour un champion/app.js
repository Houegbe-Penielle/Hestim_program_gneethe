/* ==========================================
   NEXIQVERSE - APPLICATION JAVASCRIPT
   QUIZVERSE GAME ENGINE
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {

    console.log("NEXIQVERSE est lancé !");

    // ======================================
    // 1. RÉCUPÉRATION DES ÉLÉMENTS HTML
    // ======================================

    const playButton = document.getElementById("play-button");
    const exploreButton = document.getElementById("explore-button");

    const languageButton = document.getElementById("language-button");
    const languageSelect = document.getElementById("language-select");

    const profileButton = document.getElementById("profile-button");
    const competitionButton = document.getElementById("competition-button");
    const editProfileButton = document.getElementById("edit-profile");

    const quizverseButton = document.getElementById("quizverse-button");
    const duelsButton = document.getElementById("duels-button");
    const competitionsButton = document.getElementById("competitions-button");
    const tournamentsButton = document.getElementById("tournaments-button");

    const quizGame = document.getElementById("quizverse-game");

    const categoryScreen = document.getElementById("quiz-category-screen");
    const questionScreen = document.getElementById("quiz-question-screen");
    const resultScreen = document.getElementById("quiz-result-screen");

    const questionNumber = document.getElementById("question-number");
    const quizScore = document.getElementById("quiz-score");
    const quizTimer = document.getElementById("quiz-timer");
    const quizQuestion = document.getElementById("quiz-question");

    const quizAnswers = document.getElementById("quiz-answers");
    const quizFeedback = document.getElementById("quiz-feedback");

    const progressBar = document.getElementById("quiz-progress-bar");

    const finalScore = document.getElementById("final-score");

    const restartButton = document.getElementById("restart-quiz-button");
    const backButton = document.getElementById("back-to-games-button");


    // ======================================
    // 2. NAVIGATION
    // ======================================

    function goToSection(sectionId) {

        const section = document.getElementById(sectionId);

        if (section) {
            section.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    }

    if (playButton) {
        playButton.addEventListener("click", () => {
            goToSection("games");
        });
    }

    if (exploreButton) {
        exploreButton.addEventListener("click", () => {
            goToSection("games");
        });
    }

    if (profileButton) {
        profileButton.addEventListener("click", () => {
            goToSection("profile");
        });
    }

    if (competitionButton) {
        competitionButton.addEventListener("click", () => {
            goToSection("competitions");
        });
    }

    if (editProfileButton) {
        editProfileButton.addEventListener("click", () => {
            alert("La modification du profil sera bientôt disponible !");
        });
    }

    if (languageButton && languageSelect) {

        languageButton.addEventListener("click", () => {
            goToSection("settings");
            languageSelect.focus();
        });

        languageSelect.addEventListener("change", (event) => {

            const selectedLanguage = event.target.value;

            document.documentElement.lang = selectedLanguage;

            alert("Langue sélectionnée : " + selectedLanguage);

        });

    }


    // ======================================
    // 3. BASE DE DONNÉES DES QUESTIONS
    // ======================================

    const questionsDatabase = {

        culture: [

            {
                question: "Quelle est la capitale du Japon ?",
                answers: ["Pékin", "Tokyo", "Séoul", "Bangkok"],
                correct: 1
            },

            {
                question: "Combien de continents existe-t-il ?",
                answers: ["5", "6", "7", "8"],
                correct: 2
            },

            {
                question: "Quel est le plus grand océan du monde ?",
                answers: ["Atlantique", "Indien", "Arctique", "Pacifique"],
                correct: 3
            },

            {
                question: "Quelle planète est surnommée la planète rouge ?",
                answers: ["Mars", "Vénus", "Jupiter", "Mercure"],
                correct: 0
            },

            {
                question: "Quelle est la monnaie officielle du Maroc ?",
                answers: ["Dinar", "Dirham", "Franc", "Riyal"],
                correct: 1
            }

        ],

        science: [

            {
                question: "Quel est le symbole chimique de l'eau ?",
                answers: ["CO2", "O2", "H2O", "NaCl"],
                correct: 2
            },

            {
                question: "Combien de chromosomes possède normalement un humain ?",
                answers: ["23", "44", "46", "48"],
                correct: 2
            },

            {
                question: "Quelle est la vitesse approximative de la lumière ?",
                answers: ["300 000 km/s", "30 000 km/s", "3 000 km/s", "150 000 km/s"],
                correct: 0
            },

            {
                question: "Quel organe pompe le sang dans le corps ?",
                answers: ["Le foie", "Le cœur", "Le cerveau", "Le poumon"],
                correct: 1
            },

            {
                question: "Quelle force nous attire vers la Terre ?",
                answers: ["Le magnétisme", "La friction", "La gravité", "La pression"],
                correct: 2
            }

        ],

        history: [

            {
                question: "En quelle année a commencé la Seconde Guerre mondiale ?",
                answers: ["1914", "1939", "1945", "1950"],
                correct: 1
            },

            {
                question: "Qui était le premier président des États-Unis ?",
                answers: ["Abraham Lincoln", "John Adams", "George Washington", "Thomas Jefferson"],
                correct: 2
            },

            {
                question: "Quelle civilisation a construit les pyramides de Gizeh ?",
                answers: ["Les Romains", "Les Égyptiens anciens", "Les Grecs", "Les Perses"],
                correct: 1
            },

            {
                question: "En quelle année le mur de Berlin est-il tombé ?",
                answers: ["1985", "1987", "1989", "1991"],
                correct: 2
            },

            {
                question: "Qui était Nelson Mandela ?",
                answers: [
                    "Un scientifique",
                    "Un président sud-africain",
                    "Un explorateur",
                    "Un écrivain français"
                ],
                correct: 1
            }

        ],

        technology: [

            {
                question: "Que signifie HTML ?",
                answers: [
                    "HyperText Markup Language",
                    "HighText Machine Language",
                    "HyperTool Modern Language",
                    "HomeText Markup Language"
                ],
                correct: 0
            },

            {
                question: "Qui a créé le langage Python ?",
                answers: [
                    "Bill Gates",
                    "Guido van Rossum",
                    "Steve Jobs",
                    "Mark Zuckerberg"
                ],
                correct: 1
            },

            {
                question: "Que signifie CPU ?",
                answers: [
                    "Central Processing Unit",
                    "Computer Personal Unit",
                    "Central Program Utility",
                    "Control Processing User"
                ],
                correct: 0
            },

            {
                question: "Quel langage est principalement utilisé pour styliser une page web ?",
                answers: ["HTML", "Java", "CSS", "SQL"],
                correct: 2
            },

            {
                question: "Que signifie IA ?",
                answers: [
                    "Internet Automatique",
                    "Intelligence Artificielle",
                    "Interface Avancée",
                    "Information Automatisée"
                ],
                correct: 1
            }

        ]

    };


    // ======================================
    // 4. VARIABLES DU JEU
    // ======================================

    let currentQuestions = [];
    let currentQuestionIndex = 0;
    let score = 0;
    let timeLeft = 20;
    let timerInterval = null;
    let answerLocked = false;


    // ======================================
    // 5. OUVRIR QUIZVERSE
    // ======================================

    if (quizverseButton) {

        quizverseButton.addEventListener("click", () => {

            quizGame.hidden = false;

            categoryScreen.hidden = false;
            questionScreen.hidden = true;
            resultScreen.hidden = true;

            goToSection("quizverse-game");

        });

    }


    // ======================================
    // 6. CHOISIR UNE CATÉGORIE
    // ======================================

    const categoryButtons = document.querySelectorAll(".category-button");

    categoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            const category = button.dataset.category;

            startQuiz(category);

        });

    });


    // ======================================
    // 7. DÉMARRER UNE PARTIE
    // ======================================

    function startQuiz(category) {

        clearInterval(timerInterval);

        currentQuestions = [...(questionsDatabase[category] || [])];

        if (currentQuestions.length === 0) {
            alert("Cette catégorie ne contient pas encore de questions.");
            return;
        }

        currentQuestionIndex = 0;
        score = 0;

        categoryScreen.hidden = true;
        questionScreen.hidden = false;
        resultScreen.hidden = true;

        displayQuestion();

    }


    // ======================================
    // 8. AFFICHER UNE QUESTION
    // ======================================

    function displayQuestion() {

        clearInterval(timerInterval);

        answerLocked = false;

        const question = currentQuestions[currentQuestionIndex];

        questionNumber.textContent = currentQuestionIndex + 1;

        quizScore.textContent = score;

        quizQuestion.textContent = question.question;

        quizFeedback.textContent = "";

        progressBar.style.width =
            ((currentQuestionIndex + 1) / currentQuestions.length * 100) + "%";

        quizAnswers.innerHTML = "";

        question.answers.forEach((answer, index) => {

            const button = document.createElement("button");

            button.className = "answer-button";

            button.textContent = answer;

            button.dataset.answer = index;

            button.addEventListener("click", () => {
                checkAnswer(index, button);
            });

            quizAnswers.appendChild(button);

        });

        startTimer();

    }


    // ======================================
    // 9. CHRONOMÈTRE
    // ======================================

    function startTimer() {

        clearInterval(timerInterval);

        timeLeft = 20;

        quizTimer.textContent = timeLeft;

        timerInterval = setInterval(() => {

            timeLeft--;

            quizTimer.textContent = timeLeft;

            if (timeLeft <= 0) {

                clearInterval(timerInterval);

                if (!answerLocked) {

                    answerLocked = true;

                    quizFeedback.textContent = "Temps écoulé !";

                    showCorrectAnswer();

                    setTimeout(nextQuestion, 1500);

                }

            }

        }, 1000);

    }


    // ======================================
    // 10. VÉRIFIER LA RÉPONSE
    // ======================================

    function checkAnswer(selectedIndex, selectedButton) {

        if (answerLocked) return;

        answerLocked = true;

        clearInterval(timerInterval);

        const question = currentQuestions[currentQuestionIndex];

        const buttons = quizAnswers.querySelectorAll("button");

        buttons.forEach(button => {
            button.disabled = true;
        });

        if (selectedIndex === question.correct) {

            score += 10;

            quizScore.textContent = score;

            quizFeedback.textContent = "Bonne réponse ! +10 points";

            selectedButton.style.background = "#168f54";

        } else {

            quizFeedback.textContent = "Mauvaise réponse !";

            selectedButton.style.background = "#a52d45";

            showCorrectAnswer();

        }

        setTimeout(nextQuestion, 1500);

    }


    // ======================================
    // 11. AFFICHER LA BONNE RÉPONSE
    // ======================================

    function showCorrectAnswer() {

        const question = currentQuestions[currentQuestionIndex];

        const buttons = quizAnswers.querySelectorAll("button");

        buttons.forEach((button, index) => {

            button.disabled = true;

            if (index === question.correct) {
                button.style.background = "#168f54";
            }

        });

    }


    // ======================================
    // 12. QUESTION SUIVANTE
    // ======================================

    function nextQuestion() {

        clearInterval(timerInterval);

        currentQuestionIndex++;

        if (currentQuestionIndex < currentQuestions.length) {

            displayQuestion();

        } else {

            showResults();

        }

    }


    // ======================================
    // 13. RÉSULTATS
    // ======================================

    function showResults() {

        clearInterval(timerInterval);

        questionScreen.hidden = true;

        resultScreen.hidden = false;

        finalScore.textContent =
            score + " / " + (currentQuestions.length * 10);

    }


    // ======================================
    // 14. RECOMMENCER
    // ======================================

    if (restartButton) {

        restartButton.addEventListener("click", () => {

            categoryScreen.hidden = false;

            questionScreen.hidden = true;

            resultScreen.hidden = true;

            goToSection("quizverse-game");

        });

    }


    // ======================================
    // 15. RETOUR AUX MODES DE JEU
    // ======================================

    if (backButton) {

        backButton.addEventListener("click", () => {

            clearInterval(timerInterval);

            quizGame.hidden = true;

            goToSection("games");

        });

    }


    // ======================================
    // 16. AUTRES MODES DE JEU
    // ======================================

    if (duelsButton) {

        duelsButton.addEventListener("click", () => {

            alert("Le mode DUELS sera bientôt disponible !");

        });

    }

    if (competitionsButton) {

        competitionsButton.addEventListener("click", () => {

            goToSection("competitions");

        });

    }

    if (tournamentsButton) {

        tournamentsButton.addEventListener("click", () => {

            alert("Le mode TOURNOIS sera bientôt disponible !");

        });

    }


    // ======================================
    // 17. FIN DE L'INITIALISATION
    // ======================================

    console.log("Tous les événements NEXIQVERSE sont initialisés.");

});