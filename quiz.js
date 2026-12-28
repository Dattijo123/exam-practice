let current = 0;
let score = 0;

const questionText = document.getElementById("question");
const optionsBox = document.getElementById("options");
const nextButton = document.getElementById("next");

function showQuestion() {
  const q = questions[current];
  questionText.textContent = q.question;
  optionsBox.innerHTML = "";
  nextButton.disabled = true;

  q.options.forEach(function (option, index) {
    const button = document.createElement("button");
    button.textContent = option;
    button.className = "option";
    button.onclick = function () { checkAnswer(index); };
    optionsBox.appendChild(button);
  });
}

function checkAnswer(index) {
  const correct = questions[current].answer;
  const buttons = optionsBox.querySelectorAll("button");
  buttons.forEach(function (b) { b.disabled = true; });
  buttons[correct].classList.add("correct");

  if (index === correct) {
    score++;
  } else {
    buttons[index].classList.add("wrong");
  }
  nextButton.disabled = false;
}

nextButton.onclick = function () {
  if (current === questions.length) {
    location.reload();
    return;
  }
  current++;
  if (current < questions.length) {
    showQuestion();
  } else {
    questionText.textContent = "You scored " + score + " out of " + questions.length;
    optionsBox.innerHTML = "";
    nextButton.textContent = "Try again";
  }
};

showQuestion();