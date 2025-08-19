const quizQuestions = [
  {
    question: "What is the capital of France?",
    options: ["Paris", "London", "Berlin", "Madrid"],
    answer: "Paris",
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript",
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Cascading Style Sheets",
      "Computer Style Sheets",
      "Creative Style System",
      "Colorful Style Sheets",
    ],
    answer: "Cascading Style Sheets",
  },
  {
    question:"which number is even?",
    options: [1,2,3,11],
    answer: 2,
  },
];

//Variables to Track Progress
let currentQuestionIndex = 0;  //which question we are on
let score = 0; // how many questions the user got right


//Connecting to HTML Elements
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const scoreElement = document.getElementById("score");
const scoreValue = document.getElementById("score-value");
const restartBtn = document.getElementById("restart-btn");

// Showing a question
function showQuestion() {
  // Clear previous options
  optionsElement.innerHTML = "";

  // Show current question
  let currentQuestion = quizQuestions[currentQuestionIndex];
  questionElement.textContent = currentQuestion.question;

  // Display options as buttons
  currentQuestion.options.forEach((option) => {
    const button = document.createElement("button");
    button.textContent = option;
    button.className = "option-btn";
    button.onclick = () => selectOption(option);
    optionsElement.appendChild(button);
  });
}

// When user selects an option
function selectOption(selectedOption) {
  let currentQuestion = quizQuestions[currentQuestionIndex];
  
  // Check if answer is correct
  if (selectedOption === currentQuestion.answer) {
    score++;
    alert("Correct!");
  } else {
    alert(`Wrong! The correct answer was: ${currentQuestion.answer}`);
  }

  currentQuestionIndex++;

  // Check if quiz is finished
  if (currentQuestionIndex < quizQuestions.length) {
    showQuestion();
  } else {
    showResults();
  }
}

//Showing Final Results
function showResults() {
  questionElement.classList.add("hidden");
  optionsElement.classList.add("hidden");
  scoreElement.classList.remove("hidden");
  scoreValue.textContent = `${score} / ${quizQuestions.length}`;
  restartBtn.classList.remove("hidden");
}

// Restarting the quiz
function restartQuiz() {
  score = 0;
  currentQuestionIndex = 0;
  scoreElement.classList.add("hidden");
  restartBtn.classList.add("hidden");
  questionElement.classList.remove("hidden");
  optionsElement.classList.remove("hidden");
  showQuestion();
}

restartBtn.addEventListener("click", restartQuiz);

// Initialize the quiz
showQuestion();
