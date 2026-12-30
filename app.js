/* مدينة الضوء: منطق التطبيق */
"use strict";

/* ========== 1. تجهيز البيانات ========== */
const UNITS = window.UNITS.map((u, id) => ({
  ...u, id,
  words: u.words.trim().split("\n").map(line => {
    const [en, ar, emoji, ex, exAr] = line.split("|");
    return { en, ar, emoji, ex, exAr };
  })
}));
const ALL_WORDS = UNITS.flatMap(u => u.words);
const LEVELS = { 1: "المستوى الأول: من الصفر", 2: "المستوى الثاني: الأساسيات", 3: "المستوى الثالث: الانطلاق" };
const STATIONS = [
  { key: "discover", icon: "🔎", name: "الاكتشاف", note: "بطاقات الكلمات مع النطق والأمثلة" },
  { key: "listen",   icon: "🎧", name: "الاستماع", note: "اسمع ثم اختر" },
  { key: "write",    icon: "✍️", name: "الكتابة", note: "اكتب الكلمة بنفسك" },
  { key: "build",    icon: "🧩", name: "ورشة الجمل", note: "ركّب الجملة قطعة قطعة" },
  { key: "grammar",  icon: "⚙️", name: "القواعد", note: "شرح بسيط ثم تحدٍّ" },
  { key: "story",    icon: "📖", name: "القراءة", note: "قصة قصيرة وأسئلة" }
];

/* ========== 2. حفظ التقدم ========== */
const SAVE_KEY = "lightCity.v1";
const fresh = () => ({ xp: 0, streak: 0, lastDay: "", done: {}, words: {}, openAll: false });
let state = fresh();
try { state = Object.assign(fresh(), JSON.parse(localStorage.getItem(SAVE_KEY) || "{}")); } catch (e) {}
const save = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {} };
const dayString = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

function touchStreak() {
  const today = dayString();
  if (state.lastDay === today) return;
  const y = new Date(); y.setDate(y.getDate() - 1);
  state.streak = state.lastDay === dayString(y) ? state.streak + 1 : 1;
  state.lastDay = today;
}

/* مراجعة متباعدة: كل كلمة لها صندوق من 0 إلى 5 وموعد مراجعة */
const GAPS = [0, 1, 2, 4, 8, 16]; // بالأيام
function gradeWord(en, ok) {
  const w = state.words[en] || { box: 0, due: 0 };
  w.box = ok ? Math.min(w.box + 1, 5) : 0;
  w.due = Date.now() + GAPS[w.box] * 864e5;
  state.words[en] = w;
}
const shadows = () => ALL_WORDS.filter(w => state.words[w.en] && state.words[w.en].due <= Date.now());

/* ========== 3. أدوات مساعدة ========== */
const app = document.getElementById("app");
const $ = sel => app.querySelector(sel);
const $$ = sel => [...app.querySelectorAll(sel)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const en = s => `<span class="en" lang="en" dir="ltr">${esc(s)}</span>`;
const norm = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[.,!?"]/g, "").replace(/\s+/g, " ").trim();
function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
let toastTimer;
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2500);
}
function speak(text, slow) {
  if (!("speechSynthesis" in window)) return toast("جهازك لا يدعم النطق الصوتي");
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US"; u.rate = slow ? 0.55 : 0.9;
  speechSynthesis.speak(u);
}
const speakButtons = text => `<div class="center">
  <button class="speak" data-say="${esc(text)}">🔊 استمع</button>
  <button class="speak" data-say="${esc(text)}" data-slow="1">🐢 ببطء</button></div>`;
app.addEventListener("click", e => {
  const b = e.target.closest("[data-say]");
  if (b) { e.stopPropagation(); speak(b.dataset.say, b.dataset.slow); }
});

