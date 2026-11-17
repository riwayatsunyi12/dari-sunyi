(() => {
  const UNITS = window.UNITS;
  const PASS = 70; // skor minimal (%) untuk membuka unit berikutnya
  const KEY = "belajar-inggris:v1";
  const $app = document.getElementById("app");

  // ---------- Penyimpanan progres ----------
  const load = () => {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
  };
  let state = Object.assign({ xp: 0, best: {}, streak: 0, lastDay: null }, load());
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };

  const today = () => new Date().toISOString().slice(0, 10);
  function touchStreak() {
    const t = today();
    if (state.lastDay === t) return;
    const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    state.streak = state.lastDay === y ? state.streak + 1 : 1;
    state.lastDay = t;
  }

  function renderStats() {
    document.getElementById("xp").textContent = state.xp;
    document.getElementById("streak").textContent = state.streak;
  }

  // ---------- Utilitas ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a, n) => shuffle(a).slice(0, n);

  let voice = null;
  function chooseVoice() {
    const vs = window.speechSynthesis ? speechSynthesis.getVoices() : [];
    voice = vs.find((v) => /en[-_]US/i.test(v.lang)) || vs.find((v) => /^en/i.test(v.lang)) || null;
  }
  if (window.speechSynthesis) { chooseVoice(); speechSynthesis.onvoiceschanged = chooseVoice; }
  function speak(text, rate = 0.85) {
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US"; u.rate = rate;
    if (voice) u.voice = voice;
    speechSynthesis.speak(u);
  }

  const unlocked = (i) => i === 0 || (state.best[UNITS[i - 1].id] || 0) >= PASS;

  // ---------- Beranda ----------
  function home() {
    const passed = UNITS.filter((u) => (state.best[u.id] || 0) >= PASS).length;
    const pct = Math.round((passed / UNITS.length) * 100);
    $app.innerHTML = `
      <h1>Halo! Mulai dari nol 👋</h1>
      <p class="sub">Pelajari kosakata, dengarkan cara bacanya, lalu uji dirimu. Skor ≥ ${PASS}% membuka unit berikutnya.</p>
      <div class="progress" aria-label="Progres keseluruhan"><i style="width:${pct}%"></i></div>
      <p class="counter">${passed} dari ${UNITS.length} unit selesai</p>
      <h2>Unit Pelajaran</h2>
      <div class="units">
        ${UNITS.map((u, i) => {
          const best = state.best[u.id];
          const open = unlocked(i);
          const badge = !open ? "🔒 Terkunci" : best >= PASS ? `✓ ${best}%` : best != null ? `${best}%` : "Baru";
          return `<button class="unit" data-i="${i}" ${open ? "" : "disabled"}>
            <span class="ico">${u.emoji}</span>
            <span class="meta"><div class="t">${i + 1}. ${esc(u.title)}</div><div class="d">${esc(u.desc)}</div></span>
            <span class="badge ${best >= PASS ? "ok" : ""}">${badge}</span>
          </button>`;
        }).join("")}
      </div>`;
    $app.querySelectorAll(".unit").forEach((b) => b.addEventListener("click", () => learn(+b.dataset.i)));
  }

  // ---------- Mode belajar (kartu) ----------
  function learn(ui, idx = 0) {
    const u = UNITS[ui];
    const w = u.words[idx];
    const last = idx === u.words.length - 1;
    $app.innerHTML = `
      <h1>${u.emoji} ${esc(u.title)}</h1>
      ${idx === 0 ? `<p class="note">💡 ${esc(u.note)}</p>` : ""}
      <div class="progress"><i style="width:${((idx + 1) / u.words.length) * 100}%"></i></div>
      <p class="counter">Kata ${idx + 1} dari ${u.words.length}</p>
      <div class="flash">
        <div class="en">${esc(w.en)}</div>
        <div class="say">dibaca: /${esc(w.say)}/</div>
        <button class="speak" id="sp" aria-label="Dengarkan">🔊</button>
        <div class="id">${esc(w.id)}</div>
        <div class="ex">"${esc(w.ex)}" <button class="btn" id="spEx" style="padding:4px 10px;margin-left:4px" aria-label="Dengarkan contoh">🔊</button></div>
      </div>
      <div class="row">
        <button class="btn" id="prev" ${idx === 0 ? "disabled" : ""}>← Sebelumnya</button>
        <button class="btn primary" id="next">${last ? "Mulai Kuis →" : "Berikutnya →"}</button>
      </div>
      <div class="row"><button class="btn" id="skip">Langsung ke kuis</button></div>`;
    speak(w.en);
    $app.querySelector("#sp").onclick = () => speak(w.en);
    $app.querySelector("#spEx").onclick = () => speak(w.ex, 0.9);
    $app.querySelector("#prev").onclick = () => learn(ui, idx - 1);
    $app.querySelector("#next").onclick = () => (last ? quiz(ui) : learn(ui, idx + 1));
    $app.querySelector("#skip").onclick = () => quiz(ui);
  }

  // ---------- Kuis ----------
  function buildQuestions(u) {
    const qs = [];
    const words = u.words;
    pick(words, Math.min(8, words.length)).forEach((w, k) => {
      const others = pick(words.filter((x) => x !== w), 3);
      const type = u.listenOnly ? "listen" : ["en-id", "id-en", "listen"][k % 3];
      if (type === "en-id") {
        qs.push({ prompt: w.en, hint: "Apa artinya?", answer: w.id, opts: shuffle([w, ...others].map((x) => x.id)), audio: w.en });
      } else if (type === "id-en") {
        qs.push({ prompt: w.id, hint: "Apa bahasa Inggrisnya?", answer: w.en, opts: shuffle([w, ...others].map((x) => x.en)), audio: null, sayAnswer: true });
      } else {
        qs.push({ prompt: "🔊", hint: "Dengarkan, lalu pilih yang kamu dengar.", answer: w.en, opts: shuffle([w, ...others].map((x) => x.en)), audio: w.en, listen: true });
      }
    });
    (u.fill ? pick(u.fill, 4) : []).forEach((f) => {
      qs.push({ prompt: f.q, hint: `Lengkapi kalimat — artinya: "${f.id}"`, answer: f.a, opts: f.opts, audio: null, full: f.q.replace("___", f.a) });
    });
    return shuffle(qs);
  }

  function quiz(ui) {
    const u = UNITS[ui];
    const qs = buildQuestions(u);
    let i = 0, correct = 0;

    function show() {
      const q = qs[i];
      $app.innerHTML = `
        <h1>Kuis: ${esc(u.title)}</h1>
        <div class="progress"><i style="width:${(i / qs.length) * 100}%"></i></div>
        <p class="counter">Soal ${i + 1} dari ${qs.length}</p>
        <div class="q">${q.listen ? `<button class="speak" id="sp" aria-label="Putar ulang">🔊</button>` : esc(q.prompt)}
          ${q.audio && !q.listen ? `<button class="btn" id="sp" style="padding:4px 10px;vertical-align:middle" aria-label="Dengarkan">🔊</button>` : ""}</div>
        <p class="hint">${esc(q.hint)}</p>
        <div class="opts">${q.opts.map((o) => `<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div>
        <div id="fb"></div>`;
      const sp = $app.querySelector("#sp");
      if (sp) { sp.onclick = () => speak(q.audio); speak(q.audio); }
      $app.querySelectorAll(".opt").forEach((b) => b.addEventListener("click", () => answer(b, q)));
    }

    function answer(btn, q) {
      const ok = btn.dataset.o === q.answer;
      if (ok) correct++;
      $app.querySelectorAll(".opt").forEach((b) => {
        b.disabled = true;
        if (b.dataset.o === q.answer) b.classList.add("correct");
      });
      if (!ok) btn.classList.add("wrong");
      if (q.full) speak(q.full, 0.9); else if (q.sayAnswer || q.listen) speak(q.answer);
      const fb = $app.querySelector("#fb");
      fb.innerHTML = `<div class="feedback ${ok ? "good" : "bad"}">${ok ? "Benar! 🎉" : `Kurang tepat. Jawaban: <b>${esc(q.answer)}</b>`}</div>
        <button class="btn primary wide" id="go">${i === qs.length - 1 ? "Lihat Hasil" : "Lanjut →"}</button>`;
      const go = fb.querySelector("#go");
      go.focus();
      go.onclick = () => { i++; i < qs.length ? show() : finish(); };
    }

    function finish() {
      const score = Math.round((correct / qs.length) * 100);
      const gained = correct * 10;
      const prev = state.best[u.id];
      state.best[u.id] = Math.max(prev || 0, score);
      state.xp += gained;
      touchStreak();
      save(); renderStats();
      const pass = score >= PASS;
      const hasNext = ui < UNITS.length - 1;
      $app.innerHTML = `
        <div class="result">
          <div class="big">${pass ? "🏆" : "💪"}</div>
          <div class="score">${score}%</div>
          <p>${correct} dari ${qs.length} benar · +${gained} XP</p>
          <p class="sub">${pass ? (hasNext ? "Hebat! Unit berikutnya sudah terbuka." : "Luar biasa! Kamu menyelesaikan semua unit.") : `Butuh ${PASS}% untuk lanjut. Ulangi kartunya lalu coba lagi!`}</p>
          <div class="row">
            <button class="btn" id="again">Ulangi Kuis</button>
            ${pass && hasNext ? `<button class="btn primary" id="next">Unit Berikutnya →</button>` : `<button class="btn primary" id="review">Pelajari Lagi</button>`}
          </div>
          <div class="row"><button class="btn" id="home">Kembali ke Beranda</button></div>
        </div>`;
      $app.querySelector("#again").onclick = () => quiz(ui);
      $app.querySelector("#home").onclick = home;
      const n = $app.querySelector("#next"); if (n) n.onclick = () => learn(ui + 1);
      const r = $app.querySelector("#review"); if (r) r.onclick = () => learn(ui);
    }

    show();
  }

  document.getElementById("homeBtn").onclick = home;
  renderStats();
  home();
})();
