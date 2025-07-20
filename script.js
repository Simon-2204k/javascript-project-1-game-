const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Game configurations
const gridSize = 20;
let snake = [];
let food = { x: 0, y: 0 };
let dx = gridSize;
let dy = 0;
let score = 0;
let highScore = 0;
let gameInterval;
let timerInterval;
let secondsElapsed = 0;
let isGameOver = false;

// Initialize game
function initGame() {
  snake = [
    { x: gridSize * 5, y: gridSize * 10 },
    { x: gridSize * 4, y: gridSize * 10 },
    { x: gridSize * 3, y: gridSize * 10 },
  ];
  dx = gridSize;
  dy = 0;
  score = 0;
  secondsElapsed = 0;
  isGameOver = false;
  updateScore();
  updateTimeDisplay();
  spawnFood();

  clearInterval(gameInterval);
  clearInterval(timerInterval);

  gameInterval = setInterval(gameLoop, 100);
  timerInterval = setInterval(updateTimer, 1000);
}

// Main game loop
function gameLoop() {
  if (isGameOver) return;

  clearCanvas();
  drawGrid();
  moveSnake();
  checkCollision();
  drawFood();
  drawSnake();
}

function clearCanvas() {
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// Draw the faint background grid
function drawGrid() {
  ctx.strokeStyle = "#1a1a1a";
  ctx.lineWidth = 1;

  for (let x = 0; x <= canvas.width; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }

  for (let y = 0; y <= canvas.height; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }
}

function drawSnake() {
  ctx.fillStyle = "#999999";
  snake.forEach((part) => {
    ctx.fillRect(part.x + 1, part.y + 1, gridSize - 2, gridSize - 2);
  });
}

function moveSnake() {
  const head = { x: snake[0].x + dx, y: snake[0].y + dy };
  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score++;
    updateScore();
    spawnFood();
  } else {
    snake.pop();
  }
}

function drawFood() {
  ctx.fillStyle = "#cc5555";
  ctx.fillRect(food.x + 1, food.y + 1, gridSize - 2, gridSize - 2);
}

function spawnFood() {
  food.x = Math.floor(Math.random() * (canvas.width / gridSize)) * gridSize;
  food.y = Math.floor(Math.random() * (canvas.height / gridSize)) * gridSize;

  snake.forEach((part) => {
    if (part.x === food.x && part.y === food.y) spawnFood();
  });
}

function checkCollision() {
  const head = snake[0];

  if (
    head.x < 0 ||
    head.x >= canvas.width ||
    head.y < 0 ||
    head.y >= canvas.height
  ) {
    handleGameOver();
  }

  for (let i = 1; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
      handleGameOver();
    }
  }
}

function handleGameOver() {
  isGameOver = true;
  clearInterval(gameInterval);
  clearInterval(timerInterval);
  if (score > highScore) {
    highScore = score;
    document.getElementById("highScore").innerText = highScore;
  }
  setTimeout(() => {
    alert("Game Over! Press OK to restart.");
    initGame();
  }, 100);
}

function updateTimer() {
  if (!isGameOver) {
    secondsElapsed++;
    updateTimeDisplay();
  }
}

function updateTimeDisplay() {
  const minutes = Math.floor(secondsElapsed / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (secondsElapsed % 60).toString().padStart(2, "0");
  document.getElementById("time").innerText = `${minutes}-${seconds}`;
}

function updateScore() {
  document.getElementById("score").innerText = score;
}

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" && dy === 0) {
    dx = 0;
    dy = -gridSize;
  } else if (e.key === "ArrowDown" && dy === 0) {
    dx = 0;
    dy = gridSize;
  } else if (e.key === "ArrowLeft" && dx === 0) {
    dx = -gridSize;
    dy = 0;
  } else if (e.key === "ArrowRight" && dx === 0) {
    dx = gridSize;
    dy = 0;
  }
});

initGame();
