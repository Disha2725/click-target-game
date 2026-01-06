const startBtn = document.getElementById('start-btn');
const scoreEl = document.getElementById('score');
const timeEl = document.getElementById('time');
const gameArea = document.getElementById('game-area');
const target = document.getElementById('target');
const messageEl = document.getElementById('message');

let score = 0;
let timeLeft = 30;
let timerInterval = null;
let gameActive = false;

function startGame() {
  score = 0;
  timeLeft = 30;
  gameActive = true;
  scoreEl.textContent = score;
  timeEl.textContent = timeLeft;
  messageEl.textContent = '';
  startBtn.disabled = true;
  target.style.display = 'block';
  moveTarget();

  timerInterval = setInterval(() => {
    timeLeft--;
    timeEl.textContent = timeLeft;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function endGame() {
  gameActive = false;
  clearInterval(timerInterval);
  target.style.display = 'none';
  startBtn.disabled = false;
  messageEl.textContent = `Time's up! Final score: ${score}`;
}

function moveTarget() {
  const areaRect = gameArea.getBoundingClientRect();
  const size = 40; // target size (matches CSS)

  const maxX = areaRect.width - size;
  const maxY = areaRect.height - size;

  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  target.style.left = `${randomX}px`;
  target.style.top = `${randomY}px`;
}

// When the target is clicked, increase score and move it
target.addEventListener('click', () => {
  if (!gameActive) return;
  score++;
  scoreEl.textContent = score;
  moveTarget();
});

startBtn.addEventListener('click', startGame);
