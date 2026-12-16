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
    ["#fff0b3", "#f2b300"],
    ["#ffd95a", "#d99a00"],
    ["#ffc414", "#c48c00"],
    ["#ffe58a", "#f5b800"]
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

  /* Katakana data: reading, sounds like, example word, its reading, its meaning */
  const INFO = {
    "ア": ["a", "like the a in father", "アイス", "aisu", "ice cream"],
    "イ": ["i", "like the ee in see", "インク", "inku", "ink"],
    "ウ": ["u", "like the oo in food, with relaxed lips", "ウイスキー", "uisukī", "whisky"],
    "エ": ["e", "like the e in bed", "エアコン", "eakon", "air conditioner"],
    "オ": ["o", "like the o in more, but shorter", "オレンジ", "orenji", "orange"],
    "カ": ["ka", "like ka in car", "カメラ", "kamera", "camera"],
    "キ": ["ki", "like key", "キウイ", "kiui", "kiwi"],
    "ク": ["ku", "like coo in cool, with relaxed lips", "クラス", "kurasu", "class"],
    "ケ": ["ke", "like ke in kept", "ケーキ", "kēki", "cake"],
    "コ": ["ko", "like co in cork, but shorter", "コーヒー", "kōhī", "coffee"],
    "サ": ["sa", "like sa in sun", "サラダ", "sarada", "salad"],
    "シ": ["shi", "like shee in sheep", "シャツ", "shatsu", "shirt"],
    "ス": ["su", "like sue, often nearly silent at word ends", "スープ", "sūpu", "soup"],
    "セ": ["se", "like se in set", "セーター", "sētā", "sweater"],
    "ソ": ["so", "like so in sort, but shorter", "ソファ", "sofa", "sofa"],
    "タ": ["ta", "like ta in tar", "タクシー", "takushī", "taxi"],
    "チ": ["chi", "like chee in cheese", "チーズ", "chīzu", "cheese"],
    "ツ": ["tsu", "like ts in cats, followed by oo", "ツアー", "tsuā", "tour"],
    "テ": ["te", "like te in ten", "テレビ", "terebi", "television"],
    "ト": ["to", "like to in torn, but shorter", "トマト", "tomato", "tomato"],
    "ナ": ["na", "like na in nacho", "ナイフ", "naifu", "knife"],
    "ニ": ["ni", "like knee", "ニュース", "nyūsu", "news"],
    "ヌ": ["nu", "like noo in noodle", "ヌードル", "nūdoru", "noodles"],
    "ネ": ["ne", "like ne in net", "ネクタイ", "nekutai", "necktie"],
    "ノ": ["no", "like no in north, but shorter", "ノート", "nōto", "notebook"],
    "ハ": ["ha", "like ha in hot", "ハム", "hamu", "ham"],
    "ヒ": ["hi", "like hee in heat", "ヒーター", "hītā", "heater"],
    "フ": ["fu", "a soft sound between h and f, like blowing out a candle", "フォーク", "fōku", "fork"],
    "ヘ": ["he", "like he in hen", "ヘルメット", "herumetto", "helmet"],
    "ホ": ["ho", "like ho in horse, but shorter", "ホテル", "hoteru", "hotel"],
    "マ": ["ma", "like ma in mama", "マスク", "masuku", "mask"],
    "ミ": ["mi", "like mee in meet", "ミルク", "miruku", "milk"],
    "ム": ["mu", "like moo in moon", "ムード", "mūdo", "mood"],
    "メ": ["me", "like me in met", "メニュー", "menyū", "menu"],
    "モ": ["mo", "like mo in more, but shorter", "モデル", "moderu", "model"],
    "ヤ": ["ya", "like ya in yacht", "ヤード", "yādo", "yard (unit of length)"],
    "ユ": ["yu", "like you", "ユーモア", "yūmoa", "humor"],
    "ヨ": ["yo", "like yo in yoga", "ヨーグルト", "yōguruto", "yogurt"],
    "ラ": ["ra", "a quick tongue tap, like the dd in ladder", "ラジオ", "rajio", "radio"],
    "リ": ["ri", "a quick tap, between ree and lee", "リモコン", "rimokon", "remote control"],
    "ル": ["ru", "a quick tap, between roo and loo", "ルール", "rūru", "rule"],
    "レ": ["re", "a quick tap, between re and le", "レモン", "remon", "lemon"],
    "ロ": ["ro", "a quick tap, between ro and lo", "ロボット", "robotto", "robot"],
    "ワ": ["wa", "like wa in want", "ワイン", "wain", "wine"],
    "ヲ": ["o", "the same sound as オ, rarely used today and seen mostly in stylized spellings", "ヲタク", "wotaku", "otaku, a spelling variant"],
    "ン": ["n", "a nasal n that shifts to m or ng with the next sound", "ペン", "pen", "pen"]
  };

  const ROWS = [
    ["a", ["ア", "イ", "ウ", "エ", "オ"]],
    ["ka", ["カ", "キ", "ク", "ケ", "コ"]],
    ["sa", ["サ", "シ", "ス", "セ", "ソ"]],
    ["ta", ["タ", "チ", "ツ", "テ", "ト"]],
    ["na", ["ナ", "ニ", "ヌ", "ネ", "ノ"]],
    ["ha", ["ハ", "ヒ", "フ", "ヘ", "ホ"]],
    ["ma", ["マ", "ミ", "ム", "メ", "モ"]],
    ["ya", ["ヤ", null, "ユ", null, "ヨ"]],
    ["ra", ["ラ", "リ", "ル", "レ", "ロ"]],
    ["wa", ["ワ", null, null, null, "ヲ"]],
    ["n", ["ン", null, null, null, null]]
  ];

  const STROKES = window.KATA_STROKES || {};
  const ORDER = ROWS.flatMap(([, row]) => row.filter(Boolean));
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

  /* Chart */
  const chartGrid = byId("chartGrid");
  const cells = new Map();

  chartGrid.appendChild(make("span", "chart-corner"));
  ["a", "i", "u", "e", "o"].forEach((v) => chartGrid.appendChild(make("span", "chart-head", v)));

  ROWS.forEach(([label, row]) => {
    chartGrid.appendChild(make("span", "chart-label", label));
    row.forEach((ch) => {
      if (!ch) {
        const gap = make("span", "cell-empty");
        gap.setAttribute("aria-hidden", "true");
        chartGrid.appendChild(gap);
        return;
      }
      const btn = make("button", "cell");
      btn.type = "button";
      btn.dataset.char = ch;
      btn.setAttribute("aria-label", ch + ", " + INFO[ch][0]);
      btn.setAttribute("aria-pressed", "false");
      const glyph = make("span", "cell-char", ch);
      glyph.lang = "ja";
      btn.append(glyph, make("span", "cell-ro", INFO[ch][0]));
      chartGrid.appendChild(btn);
      cells.set(ch, btn);
    });
  });

  byId("roToggle").addEventListener("change", (e) => chartGrid.classList.toggle("hide-ro", !e.target.checked));

  /* Audio */
  const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
  const audioNote = byId("audioNote");
  const speakBtn = byId("speakBtn");
  let voice = null;

  const findVoice = () => {
    if (synth) voice = synth.getVoices().find((v) => /^ja/i.test(v.lang)) || null;
  };

  if (synth) {
    findVoice();
    synth.addEventListener("voiceschanged", findVoice);
  } else {
    audioNote.textContent = "Audio is not supported in this browser.";
    speakBtn.disabled = true;
    byId("qListen").disabled = true;
  }

  const speak = (text) => {
    if (!synth) return;
    findVoice();
    synth.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "ja-JP";
    utter.rate = 0.75;
    if (voice) utter.voice = voice;
    utter.onstart = () => speakBtn.classList.add("is-speaking");
    utter.onend = utter.onerror = () => speakBtn.classList.remove("is-speaking");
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
    if (reduceMotion) return;
    const duration = 650;
    const gap = 220;
    const paths = Array.from(wLive.children);
    const labels = Array.from(wNums.children);
    paths.forEach((path, i) => {
      const delay = i * (duration + gap);
      anims.push(path.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration, delay, easing: "ease-in-out", fill: "both" }));
      anims.push(labels[i].animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay, fill: "both" }));
    });
  };

  const drawWriter = (ch) => {
    const data = STROKES[ch];
    wGhost.textContent = "";
    wLive.textContent = "";
    wNums.textContent = "";
    if (!data) return;
    data.p.forEach((d, i) => {
      wGhost.appendChild(svgEl("path", { d }));
      wLive.appendChild(svgEl("path", { d, pathLength: "1" }));
      const label = svgEl("text", { x: data.n[i][0], y: data.n[i][1] });
      label.textContent = String(i + 1);
      wNums.appendChild(label);
    });
    byId("writer").setAttribute("aria-label", "Stroke order for " + ch);
    playStrokes();
  };

  /* Detail panel and mobile sheet */
  const desktop = window.matchMedia("(min-width: 980px)");
  const detail = byId("detail");
  const backdrop = byId("sheetBackdrop");
  let current = "ア";

  const setSheet = (open) => {
    const wasOpen = detail.classList.contains("is-open");
    detail.classList.toggle("is-open", open);
    backdrop.classList.toggle("is-on", open);
    if (open) byId("detailClose").focus({ preventScroll: true });
    else if (wasOpen && cells.has(current)) cells.get(current).focus({ preventScroll: true });
  };

  const choose = (ch, opts = {}) => {
    const info = INFO[ch];
    if (!info) return;
    current = ch;
    cells.forEach((btn, key) => {
      const on = key === ch;
      btn.classList.toggle("is-selected", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    const count = STROKES[ch] ? STROKES[ch].p.length : 0;
    byId("dChar").textContent = ch;
    byId("dRo").textContent = info[0];
    byId("dSound").textContent = info[1];
    byId("dStrokes").textContent = count === 1 ? "1 stroke" : count + " strokes";
    byId("dEx").textContent = info[2];
    byId("dExRo").textContent = info[3];
    byId("dExMean").textContent = info[4];
    drawWriter(ch);
    if (opts.speak) speak(ch);
    if (opts.open && !desktop.matches) setSheet(true);
  };

  const step = (dir) => choose(ORDER[(ORDER.indexOf(current) + dir + ORDER.length) % ORDER.length], { speak: true });

  chartGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".cell");
    if (btn) choose(btn.dataset.char, { speak: true, open: true });
  });
  speakBtn.addEventListener("click", () => speak(current));
  byId("replayBtn").addEventListener("click", playStrokes);
  byId("prevBtn").addEventListener("click", () => step(-1));
  byId("nextBtn").addEventListener("click", () => step(1));
  byId("detailClose").addEventListener("click", () => setSheet(false));
  backdrop.addEventListener("click", () => setSheet(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setSheet(false); });
  desktop.addEventListener("change", () => setSheet(false));

  choose("ア");

  /* Quick check */
  const ACCEPT = { "シ": ["shi", "si"], "チ": ["chi", "ti"], "ツ": ["tsu", "tu"], "フ": ["fu", "hu"], "ヲ": ["o", "wo"], "ン": ["n", "nn"] };
  const qChar = byId("qChar");
  const qInput = byId("qInput");
  const qFeedback = byId("qFeedback");
  let question = "ア";
  let right = 0;
  let asked = 0;
  let streak = 0;

  const nextQuestion = () => {
    let pick;
    do { pick = ORDER[Math.floor(Math.random() * ORDER.length)]; } while (pick === question);
    question = pick;
    qChar.textContent = pick;
    qInput.value = "";
  };

  byId("qForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const answer = qInput.value.trim().toLowerCase();
    if (!answer) return;
    const reading = INFO[question][0];
    const ok = (ACCEPT[question] || [reading]).includes(answer);
    asked += 1;
    if (ok) { right += 1; streak += 1; } else { streak = 0; }
    qFeedback.textContent = ok ? "Correct. " + question + " is " + reading + "." : "Not quite. " + question + " is read " + reading + ".";
    qFeedback.className = "check-feedback " + (ok ? "is-right" : "is-wrong");
    byId("qScore").textContent = right + " of " + asked + " correct";
    byId("qStreak").textContent = streak > 1 ? streak + " in a row" : "";
    nextQuestion();
    qInput.focus();
  });

  byId("qListen").addEventListener("click", () => speak(question));
  nextQuestion();
})();
