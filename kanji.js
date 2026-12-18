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
    ["#bbf7d0", "#16a34a"],
    ["#86efac", "#15803d"],
    ["#4ade80", "#166534"],
    ["#dcfce7", "#22c55e"]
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

  /* Kanji browser */
  const byId = (id) => document.getElementById(id);
  const make = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  const svgEl = (name, attrs) => {
    const node = document.createElementNS("http://www.w3.org/2000/svg", name);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    return node;
  };
  const SPEAKER = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

  const LEVELS = {
    n5: { label: "N5", scripts: ["js/kanji-n5.js", "js/kanji-strokes-n5.js"] },
    n4: { label: "N4", scripts: ["js/kanji-n4.js", "js/kanji-strokes-n4.js"] }
  };
  const loading = {};
  const strokesOk = {};
  const loadScript = (src) => new Promise((resolve) => {
    const tag = document.createElement("script");
    tag.src = src;
    tag.onload = () => resolve(true);
    tag.onerror = () => resolve(false);
    document.head.appendChild(tag);
  });
  const hasData = (key) => Boolean(window.KANJI_DATA && window.KANJI_DATA[key] && window.KANJI_DATA[key].length);
  const hasStrokes = (key) => hasData(key) && Boolean(window.KANJI_STROKES && window.KANJI_STROKES[window.KANJI_DATA[key][0].k]);
  const loadLevel = (key) => {
    if (!loading[key]) {
      const [dataSrc, strokeSrc] = LEVELS[key].scripts;
      const dataReady = hasData(key) ? Promise.resolve(true) : loadScript(dataSrc);
      loading[key] = dataReady.then((dataOk) => {
        if (!dataOk || !hasData(key)) return null;
        return (hasStrokes(key) ? Promise.resolve(true) : loadScript(strokeSrc)).then((ok) => {
          strokesOk[key] = ok && hasStrokes(key);
          return window.KANJI_DATA[key];
        });
      });
      loading[key].then((data) => { if (!data) loading[key] = null; });
    }
    return loading[key];
  };

  const grid = byId("kanjiGrid");
  const searchInput = byId("kanjiSearch");
  const resultCount = byId("resultCount");
  const emptyState = byId("emptyState");
  const detail = byId("detail");
  const backdrop = byId("sheetBackdrop");
  const audioNote = byId("audioNote");
  const desktop = window.matchMedia("(min-width: 980px)");

  let levelKey = "n5";
  let items = [];
  let cells = [];
  let shown = [];
  let current = -1;

  const toHira = (s) => s.replace(/[\u30A1-\u30F6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
  const fold = (s) => toHira(String(s).toLowerCase()).replace(/[\u2010*\s]/g, "");
  const speakable = (s) => s.replace(/[\u2010*\s]/g, "");

  /* Audio */
  const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
  let voice = null;
  const findVoice = () => {
    if (synth) voice = synth.getVoices().find((v) => /^ja/i.test(v.lang)) || null;
  };
  if (synth) {
    findVoice();
    if (synth.addEventListener) synth.addEventListener("voiceschanged", findVoice);
    else synth.onvoiceschanged = findVoice;
  } else {
    audioNote.textContent = "Audio is not supported in this browser.";
  }
  const speak = (text) => {
    if (!synth) return;
    findVoice();
    synth.cancel();
    const utter = new SpeechSynthesisUtterance(speakable(text));
    utter.lang = "ja-JP";
    utter.rate = 0.8;
    if (voice) utter.voice = voice;
    audioNote.textContent = voice ? "" : "No Japanese voice found on this device. Install one in your system settings for the best audio.";
    synth.speak(utter);
  };

  /* Stroke order */
  const wGhost = byId("wGhost");
  const wLive = byId("wLive");
  const wNums = byId("wNums");
  let anims = [];

  const playStrokes = () => {
    anims.forEach((a) => a.cancel());
    anims = [];
    if (reduceMotion || !wLive.children.length || !wLive.children[0].animate) return;
    const count = wLive.children.length;
    const duration = count > 12 ? 380 : 560;
    const gap = count > 12 ? 90 : 160;
    Array.from(wLive.children).forEach((path, i) => {
      const delay = i * (duration + gap);
      anims.push(path.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration, delay, easing: "ease-in-out", fill: "both" }));
      anims.push(wNums.children[i].animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, delay, fill: "both" }));
    });
  };

  const drawWriter = (ch) => {
    const data = (window.KANJI_STROKES || {})[ch];
    wGhost.textContent = "";
    wLive.textContent = "";
    wNums.textContent = "";
    byId("writer").setAttribute("aria-label", "Stroke order for " + ch);
    byId("dStrokes").textContent = data ? (data.p.length === 1 ? "1 stroke" : data.p.length + " strokes") : (strokesOk[levelKey] === false ? "Stroke data not found (" + LEVELS[levelKey].scripts[1] + ")" : "");
    if (!data) return;
    data.p.forEach((d, i) => {
      wGhost.appendChild(svgEl("path", { d }));
      wLive.appendChild(svgEl("path", { d, pathLength: "1" }));
      const label = svgEl("text", { x: data.n[i][0], y: data.n[i][1] });
      label.textContent = String(i + 1);
      wNums.appendChild(label);
    });
    playStrokes();
  };

  /* Detail panel and mobile sheet */
  const setSheet = (open) => {
    const wasOpen = detail.classList.contains("is-open");
    detail.classList.toggle("is-open", open);
    backdrop.classList.toggle("is-on", open);
    if (open) byId("detailClose").focus({ preventScroll: true });
    else if (wasOpen && cells[current]) cells[current].focus({ preventScroll: true });
  };

  const fillReadings = (box, list, kind) => {
    box.textContent = "";
    if (!list.length) {
      box.appendChild(make("span", "readings-none", "None listed"));
      return;
    }
    list.forEach((reading) => {
      const chip = make("button", "chip " + kind, reading);
      chip.type = "button";
      chip.lang = "ja";
      chip.dataset.say = reading;
      chip.setAttribute("aria-label", "Hear " + speakable(reading));
      box.appendChild(chip);
    });
  };

  const fillWords = (list) => {
    const ul = byId("dWords");
    ul.textContent = "";
    if (!list.length) {
      ul.appendChild(make("li", "word-empty", "No example words for this kanji in the source decks."));
      return;
    }
    list.forEach(([word, reading, meaning, irregular]) => {
      const li = make("li", "word");
      const say = make("button", "word-say");
      say.type = "button";
      say.innerHTML = SPEAKER;
      say.dataset.say = reading;
      say.setAttribute("aria-label", "Hear " + word);
      const body = make("div", "word-body");
      const jp = make("span", "word-jp", word);
      jp.lang = "ja";
      const ro = make("span", "word-ro", reading);
      ro.lang = "ja";
      body.append(jp, ro);
      if (irregular) {
        const star = make("span", "word-irr", "*");
        star.title = "Special reading";
        body.appendChild(star);
      }
      if (meaning) {
        const m = make("span", "word-m", meaning);
        m.lang = "ka";
        body.appendChild(m);
      }
      li.append(say, body);
      ul.appendChild(li);
    });
  };

  const choose = (index, opts = {}) => {
    const item = items[index];
    if (!item) return;
    current = index;
    cells.forEach((cell, i) => {
      const on = i === index;
      cell.classList.toggle("is-selected", on);
      cell.setAttribute("aria-pressed", String(on));
    });
    byId("dChar").textContent = item.k;
    byId("dMeaning").textContent = item.m;
    byId("dLevel").textContent = LEVELS[levelKey].label + ", " + (index + 1) + " of " + items.length;
    fillReadings(byId("dOn"), item.on, "chip-on");
    fillReadings(byId("dKun"), item.kun, "chip-kun");
    fillWords(item.w);
    detail.scrollTop = 0;
    drawWriter(item.k);
    if (opts.open && !desktop.matches) setSheet(true);
  };

  const step = (dir) => {
    const pool = shown.length && shown.includes(current) ? shown : items.map((_, i) => i);
    const pos = pool.indexOf(current);
    choose(pool[(pos + dir + pool.length) % pool.length]);
  };

  /* Grid */
  const updateCount = () => {
    resultCount.textContent = shown.length === items.length
      ? items.length + " kanji at " + LEVELS[levelKey].label
      : "Showing " + shown.length + " of " + items.length + " kanji";
    emptyState.hidden = shown.length > 0;
  };

  const applyFilter = () => {
    const q = fold(searchInput.value.trim());
    shown = [];
    items.forEach((item, i) => {
      const match = !q || item.hay.includes(q);
      cells[i].hidden = !match;
      if (match) shown.push(i);
    });
    updateCount();
  };

  const renderGrid = () => {
    grid.textContent = "";
    cells = items.map((item, i) => {
      const cell = make("button", "cell");
      cell.type = "button";
      cell.dataset.index = String(i);
      cell.setAttribute("aria-pressed", "false");
      cell.setAttribute("aria-label", item.k + ", " + item.m);
      const glyph = make("span", "cell-char", item.k);
      glyph.lang = "ja";
      cell.append(glyph, make("span", "cell-num", String(i + 1)));
      grid.appendChild(cell);
      return cell;
    });
    applyFilter();
  };

  const prepare = (list) => list.map((item) => {
    const words = item.w.map((w) => w[0] + " " + w[1] + " " + w[2]).join(" ");
    return Object.assign({}, item, { hay: fold([item.k, item.m, item.kun.join(" "), item.on.join(" "), words].join(" ")) });
  });

  const setCounts = (key, n) => { const el = byId("count-" + key); if (el) el.textContent = String(n); };

  /* Quiz */
  const qChar = byId("qChar");
  const qOptions = byId("qOptions");
  const qFeedback = byId("qFeedback");
  const qNext = byId("qNext");
  let question = -1;
  let right = 0;
  let asked = 0;
  let streak = 0;
  let answered = false;

  const shortMeaning = (m) => (m.length > 72 ? m.slice(0, 69) + "…" : m);
  const shuffle = (list) => {
    for (let i = list.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  };

  const nextQuestion = () => {
    if (items.length < 4) return;
    let pick;
    do { pick = Math.floor(Math.random() * items.length); } while (pick === question);
    question = pick;
    answered = false;
    const options = [pick];
    const used = new Set([items[pick].m]);
    let guard = 0;
    while (options.length < 4 && guard < 200) {
      const cand = Math.floor(Math.random() * items.length);
      guard += 1;
      if (options.includes(cand) || used.has(items[cand].m)) continue;
      used.add(items[cand].m);
      options.push(cand);
    }
    qChar.textContent = items[pick].k;
    qOptions.textContent = "";
    shuffle(options).forEach((idx) => {
      const btn = make("button", "quiz-opt", shortMeaning(items[idx].m));
      btn.type = "button";
      btn.lang = "ka";
      btn.dataset.index = String(idx);
      qOptions.appendChild(btn);
    });
    qFeedback.textContent = "";
    qFeedback.className = "check-feedback";
    qNext.disabled = true;
  };

  qOptions.addEventListener("click", (e) => {
    const btn = e.target.closest(".quiz-opt");
    if (!btn || answered) return;
    answered = true;
    const ok = Number(btn.dataset.index) === question;
    asked += 1;
    if (ok) { right += 1; streak += 1; } else { streak = 0; }
    qOptions.querySelectorAll(".quiz-opt").forEach((opt) => {
      opt.disabled = true;
      if (Number(opt.dataset.index) === question) opt.classList.add("is-right");
    });
    if (!ok) btn.classList.add("is-wrong");
    qFeedback.textContent = ok ? "Correct." : "Not quite. The answer is highlighted.";
    qFeedback.className = "check-feedback " + (ok ? "is-right" : "is-wrong");
    byId("qScore").textContent = right + " of " + asked + " correct";
    byId("qStreak").textContent = streak > 1 ? streak + " in a row" : "";
    qNext.disabled = false;
    qNext.focus();
  });
  qNext.addEventListener("click", nextQuestion);

  /* Level switching */
  const showLevel = (key) => {
    levelKey = key;
    document.querySelectorAll(".level-tab[data-level]").forEach((tab) => {
      const on = tab.dataset.level === key;
      tab.classList.toggle("is-active", on);
      tab.setAttribute("aria-pressed", String(on));
    });
    byId("qLevel").textContent = LEVELS[key].label;
    resultCount.textContent = "Loading…";
    return loadLevel(key).then((data) => {
      if (levelKey !== key) return;
      if (!data) {
        items = [];
        cells = [];
        shown = [];
        grid.textContent = "";
        resultCount.textContent = "Could not load " + LEVELS[key].scripts[0] + ". Check that the js folder is next to kanji.html and contains all the kanji data files.";
        return;
      }
      items = prepare(data);
      setCounts(key, items.length);
      searchInput.value = "";
      current = -1;
      renderGrid();
      try { choose(0); } catch (err) { console.error(err); }
      question = -1;
      try { nextQuestion(); } catch (err) { console.error(err); }
    });
  };

  document.querySelector(".level-tabs").addEventListener("click", (e) => {
    const tab = e.target.closest(".level-tab[data-level]");
    if (tab && !tab.disabled && tab.dataset.level !== levelKey) showLevel(tab.dataset.level);
  });
  searchInput.addEventListener("input", applyFilter);
  grid.addEventListener("click", (e) => {
    const cell = e.target.closest(".cell");
    if (cell) choose(Number(cell.dataset.index), { open: true });
  });
  detail.addEventListener("click", (e) => {
    const say = e.target.closest("[data-say]");
    if (say) speak(say.dataset.say);
  });
  byId("replayBtn").addEventListener("click", playStrokes);
  byId("prevBtn").addEventListener("click", () => step(-1));
  byId("nextBtn").addEventListener("click", () => step(1));
  byId("detailClose").addEventListener("click", () => setSheet(false));
  backdrop.addEventListener("click", () => setSheet(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setSheet(false); });
  if (desktop.addEventListener) desktop.addEventListener("change", () => setSheet(false));
  else if (desktop.addListener) desktop.addListener(() => setSheet(false));

  showLevel("n5").catch((err) => {
    console.error(err);
    resultCount.textContent = "Script error: " + err.message;
  });
  loadLevel("n4").then((data) => { if (data) setCounts("n4", data.length); });
})();