function header(title, back) {
  const top = document.getElementById("top");
  top.innerHTML = (back ? `<button id="back">➜ رجوع</button>` : "") + `<b>${esc(title)}</b>
    <span class="stats"><span>🔥 ${state.streak}</span><span>⚡ ${state.xp}</span></span>`;
  if (back) top.querySelector("#back").onclick = back;
}
function screen(html) { app.innerHTML = html; window.scrollTo(0, 0); }

/* ========== 4. المدينة (الشاشة الرئيسية) ========== */
const doneCount = u => STATIONS.filter(s => state.done[`${u.id}.${s.key}`]).length;
const isOpen = u => state.openAll || u.id === 0 || doneCount(UNITS[u.id - 1]) >= 4;
const learned = u => u.words.filter(w => (state.words[w.en] || {}).box > 0).length;

function home() {
  header("مدينة الضوء");
  const lit = UNITS.reduce((n, u) => n + learned(u), 0);
  const due = shadows().length;
  let html = `<section class="hero"><h2>أضئ مدينتك</h2>
    <p>أضأت <b>${lit}</b> من ${ALL_WORDS.length} كلمة.</p>
    <div class="skyline">${UNITS.map((u, i) => `<i style="height:${35 + (i * 37) % 60}%;--glow:${learned(u) / u.words.length}"></i>`).join("")}</div></section>
    <button class="btn" id="review" ${due ? "" : "disabled"}>👻 طارد الظلال (${due} كلمة للمراجعة)</button>`;
  [1, 2, 3].forEach(lv => {
    html += `<h3 class="level-title">${LEVELS[lv]}</h3><div class="city">` +
      UNITS.filter(u => u.level === lv).map(u => {
        const open = isOpen(u), on = Math.round(learned(u) / u.words.length * 16);
        return `<button class="building ${open ? "" : "locked"}" data-unit="${u.id}">
          <span class="icon">${open ? u.icon : "🔒"}</span><b>${u.ar}</b><br><span class="muted">${en(u.en)}</span>
          <div class="windows">${Array.from({ length: 16 }, (_, i) => `<i class="${i < on ? "on" : ""}"></i>`).join("")}</div></button>`;
      }).join("") + `</div>`;
  });
  html += `<h3 class="level-title">الإعدادات</h3>
    <button class="btn alt" id="openAll">${state.openAll ? "🔒 العودة إلى الفتح بالتدرج" : "🔓 فتح كل المباني"}</button>
    <button class="btn alt" id="export">📤 نسخ رمز حفظ التقدم</button>
    <button class="btn alt" id="import">📥 استرجاع التقدم من رمز</button>`;
  screen(html);
  $$("[data-unit]").forEach(b => b.onclick = () => {
    const u = UNITS[b.dataset.unit];
    isOpen(u) ? unit(u) : toast("أكمل 4 محطات في المبنى السابق أولًا");
  });
  $("#review").onclick = review;
  $("#openAll").onclick = () => { state.openAll = !state.openAll; save(); home(); };
  $("#export").onclick = () => {
    const code = JSON.stringify(state);
    if (navigator.clipboard) navigator.clipboard.writeText(code).then(() => toast("تم النسخ، احفظه في ملاحظاتك"), () => prompt("انسخ الرمز:", code));
    else prompt("انسخ الرمز:", code);
  };
  $("#import").onclick = () => {
    const code = prompt("الصق رمز التقدم هنا:");
    if (!code) return;
    try {
      const data = JSON.parse(code);
      if (typeof data.xp !== "number" || typeof data.words !== "object") throw 0;
      state = Object.assign(fresh(), data); save(); home(); toast("تم استرجاع تقدمك");
    } catch (e) { toast("الرمز غير صحيح"); }
  };
}

function unit(u) {
  header(u.ar, home);
  screen(`<div class="card center"><span class="emoji">${u.icon}</span><h2>${en(u.en)}</h2>
    <p class="muted">${u.words.length} كلمة · أنجزت ${doneCount(u)} من ${STATIONS.length} محطات</p></div>` +
    STATIONS.map(s => `<button class="station" data-station="${s.key}"><span>${s.icon}</span>
      <span><b>${s.name}</b><br><span class="muted">${s.note}</span></span>
      <span class="done">${state.done[`${u.id}.${s.key}`] ? "✔" : ""}</span></button>`).join(""));
  $$("[data-station]").forEach(b => b.onclick = () => start(u, b.dataset.station));
}

