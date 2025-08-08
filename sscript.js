/* jshint esversion: 6 */
/* exported startQuiz */

'use strict';
const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language",
      "Hyperlinking Text Management Language"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "What is the correct syntax for referring to an external script called 'app.js'?",
    options: [
      "<script src='app.js'>",
      "<script href='app.js'>",
      "<script ref='app.js'>",
      "<script name='app.js'>"
    ],
    answer: "<script src='app.js'>"
  },
  {
    question: "What does CSS stand for?",
    options: [
      
      "Creative Style Sheets",
      "Computer Style Sheets",
      "Colorful Style Sheets",
      "Cascading Style Sheets"
    ],
    answer: "Cascading Style Sheets"
  },
  {
    question: "Which HTML tag is used to define an internal style sheet?",
    options: [
      
      "<css>",
      "<style>",
      "<script>",
      "<stylesheet>"
    ],
    answer: "<style>"
  },
  {
    question: "How do you write 'Hello World' in an alert box using JavaScript?",
    options: [
      "msg('Hello World');",
      "alert('Hello World');",
      "msgBox('Hello World');",
      "alertBox('Hello World');"
    ],
    answer: "alert('Hello World');"
  },
  {
    question: "Which HTML element is used to define the title of a document?",
    options: [
      
      "<meta>",
      "<title>",
      "<head>",
      "<header>"
    ],
    answer: "<title>"
  },
  {
    question: "Which CSS property is used to change the background color?",
    options: [
      "background-color",
      "bgcolor",
      "color",
      "background"
    ],
    answer: "background-color"
  },
  {
    question: "Inside which HTML element do we put the JavaScript code?",
    options: [
      
      "<javascript>",
      "<script>",
      "<js>",
      "<code>"
    ],
    answer: "<script>"
  },
  {
    question: "What is the correct HTML element for inserting a line break?",
    options: [
      "<br>",
      "<lb>",
      "<break>",
      "<line>"
    ],
    answer: "<br>"
  },
  {
    question: "Which tag is used to create a hyperlink in HTML?",
    options: [
      
      "<link>",
      "<a>",
      "<href>",
      "<hyper>"
    ],
    answer: "<a>"
  },
  {
    question: "Which CSS property controls the text size?",
    options: [
      
      "text-style",
      "font-size",
      "text-size",
      "font-style"
    ],
    answer: "font-size"
  },
  {
    question: "How can you make a numbered list in HTML?",
    options: [
      
      "<ul>",
      "<ol>",
      "<dl>",
      "<list>"
    ],
    answer: "<ol>"
  },
  {
    question: "Which symbol is used for single-line comments in JavaScript?",
    options: [
      
      "/*",
      "//",
      "<!--",
      "#"
    ],
    answer: "//"
  },
  {
    question: "Which JavaScript event occurs when the user clicks on an HTML element?",
    options: [
      
      "onmouseclick",
      "onclick",
      "onmouseover",
      "onchange"
    ],
    answer: "onclick"
  },
  {
    question: "What is the correct HTML for adding a background color?",
    options: [
      "<body style='background-color:yellow;'>",
      "<background>yellow</background>",
      "<body bg='yellow'>",
      "<bgcolor='yellow'>"
    ],
    answer: "<body style='background-color:yellow;'>"
  },
  {
    question: "Which property is used to change the font of an element in CSS?",
    options: [
      
      "font-style",
      "font-family",
      "text-font",
      "font-weight"
    ],
    answer: "font-family"
  },
  {
    question: "How do you add a comment in a CSS file?",
    options: [
      "/* this is a comment */",
      "// this is a comment",
      "<!-- this is a comment -->",
      "** this is a comment **"
    ],
    answer: "/* this is a comment */"
  },
  {
    question: "Which HTML attribute is used to define inline styles?",
    options: [
      "style",
      "class",
      "css",
      "font"
    ],
    answer: "style"
  },
  {
    question: "What is the default value of the position property in CSS?",
    options: [
      
      "relative",
      "static",
      "absolute",
      "fixed"
    ],
    answer: "static"
  },
  
  {
    question: "Which symbol is used for single-line comments in JavaScript?",
    options: [
      
      "/*",
      "//",
      "<!--",
      "#"
    ],
    answer: "//"
  }
];


let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 30;

function startQuiz() {
  document.getElementById('start-screen').classList.add('hidden');
  document.getElementById('quiz-box').classList.remove('hidden');
  currentQuestion = 0;
  score = 0;
  loadQuestion();
  startTimer();
}

function loadQuestion() {
  clearInterval(timer); // Clear old timer
  timeLeft = 30;
  startTimer();

  const q = questions[currentQuestion];
  document.getElementById('question').innerText = q.question;

  const optionsContainer = document.getElementById('options');
  optionsContainer.innerHTML = '';

  q.options.forEach(option => {
    const btn = document.createElement('button');
    btn.innerText = option;
    btn.classList.add('option-btn');
    btn.onclick = () => selectAnswer(btn, option);
    optionsContainer.appendChild(btn);
  });

  document.getElementById('next-btn').disabled = true;
}

function selectAnswer(selectedBtn, selectedAnswer) {
  const correctAnswer = questions[currentQuestion].answer;
  const allOptionButtons = document.querySelectorAll('.option-btn');

  allOptionButtons.forEach(btn => {
    btn.disabled = true;
    if (btn.innerText === correctAnswer) {
      btn.style.backgroundColor = "#28a745"; // Green
    } else if (btn.innerText === selectedAnswer) {
      btn.style.backgroundColor = "#dc3545"; // Red
    }
  });

  if (selectedAnswer === correctAnswer) {
    score++;
  }

  document.getElementById('next-btn').disabled = false;
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    endQuiz();
  }
}

function startTimer() {
  document.getElementById('time').innerText = timeLeft;
  timer = setInterval(() => {
    timeLeft--;
    document.getElementById('time').innerText = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}

function endQuiz() {
  clearInterval(timer);
  document.getElementById('quiz-box').classList.add('hidden');
  document.getElementById('result-box').classList.remove('hidden');
  document.getElementById('score').innerText = `${score} / ${questions.length}`;
}
