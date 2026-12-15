(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Header and mobile menu */
  const header = document.getElementById("siteHeader");
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("mainNav");

  const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
  };

  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  /* Light up each stop on the road as it comes into view */
  const stops = document.querySelectorAll(".stop");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-lit");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.55 });
    stops.forEach((s) => io.observe(s));
  } else {
    stops.forEach((s) => s.classList.add("is-lit"));
  }

  /* Character of the moment */
  const glyphs = [
    ["あ", "a", "Hiragana"], ["き", "ki", "Hiragana"], ["す", "su", "Hiragana"],
    ["て", "te", "Hiragana"], ["ぬ", "nu", "Hiragana"], ["ほ", "ho", "Hiragana"],
    ["ま", "ma", "Hiragana"], ["ゆ", "yu", "Hiragana"], ["わ", "wa", "Hiragana"],
    ["ア", "a", "Katakana"], ["シ", "shi", "Katakana"], ["ツ", "tsu", "Katakana"],
    ["ネ", "ne", "Katakana"], ["ロ", "ro", "Katakana"], ["ン", "n", "Katakana"],
    ["道", "dō · michi", "Kanji", "road, way"], ["日", "nichi · hi", "Kanji", "sun, day"],
    ["山", "san · yama", "Kanji", "mountain"], ["水", "sui · mizu", "Kanji", "water"],
    ["花", "ka · hana", "Kanji", "flower"], ["桜", "ō · sakura", "Kanji", "cherry blossom"]
  ];

  const card = document.getElementById("glyphCard");
  const elType = document.getElementById("glyphType");
  const elChar = document.getElementById("glyphChar");
  const elRead = document.getElementById("glyphRead");
  const elMean = document.getElementById("glyphMean");
  let current = 0;

  const showGlyph = () => {
    let next;
    do { next = Math.floor(Math.random() * glyphs.length); } while (next === current);
    current = next;
    const [char, read, type, meaning = ""] = glyphs[next];
    elType.textContent = type;
    elChar.textContent = char;
    elRead.textContent = read;
    elMean.textContent = meaning;
    card.classList.remove("is-swapping");
    void card.offsetWidth;
    card.classList.add("is-swapping");
  };

  document.getElementById("nextGlyph").addEventListener("click", showGlyph);

  /* Plant the sakura trees */
  const treeTemplate = document.getElementById("treeTemplate");
  if (treeTemplate) {
    document.querySelectorAll(".tree").forEach((el) => el.appendChild(treeTemplate.content.cloneNode(true)));
  }

  /* Footer year */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* Sakura petals drifting in from both sides */
  const canvas = document.getElementById("sakura");
  const ctx = canvas.getContext("2d");
  const palette = [
    ["#ff7d95", "#c8102e"],
    ["#ff4d6d", "#a30b27"],
    ["#e8294d", "#7d0a1f"],
    ["#ff9aae", "#dc143c"]
  ];

  let width = 0;
  let height = 0;
  let petals = [];

  const rand = (min, max) => min + Math.random() * (max - min);

  class Petal {
    constructor(scatter) { this.reset(scatter); }

    reset(scatter = false) {
      const fromLeft = Math.random() < 0.5;
      this.dir = fromLeft ? 1 : -1;
      this.size = rand(7, 15);
      this.x = scatter ? rand(0, width) : (fromLeft ? -30 : width + 30);
      this.y = scatter ? rand(-20, height) : rand(-20, height * 0.85);
      this.speedX = rand(0.5, 1.5) * this.dir;
      this.speedY = rand(0.25, 0.8);
      this.angle = rand(0, Math.PI * 2);
      this.spin = rand(-0.02, 0.02);
      this.flip = rand(0, Math.PI * 2);
      this.flipSpeed = rand(0.01, 0.035);
      this.sway = rand(0.4, 1.2);
      this.phase = rand(0, Math.PI * 2);
      this.alpha = rand(0.55, 0.95);
      const [light, dark] = palette[Math.floor(Math.random() * palette.length)];
      const g = ctx.createLinearGradient(0, -this.size, 0, this.size);
      g.addColorStop(0, light);
      g.addColorStop(1, dark);
      this.fill = g;
    }

    update(t, dt) {
      this.x += this.speedX * dt;
      this.y += (this.speedY + Math.sin(t * 0.0012 + this.phase) * this.sway * 0.5) * dt;
      this.angle += this.spin * dt;
      this.flip += this.flipSpeed * dt;
      const out = this.x < -50 || this.x > width + 50 || this.y > height + 40;
      if (out) this.reset();
    }

    draw() {
      const s = this.size;
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.angle);
      ctx.scale(1, Math.max(0.25, Math.abs(Math.cos(this.flip))));
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle = this.fill;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.9);
      ctx.bezierCurveTo(s, s * 0.4, s * 0.8, -s * 0.8, s * 0.18, -s);
      ctx.lineTo(0, -s * 0.76);
      ctx.lineTo(-s * 0.18, -s);
      ctx.bezierCurveTo(-s * 0.8, -s * 0.8, -s, s * 0.4, 0, s * 0.9);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const count = Math.round(Math.min(46, Math.max(16, width / 32)));
    petals = Array.from({ length: count }, () => new Petal(true));
  };

  let last = performance.now();
  const frame = (now) => {
    const dt = Math.min((now - last) / 16.67, 3);
    last = now;
    ctx.clearRect(0, 0, width, height);
    petals.forEach((p) => { p.update(now, dt); p.draw(); });
    requestAnimationFrame(frame);
  };

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 200);
  });

  resize();
  if (reduceMotion) {
    petals.forEach((p) => p.draw());
  } else {
    requestAnimationFrame(frame);
  }
})();