/* ========== 5. محرك الجولة ========== */
/* كل تمرين دالة ترسم السؤال ثم تستدعي finish(صحيح/خطأ) */
function session(title, tasks, back, onComplete) {
  const queue = [...tasks];
  const total = tasks.length;
  let solved = 0, mistakes = 0;
  const retried = new Map(); // عدد مرات الخطأ في كل تمرين

  function next() {
    header(title, back);
    if (!queue.length) return end();
    const task = queue.shift();
    screen(`<div class="bar"><i style="width:${solved / total * 100}%"></i></div><div id="stage"></div>`);
    task.draw($("#stage"), (ok, correction) => {
      if (task.word) gradeWord(task.word, ok && !retried.has(task));
      if (ok) { solved++; state.xp += 5; }
      else {
        mistakes++;
        retried.set(task, (retried.get(task) || 0) + 1);
        if (retried.get(task) < 3) queue.push(task); // يعود الخطأ لاحقًا، مرتين على الأكثر
        else solved++;
      }
      touchStreak(); save();
      const box = document.createElement("div");
      box.className = "feedback " + (ok ? "good" : "bad");
      box.innerHTML = `<b>${ok ? "أحسنت! ✨" : retried.get(task) < 3 ? "ليس بعد، سيعود هذا السؤال" : "لا بأس، ستراه في المراجعة"}</b><div>${correction || ""}</div>
        <button class="btn">التالي</button>`;
      $("#stage").appendChild(box);
      box.querySelector("button").onclick = next;
      box.scrollIntoView({ block: "nearest" });
    });
  }
  function end() {
    if (onComplete) onComplete();
    save(); header(title, back);
    screen(`<div class="card center"><span class="emoji">🎆</span><h2>أضأت المحطة!</h2>
      <p>أنهيت ${total} تمرينًا، وعدد الأخطاء: ${mistakes}</p><button class="btn" id="ok">متابعة</button></div>`);
    $("#ok").onclick = back;
  }
  next();
}

/* ========== 6. أنواع التمارين ========== */
function choiceTask({ prompt, options, answer, say, word, explain }) {
  return {
    word,
    draw(stage, finish) {
      stage.innerHTML = `<div class="card center">${prompt}</div>` +
        shuffle(options).map(o => `<button class="option" data-v="${esc(o)}"><bdi>${esc(o)}</bdi></button>`).join("");
      if (say) speak(say);
      stage.querySelectorAll(".option").forEach(b => b.onclick = () => {
        const ok = b.dataset.v === answer;
        stage.querySelectorAll(".option").forEach(x => {
          x.disabled = true;
          if (x.dataset.v === answer) x.classList.add("good");
        });
        if (!ok) b.classList.add("bad");
        finish(ok, explain);
      });
    }
  };
}

function others(word, field, pool, n = 3) {
  const values = shuffle(pool.map(w => w[field]).filter(v => v !== word[field]));
  return [...new Set(values)].slice(0, n);
}

