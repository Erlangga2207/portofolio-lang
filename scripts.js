// scripts.js
// Simple theme toggle (dark/light)
const btn = document.getElementById("theme-toggle");
btn?.addEventListener("click", () => {
  document.body.classList.toggle("bg-gray-900");
  document.body.classList.toggle("bg-white");
  document.body.classList.toggle("text-gray-900");
  document.body.classList.toggle("text-gray-100");
});
// === Floating Neon Particle Background === //
const canvas = document.getElementById("particle-canvas");
const ctx = canvas.getContext("2d");

let particles = [];
const numParticles = 80;
const maxSize = 3;
const speed = 0.6;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createParticles() {
  particles = [];
  for (let i = 0; i < numParticles; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * maxSize + 1,
      dx: (Math.random() - 0.5) * speed,
      dy: (Math.random() - 0.5) * speed,
      alpha: Math.random() * 0.5 + 0.5,
    });
  }
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0, 255, 255, ${p.alpha})`;
    ctx.shadowColor = "cyan";
    ctx.shadowBlur = 20;
    ctx.fill();

    p.x += p.dx;
    p.y += p.dy;

    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
  });
  requestAnimationFrame(drawParticles);
}

createParticles();
drawParticles();
// ===== Skill Chart Animation =====
document.addEventListener("DOMContentLoaded", () => {
  const charts = document.querySelectorAll(".chart");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const chart = entry.target;
        const percent = chart.parentElement.dataset.level;
        chart.style.setProperty("--percent", percent / 100);
        chart.setAttribute("data-percent", percent);
        observer.unobserve(chart);
      }
    });
  }, { threshold: 0.3 });

  charts.forEach(chart => observer.observe(chart));
});
// ===== Animate Skill Progress Bars =====
document.addEventListener("DOMContentLoaded", () => {
  const skillItems = document.querySelectorAll(".skill-item");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  skillItems.forEach(item => observer.observe(item));
});
// === Inisialisasi AOS ===
document.addEventListener("DOMContentLoaded", () => {
  AOS.init({
    duration: 1000, // durasi animasi (ms)
    once: true,     // hanya muncul sekali (tidak diulang)
    easing: "ease-in-out"
  });
});

// === Inisialisasi Typed.js (Efek ketik di hero) ===
const typed = new Typed(".text-animate", {
  strings: [
    "Junior Software Developer",
    "Web Developer",
    "Backend Enthusiast",
    "Problem Solver"
  ],
  typeSpeed: 60,
  backSpeed: 40,
  loop: true
});
