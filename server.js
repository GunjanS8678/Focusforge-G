let time =1800; 
let timer;
let running = false;

function updateDisplay() {
  let minutes = Math.floor(time / 60);
  let seconds = time % 60;
  document.getElementById("timer").innerText =
    `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

function startTimer() {
  if (running) return;
  running = true;

  timer = setInterval(() => {
    time--;

    if (time <= 0) {
      clearInterval(timer);
      running = false;
      completeSession();
    }

    updateDisplay();
  }, 1000);
}

function pauseTimer() {
  clearInterval(timer);
  running = false;
}

function resetTimer() {
  clearInterval(timer);
  time = 1500;
  running = false;
  updateDisplay();
}

function completeSession() {
  alert("Session Complete!");

  let task = document.getElementById("taskInput").value || "Untitled Task";

  let history = JSON.parse(localStorage.getItem("history")) || [];
  history.push({ task, date: new Date().toLocaleString() });

  localStorage.setItem("history", JSON.stringify(history));

  updateHistory();
  updateScore();
  updateStreak();
}

function updateHistory() {
  let history = JSON.parse(localStorage.getItem("history")) || [];
  let list = document.getElementById("history");

  list.innerHTML = "";

  history.slice(-5).reverse().forEach(item => {
    let li = document.createElement("li");
    li.textContent = `${item.task} - ${item.date}`;
    list.appendChild(li);
  });
}

function updateScore() {
  let history = JSON.parse(localStorage.getItem("history")) || [];
  document.getElementById("score").innerText = history.length * 10;
}

function updateStreak() {
  let streak = localStorage.getItem("streak") || 0;
  streak++;
  localStorage.setItem("streak", streak);
  document.getElementById("streak").innerText = streak;
}


updateDisplay();
updateHistory();
updateScore();
updateStreak();