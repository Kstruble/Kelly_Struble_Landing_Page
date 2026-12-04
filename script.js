const canvas = document.getElementById('spore-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];
const mouse = { x: null, y: null, radius: 140 };

// Mossy & warm bioluminescent palette
const colors = [
  'rgba(138, 168, 126, ', // Soft sage moss
  'rgba(94, 125, 89, ',   // Deep fern
  'rgba(189, 196, 148, '  // Warm pale lichen
];

function resize() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);
resize();

window.addEventListener('mousemove', (e) => {
  mouse.x = e.x;
  mouse.y = e.y;
});

window.addEventListener('mouseout', () => {
  mouse.x = null;
  mouse.y = null;
});

class Spore {
  constructor() {
    this.reset(true);
  }

  reset(initial = false) {
    this.x = Math.random() * width;
    this.y = initial ? Math.random() * height : height + 10;
    this.size = Math.random() * 2.2 + 0.6;
    this.speedY = -(Math.random() * 0.25 + 0.08); // Slow upward drift
    this.speedX = (Math.random() - 0.5) * 0.2;
    this.baseAlpha = Math.random() * 0.45 + 0.1;
    this.alpha = this.baseAlpha;
    this.pulseSpeed = Math.random() * 0.015 + 0.005;
    this.angle = Math.random() * Math.PI * 2;
    this.color = colors[Math.floor(Math.random() * colors.length)];
  }

  update() {
    this.angle += this.pulseSpeed;
    this.x += this.speedX + Math.sin(this.angle) * 0.15;
    this.y += this.speedY;

    // Gentle pulse
    this.alpha = this.baseAlpha + Math.sin(this.angle) * 0.1;

    // Subtle cursor repulsion
    if (mouse.x !== null && mouse.y !== null) {
      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < mouse.radius) {
        const force = (mouse.radius - distance) / mouse.radius;
        this.x += (dx / distance) * force * 1.2;
        this.y += (dy / distance) * force * 1.2;
      }
    }

    // Wrap around screen edges
    if (this.y < -10) this.reset();
    if (this.x < -10) this.x = width + 10;
    if (this.x > width + 10) this.x = -10;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `${this.color}${Math.max(0, this.alpha)})`;
    ctx.shadowBlur = 8;
    ctx.shadowColor = `${this.color}0.4)`;
    ctx.fill();
  }
}

function init() {
  particles = [];
  // Scales particle density cleanly to screen size
  const particleCount = Math.min(Math.floor((width * height) / 14000), 90);
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Spore());
  }
}

function animate() {
  ctx.clearRect(0, 0, width, height);
  for (const particle of particles) {
    particle.update();
    particle.draw();
  }
  requestAnimationFrame(animate);
}

init();
animate();
