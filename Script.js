let questions = [
  {
    q: "5 + 3 = ?",
    options: ["6", "8", "9"],
    correct: 1
  }
];

let i = 0;
let score = 0;

function loadQuestion() {
  document.getElementById("question").innerText = questions[i].q;
  document.getElementById("o0").innerText = questions[i].options[0];
  document.getElementById("o1").innerText = questions[i].options[1];
  document.getElementById("o2").innerText = questions[i].options[2];
}

loadQuestion();

function next() {
  let selected = document.querySelector('input[name="ans"]:checked');

  if (selected && parseInt(selected.value) === questions[i].correct) {
    score++;
  }

  localStorage.setItem("score", score);
  window.location.href = "result.html";
}
