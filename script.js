const grid = document.getElementById("grid");
const fireScoreEl = document.getElementById("fireScore");
const waterScoreEl = document.getElementById("waterScore");
const quenchSound = document.getElementById("quenchSound");

let board = Array(9).fill(null);
let currentPlayer = "🔥";
let fireScore = 0;
let waterScore = 0;
let aiEnabled = false;

function renderBoard() {
  grid.innerHTML = "";
  board.forEach((cell, i) => {
    const div = document.createElement("div");
    div.className = "cell";
    div.textContent = cell || "";
    div.onclick = () => handleMove(i);
    grid.appendChild(div);
  });
}

function handleMove(index) {
  if (board[index]) return;

  board[index] = currentPlayer;
  checkQuenching();
  checkWin();
  currentPlayer = currentPlayer === "🔥" ? "💧" : "🔥";
  renderBoard();

  if (aiEnabled && currentPlayer === "💧") {
    setTimeout(() => aiMove(), 500);
  }
}

function checkQuenching() {
  const directions = [
    [-3, -1, 1], // left
    [-3, 3, 1],  // up/down
    [-1, 1, 3],  // right
  ];

  board.forEach((cell, i) => {
    if (!cell) return;
    directions.forEach(dir => {
      const [a, b, c] = dir.map(d => i + d);
      if (
        [a, b, c].every(j => board[j] === opposite(cell)) &&
        isValidQuench(i, [a, b, c])
      ) {
        board[i] = null;
        quenchSound.play();
        if (cell === "🔥") waterScore++;
        else fireScore++;
        updateScores();
      }
    });
  });
}

function isValidQuench(center, others) {
  return others.every(j => j >= 0 && j < 9);
}

function opposite(player) {
  return player === "🔥" ? "💧" : "🔥";
}

function updateScores() {
  fireScoreEl.textContent = fireScore;
  waterScoreEl.textContent = waterScore;
}

function checkWin() {
  if (fireScore >= 3) alert("🔥 Fire wins!");
  if (waterScore >= 3) alert("💧 Water wins!");
}

function resetGame() {
  board = Array(9).fill(null);
  fireScore = 0;
  waterScore = 0;
  currentPlayer = "🔥";
  updateScores();
  renderBoard();
}

function toggleAI() {
  aiEnabled = !aiEnabled;
  alert("AI is now " + (aiEnabled ? "ON" : "OFF"));
}

function aiMove() {
  const empty = board.map((v, i) => (v ? null : i)).filter(v => v !== null);
  const move = empty[Math.floor(Math.random() * empty.length)];
  handleMove(move);
}

renderBoard();
