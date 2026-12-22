// Écran d'ouverture : cœur de particules bleues
const intro = document.getElementById("introView");
const canvas = document.getElementById("heart");
const ctx = canvas.getContext("2d");
const BLUE_SHADES = ["#3b82f6", "#60a5fa", "#93c5fd", "#2563eb", "#bfdbfe", "#1d4ed8"];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const rand = (a, b) => a + Math.random() * (b - a);
const color = () => BLUE_SHADES[Math.random() * BLUE_SHADES.length | 0];

function heartPoint(t) {
  return [16 * Math.sin(t) ** 3,
    13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)];
}

const heartParticles = Array.from({ length: 1800 }, () => {
  const [x, y] = heartPoint(rand(0, Math.PI * 2));
  const fill = Math.random() ** 0.3; // plus dense sur le contour
  return { x: x * fill, y: y * fill, size: rand(0.7, 2.4), phase: rand(0, 7), delay: rand(0, 0.8), color: color() };
});
const floatParticles = Array.from({ length: 140 }, () => ({ x: Math.random(), y: Math.random(), speed: rand(0.01, 0.05), phase: rand(0, 7) }));
let burstParticles = [];
let width, height, frame, start, last;

function resize() {
  const ratio = Math.min(devicePixelRatio || 1, 2);
  width = innerWidth;
  height = innerHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function spawnHeartBurst(x, y) {
  for (let i = 0; i < 140; i++) {
    const [hx, hy] = heartPoint(i / 140 * Math.PI * 2);
    const speed = rand(5, 7);
    burstParticles.push({ x, y, vx: hx * speed, vy: -hy * speed, life: 1, color: color() });
  }
}

function dot(x, y, size, fill, alpha) {
  ctx.globalAlpha = alpha;
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, size, size);
}

function draw(now) {
  start ??= now;
  const time = calm ? 10 : (now - start) / 1000;
  const step = Math.min((now - (last ?? now)) / 1000, 0.05);
  last = now;

  const k = Math.min(width * 0.8 / 32, height * 0.5 / 30);
  const cx = width / 2, cy = height * 0.38, base = cy + 20 * k;
  const beat = 1 + 0.035 * Math.max(0, Math.sin(time * 3.5)) ** 4;

  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, width, height);
  ctx.globalCompositeOperation = "lighter";

  // Socle lumineux
  ctx.save();
  ctx.translate(cx, base);
  ctx.scale(1, 0.24);
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 15 * k);
  glow.addColorStop(0, "#a5f3fc");
  glow.addColorStop(0.55, "#22d3ee");
  glow.addColorStop(1, "transparent");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, 15 * k, 0, 7);
  ctx.fill();
  ctx.strokeStyle = "#67e8f9";
  ctx.lineWidth = 3;
  for (const [radius, turn] of [[11, 1.2], [13, -0.8]]) {
    ctx.beginPath();
    ctx.arc(0, 0, radius * k, time * turn, time * turn + 4);
    ctx.stroke();
  }
  ctx.restore();

  // Les particules montent du socle et forment le cœur
  for (const p of heartParticles) {
    const t = Math.min(Math.max((time - p.delay) / 1.6, 0), 1);
    const ease = 1 - (1 - t) ** 3;
    const x = cx + (p.x * k * beat + Math.sin(time * 1.5 + p.phase) * 2) * ease;
    const y = base + (cy - p.y * k * beat - base) * ease;
    dot(x, y, p.size, p.color, 0.55 + 0.45 * Math.sin(time * 2 + p.phase));
  }
  for (const p of floatParticles) {
    if (!calm) p.y = (p.y - p.speed * step + 1) % 1;
    dot(p.x * width, p.y * height, 1.5, "#60a5fa", 0.3 + 0.3 * Math.sin(time + p.phase));
  }
  for (const p of burstParticles) {
    p.x += p.vx * step;
    p.y += p.vy * step;
    p.life -= step;
    dot(p.x, p.y, 2.5, p.color, Math.max(p.life, 0));
  }
  burstParticles = burstParticles.filter(p => p.life > 0);

  if (!calm) frame = requestAnimationFrame(draw);
}

function toggleIntro() {
  cancelAnimationFrame(frame);
  intro.hidden = location.hash.length > 1;
  if (intro.hidden) return;
  start = last = undefined;
  resize();
  frame = requestAnimationFrame(draw);
}

canvas.addEventListener("pointerdown", e => !calm && spawnHeartBurst(e.clientX, e.clientY));
addEventListener("resize", () => {
  resize();
  if (calm && !intro.hidden) frame = requestAnimationFrame(draw);
});
addEventListener("hashchange", toggleIntro);
toggleIntro();
