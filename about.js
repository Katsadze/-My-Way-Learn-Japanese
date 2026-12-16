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

  /* Footer year */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* Sakura petals drifting in from both sides */
  const canvas = document.getElementById("sakura");
  const ctx = canvas.getContext("2d");
  const palette = [
    ["#ffc2cf", "#e0607e"],
    ["#ff8fa8", "#c8102e"],
    ["#f58aa0", "#b50f2e"],
    ["#ffd6df", "#e8738d"]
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

  /* Paper lantern: pendulum physics, wind, candle flicker and pointer interaction */
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  const initLantern = (scene) => {
    const find = (selector) => scene.querySelector(selector);
    const pendulum = find(".lantern-pendulum");
    const cord = find(".lantern-cord");
    const body = find(".lantern-body");
    const face = find(".lantern-calligraphy");
    const sheen = find(".lantern-sheen");
    const innerLight = find(".lantern-inner-light");
    const flame = find(".lantern-flame");
    const halo = find(".lantern-halo");
    const wash = find(".lantern-wash");
    const layers = { far: find(".scene-far"), haze: find(".scene-haze"), near: find(".scene-near") };

    const settings = { sway: 1, wind: 1, glow: 1 };
    let cordPx = 100;
    let bodyPx = 160;

    const measure = () => {
      const styles = getComputedStyle(scene);
      const read = (name, fallback) => {
        const value = parseFloat(styles.getPropertyValue(name));
        return Number.isFinite(value) ? value : fallback;
      };
      settings.sway = clamp(read("--lantern-sway-speed", 1), 0.3, 3);
      settings.wind = clamp(read("--lantern-wind-strength", 1), 0, 3);
      settings.glow = clamp(read("--lantern-glow", 1), 0, 1.5);
      cordPx = cord.offsetHeight || 100;
      bodyPx = body.offsetWidth || 160;
    };

    const state = {
      angle: rand(-0.06, 0.06), vel: rand(-0.05, 0.05),
      body: 0, bodyVel: 0,
      yaw: rand(-0.1, 0.1), yawVel: 0,
      bob: 0, bobVel: 0,
      excite: 0
    };
    const wind = { value: 0, target: 0, next: 0, phase: [rand(0, 6.28), rand(0, 6.28), rand(0, 6.28)] };
    const flick = { noise: 0, dip: 0, next: rand(3, 8), phase: [rand(0, 6.28), rand(0, 6.28)], level: 0.92 };
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, push: 0, bodyX: null };
    const parallax = { x: 0, y: 0 };
    let time = 0;

    const step = (h) => {
      const w0 = 1.35 * settings.sway;
      time += h;

      if (time >= wind.next) {
        wind.target = (Math.random() * 2 - 1) * rand(0.3, 1);
        wind.next = time + rand(2.4, 7);
      }
      wind.value += (wind.target - wind.value) * (1 - Math.exp(-h / 1.8));

      const gust = 0.5 * Math.sin(time * 0.9 + wind.phase[0]) + 0.3 * Math.sin(time * 1.7 + wind.phase[1]) + 0.2 * Math.sin(time * 0.41 + wind.phase[2]);
      const boost = 1 + 1.4 * state.excite;
      const force = ((wind.value * 0.55 + gust * 0.22) * settings.wind * boost + pointer.push * 0.05) * 0.26 * settings.sway * settings.sway;
      const damping = 0.3 * (1 - 0.4 * Math.min(state.excite, 1));

      const accel = -w0 * w0 * Math.sin(state.angle) - damping * state.vel + force;
      state.vel += accel * h;
      state.angle += state.vel * h;
      if (Math.abs(state.angle) > 0.4) {
        state.angle = clamp(state.angle, -0.4, 0.4);
        state.vel *= 0.5;
      }

      const bodyAccel = -15.4 * state.body - 2.2 * state.bodyVel - 1.2 * accel;
      state.bodyVel += bodyAccel * h;
      state.body += state.bodyVel * h;

      const yawForce = (wind.value * 0.5 + gust * 0.25) * 0.6 * settings.wind + state.vel * 0.3;
      state.yawVel += (-2.4 * state.yaw - 0.9 * state.yawVel + yawForce) * h;
      state.yaw = clamp(state.yaw + state.yawVel * h, -0.5, 0.5);

      const bobTarget = Math.min(3, state.vel * state.vel * 10 + Math.abs(force) * 6);
      state.bobVel += (-40 * (state.bob - bobTarget) - 5 * state.bobVel) * h;
      state.bob += state.bobVel * h;

      state.excite *= Math.exp(-h / 3.2);
    };

    const updateFlicker = (dt) => {
      flick.noise += ((Math.random() * 2 - 1) - flick.noise) * (1 - Math.exp(-dt / 0.07));
      flick.dip *= Math.exp(-dt / 0.18);
      if (time > flick.next) {
        flick.dip = rand(0.08, 0.2);
        flick.next = time + rand(3, 9);
      }
      const level = 0.9 + 0.045 * Math.sin(time * 7.3 + flick.phase[0]) + 0.03 * Math.sin(time * 13.1 + flick.phase[1]) + 0.04 * flick.noise - flick.dip;
      flick.level = clamp(level, 0.6, 1);
    };

    const render = () => {
      const lum = flick.level;
      pendulum.style.transform = "rotate(" + state.angle + "rad)";
      body.style.transform = "translateY(" + state.bob + "px) rotate(" + state.body + "rad)";
      cord.style.transform = "scaleY(" + (1 + state.bob / cordPx) + ")";

      face.style.transform = "translateX(" + Math.sin(state.yaw) * 0.36 * bodyPx + "px) scaleX(" + Math.cos(state.yaw) + ")";
      sheen.style.transform = "translateX(" + -Math.sin(state.yaw) * 0.3 * bodyPx + "px)";

      innerLight.style.opacity = String(clamp(lum * 1.05, 0, 1));
      flame.style.opacity = String(lum);
      flame.style.transform = "translate(-50%, -50%) scale(" + (0.92 + (lum - 0.9) * 1.2) + ", " + (0.9 + (lum - 0.9) * 2) + ")";
      halo.style.opacity = String(settings.glow * (0.55 + 0.45 * lum));
      wash.style.opacity = String(settings.glow * (0.5 + 0.5 * lum));

      layers.far.style.transform = "translate3d(" + -parallax.x * 6 + "px, " + -parallax.y * 4 + "px, 0)";
      layers.haze.style.transform = "translate3d(" + -parallax.x * 11 + "px, " + -parallax.y * 6 + "px, 0)";
      layers.near.style.transform = "translate3d(" + parallax.x * 9 + "px, " + parallax.y * 5 + "px, 0)";
    };

    let visible = true;
    let running = false;
    let rafId = 0;
    let lastTime = 0;

    const tick = (now) => {
      if (!running) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const steps = Math.max(1, Math.ceil(dt / (1 / 90)));
      for (let i = 0; i < steps; i += 1) step(dt / steps);
      updateFlicker(dt);

      const ease = 1 - Math.exp(-dt / 0.25);
      pointer.x += (pointer.tx - pointer.x) * ease;
      pointer.y += (pointer.ty - pointer.y) * ease;
      pointer.push = pointer.x;
      parallax.x = pointer.x;
      parallax.y = pointer.y;

      render();
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || !visible || document.hidden || reduceMotion) return;
      running = true;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(rafId);
    };

    const nudge = (event, strength) => {
      const rect = body.getBoundingClientRect();
      const dir = event.clientX < rect.left + rect.width / 2 ? 1 : -1;
      state.vel += dir * strength;
      state.excite = Math.min(1.5, state.excite + 0.7);
    };

    if (!reduceMotion) {
      scene.addEventListener("pointermove", (e) => {
        const rect = scene.getBoundingClientRect();
        pointer.tx = clamp(((e.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
        pointer.ty = clamp(((e.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);
      });
      scene.addEventListener("pointerleave", () => { pointer.tx = 0; pointer.ty = 0; });

      body.addEventListener("pointerenter", (e) => { pointer.bodyX = e.clientX; nudge(e, 0.2); });
      body.addEventListener("pointermove", (e) => {
        if (pointer.bodyX !== null) {
          const dx = e.clientX - pointer.bodyX;
          state.vel += clamp(dx * 0.004, -0.06, 0.06);
          state.excite = Math.min(1.5, state.excite + Math.abs(dx) * 0.004);
        }
        pointer.bodyX = e.clientX;
      });
      body.addEventListener("pointerleave", () => { pointer.bodyX = null; });
      body.addEventListener("pointerdown", (e) => nudge(e, 0.32));
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        if (visible) start(); else stop();
      }).observe(scene);
    }
    document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); else start(); });

    let resizeId;
    window.addEventListener("resize", () => {
      clearTimeout(resizeId);
      resizeId = setTimeout(() => { measure(); render(); }, 150);
    });

    measure();
    if (reduceMotion) {
      state.angle = 0.035;
      state.yaw = 0.08;
      state.bob = 0;
      flick.level = 0.95;
    }
    render();
    start();
  };

  const lanternScene = document.getElementById("lanternScene");
  if (lanternScene) initLantern(lanternScene);
})();
