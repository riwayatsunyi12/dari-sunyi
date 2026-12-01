(() => {
  const UNITS = window.UNITS;
  const PASS = 70; // skor minimal (%) untuk membuka unit berikutnya
  const KEY = "belajar-inggris:v1";
  const $app = document.getElementById("app");

  // ---------- Penyimpanan progres ----------
  const load = () => {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
  };
  // weak: { "unitId|kata": jumlahSalah } — kata yang perlu diulang
  let state = Object.assign({ xp: 0, best: {}, streak: 0, lastDay: null, weak: {} }, load());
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
  const wordKey = (u, w) => `${u.id}|${w.en}`;

  // Cari kembali kata dari kuncinya (untuk mode "Kata Sulit")
  const WORD_INDEX = {};
  UNITS.forEach((u) => u.words.forEach((w) => { WORD_INDEX[wordKey(u, w)] = { u, w }; }));
  const weakList = () => Object.keys(state.weak).filter((k) => WORD_INDEX[k]);

  // ---------- Suara (text-to-speech) ----------
  let voice = null;
  function chooseVoice() {
    const vs = window.speechSynthesis ? speechSynthesis.getVoices() : [];
    voice = vs.find((v) => /en[-_]US/i.test(v.lang)) || vs.find((v) => /^en/i.test(v.lang)) || null;
  }
  if (window.speechSynthesis) { chooseVoice(); speechSynthesis.onvoiceschanged = chooseVoice; }
  function speak(text, rate = 0.85) {
    if (!window.speechSynthesis) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US"; u.rate = rate;
      if (voice) u.voice = voice;
      speechSynthesis.speak(u);
    } catch { /* suara tidak tersedia — aplikasi tetap jalan */ }
  }

  // ---------- Latihan bicara (speech recognition) ----------
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim();
  // Kemiripan 0..1 berbasis jarak edit (Levenshtein)
  function similarity(a, b) {
    a = norm(a); b = norm(b);
    if (!a || !b) return 0;
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++)
      for (let j = 1; j <= b.length; j++)
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return 1 - d[a.length][b.length] / Math.max(a.length, b.length);
  }
  function listenFor(target, $out, $btn) {
    const r = new Recognition();
    r.lang = "en-US"; r.interimResults = false; r.maxAlternatives = 5;
    $btn.disabled = true; $btn.textContent = "🎙️ Mendengarkan…";
    $out.className = "feedback"; $out.textContent = "Silakan ucapkan sekarang…";
    let done = false;
    r.onresult = (e) => {
      done = true;
      const alts = Array.from(e.results[0]).map((a) => a.transcript);
      const best = alts.reduce((m, t) => (similarity(t, target) > similarity(m, target) ? t : m), alts[0]);
      const score = Math.round(similarity(best, target) * 100);
      const good = score >= 80;
      $out.className = `feedback ${good ? "good" : "bad"}`;
      $out.innerHTML = good
        ? `Bagus! 🎉 Terdengar: "<b>${esc(best)}</b>" (${score}%)`
        : `Terdengar: "<b>${esc(best)}</b>" (${score}%). Dengarkan 🔊 lalu coba lagi.`;
      if (good) { state.xp += 2; save(); renderStats(); }
    };
    r.onerror = (e) => {
      done = true;
      $out.className = "feedback bad";
      $out.textContent = e.error === "not-allowed" ? "Izin mikrofon ditolak. Aktifkan di pengaturan browser." : "Suara tidak terdengar. Coba lagi.";
    };
    r.onend = () => {
      $btn.disabled = false; $btn.textContent = "🎤 Ucapkan";
      if (!done) { $out.className = "feedback bad"; $out.textContent = "Suara tidak terdengar. Coba lagi."; }
    };
    try { r.start(); } catch { r.onend(); }
  }

  const unlocked = (i) => i === 0 || (state.best[UNITS[i - 1].id] || 0) >= PASS;

  // ---------- Beranda ----------
  function home() {
    const passed = UNITS.filter((u) => (state.best[u.id] || 0) >= PASS).length;
    const pct = Math.round((passed / UNITS.length) * 100);
    const weak = weakList();
    $app.innerHTML = `
      <h1>Halo! Mulai dari nol 👋</h1>
      <p class="sub">Pelajari kosakata, dengarkan cara bacanya, lalu uji dirimu. Skor ≥ ${PASS}% membuka unit berikutnya.</p>
      <div class="progress" aria-label="Progres keseluruhan"><i style="width:${pct}%"></i></div>
      <p class="counter">${passed} dari ${UNITS.length} unit selesai</p>
      ${weak.length ? `
        <button class="unit review" id="review">
          <span class="ico">📝</span>
          <span class="meta"><div class="t">Ulangi Kata Sulit</div><div class="d">Kata yang pernah kamu jawab salah</div></span>
          <span class="badge warn">${weak.length} kata</span>
        </button>` : ""}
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
      </div>
      <p class="foot"><button class="link" id="reset">Atur ulang progres</button></p>`;
    $app.querySelectorAll(".unit[data-i]").forEach((b) => b.addEventListener("click", () => learn(+b.dataset.i)));
    const rv = $app.querySelector("#review"); if (rv) rv.onclick = review;
    $app.querySelector("#reset").onclick = () => {
      if (!confirm("Hapus semua progres, XP, dan streak?")) return;
      state = { xp: 0, best: {}, streak: 0, lastDay: null, weak: {} };
      save(); renderStats(); home();
    };
    window.scrollTo(0, 0);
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
        <div class="ex">"${esc(w.ex)}" <button class="btn mini" id="spEx" aria-label="Dengarkan contoh">🔊</button></div>
        ${Recognition && !u.listenOnly ? `<div class="talk">
          <button class="btn" id="mic">🎤 Ucapkan</button>
          <div id="micOut" class="feedback" hidden></div>
        </div>` : ""}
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
    const mic = $app.querySelector("#mic");
    if (mic) mic.onclick = () => { const o = $app.querySelector("#micOut"); o.hidden = false; listenFor(w.en, o, mic); };
  }

  // ---------- Pembuat soal ----------
  // items: [{u, w}] — kata yang diuji; pilihan pengecoh diambil dari unit kata tsb.
  function wordQuestions(items, listenOnly) {
    return items.map(({ u, w }, k) => {
      const others = pick(u.words.filter((x) => x !== w), 3);
      const type = listenOnly || u.listenOnly ? "listen" : ["en-id", "id-en", "listen"][k % 3];
      const key = wordKey(u, w);
      if (type === "en-id")
        return { key, prompt: w.en, hint: "Apa artinya?", answer: w.id, opts: shuffle([w, ...others].map((x) => x.id)), audio: w.en };
      if (type === "id-en")
        return { key, prompt: w.id, hint: "Apa bahasa Inggrisnya?", answer: w.en, opts: shuffle([w, ...others].map((x) => x.en)), sayAnswer: true };
      return { key, prompt: "🔊", hint: "Dengarkan, lalu pilih yang kamu dengar.", answer: w.en, opts: shuffle([w, ...others].map((x) => x.en)), audio: w.en, listen: true };
    });
  }
  const fillQuestions = (fills) =>
    fills.map((f) => ({ prompt: f.q, hint: `Lengkapi kalimat — artinya: "${f.id}"`, answer: f.a, opts: f.opts, full: f.q.replace("___", f.a) }));

  function quiz(ui) {
    const u = UNITS[ui];
    const items = pick(u.words, Math.min(8, u.words.length)).map((w) => ({ u, w }));
    const qs = shuffle([...wordQuestions(items), ...fillQuestions(u.fill ? pick(u.fill, 4) : [])]);
    runQuiz({ title: `Kuis: ${u.title}`, qs, ui });
  }

  function review() {
    const keys = weakList().sort((a, b) => state.weak[b] - state.weak[a]).slice(0, 10);
    const items = shuffle(keys.map((k) => WORD_INDEX[k]));
    runQuiz({ title: "📝 Ulangi Kata Sulit", qs: wordQuestions(items), ui: null });
  }

  // ---------- Jalannya kuis ----------
  function runQuiz({ title, qs, ui }) {
    let i = 0, correct = 0;

    function show() {
      const q = qs[i];
      $app.innerHTML = `
        <h1>${esc(title)}</h1>
        <div class="progress"><i style="width:${(i / qs.length) * 100}%"></i></div>
        <p class="counter">Soal ${i + 1} dari ${qs.length}</p>
        <div class="q">${q.listen ? `<button class="speak" id="sp" aria-label="Putar ulang">🔊</button>` : esc(q.prompt)}
          ${q.audio && !q.listen ? `<button class="btn mini" id="sp" aria-label="Dengarkan">🔊</button>` : ""}</div>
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
      // Catat kata sulit: salah → tambah; benar → kurangi sampai hilang
      if (q.key) {
        if (!ok) state.weak[q.key] = (state.weak[q.key] || 0) + 1;
        else if (state.weak[q.key] && --state.weak[q.key] <= 0) delete state.weak[q.key];
      }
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
      state.xp += gained;
      touchStreak();
      const isUnit = ui !== null;
      if (isUnit) state.best[UNITS[ui].id] = Math.max(state.best[UNITS[ui].id] || 0, score);
      save(); renderStats();
      const pass = score >= PASS;
      const hasNext = isUnit && ui < UNITS.length - 1;
      const left = weakList().length;
      let msg, actions;
      if (isUnit) {
        msg = pass ? (hasNext ? "Hebat! Unit berikutnya sudah terbuka." : "Luar biasa! Kamu menyelesaikan semua unit.") : `Butuh ${PASS}% untuk lanjut. Ulangi kartunya lalu coba lagi!`;
        actions = `<button class="btn" id="again">Ulangi Kuis</button>
          ${pass && hasNext ? `<button class="btn primary" id="next">Unit Berikutnya →</button>` : `<button class="btn primary" id="study">Pelajari Lagi</button>`}`;
      } else {
        msg = left ? `Masih ada ${left} kata sulit. Latihan sedikit lagi!` : "Semua kata sulit sudah kamu kuasai! 🎉";
        actions = left ? `<button class="btn primary" id="again">Latihan Lagi</button>` : "";
      }
      $app.innerHTML = `
        <div class="result">
          <div class="big">${pass ? "🏆" : "💪"}</div>
          <div class="score">${score}%</div>
          <p>${correct} dari ${qs.length} benar · +${gained} XP</p>
          <p class="sub">${msg}</p>
          <div class="row">${actions}</div>
          <div class="row"><button class="btn" id="home">Kembali ke Beranda</button></div>
        </div>`;
      const on = (id, fn) => { const el = $app.querySelector(id); if (el) el.onclick = fn; };
      on("#again", () => (isUnit ? quiz(ui) : review()));
      on("#next", () => learn(ui + 1));
      on("#study", () => learn(ui));
      on("#home", home);
    }

    show();
  }

  document.getElementById("homeBtn").onclick = home;
  renderStats();
  home();

  // Mode offline / bisa dipasang di HP (hanya jika dibuka lewat http/https)
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
