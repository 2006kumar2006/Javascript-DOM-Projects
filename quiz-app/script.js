const space = document.getElementById("space");
const score = document.getElementById("score");
const button = document.getElementById("btn");
const result = document.getElementById("result");

const questions = [
  {
    question: "what is the capital of France?",
    options: ["Paris", "London", "Rome", "Madrid"],
    answer: "Paris",
  },
  {
    question: "what is the capital of USA?",
    options: ["Toronto", "Washington DC", "Mexico City", "Chicago"],
    answer: "Washington DC",
  },
  {
    question: "what is the capital of Canada?",
    options: ["Ottawa", "Vancouver", "Montreal", "Toronto"],
    answer: "Ottawa",
  },
];

let count = 0;
let points = 0;
let buttons = [];

function showQuestion() {
  space.innerHTML = "";
  buttons = [];

  space.textContent = questions[count].question;

  for (const option of questions[count].options) {
    const btn = document.createElement("button");
    btn.textContent = option;
    space.appendChild(btn);
    buttons.push(btn);

    btn.addEventListener("click", function () {
      for (const b of buttons) {
        b.disabled = true;
      }

      if (option === questions[count].answer) {
        points++;
        score.textContent = "Score : " + points;
      }
    });
  }
}

showQuestion();

button.addEventListener("click", function () {
  count++;
  if (count < questions.length) {
    showQuestion();
  } else {
    space.textContent = "Final Score : " + points;
  }
});
