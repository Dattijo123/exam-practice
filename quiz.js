let current = 0;
let score = 0;
let toRevise = [];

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
  const q = questions[current];
  const buttons = optionsBox.querySelectorAll("button");
  buttons.forEach(function (b) { b.disabled = true; });
  buttons[q.answer].classList.add("correct");

  if (index === q.answer) {
    score++;
  } else {
    buttons[index].classList.add("wrong");
    if (q.tip) { toRevise.push(q.tip); }
  }
  nextButton.disabled = false;
}

function showResult() {
  questionText.textContent = "You scored " + score + " out of " + questions.length;
  optionsBox.innerHTML = "";

  if (score === questions.length) {
    optionsBox.textContent = "Well done! Try the next topic.";
  } else {
    const heading = document.createElement("h2");
    heading.textContent = "What to revise";
    const list = document.createElement("ul");
    toRevise.forEach(function (tip) {
      const item = document.createElement("li");
      item.textContent = tip;
      list.appendChild(item);
    });
    optionsBox.append(heading, list);
  }
  nextButton.textContent = "Try again";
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
    showResult();
  }
};

showQuestion();