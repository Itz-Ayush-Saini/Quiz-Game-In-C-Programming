// ---------- Settings (same as the C program) ----------
var QUESTIONS_PER_GAME = 5;

// ---------- Question bank: 25 questions, same as the C program ----------
var questions = [
  { question: "Which language is used in this project?",
    options: ["Java", "C", "Python", "HTML"], answer: "B" },
  { question: "Which function displays output in C?",
    options: ["printf()", "scanf()", "input()", "display()"], answer: "A" },
  { question: "Which header file declares printf() and scanf()?",
    options: ["math.h", "string.h", "stdio.h", "time.h"], answer: "C" },
  { question: "Which statement is used for decision-making?",
    options: ["if", "include", "define", "return only"], answer: "A" },
  { question: "Which loop repeats statements while a condition holds?",
    options: ["switch", "while", "break", "return"], answer: "B" },
  { question: "Which symbol ends most C statements?",
    options: [".", ":", ";", ","], answer: "C" },
  { question: "Which format specifier is commonly used to print an int?",
    options: ["%f", "%c", "%s", "%d"], answer: "D" },
  { question: "Which function reads formatted input in C?",
    options: ["printf()", "scanf()", "puts()", "getchar()"], answer: "B" },
  { question: "What is the index of the first element in a C array?",
    options: ["0", "1", "-1", "It has no index"], answer: "A" },
  { question: "Which keyword declares a read-only variable?",
    options: ["static", "volatile", "const", "extern"], answer: "C" },
  { question: "Which operator is used to get the address of a variable?",
    options: ["*", "&", "%", "#"], answer: "B" },
  { question: "Which operator accesses a value through a pointer?",
    options: ["&", "->", "*", "."], answer: "C" },
  { question: "Which data type stores a single character?",
    options: ["char", "string", "text", "character"], answer: "A" },
  { question: "Which keyword immediately exits a loop?",
    options: ["skip", "stop", "continue", "break"], answer: "D" },
  { question: "Which keyword skips to the next loop iteration?",
    options: ["break", "continue", "return", "exit"], answer: "B" },
  { question: "Which operator checks whether two values are equal?",
    options: ["=", "==", "!=", ">="], answer: "B" },
  { question: "Which function returns the length of a string?",
    options: ["sizeof()", "strcpy()", "strlen()", "strcmp()"], answer: "C" },
  { question: "Which header file contains string-handling functions?",
    options: ["stdio.h", "stdlib.h", "ctype.h", "string.h"], answer: "D" },
  { question: "What does the 'return 0;' statement commonly indicate in main()?",
    options: ["The program failed", "The program ended successfully",
              "Repeat the program", "Print zero"], answer: "B" },
  { question: "Which loop is guaranteed to execute its body at least once?",
    options: ["for", "while", "do-while", "None of these"], answer: "C" },
  { question: "Which operator gives the remainder after division?",
    options: ["/", "*", "%", "//"], answer: "C" },
  { question: "Which function can allocate memory dynamically?",
    options: ["malloc()", "printf()", "strlen()", "fopen()"], answer: "A" },
  { question: "Which keyword is used to define a structure?",
    options: ["union", "struct", "enum", "typedef"], answer: "B" },
  { question: "Which preprocessor directive includes a header file?",
    options: ["#define", "#include", "#ifdef", "#pragma"], answer: "B" },
  { question: "Which function opens a file in C?",
    options: ["openfile()", "read()", "fopen()", "file()"], answer: "C" }
];

// ---------- Variables that change while playing ----------
var order = [];          // shuffled question numbers
var current = 0;         // which of the 5 questions we are on
var score = 0;

// ---------- Get the HTML elements ----------
var startScreen    = document.getElementById("start-screen");
var questionScreen = document.getElementById("question-screen");
var resultScreen   = document.getElementById("result-screen");

var questionNumber = document.getElementById("question-number");
var questionText   = document.getElementById("question-text");
var optionsBox     = document.getElementById("options");
var feedback       = document.getElementById("feedback");
var nextBtn        = document.getElementById("next-btn");
var scoreText      = document.getElementById("score-text");
var messageText    = document.getElementById("message-text");

document.getElementById("start-btn").onclick = startQuiz;
document.getElementById("again-btn").onclick = startQuiz;
nextBtn.onclick = nextQuestion;

// ---------- Shuffle (Fisher-Yates, same idea as the C program) ----------
function shuffleOrder() {
  order = [];
  for (var i = 0; i < questions.length; i++) {
    order.push(i);
  }
  for (var i = questions.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = order[i];
    order[i] = order[j];
    order[j] = temp;
  }
}

// ---------- Start a new game ----------
function startQuiz() {
  shuffleOrder();
  current = 0;
  score = 0;

  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  questionScreen.classList.remove("hidden");

  showQuestion();
}

// ---------- Show one question ----------
function showQuestion() {
  var q = questions[order[current]];

  questionNumber.textContent = "Question " + (current + 1) + " of " + QUESTIONS_PER_GAME;
  questionText.textContent = q.question;
  feedback.textContent = "";
  feedback.className = "";
  nextBtn.classList.add("hidden");
  optionsBox.innerHTML = "";

  for (var i = 0; i < 4; i++) {
    var letter = String.fromCharCode(65 + i);      // 65 is 'A', so 0->A, 1->B ...
    var button = document.createElement("button");
    button.className = "option-btn";
    button.textContent = letter + ". " + q.options[i];
    button.setAttribute("data-letter", letter);
    button.onclick = checkAnswer;
    optionsBox.appendChild(button);
  }
}

// ---------- Check the chosen answer ----------
function checkAnswer(event) {
  var q = questions[order[current]];
  var chosen = event.target.getAttribute("data-letter");
  var buttons = optionsBox.getElementsByTagName("button");

  // stop the user from clicking again, and colour the correct answer green
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;
    if (buttons[i].getAttribute("data-letter") === q.answer) {
      buttons[i].classList.add("correct");
    }
  }

  if (chosen === q.answer) {
    score++;
    feedback.textContent = "Correct!";
    feedback.className = "green";
  } else {
    event.target.classList.add("wrong");
    var index = q.answer.charCodeAt(0) - 65;       // 'B' -> 1
    feedback.textContent = "Incorrect. Correct answer: " + q.answer + ". " + q.options[index];
    feedback.className = "red";
  }

  if (current === QUESTIONS_PER_GAME - 1) {
    nextBtn.textContent = "See Result";
  } else {
    nextBtn.textContent = "Next";
  }
  nextBtn.classList.remove("hidden");
}

// ---------- Go to the next question or the result ----------
function nextQuestion() {
  current++;
  if (current < QUESTIONS_PER_GAME) {
    showQuestion();
  } else {
    showResult();
  }
}

// ---------- Show the final result (same rules as the C program) ----------
function showResult() {
  questionScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  var colour;
  var message;

  if (score >= 4) {
    colour = "green";
    message = "Excellent work! You passed the quiz.";
  } else if (score === 3) {
    colour = "yellow";
    message = "Good effort! Keep practising.";
  } else if (score <= 1) {
    colour = "red";
    message = "FAIL! You need more practice.";
  } else {
    colour = "red";
    message = "Keep learning and try again.";
  }

  scoreText.textContent = "Your score: " + score + " out of " + QUESTIONS_PER_GAME;
  scoreText.className = colour;
  messageText.textContent = message;
  messageText.className = colour;
}
