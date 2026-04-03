const scenes = {
  scene1: document.getElementById("scene1"),
  scene2: document.getElementById("scene2"),
  scene3: document.getElementById("scene3"),
  scene4: document.getElementById("scene4")
};

function showScene(id) {
  Object.values(scenes).forEach(scene => {
    scene.classList.remove("active");
  });

  scenes[id].classList.add("active");
}

const typingText = document.getElementById("typingText");
const message = "Ты самая красивая девушка, которую я когда-либо видел";
let index = 0;

const words = [
  "Даша",
  "Ты самая",
  "Красивая",
  "Девушка",
  "Которую",
  "Я когда либо видел"
];

const wordEl = document.getElementById("word");
let wordIndex = 0;

function showWords() {
  if (wordIndex >= words.length) {
    setTimeout(() => {
      showScene("scene2");

      setTimeout(() => {
        showScene("scene3");
      }, 2500);

    }, 1000);
    return;
  }

  wordEl.classList.remove("show");

  setTimeout(() => {
    wordEl.textContent = words[wordIndex];
    wordEl.classList.add("show");
    wordIndex++;

    setTimeout(showWords, 1300);
  }, 400);
}

showWords();

const card = document.getElementById("card");

card.addEventListener("click", () => {
  card.classList.toggle("open");
});

/* Фон */
const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");

let particles = [];
let fallingLines = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticles() {
  particles = [];
  for (let i = 0; i < 90; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.2 + 0.6,
      speed: Math.random() * 0.8 + 0.2,
      alpha: Math.random() * 0.7 + 0.2
    });
  }
}

function createFallingLines() {
  fallingLines = [];
  const count = Math.floor(canvas.width / 18);

  for (let i = 0; i < count; i++) {
    fallingLines.push({
      x: i * 18 + Math.random() * 8,
      y: Math.random() * canvas.height - canvas.height,
      len: Math.random() * 160 + 60,
      speed: Math.random() * 3 + 2,
      alpha: Math.random() * 0.45 + 0.1
    });
  }
}

function drawBackgroundGradient() {
  const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
  g.addColorStop(0, "#140814");
  g.addColorStop(0.5, "#09070d");
  g.addColorStop(1, "#030305");

  ctx.fillStyle = g;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawLines() {
  for (const line of fallingLines) {
    const grad = ctx.createLinearGradient(line.x, line.y, line.x, line.y + line.len);
    grad.addColorStop(0, `rgba(255, 80, 170, 0)`);
    grad.addColorStop(0.25, `rgba(255, 80, 170, ${line.alpha})`);
    grad.addColorStop(1, `rgba(255, 80, 170, 0)`);

    ctx.strokeStyle = grad;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(line.x, line.y);
    ctx.lineTo(line.x, line.y + line.len);
    ctx.stroke();

    line.y += line.speed;

    if (line.y > canvas.height + 40) {
      line.y = -line.len - Math.random() * 200;
    }
  }
}

function drawParticles() {
  for (const p of particles) {
    ctx.beginPath();
    ctx.fillStyle = `rgba(255, 245, 230, ${p.alpha})`;
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();

    p.y += p.speed;

    if (p.y > canvas.height + 10) {
      p.y = -10;
      p.x = Math.random() * canvas.width;
    }
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawBackgroundGradient();
  drawLines();
  drawParticles();
  requestAnimationFrame(animate);
}

window.addEventListener("resize", () => {
  resizeCanvas();
  createParticles();
  createFallingLines();
});

resizeCanvas();
createParticles();
createFallingLines();
animate();

const restartBtn = document.getElementById("restartBtn");

restartBtn.addEventListener("click", () => {
  // вернуть на первую сцену
  showScene("scene1");

  // сброс слов
  wordIndex = 0;
  wordEl.textContent = "";
  wordEl.classList.remove("show");

  // закрыть открытку обратно
  card.classList.remove("open");

  // снова запустить анимацию слов
  setTimeout(showWords, 300);
});