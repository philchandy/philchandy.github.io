// Great job! your particle animation code is functional, clear, and works correctly.
const canvas = document.getElementById("particle-background");
const ctx = canvas.getContext("2d");
let particleArray = [];

// ensure canvas has correct pixel size
function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// Create particle
function Particle(x, y, directionX, directionY, size, color) {
  this.x = x;
  this.y = y;
  this.directionX = directionX;
  this.directionY = directionY;
  this.size = size;
  this.color = color;
}

// draw method (use outer ctx)
Particle.prototype.draw = function () {
  ctx.beginPath();
  ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
  ctx.fillStyle = this.color;
  ctx.fill();
};

// simple update to move the particle
Particle.prototype.update = function () {
  //check bounds and change direction if hitting edge
  const maxW = window.innerWidth;
  const maxH = window.innerHeight;
  if (this.x + this.size > maxW || this.x - this.size < 0) {
    this.directionX = -this.directionX;
  }
  if (this.y + this.size > maxH || this.y - this.size < 0) {
    this.directionY = -this.directionY;
  }
  this.x += this.directionX;
  this.y += this.directionY;
  this.draw();
};

//create particle arr
function init() {
  particleArray = [];
  for (let i = 0; i < 100; i++) {
    let size = Math.random() * 10 + 1;
    let x = Math.random() * (window.innerWidth - size * 2) + size;
    let y = Math.random() * (window.innerHeight - size * 2) + size;
    let directionX = Math.random() * 0.4 - 0.2;
    let directionY = Math.random() * 0.4 - 0.2;
    let color = "rgba(0, 0, 0, 0.85)";
    particleArray.push(new Particle(x, y, directionX, directionY, size, color));
  }
}

function animate() {
  requestAnimationFrame(animate);
  // clear canvas
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  for (let i = 0; i < particleArray.length; i++) {
    particleArray[i].update();
  }
}

init();
animate();

window.addEventListener("resize", function () {
  resizeCanvas();
  init();
});
