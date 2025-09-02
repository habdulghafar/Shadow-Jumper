let canvas = document.getElementById("gameCanvas");
let ctx = canvas.getContext("2d");

let player = { x: 50, y: 500, width: 40, height: 40, dy: 0, onGround: false };
let gravity = 0.5;
let score = 0;
let lives = 3;
let currentLevel = 0;

function startGame() {
  assets.bgMusic.loop = true;
  assets.bgMusic.play();
  requestAnimationFrame(update);
}

function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawPlatforms();
  drawPlayer();
  drawCoins();
  drawEnemies();
  applyPhysics();
  checkCollisions();
  updateHUD();
  requestAnimationFrame(update);
}

function drawPlayer() {
  ctx.fillStyle = "#00ffcc";
  ctx.fillRect(player.x, player.y, player.width, player.height);
}

function drawPlatforms() {
  ctx.fillStyle = "#444";
  levels[currentLevel].platforms.forEach(p => {
    ctx.fillRect(p.x, p.y, p.width, 10);
  });
}

function drawCoins() {
  ctx.fillStyle = "gold";
  levels[currentLevel].coins.forEach(c => {
    ctx.beginPath();
    ctx.arc(c.x, c.y, 10, 0, Math.PI * 2);
    ctx.fill();
  });
}

function drawEnemies() {
  ctx.fillStyle = "red";
  levels[currentLevel].enemies.forEach(e => {
    ctx.fillRect(e.x, e.y - 30, 30, 30);
    e.x += e.direction * 2;
    if (e.x < 0 || e.x > canvas.width - 30) e.direction *= -1;
  });
}

function applyPhysics() {
  player.dy += gravity;
  player.y += player.dy;

  levels[currentLevel].platforms.forEach(p => {
    if (
      player.x + player.width > p.x &&
      player.x < p.x + p.width &&
      player.y + player.height > p.y &&
      player.y + player.height < p.y + 10
    ) {
      player.y = p.y - player.height;
      player.dy = 0;
      player.onGround = true;
    }
  });
}

function checkCollisions() {
  levels[currentLevel].coins = levels[currentLevel].coins.filter(c => {
    let dx = player.x + player.width / 2 - c.x;
    let dy = player.y + player.height / 2 - c.y;
    if (Math.sqrt(dx * dx + dy * dy) < 20) {
      score += 10;
      return false;
    }
    return true;
  });

  levels[currentLevel].enemies.forEach(e => {
    if (
      player.x < e.x + 30 &&
      player.x + player.width > e.x &&
      player.y < e.y &&
      player.y + player.height > e.y - 30
    ) {
      lives--;
      player.x = 50;
      player.y = 500;
      player.dy = 0;
    }
  });
}

function updateHUD() {
  document.getElementById("score").textContent = "Score: " + score;
  document.getElementById("lives").textContent = "Lives: " + lives;
}

document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") player.x += 10;
  if (e.key === "ArrowLeft") player.x -= 10;
  if (e.key === " " && player.onGround) {
    player.dy = -10;
    player.onGround = false;
    assets.jumpSound.play();
  }
});