function listenTask(word, pool) {
  return choiceTask({
    word: word.en, say: word.en,
    prompt: `<p>ماذا سمعت؟ اختر المعنى</p>${speakButtons(word.en)}`,
    options: [word.ar, ...others(word, "ar", pool)], answer: word.ar,
    explain: `${en(word.en)} = ${esc(word.ar)}`
  });
}
function meaningTask(word, pool) {
  return choiceTask({
    word: word.en,
    prompt: `<span class="emoji">${word.emoji}</span><p>كيف نقول «${esc(word.ar)}»؟</p>`,
    options: [word.en, ...others(word, "en", pool)], answer: word.en,
    explain: `${en(word.ex)}<br>${esc(word.exAr)}`
  });
}
function writeTask(word) {
  return {
    word: word.en,
    draw(stage, finish) {
      const hint = word.en[0] + " " + word.en.slice(1).replace(/[^ ]/g, "_ ");
      stage.innerHTML = `<div class="card center"><span class="emoji">${word.emoji}</span>
        <h2>${esc(word.ar)}</h2><p class="muted">تلميح: ${en(hint)}</p>${speakButtons(word.en)}</div>
        <form><input class="field" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="اكتب الكلمة بالإنجليزية">
        <button class="btn">تحقق</button></form>`;
      stage.querySelector("form").onsubmit = e => {
        e.preventDefault();
        const input = stage.querySelector("input");
        if (!input.value.trim() || input.disabled) return;
        input.disabled = true;
        stage.querySelector("form button").disabled = true;
        speak(word.en);
        finish(norm(input.value) === norm(word.en), `الكتابة الصحيحة: ${en(word.en)}`);
      };
    }
  };
}
function buildTask(word, pool) {
  return {
    draw(stage, finish) {
      const target = word.ex.replace(/[.,!?"]/g, "").split(" ");
      const have = new Set(target.map(t => t.toLowerCase()));
      const extra = shuffle(pool.flatMap(w => w.ex.replace(/[.,!?"]/g, "").split(" ")))
        .find(t => !have.has(t.toLowerCase()));
      const tiles = shuffle(extra ? [...target, extra] : target);
      const picked = [];
      stage.innerHTML = `<div class="card center"><p>ركّب هذه الجملة بالإنجليزية:</p><h2>${esc(word.exAr)}</h2></div>
        <div class="tiles answer"></div>
        <div class="tiles bank">${tiles.map((t, i) => `<button class="tile" data-i="${i}">${esc(t)}</button>`).join("")}</div>
        <button class="btn" id="check" disabled>تحقق</button>`;
      const answer = stage.querySelector(".answer");
      const bank = [...stage.querySelectorAll(".bank .tile")];
      const check = stage.querySelector("#check");
      let locked = false;
      const paint = () => {
        answer.innerHTML = picked.map((i, p) => `<button class="tile" data-p="${p}">${esc(tiles[i])}</button>`).join("");
        bank.forEach((b, i) => b.disabled = picked.includes(i));
        check.disabled = !picked.length;
        answer.querySelectorAll("button").forEach(b => b.onclick = () => {
          if (locked) return;
          picked.splice(Number(b.dataset.p), 1); paint();
        });
      };
      bank.forEach((b, i) => b.onclick = () => { if (!locked) { picked.push(i); paint(); } });
      check.onclick = () => {
        locked = true; check.disabled = true;
        const ok = norm(picked.map(i => tiles[i]).join(" ")) === norm(word.ex);
        speak(word.ex);
        finish(ok, en(word.ex));
      };
    }
  };
}

/* ========== 7. المحطات ========== */
function complete(u, key) {
  return () => {
    if (!state.done[`${u.id}.${key}`]) state.xp += 20;
    state.done[`${u.id}.${key}`] = true;
  };
}
function start(u, key) {
  const back = () => unit(u);
  const sample = n => shuffle(u.words).slice(0, n);
  if (key === "discover") return discover(u, 0);
  if (key === "grammar") return grammar(u);
  if (key === "story") return story(u);
  let tasks;
  if (key === "listen") tasks = sample(10).map(w => listenTask(w, u.words));
  if (key === "write") tasks = sample(8).map(writeTask);
  if (key === "build") tasks = sample(8).map(w => buildTask(w, u.words));
  session(STATIONS.find(s => s.key === key).name, tasks, back, complete(u, key));
}

/* الاكتشاف: مجموعات من 6 كلمات، ثم اختبار صغير لكل مجموعة */
function discover(u, from) {
  const group = u.words.slice(from, from + 6);
  let i = 0;
  function card() {
    const w = group[i];
    header("الاكتشاف", () => unit(u));
    screen(`<div class="bar"><i style="width:${(from + i) / u.words.length * 100}%"></i></div>
      <div class="flip" tabindex="0" role="button" aria-label="اقلب البطاقة"><div class="inner">
        <div class="face card"><span class="emoji">${w.emoji}</span><div class="big">${esc(w.en)}</div>
          ${speakButtons(w.en)}<p class="muted">المس البطاقة لترى المعنى</p></div>
        <div class="face back card"><h2>${esc(w.ar)}</h2><p>${en(w.ex)}</p><p>${esc(w.exAr)}</p>${speakButtons(w.ex)}</div>
      </div></div>
      <button class="btn" id="next">${i === group.length - 1 ? "اختبرني" : "الكلمة التالية"}</button>`);
    const flip = $(".flip");
    flip.onclick = () => flip.classList.toggle("turned");
    flip.onkeydown = e => { if (e.key === "Enter" && e.target === flip) flip.click(); };
    speak(w.en);
    $("#next").onclick = () => {
      if (++i < group.length) return card();
      const more = from + 6 < u.words.length;
      session("اختبار المجموعة", shuffle(group).map(x => meaningTask(x, u.words)),
        () => (more && seenAll()) ? discover(u, from + 6) : unit(u),
        () => { finished = true; if (!more) complete(u, "discover")(); });
    };
  }
  let finished = false;
  const seenAll = () => finished;
  card();
}

function grammar(u) {
  const g = u.grammar;
  header("القواعد", () => unit(u));
  screen(`<div class="card"><h2>${esc(g.title)}</h2><ul class="rules">${g.explain.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
    <div class="card">${g.examples.map(([e, a]) => `<div class="story-line">${en(e)}<span class="muted">${esc(a)}</span>
      <button class="speak" data-say="${esc(e)}" aria-label="استمع">🔊</button></div>`).join("")}</div>
    <button class="btn" id="go">ابدأ التحدي</button>`);
  $("#go").onclick = () => session("تحدي القواعد", g.quiz.map(([q, right, a, b, why]) => {
    const arabic = /[\u0600-\u06FF]/.test(q);
    return choiceTask({
      prompt: arabic ? `<h2>${esc(q)}</h2>` : `<div class="big">${esc(q)}</div>`,
      options: [right, a, b], answer: right, explain: esc(why)
    });
  }), () => unit(u), complete(u, "grammar"));
}

function story(u) {
  const s = u.story;
  header("القراءة", () => unit(u));
  screen(`<div class="card"><h2 class="center">${en(s.title)}</h2>
    ${speakButtons(s.lines.map(l => l[0]).join(" "))}
    ${s.lines.map(([e, a], i) => `<div class="story-line">${en(e)}
      <button class="speak" data-say="${esc(e)}" aria-label="استمع">🔊</button>
      <button class="speak" data-tr="${i}">ترجمة</button><div class="muted" hidden>${esc(a)}</div></div>`).join("")}
    </div><button class="btn" id="go">أجب عن الأسئلة</button>`);
  $$("[data-tr]").forEach(b => b.onclick = () => {
    const t = b.nextElementSibling; t.hidden = !t.hidden;
  });
  $("#go").onclick = () => session("أسئلة القصة", s.quiz.map(([q, right, a, b]) => choiceTask({
    prompt: `<div class="en"><h2>${esc(q)}</h2></div>`, options: [right, a, b], answer: right
  })), () => unit(u), complete(u, "story"));
}

/* طارد الظلال: مراجعة الكلمات التي حان موعدها */
function review() {
  const tasks = shuffle(shadows()).slice(0, 12).map((w, i) => {
    const pool = UNITS.find(u => u.words.includes(w)).words;
    return [meaningTask(w, pool), listenTask(w, pool), writeTask(w)][i % 3];
  });
  if (tasks.length) session("طارد الظلال 👻", tasks, home);
}

/* ========== 8. التشغيل ========== */
home();
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
