const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scale = 20;
const rows = canvas.height / scale;
const columns = canvas.width / scale;

// Cobrinha
let snake = [{x: 5 * scale, y: 5 * scale}];
let direction = "RIGHT";

// Posição da comida
let food = generateFood();
let score = 0;

// Função de jogo
function gameLoop() {
  updateSnakePosition();
  if (checkGameOver()) return;
  if (eatFood()) {
    score += 10;
    food = generateFood();
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawFood();
  drawSnake();
  drawScore();

  setTimeout(gameLoop, 100);
}

// Desenha a cobrinha
function drawSnake() {
  snake.forEach((segment, index) => {
    ctx.fillStyle = index === 0 ? "pink" : "lightpink"; // Cobrinha rosa
    ctx.fillRect(segment.x, segment.y, scale, scale);
  });
}

// Desenha a comida
function drawFood() {
  ctx.fillStyle = "green";
  ctx.fillRect(food.x, food.y, scale, scale);
}

// Exibe a pontuação
function drawScore() {
  document.getElementById("score").innerText = `Pontuação: ${score}`;
}

// Atualiza a posição da cobrinha
function updateSnakePosition() {
  const head = { ...snake[0] };

  if (direction === "LEFT") head.x -= scale;
  if (direction === "RIGHT") head.x += scale;
  if (direction === "UP") head.y -= scale;
  if (direction === "DOWN") head.y += scale;

  snake.unshift(head);
  snake.pop();
}

// Verifica se o jogo acabou
function checkGameOver() {
  const head = snake[0];
  if (head.x < 0 || head.x >= canvas.width || head.y < 0 || head.y >= canvas.height) {
    alert("Game Over! Você bateu nas paredes.");
    return true;
  }
  
  // Verifica se a cobrinha colidiu com ela mesma
  for (let i = 1; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
      alert("Game Over! Você bateu em si mesmo.");
      return true;
    }
  }

  return false;
}

// Verifica se a cobrinha comeu a comida
function eatFood() {
  const head = snake[0];
  if (head.x === food.x && head.y === food.y) {
    snake.push({}); // Cresce a cobrinha
    return true;
  }
  return false;
}

// Gera uma nova comida
function generateFood() {
  const x = Math.floor(Math.random() * columns) * scale;
  const y = Math.floor(Math.random() * rows) * scale;
  return { x, y };
}

// Reseta o jogo
function resetGame() {
  snake = [{x: 5 * scale, y: 5 * scale}];
  direction = "RIGHT";
  score = 0;
  food = generateFood();
  document.getElementById("score").innerText = `Pontuação: ${score}`;
  gameLoop(); // Reinicia o jogo
}

// Controle de movimento da cobrinha
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  if (event.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
  if (event.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  if (event.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
});

// Botão de reset
document.getElementById("resetBtn").addEventListener("click", resetGame);

// Iniciar o jogo
gameLoop();
