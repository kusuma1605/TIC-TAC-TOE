const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');
const twoPlayerBtn = document.getElementById('twoPlayerBtn');
const vsComputerBtn = document.getElementById('vsComputerBtn');
const resetBtn = document.getElementById('resetBtn');

let board = Array(9).fill(null);
let currentPlayer = "X";
let gameMode = null;
let gameActive = true;

// Start Game
twoPlayerBtn.addEventListener("click", () => startGame("player"));
vsComputerBtn.addEventListener("click", () => startGame("computer"));
resetBtn.addEventListener("click", resetGame);

function startGame(mode) {
  gameMode = mode;
  resetGame();
  statusElement.textContent =
    mode === "player" ? "Player X's turn" : "You are X. Computer is O.";
}

function createBoard() {
  boardElement.innerHTML = "";
  board.forEach((_, i) => {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.addEventListener("click", () => makeMove(i));
    cell.textContent = board[i];
    boardElement.appendChild(cell);
  });
}

function makeMove(index) {
  if (!gameActive || board[index]) return;
  board[index] = currentPlayer;
  createBoard();
  if (checkWinner()) {
    statusElement.textContent = `${currentPlayer} Wins!`;
    gameActive = false;
    return;
  }
  if (board.every((cell) => cell)) {
    statusElement.textContent = "It's a Draw!";
    gameActive = false;
    return;
  }
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusElement.textContent = `Player ${currentPlayer}'s turn`;

  if (gameMode === "computer" && currentPlayer === "O") {
    setTimeout(computerMove, 500);
  }
}

function computerMove() {
  let available = board
    .map((val, idx) => (val ? null : idx))
    .filter((v) => v !== null);
  let move = available[Math.floor(Math.random() * available.length)];
  makeMove(move);
}

function checkWinner() {
  const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], // rows
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], // cols
    [0, 4, 8],
    [2, 4, 6], // diagonals
  ];
  return winningCombos.some((combo) => {
    const [a, b, c] = combo;
    return board[a] && board[a] === board[b] && board[a] === board[c];
  });
}

function resetGame() {
  board = Array(9).fill(null);
  currentPlayer = "X";
  gameActive = true;
  createBoard();
  statusElement.textContent = gameMode
    ? gameMode === "player"
      ? "Player X's turn"
      : "You are X. Computer is O."
    : "Choose a mode to start";
}

// First load
createBoard();
