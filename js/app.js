/* Tampilan & alur aplikasi Dari Sunyi. */
{
  const L = window.L, G = window.GRAMMAR, P = window.PRON, D = window.DIALOGS, AIS = window.AI_SCENARIOS;
  const esc = L.esc;
  const $view = document.getElementById("view");

  // ---------- Ikon ----------
  const svg = (d, extra = "") => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
  const I = {
    home: svg('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>'),
    grammar: svg('<path d="M4 5h11a4 4 0 014 4v10H8a4 4 0 01-4-4z"/><path d="M8 9h7M8 13h5"/>'),
    pron: svg('<path d="M3 12h2M7 8v8M11 5v14M15 9v6M19 11v2"/>'),
    speak: svg('<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/>'),
    vocab: svg('<rect x="3" y="6" width="14" height="13" rx="2"/><path d="M7 3h12a2 2 0 012 2v11"/>'),
    play: svg('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/>'),
    mic: svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>'),
    stop: svg('<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>'),
    back: svg('<path d="M15 18l-6-6 6-6"/>'),
    check: svg('<path d="M5 12l5 5 9-10"/>'),
    x: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
    spark: svg('<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>'),
    flame: svg('<path d="M12 3c1 4 6 6 6 11a6 6 0 01-12 0c0-3 2-4 2-7 2 1 3 3 3 5 1-3 1-6 1-9z"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-7z"/>'),
    arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>')
  };

  // ---------- Kerangka ----------
  const TABS = [["home", "Beranda", I.home], ["grammar", "Grammar", I.grammar], ["pron", "Pelafalan", I.pron], ["speak", "Bicara", I.speak], ["vocab", "Kosakata", I.vocab]];
  const navHtml = (cls) => TABS.map(([id, label, ic]) => `<a href="#${id}" class="${cls}" data-tab="${id}">${ic}<span>${label}</span></a>`).join("");
  document.getElementById("sideNav").innerHTML = navHtml("nav-link");
  document.getElementById("tabbar").innerHTML = navHtml("tab-link");

  let current = null;
  function setTab(tab) { document.querySelectorAll("[data-tab]").forEach((a) => a.classList.toggle("active", a.dataset.tab === tab)); }
  function show(tab, html, opts = {}) {
    L.stopSay();
    if (L.mic.active()) L.mic.stop();
    setTab(tab);
    $view.innerHTML = html;
    if (!opts.keepScroll) window.scrollTo(0, 0);
    current = { live: !!opts.live, rerender: opts.rerender };
    return $view;
  }
  const on = (sel, fn, ev = "click", root = $view) => root.querySelectorAll(sel).forEach((el) => el.addEventListener(ev, (e) => fn(e, el)));
  const backBtn = (label, href) => `<a class="back" href="${href}">${I.back}<span>${esc(label)}</span></a>`;
  const playBtn = (text, cls = "", label = "Dengarkan") => `<button class="play ${cls}" data-say="${esc(text)}" aria-label="${label}">${I.play}</button>`;
  const bindPlay = (root = $view) => on("[data-say]", (e, el) => L.say(el.dataset.say, { slow: el.dataset.slow === "1" }), "click", root);
  const md = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");

  function renderStats() {
    const today = L.todayXp(), goal = L.state.goal, pct = Math.min(1, today / goal), streak = L.liveStreak();
    const ring = `<svg class="ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" class="ring-bg"/><circle cx="18" cy="18" r="15" class="ring-fg" stroke-dasharray="${(pct * 94.2).toFixed(1)} 94.2"/></svg>`;
    const html = `<div class="stat" title="Hari beruntun">${I.flame}<b>${streak}</b><span>hari</span></div><div class="stat" title="XP hari ini">${ring}<b>${today}</b><span>/ ${goal} XP</span></div>`;
    document.getElementById("sideStats").innerHTML = html;
    document.getElementById("topStats").innerHTML = html;
  }
  L.on("stats", renderStats);
  L.on("caps", () => { if (current && current.live && current.rerender) current.rerender(); });
  L.on("synced", () => { renderStats(); if (current && current.live && current.rerender) current.rerender(); });

  // ---------- Beranda ----------
  function levelInfo() {
    const a1 = G.filter((g) => g.lvl === "A1"), a2 = G.filter((g) => g.lvl === "A2");
    const d1 = a1.filter((g) => L.done.grammar(g.id)).length, d2 = a2.filter((g) => L.done.grammar(g.id)).length;
    if (d1 < a1.length) return { code: "A1", name: "Pemula", note: `${d1} dari ${a1.length} pelajaran A1 selesai` };
    if (d2 < a2.length) return { code: "A2", name: "Dasar", note: `A1 tuntas · ${d2} dari ${a2.length} pelajaran A2 selesai` };
    return { code: "B1", name: "Menengah", note: "A1 & A2 tuntas — siap naik ke B1" };
  }
  function greeting() { const h = new Date().getHours(); return h < 11 ? "Selamat pagi" : h < 15 ? "Selamat siang" : h < 19 ? "Selamat sore" : "Selamat malam"; }

  function home() {
    const st = L.srsStats(), lv = levelInfo();
    const nextG = G.find((g) => !L.done.grammar(g.id)), nextP = P.find((p) => !L.done.pron(p.id)), nextD = D.find((d) => !L.done.dialog(d.id));
    const gDone = G.filter((g) => L.done.grammar(g.id)).length, pDone = P.filter((p) => L.done.pron(p.id)).length, dDone = D.filter((d) => L.done.dialog(d.id)).length;
    const map = ["A1", "A2"].map((lvl) => `<div class="map-row"><span class="map-lvl">${lvl}</span><div class="map-cells">${G.filter((g) => g.lvl === lvl).map((g) => {
      const best = L.state.grammar[g.id]?.best, done = L.done.grammar(g.id), isNext = nextG && nextG.id === g.id;
      return `<button class="cell ${done ? "done" : best != null ? "tried" : ""} ${isNext ? "next" : ""}" data-lesson="${g.id}" title="${esc(g.title)}"><span>${G.indexOf(g) + 1}</span></button>`;
    }).join("")}</div></div>`).join("");
    const plan = [
      { ic: I.vocab, t: "Ulang kosakata", s: st.due + st.newLeft ? `${st.due} kartu jatuh tempo · ${st.newLeft} kata baru` : "Semua kartu beres hari ini", go: "vocab-review", done: !(st.due + st.newLeft) },
      nextG && { ic: I.grammar, t: `Grammar: ${nextG.title}`, s: nextG.sub, go: "lesson:" + nextG.id },
      nextP && { ic: I.pron, t: `Pelafalan: ${nextP.title}`, s: nextP.ipa, go: "pron:" + nextP.id },
      L.cap.ai ? { ic: I.spark, t: "Ngobrol 5 menit dengan Tutor AI", s: "Bicara bebas, setiap kalimat dikoreksi", go: "ai" } : nextD && { ic: I.speak, t: `Dialog: ${nextD.title}`, s: nextD.situation, go: "dialog:" + nextD.id }
    ].filter(Boolean);
    const skill = (label, n, total, sub) => `<div class="skill"><div class="skill-top"><span>${label}</span><b>${n}<small> / ${total}</small></b></div><div class="bar"><i style="width:${total ? (n / total) * 100 : 0}%"></i></div>${sub ? `<small class="muted">${sub}</small>` : ""}</div>`;
    show("home", `
      <section class="hero">
        <div class="hero-text">
          <h1>${greeting()}.</h1>
          <p class="lead">Level kamu sekarang <span class="lvl">${lv.code}</span> ${lv.name}. ${lv.note}.</p>
        </div>
        <div class="hero-goal">
          <div class="goal-num"><b>${L.todayXp()}</b><span>/ ${L.state.goal} XP hari ini</span></div>
          <div class="bar thick"><i style="width:${Math.min(100, (L.todayXp() / L.state.goal) * 100)}%"></i></div>
          <small class="muted">${L.liveStreak() ? `${L.liveStreak()} hari beruntun — jangan putus!` : "Kumpulkan XP hari ini untuk memulai streak."}</small>
        </div>
      </section>
      <section class="block">
        <div class="block-head"><h2>Peta grammar</h2><small class="muted">${gDone} / ${G.length} selesai · ketuk untuk membuka</small></div>
        <div class="map">${map}</div>
      </section>
      <div class="cols">
        <section class="block">
          <h2>Rencana hari ini</h2>
          <div class="plan">${plan.map((p) => `<button class="plan-row ${p.done ? "is-done" : ""}" data-go="${p.go}"><span class="plan-ic">${p.done ? I.check : p.ic}</span><span class="plan-txt"><b>${esc(p.t)}</b><small>${esc(p.s)}</small></span>${I.arrow}</button>`).join("")}</div>
        </section>
        <section class="block">
          <h2>Kemampuan</h2>
          ${skill("Grammar", gDone, G.length)}
          ${skill("Pelafalan", pDone, P.length)}
          ${skill("Dialog", dDone, D.length)}
          ${skill("Kosakata dikuasai", st.mastered, st.total, `${st.seen} kata sudah dipelajari`)}
        </section>
      </div>
      <footer class="foot">
        <span class="muted"><b>Dari Sunyi</b> — dari diam jadi fasih. Oleh mhmdfbyanto.<br>${L.cap.cloud ? "Progres tersinkron dengan akun Claude kamu." : "Progres tersimpan di browser ini."} Total ${L.state.xp} XP.</span>
        <button class="link" id="resetBtn">Atur ulang progres</button>
      </footer>`, { live: true, rerender: home });
    on("[data-lesson]", (e, el) => lesson(el.dataset.lesson));
    on("[data-go]", (e, el) => go(el.dataset.go));
    on("#resetBtn", (e, el) => {
      if (el.dataset.armed) { L.reset(); home(); return; }
      el.dataset.armed = "1"; el.textContent = "Yakin? Klik lagi untuk menghapus semua progres";
    });
  }
  function go(target) {
    const [k, id] = target.split(":");
    ({ "vocab-review": () => vocabReview(), lesson: () => lesson(id), pron: () => pronModule(id), dialog: () => dialog(id), ai: () => aiPick() })[k]();
  }

  // ---------- Grammar ----------
  function grammarList() {
    const rows = (lvl) => G.filter((g) => g.lvl === lvl).map((g) => {
      const best = L.state.grammar[g.id]?.best, done = L.done.grammar(g.id);
      return `<button class="row" data-lesson="${g.id}"><span class="row-num ${done ? "ok" : ""}">${done ? I.check : G.indexOf(g) + 1}</span><span class="row-txt"><b>${esc(g.title)}</b><small>${esc(g.sub)}</small></span><span class="row-meta">${best != null ? `${best}%` : ""}</span></button>`;
    }).join("");
    show("grammar", `
      <h1>Grammar</h1>
      <p class="lead">Dua puluh pelajaran inti dari A1 sampai A2, dijelaskan dalam bahasa Indonesia. Kerjakan berurutan; skor ≥ 80% menandai pelajaran selesai.</p>
      ${L.cap.ai ? `<button class="feature" id="checkBtn"><span class="feature-ic">${I.spark}</span><span><b>Periksa tulisanmu</b><small>Tulis kalimat bahasa Inggris apa saja, tutor AI mengoreksi dan menjelaskan kesalahannya.</small></span>${I.arrow}</button>` : ""}
      <h2 class="lvl-head"><span class="lvl">A1</span> Pemula</h2><div class="list">${rows("A1")}</div>
      <h2 class="lvl-head"><span class="lvl">A2</span> Dasar</h2><div class="list">${rows("A2")}</div>`, { live: true, rerender: grammarList });
    on("[data-lesson]", (e, el) => lesson(el.dataset.lesson));
    on("#checkBtn", writingCheck);
  }

  function lesson(id) {
    const g = G.find((x) => x.id === id), idx = G.indexOf(g), best = L.state.grammar[id]?.best;
    show("grammar", `
      ${backBtn("Semua pelajaran", "#grammar")}
      <header class="page-head">
        <p class="meta"><span class="lvl">${g.lvl}</span> Pelajaran ${idx + 1} dari ${G.length}${best != null ? ` · skor terbaik ${best}%` : ""}</p>
        <h1>${esc(g.title)}</h1>
        <p class="lead">${esc(g.sub)}</p>
      </header>
      <section class="card prose">${g.intro}</section>
      <h2>Rumus</h2>
      <div class="table-wrap"><table class="formula">${g.formula.map(([a, b]) => `<tr><th>${esc(a)}</th><td>${esc(b)}</td></tr>`).join("")}</table></div>
      <h2>Contoh</h2>
      <div class="examples">${g.examples.map(([en, idn]) => `<div class="ex-row">${playBtn(en)}<div><b>${esc(en)}</b><small>${esc(idn)}</small></div></div>`).join("")}</div>
      <h2>Kesalahan umum orang Indonesia</h2>
      <div class="mistakes">${g.mistakes.map(([w, r, n]) => `<div class="mistake"><p class="wrong">${I.x}<s>${esc(w)}</s></p><p class="right">${I.check}<b>${esc(r)}</b></p><small>${esc(n)}</small></div>`).join("")}</div>
      ${L.cap.ai ? `<section class="card ask"><h3>${I.spark} Masih bingung? Tanya tutor</h3>
        <form id="askForm" class="ask-form"><input id="askInput" placeholder="Contoh: kapan pakai is dan kapan are?" autocomplete="off"><button class="btn" type="submit">Tanya</button></form>
        <div id="askOut" class="ask-out" hidden></div></section>` : ""}
      <div class="cta-bar"><button class="btn primary big" id="startEx">Mulai latihan · ${g.ex.length} soal</button></div>`);
    bindPlay();
    on("#startEx", () => grammarPractice(id));
    on("#askForm", async (e) => {
      e.preventDefault();
      const q = document.getElementById("askInput").value.trim(), out = document.getElementById("askOut");
      if (!q) return;
      out.hidden = false; out.textContent = "Tutor sedang menulis…";
      const plain = g.intro.replace(/<[^>]+>/g, "");
      try {
        await L.askText(`Kamu tutor bahasa Inggris yang sabar untuk orang Indonesia dewasa yang belajar dari nol. Pelajaran saat ini: "${g.title}" — ${plain}\n\nJawab pertanyaan murid di bawah dalam bahasa Indonesia yang santai dan jelas, maksimal 120 kata. Sertakan 1–3 contoh kalimat bahasa Inggris beserta artinya. Pakai **tebal** untuk kata kunci. Jangan pakai heading.\n\nPertanyaan murid: ${q}`, { onText: ({ text }) => { out.innerHTML = md(text); } });
      } catch (err) { out.textContent = L.aiError(err); }
    }, "submit");
  }

  function grammarItems(g) {
    const fillSay = (q, a) => (q.includes("___") ? q.replace(/\s*\([^)]*\)/g, "").replace("___", a) : null);
    return g.ex.map((x) => {
      const [k] = x;
      if (k === "mc") return { kind: "mc", label: "Pilih jawaban yang tepat", prompt: x[1], opts: x[2], ans: x[2][x[3]], explain: x[4], say: fillSay(x[1], x[2][x[3]]) };
      if (k === "fix") return { kind: "mc", label: "Kalimat ini salah. Pilih perbaikannya", prompt: x[1], wrong: true, opts: x[2], ans: x[2][x[3]], explain: x[4], say: x[2][x[3]] };
      if (k === "order") return { kind: "order", label: "Susun menjadi kalimat bahasa Inggris", prompt: x[1], ans: x[2], say: x[2] };
      return { kind: "type", label: "Ketik kata yang hilang", prompt: x[1], answers: x[2], explain: x[3], say: fillSay(x[1], x[2][0]) };
    });
  }
  function grammarPractice(id) {
    const g = G.find((x) => x.id === id), idx = G.indexOf(g);
    runEx({
      tab: "grammar", title: g.title, back: () => lesson(id), items: L.shuffle(grammarItems(g)), xpEach: 5,
      onDone: (score) => {
        const prev = L.state.grammar[id]?.best || 0;
        L.state.grammar[id] = { best: Math.max(prev, score) };
        if (score >= 80 && prev < 80) L.addXp(20); else L.save();
      },
      next: idx < G.length - 1 ? { label: `Lanjut: ${G[idx + 1].title}`, fn: () => lesson(G[idx + 1].id) } : null
    });
  }

  // ---------- Mesin latihan ----------
  function runEx({ tab, title, items, back, onDone, next, xpEach = 5, passAt = 80 }) {
    let i = 0, right = 0, answered = false;
    function step() {
      const it = items[i]; answered = false;
      show(tab, `
        <div class="ex-head"><button class="back as-btn" id="quit">${I.x}<span>Keluar</span></button><div class="bar"><i style="width:${(i / items.length) * 100}%"></i></div><span class="muted">${i + 1}/${items.length}</span></div>
        <p class="ex-label">${esc(it.label)}</p>
        <div class="ex-prompt ${it.wrong ? "is-wrong" : ""}" id="prompt"></div>
        <div id="body"></div>
        <div id="fb"></div>`);
      const prompt = document.getElementById("prompt"), body = document.getElementById("body");
      if (it.audio && !it.prompt) prompt.innerHTML = `<button class="play huge" id="aud">${I.play}</button><button class="link" id="audSlow">Putar pelan</button>`;
      else if (it.kind === "type") prompt.innerHTML = esc(it.prompt).replace("___", `<input id="typeIn" class="blank" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Jawaban">`);
      else prompt.innerHTML = `${it.wrong ? `${I.x}<s>${esc(it.prompt)}</s>` : esc(it.prompt)}${it.audio ? ` ${playBtn(it.audio)}` : ""}`;
      bindPlay(prompt);
      if (it.audio) { L.say(it.audio); on("#aud", () => L.say(it.audio)); on("#audSlow", () => L.say(it.audio, { slow: true })); }
      if (it.kind === "mc") {
        body.innerHTML = `<div class="opts">${it.opts.map((o, k) => `<button class="opt" data-o="${esc(o)}"><kbd>${k + 1}</kbd><span>${esc(o)}</span></button>`).join("")}</div>`;
        on(".opt", (e, el) => check(el.dataset.o === it.ans, el));
      } else if (it.kind === "order") {
        const end = (it.ans.match(/[.?!]$/) || [""])[0];
        const words = it.ans.replace(/[.?!]$/, "").split(" ");
        let pool = L.shuffle(words.map((w, k) => ({ w, k })));
        if (pool.map((p) => p.w).join(" ") === words.join(" ")) pool = pool.reverse();
        const built = [];
        const draw = () => {
          body.innerHTML = `<div class="built">${built.map((b, k) => `<button class="chip on" data-b="${k}">${esc(b.w)}</button>`).join("")}${built.length ? `<span class="end">${end}</span>` : `<span class="muted">Ketuk kata di bawah sesuai urutan</span>`}</div>
            <div class="pool">${pool.map((p, k) => `<button class="chip" data-p="${k}">${esc(p.w)}</button>`).join("")}</div>
            <button class="btn primary" id="chk" ${pool.length ? "disabled" : ""}>Periksa</button>`;
          on("[data-p]", (e, el) => { if (answered) return; built.push(pool.splice(+el.dataset.p, 1)[0]); draw(); });
          on("[data-b]", (e, el) => { if (answered) return; pool.push(built.splice(+el.dataset.b, 1)[0]); draw(); });
          on("#chk", () => check(L.same(built.map((b) => b.w).join(" "), it.ans)));
        };
        draw();
      } else {
        body.innerHTML = `<button class="btn primary" id="chk">Periksa</button>`;
        const inp = document.getElementById("typeIn");
        inp.focus();
        const go = () => { if (inp.value.trim()) check(it.answers.some((a) => L.same(a, inp.value))); };
        on("#chk", go);
        inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); go(); } });
      }
      on("#quit", back);
    }
    function check(ok, el) {
      if (answered) return; answered = true;
      const it = items[i];
      if (ok) { right++; L.addXp(xpEach); }
      $view.querySelectorAll(".opt").forEach((b) => { b.disabled = true; if (b.dataset.o === it.ans) b.classList.add("correct"); });
      if (el && !ok) el.classList.add("wrong");
      const inp = document.getElementById("typeIn"); if (inp) { inp.disabled = true; inp.classList.add(ok ? "good" : "bad"); }
      const chk = document.getElementById("chk"); if (chk) chk.remove();
      const answer = it.kind === "type" ? it.answers[0] : it.ans;
      document.getElementById("fb").innerHTML = `
        <div class="feedback ${ok ? "good" : "bad"}">
          <p class="fb-title">${ok ? I.check + " Benar" : I.x + " Belum tepat"}</p>
          ${!ok || it.kind === "order" ? `<p class="fb-ans">${it.say ? playBtn(it.say) : ""}<b>${esc(it.kind === "order" ? it.ans : answer)}</b></p>` : it.say ? `<p class="fb-ans">${playBtn(it.say)}<span>${esc(it.say)}</span></p>` : ""}
          ${it.explain ? `<p class="fb-exp">${esc(it.explain)}</p>` : ""}
        </div>
        <button class="btn primary big" id="nextQ">${i === items.length - 1 ? "Lihat hasil" : "Lanjut"}</button>`;
      bindPlay(document.getElementById("fb"));
      if (it.say) L.say(it.say);
      const nb = document.getElementById("nextQ"); nb.focus();
      nb.onclick = () => { i++; i < items.length ? step() : finish(); };
    }
    function finish() {
      const score = Math.round((right / items.length) * 100);
      onDone && onDone(score);
      show(tab, `
        <section class="result">
          <p class="result-score ${score >= passAt ? "pass" : ""}">${score}<small>%</small></p>
          <h1>${score >= passAt ? "Lulus!" : "Hampir!"}</h1>
          <p class="lead">${right} dari ${items.length} benar di <b>${esc(title)}</b>. ${score >= passAt ? "Pertahankan, lanjut ke materi berikutnya." : `Butuh ${passAt}% untuk lulus. Baca lagi penjelasannya, lalu coba lagi.`}</p>
          <div class="btn-row">
            <button class="btn" id="again">Ulangi</button>
            <button class="btn" id="backBtn">Kembali</button>
            ${next && score >= passAt ? `<button class="btn primary" id="nextBtn">${esc(next.label)}</button>` : ""}
          </div>
        </section>`);
      on("#again", () => { i = 0; right = 0; items = L.shuffle(items); step(); });
      on("#backBtn", back);
      on("#nextBtn", () => next.fn());
    }
    step();
  }
  // Pintasan keyboard: 1–4 untuk pilihan, Enter untuk lanjut
  document.addEventListener("keydown", (e) => {
    if (e.target.matches("input, textarea") || e.metaKey || e.ctrlKey || e.altKey) return;
    const opts = $view.querySelectorAll(".opt:not(:disabled)");
    if (/^[1-4]$/.test(e.key) && opts[+e.key - 1]) { opts[+e.key - 1].click(); return; }
    if (e.key === "Enter") { const n = document.getElementById("nextQ"); if (n) { e.preventDefault(); n.click(); } }
    if (e.key === " ") { const r = document.getElementById("reveal"); if (r) { e.preventDefault(); r.click(); } }
    if (/^[1-4]$/.test(e.key)) { const g = $view.querySelector(`[data-grade="${+e.key - 1}"]`); if (g) g.click(); }
  });

  // ---------- Periksa tulisan (AI) ----------
  function writingCheck() {
    show("grammar", `
      ${backBtn("Grammar", "#grammar")}
      <header class="page-head"><h1>Periksa tulisan</h1><p class="lead">Tulis kalimat atau paragraf pendek dalam bahasa Inggris, misalnya tentang harimu, pekerjaanmu, atau rencanamu. Tutor mengoreksi setiap kesalahan dan menjelaskannya dalam bahasa Indonesia.</p></header>
      <form id="wcForm" class="card">
        <textarea id="wcText" rows="5" placeholder="Contoh: Yesterday I go to office with my friend and we eat lunch together."></textarea>
        <div class="btn-row"><button class="btn primary" type="submit" id="wcBtn">Periksa</button><span class="muted" id="wcState"></span></div>
      </form>
      <div id="wcOut"></div>`);
    on("#wcForm", async (e) => {
      e.preventDefault();
      const text = document.getElementById("wcText").value.trim(); if (!text) return;
      const btn = document.getElementById("wcBtn"), st = document.getElementById("wcState"), out = document.getElementById("wcOut");
      btn.disabled = true; st.textContent = "Memeriksa…"; out.innerHTML = "";
      try {
        const r = await L.askJSON(`You are an English teacher for Indonesian adults who are beginners. Check this text written by a learner:\n"""${text.slice(0, 2000)}"""\n\nReply with ONLY a JSON object: {"is_correct": boolean, "corrected": "the full corrected text (keep their meaning, fix only real errors)", "issues": [{"wrong": "the exact wrong part", "right": "the fix", "why": "penjelasan singkat dalam bahasa Indonesia, maksimal 2 kalimat"}], "natural": "how a native speaker might say it more naturally, or null if already natural", "translation_id": "terjemahan bahasa Indonesia dari teks yang benar"}. At most 6 issues, most important first. Ignore capitalization at the very start and a missing final period. If the text is in Indonesian, translate it into simple English as "corrected" and use issues to teach key words.`);
        const issues = Array.isArray(r.issues) ? r.issues : [];
        out.innerHTML = `
          <section class="card">
            <p class="fb-title ${r.is_correct ? "ok" : ""}">${r.is_correct ? I.check + " Sudah benar!" : `${issues.length} hal perlu diperbaiki`}</p>
            <h3>Versi benar</h3><p class="big-text">${playBtn(String(r.corrected || ""))}${esc(r.corrected)}</p>
            ${issues.length ? `<h3>Koreksi</h3><div class="mistakes">${issues.map((x) => `<div class="mistake"><p class="wrong">${I.x}<s>${esc(x.wrong)}</s></p><p class="right">${I.check}<b>${esc(x.right)}</b></p><small>${esc(x.why)}</small></div>`).join("")}</div>` : ""}
            ${r.natural ? `<h3>Lebih natural</h3><p>${playBtn(String(r.natural))}${esc(r.natural)}</p>` : ""}
            ${r.translation_id ? `<h3>Artinya</h3><p class="muted">${esc(r.translation_id)}</p>` : ""}
          </section>`;
        bindPlay(out);
        L.addXp(5);
      } catch (err) { out.innerHTML = `<p class="feedback bad">${esc(L.aiError(err))}</p>`; }
      btn.disabled = false; st.textContent = "";
    }, "submit");
  }

  // ---------- Pelafalan ----------
  function pronList() {
    show("pron", `
      <h1>Pelafalan</h1>
      <p class="lead">Sebelas bunyi dan pola yang paling sering membuat orang Indonesia sulit dipahami. Pelajari posisi mulutnya, latih telinga dengan pasangan kata yang mirip, lalu uji ucapanmu dengan mikrofon.</p>
      <div class="pron-grid">${P.map((p, k) => {
        const s = L.state.pron[p.id] || {}, done = L.done.pron(p.id);
        return `<button class="pron-card ${done ? "done" : ""}" data-pron="${p.id}"><span class="ipa">${esc(p.ipa)}</span><b>${k + 1}. ${esc(p.title)}</b><small>${done ? "Selesai" : s.listen != null || s.drill != null ? `Skor ${Math.max(s.listen || 0, s.drill || 0)}%` : "Belum dimulai"}${s.speak != null ? ` · ucap ${s.speak}%` : ""}</small></button>`;
      }).join("")}</div>`, { live: true, rerender: pronList });
    on("[data-pron]", (e, el) => pronModule(el.dataset.pron));
  }

  function pronModule(id) {
    const p = P.find((x) => x.id === id), s = L.state.pron[id] || {};
    const speakWords = p.pairs.length ? p.pairs.flat() : p.words || [];
    show("pron", `
      ${backBtn("Semua bunyi", "#pron")}
      <header class="page-head pron-head"><span class="ipa big">${esc(p.ipa)}</span><div><h1>${esc(p.title)}</h1></div></header>
      <section class="card prose">${p.explain}</section>
      <h2>Cara mengucapkan</h2>
      <ol class="tips">${p.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ol>
      ${p.pairs.length ? `<h2>Pasangan kata</h2><p class="muted">Dengarkan bedanya. Ketuk kata untuk memutar.</p>
        <div class="pairs">${p.pairs.map(([a, b]) => `<div class="pair"><button class="word" data-say="${esc(a)}">${I.play}${esc(a)}</button><span class="vs">vs</span><button class="word" data-say="${esc(b)}">${I.play}${esc(b)}</button></div>`).join("")}</div>`
        : `<h2>Kata latihan</h2><div class="pairs">${(p.words || []).map((w) => `<button class="word" data-say="${esc(w)}">${I.play}${esc(w)}</button>`).join("")}</div>`}
      <h2>Kalimat latihan</h2>
      <div class="examples">${p.sentences.map((t) => `<div class="ex-row">${playBtn(t)}<div><b>${esc(t)}</b></div><button class="link" data-say="${esc(t)}" data-slow="1">pelan</button></div>`).join("")}</div>
      <h2>Latihan</h2>
      <div class="activities">
        ${p.pairs.length ? `<button class="activity" id="actListen"><b>Latihan dengar</b><small>10 soal · tebak kata yang diucapkan${s.listen != null ? ` · terbaik ${s.listen}%` : ""}</small></button>` : ""}
        ${p.drills ? `<button class="activity" id="actDrill"><b>Latihan pola</b><small>${p.drills.length} soal${s.drill != null ? ` · terbaik ${s.drill}%` : ""}</small></button>` : ""}
        ${L.mic.available() ? `<button class="activity" id="actSpeak"><b>Tes ucap</b><small>Ucapkan kata, mesin mengecek apakah terdengar benar${s.speak != null ? ` · terbaik ${s.speak}%` : ""}</small></button>` : `<div class="activity off"><b>Tes ucap</b><small>Butuh mikrofon (Chrome / Edge di laptop).</small></div>`}
      </div>`);
    bindPlay();
    const save = (k, score) => { const cur = L.state.pron[id] || {}; const was = L.done.pron(id); cur[k] = Math.max(cur[k] || 0, score); L.state.pron[id] = cur; if (!was && L.done.pron(id)) L.addXp(20); else L.save(); };
    on("#actListen", () => runEx({
      tab: "pron", title: p.title, back: () => pronModule(id), xpEach: 3,
      items: Array.from({ length: 10 }, () => { const pr = p.pairs[Math.floor(Math.random() * p.pairs.length)], w = pr[Math.random() < 0.5 ? 0 : 1]; return { kind: "mc", label: "Dengarkan. Kata mana yang diucapkan?", audio: w, opts: pr, ans: w, explain: `${pr[0]} vs ${pr[1]}` }; }),
      onDone: (sc) => save("listen", sc)
    }));
    on("#actDrill", () => runEx({
      tab: "pron", title: p.title, back: () => pronModule(id), xpEach: 3,
      items: L.shuffle(p.drills.map((d) => ({ kind: "mc", label: "Latihan pola", prompt: d[1], opts: d[2], ans: d[2][d[3]], explain: d[4], audio: d[5] || null }))),
      onDone: (sc) => save("drill", sc)
    }));
    on("#actSpeak", () => pronSpeak(p, L.pick(speakWords, Math.min(8, speakWords.length)), (sc) => save("speak", sc)));
  }

  function pronSpeak(p, words, onDone) {
    let i = 0, hits = 0, firstTry = true;
    const partnerOf = (w) => { const pr = p.pairs.find((x) => x.includes(w)); return pr ? pr.find((x) => x !== w) : null; };
    const contains = (said, w) => (" " + L.norm(said) + " ").includes(" " + L.norm(w) + " ");
    function step() {
      const w = words[i]; firstTry = true;
      show("pron", `
        <div class="ex-head"><button class="back as-btn" id="quit">${I.x}<span>Keluar</span></button><div class="bar"><i style="width:${(i / words.length) * 100}%"></i></div><span class="muted">${i + 1}/${words.length}</span></div>
        <p class="ex-label">Dengarkan, lalu ucapkan</p>
        <div class="say-card"><p class="say-word">${esc(w)}</p><div class="btn-row center">${playBtn(w)}<button class="btn small" data-say="${esc(w)}" data-slow="1">Pelan</button></div></div>
        <div id="rec" class="rec-wrap"></div><div id="fb"></div>`);
      bindPlay();
      on("#quit", () => pronModule(p.id));
      recorder(document.getElementById("rec"), (said) => {
        const ok = contains(said, w), partner = partnerOf(w), heardPartner = partner && contains(said, partner);
        if (ok && firstTry) { hits++; L.addXp(5); }
        firstTry = false;
        document.getElementById("fb").innerHTML = `
          <div class="feedback ${ok ? "good" : "bad"}"><p class="fb-title">${ok ? I.check + " Jelas! Terdengar benar." : I.x + (heardPartner ? ` Terdengar seperti “${esc(partner)}”` : " Belum tepat")}</p>
          <p class="fb-exp">Mesin mendengar: “${esc(said)}”</p></div>
          <div class="btn-row"><button class="btn primary" id="nextQ">${i === words.length - 1 ? "Lihat hasil" : "Kata berikutnya"}</button></div>`;
        document.getElementById("nextQ").onclick = () => { i++; i < words.length ? step() : done(); };
      });
    }
    function done() {
      const score = Math.round((hits / words.length) * 100);
      onDone(score);
      show("pron", `<section class="result"><p class="result-score ${score >= 70 ? "pass" : ""}">${score}<small>%</small></p><h1>${score >= 70 ? "Ucapanmu jelas!" : "Terus latihan"}</h1>
        <p class="lead">${hits} dari ${words.length} kata dikenali benar pada percobaan pertama. Mesin pengenal suara cukup ketat — kalau ia mengerti, penutur asli juga akan mengerti.</p>
        <div class="btn-row"><button class="btn" id="again">Ulangi</button><button class="btn primary" id="backBtn">Kembali ke modul</button></div></section>`);
      on("#again", () => { i = 0; hits = 0; words = L.shuffle(words); step(); });
      on("#backBtn", () => pronModule(p.id));
    }
    step();
  }

  // Tombol rekam yang dipakai ulang
  function recorder(host, onResult, label = "Tekan & ucapkan") {
    if (!L.mic.available()) { host.innerHTML = `<p class="muted">Mikrofon tidak tersedia di browser ini. Gunakan Chrome atau Edge di laptop.</p>`; return; }
    host.innerHTML = `<button class="rec" type="button">${I.mic}<span>${esc(label)}</span></button><p class="live" aria-live="polite"></p>`;
    const btn = host.querySelector(".rec"), live = host.querySelector(".live"), lab = btn.querySelector("span");
    btn.addEventListener("click", () => {
      if (L.mic.active()) { L.mic.stop(); return; }
      L.stopSay();
      live.className = "live"; live.textContent = "Bersiap…";
      btn.classList.add("on"); lab.textContent = "Selesai"; btn.querySelector("svg").outerHTML = I.stop;
      L.mic.start({
        onState: (s) => { if (s === "listening") live.textContent = "Mendengarkan… silakan bicara"; },
        onPartial: (t) => { live.textContent = t || "Mendengarkan…"; },
        onDone: (text, reason) => {
          btn.classList.remove("on"); lab.textContent = label; btn.querySelector("svg").outerHTML = I.mic;
          if (!text) { live.className = "live err"; live.textContent = reason === "stopped" || reason === "viewer_stopped" ? "Tidak ada suara yang terdengar. Coba lagi." : L.micError(reason); return; }
          live.textContent = "";
          onResult(text);
        }
      });
    });
  }

  // ---------- Bicara ----------
  function speakHub() {
    show("speak", `
      <h1>Bicara</h1>
      <p class="lead">Grammar dan kosakata baru berguna kalau keluar dari mulut. Latih percakapan nyata setiap hari, walau hanya lima menit.</p>
      <div class="activities two">
        <button class="activity hero-act" id="aiBtn" ${L.cap.ai ? "" : "disabled"}><span class="act-ic">${I.spark}</span><b>Tutor AI</b><small>${L.cap.ai ? "Ngobrol bebas atau role-play. Setiap kalimatmu dikoreksi dan dijelaskan." : "Tersedia saat aplikasi dibuka di Claude."}</small></button>
        <button class="activity" id="shBtn"><span class="act-ic">${I.play}</span><b>Shadowing</b><small>Dengar kalimat, tirukan persis, lihat kata mana yang belum jelas.</small></button>
        <button class="activity" id="dtBtn"><span class="act-ic">${I.grammar}</span><b>Dikte</b><small>Dengar lalu ketik. Melatih telinga menangkap bahasa Inggris asli.</small></button>
      </div>
      <h2>Dialog situasi</h2>
      <p class="muted">Kamu memerankan B. Dengarkan lawan bicara, lalu ucapkan bagianmu.</p>
      <div class="list">${D.map((d) => { const b = L.state.dialogs[d.id]?.best; return `<button class="row" data-dialog="${d.id}"><span class="row-num ${L.done.dialog(d.id) ? "ok" : ""}">${L.done.dialog(d.id) ? I.check : `<small>${d.lvl}</small>`}</span><span class="row-txt"><b>${esc(d.title)}</b><small>${esc(d.situation)}</small></span><span class="row-meta">${b != null ? b + "%" : ""}</span></button>`; }).join("")}</div>`, { live: true, rerender: speakHub });
    on("#aiBtn", aiPick); on("#shBtn", shadowing); on("#dtBtn", dictationEx);
    on("[data-dialog]", (e, el) => dialog(el.dataset.dialog));
  }

  function dialog(id) {
    const d = D.find((x) => x.id === id);
    let i = 0, scores = [], hide = false;
    show("speak", `
      ${backBtn("Bicara", "#speak")}
      <header class="page-head"><p class="meta"><span class="lvl">${d.lvl}</span> Dialog</p><h1>${esc(d.title)}</h1><p class="lead">${esc(d.situation)}</p></header>
      <details class="card phrases" open><summary>Frasa kunci</summary>${d.phrases.map(([en, idn]) => `<div class="ex-row">${playBtn(en)}<div><b>${esc(en)}</b><small>${esc(idn)}</small></div></div>`).join("")}</details>
      <label class="toggle"><input type="checkbox" id="hideTx"> Mode tantangan: sembunyikan kalimatku (hanya lihat artinya)</label>
      <div class="convo" id="convo"></div>
      <div id="turn"></div>`);
    bindPlay();
    const convo = document.getElementById("convo"), turn = document.getElementById("turn");
    document.getElementById("hideTx").onchange = (e) => { hide = e.target.checked; if (d.lines[i] && d.lines[i][0] === "B") renderTurn(); };
    const bubble = (who, en, idn, extra = "") => { const div = document.createElement("div"); div.className = `bubble ${who === "A" ? "them" : "me"}`; div.innerHTML = `<div class="bubble-body">${playBtn(en, "small")}<div><p>${esc(en)}</p><small>${esc(idn)}</small>${extra}</div></div>`; bindPlay(div); convo.appendChild(div); };
    async function renderTurn() {
      if (i >= d.lines.length) return end();
      const [who, en, idn] = d.lines[i];
      if (who === "A") {
        bubble("A", en, idn);
        turn.innerHTML = `<div class="btn-row"><button class="btn" id="cont">Lanjut ${I.arrow}</button></div>`;
        let moved = false; const adv = () => { if (moved) return; moved = true; i++; renderTurn(); };
        document.getElementById("cont").onclick = () => { L.stopSay(); adv(); };
        turn.scrollIntoView({ block: "nearest", behavior: "smooth" });
        await L.say(en);
        if (!moved && d.lines[i + 1] && d.lines[i + 1][0] === "B" && document.getElementById("cont")) adv();
        return;
      }
      let best = 0;
      turn.innerHTML = `<section class="card your-turn">
          <p class="ex-label">Giliranmu</p>
          <p class="idn">${esc(idn)}</p>
          ${hide ? `<button class="link" id="peek">Intip kalimat</button><p class="target" id="target" hidden>${esc(en)}</p>` : `<p class="target" id="target">${esc(en)}</p>`}
          <div class="btn-row">${playBtn(en)}<button class="btn small" data-say="${esc(en)}" data-slow="1">Pelan</button></div>
          <div id="rec" class="rec-wrap"></div>
          <form id="typeForm" class="ask-form"><input id="typeIn" placeholder="…atau ketik kalimatmu" autocomplete="off"><button class="btn" type="submit">Cek</button></form>
          <div id="res"></div></section>`;
      bindPlay(turn);
      turn.scrollIntoView({ block: "nearest", behavior: "smooth" });
      on("#peek", (e, el) => { document.getElementById("target").hidden = false; el.remove(); }, "click", turn);
      const evaluate = (said) => {
        const r = L.diff(en, said); best = Math.max(best, r.score);
        document.getElementById("res").innerHTML = `<div class="feedback ${r.score >= 80 ? "good" : "bad"}"><p class="fb-title">${r.score >= 80 ? I.check : I.x} Kecocokan ${r.score}%</p><p class="diff">${r.html}</p><p class="fb-exp">Kamu: “${esc(said)}”</p></div>
          <div class="btn-row"><button class="btn primary" id="nextLine">Lanjut ${I.arrow}</button></div>`;
        document.getElementById("target").hidden = false;
        document.getElementById("nextLine").onclick = () => { scores.push(best); if (best >= 80) L.addXp(5); bubble("B", en, idn); i++; renderTurn(); };
      };
      recorder(document.getElementById("rec"), evaluate);
      on("#typeForm", (e) => { e.preventDefault(); const v = document.getElementById("typeIn").value.trim(); if (v) evaluate(v); }, "submit", turn);
    }
    function end() {
      const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
      const prev = L.state.dialogs[id]?.best || 0;
      L.state.dialogs[id] = { best: Math.max(prev, avg) };
      if (avg >= 70 && prev < 70) L.addXp(20); else L.save();
      turn.innerHTML = `<section class="result small"><p class="result-score ${avg >= 70 ? "pass" : ""}">${avg}<small>%</small></p><h2>${avg >= 70 ? "Percakapan selesai!" : "Bagus, ulangi sekali lagi"}</h2>
        <p class="lead">Rata-rata kecocokan kalimatmu. ${avg >= 70 ? "Coba mode tantangan untuk naik level." : "Dengarkan contohnya beberapa kali sebelum mengucapkan."}</p>
        <div class="btn-row"><button class="btn" id="again">Ulangi dialog</button><a class="btn primary" href="#speak">Dialog lain</a></div></section>`;
      on("#again", () => dialog(id), "click", turn);
    }
    renderTurn();
  }

  // Kumpulan kalimat untuk shadowing & dikte
  const pool = () => [
    ...G.flatMap((g) => g.examples.map(([en, idn]) => ({ en, idn }))),
    ...D.flatMap((d) => d.lines.map(([, en, idn]) => ({ en, idn }))),
    ...P.flatMap((p) => p.sentences.map((en) => ({ en, idn: "" })))
  ];
  function shadowing() {
    const all = pool();
    function step() {
      const s = all[Math.floor(Math.random() * all.length)];
      show("speak", `
        ${backBtn("Bicara", "#speak")}
        <header class="page-head"><h1>Shadowing</h1><p class="lead">Dengarkan kalimatnya dua sampai tiga kali. Tirukan iramanya, bukan hanya katanya, lalu rekam.</p></header>
        <section class="say-card"><p class="say-sent">${esc(s.en)}</p>${s.idn ? `<p class="muted">${esc(s.idn)}</p>` : ""}
          <div class="btn-row center">${playBtn(s.en)}<button class="btn small" data-say="${esc(s.en)}" data-slow="1">Pelan</button></div></section>
        <div id="rec" class="rec-wrap"></div><div id="res"></div>
        <div class="btn-row"><button class="btn" id="skip">Kalimat lain</button></div>`);
      bindPlay(); L.say(s.en);
      on("#skip", step);
      recorder(document.getElementById("rec"), (said) => {
        const r = L.diff(s.en, said);
        if (r.score >= 80) L.addXp(5);
        document.getElementById("res").innerHTML = `<div class="feedback ${r.score >= 80 ? "good" : "bad"}"><p class="fb-title">${r.score >= 80 ? I.check : I.x} Kecocokan ${r.score}%</p><p class="diff">${r.html}</p><p class="fb-exp">${r.score >= 80 ? "Mantap. Lanjut ke kalimat berikutnya." : "Kata bergaris merah belum tertangkap. Dengarkan lagi bagian itu."}</p></div>`;
        document.getElementById("skip").textContent = "Kalimat berikutnya";
      });
    }
    step();
  }
  function dictationEx() {
    const all = pool().filter((s) => s.en.split(" ").length >= 4);
    function step() {
      const s = all[Math.floor(Math.random() * all.length)];
      show("speak", `
        ${backBtn("Bicara", "#speak")}
        <header class="page-head"><h1>Dikte</h1><p class="lead">Dengarkan, lalu ketik persis apa yang kamu dengar. Putar ulang sebanyak yang kamu perlu.</p></header>
        <section class="say-card"><div class="btn-row center"><button class="play huge" data-say="${esc(s.en)}">${I.play}</button><button class="btn small" data-say="${esc(s.en)}" data-slow="1">Pelan</button></div></section>
        <form id="dtForm" class="ask-form"><input id="dtIn" placeholder="Ketik kalimat yang kamu dengar" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn primary" type="submit">Cek</button></form>
        <div id="res"></div>`);
      bindPlay(); L.say(s.en);
      document.getElementById("dtIn").focus();
      on("#dtForm", (e) => {
        e.preventDefault();
        const v = document.getElementById("dtIn").value.trim(); if (!v) return;
        const r = L.diff(s.en, v);
        if (r.score >= 90) L.addXp(5);
        document.getElementById("res").innerHTML = `<div class="feedback ${r.score >= 90 ? "good" : "bad"}"><p class="fb-title">${r.score >= 90 ? I.check : I.x} ${r.score}% tepat</p><p class="diff">${r.html}</p>${s.idn ? `<p class="fb-exp">${esc(s.idn)}</p>` : ""}</div><div class="btn-row"><button class="btn primary" id="nextQ">Kalimat berikutnya</button></div>`;
        document.getElementById("nextQ").onclick = step;
      }, "submit");
    }
    step();
  }

  // ---------- Tutor AI (percakapan) ----------
  let aiLevel = null;
  function aiPick() {
    if (!L.cap.ai) return speakHub();
    aiLevel = aiLevel || (levelInfo().code === "A1" ? "A1" : levelInfo().code === "A2" ? "A2" : "B1");
    show("speak", `
      ${backBtn("Bicara", "#speak")}
      <header class="page-head"><h1>Tutor AI</h1><p class="lead">Pilih situasi. Tutor membalas dengan bahasa Inggris sesuai levelmu, dan mengoreksi setiap kalimatmu dengan penjelasan bahasa Indonesia.</p></header>
      <div class="seg" role="group" aria-label="Level bahasa tutor">${["A1", "A2", "B1"].map((l) => `<button class="seg-btn ${aiLevel === l ? "on" : ""}" data-lvl="${l}">${l}</button>`).join("")}</div>
      <div class="activities two">${AIS.map((s) => `<button class="activity" data-sc="${s.id}"><b>${esc(s.title)}</b><small>${esc(s.desc)}</small></button>`).join("")}</div>`);
    on("[data-lvl]", (e, el) => { aiLevel = el.dataset.lvl; aiPick(); });
    on("[data-sc]", (e, el) => aiChat(el.dataset.sc));
  }

  function aiChat(scId) {
    const sc = AIS.find((s) => s.id === scId), lvl = aiLevel;
    const sys = `You are "Coach", a warm and patient English conversation partner for an Indonesian adult who is learning English from zero. Their level is CEFR ${lvl}.
Scenario: ${sc.prompt}
Rules:
- Reply in English only, 1-3 short sentences, using vocabulary and grammar suitable for ${lvl}. Ask exactly one question at a time to keep the conversation going. Stay in the scenario.
- Look at the learner's LAST message only. If it has a grammar, word-choice or naturalness mistake, give a correction. Ignore capitalization and missing final punctuation. If they wrote in Indonesian (or mixed), show them how to say it in English as the correction.
- Reply with ONLY a JSON object: {"reply": "your English reply", "reply_id": "terjemahan bahasa Indonesia dari reply", "correction": null or {"corrected": "the learner's message, corrected", "explanation": "penjelasan singkat dalam bahasa Indonesia, maksimal 2 kalimat"}}
- "correction" must be null when the learner's message is already correct and natural, or when there is no learner message yet.`;
    const history = []; let busy = false;
    show("speak", `
      <div class="chat-head">${backBtn("Skenario", "#speak")}<div><b>${esc(sc.title)}</b><small class="muted">Level ${lvl}</small></div>
        <label class="toggle small"><input type="checkbox" id="autoV" ${L.state.autoVoice ? "checked" : ""}> Suara otomatis</label></div>
      <div class="chat" id="chat"></div>
      <div class="composer">
        <div id="rec" class="rec-mini"></div>
        <form id="chatForm"><textarea id="msg" rows="1" placeholder="Tulis dalam bahasa Inggris… (boleh campur Indonesia)"></textarea><button class="btn primary" type="submit" aria-label="Kirim">${I.send}</button></form>
      </div>`);
    const chat = document.getElementById("chat"), msg = document.getElementById("msg");
    document.getElementById("autoV").onchange = (e) => { L.state.autoVoice = e.target.checked; L.save(); };
    const add = (html, cls) => { const div = document.createElement("div"); div.className = cls; div.innerHTML = html; chat.appendChild(div); bindPlay(div); div.scrollIntoView({ block: "end", behavior: "smooth" }); return div; };
    async function ask(userText, userNode) {
      busy = true;
      const typing = add(`<div class="bubble-body"><span class="dots"><i></i><i></i><i></i></span></div>`, "bubble them");
      const msgs = [{ role: "user", content: sys + (history.length ? "" : "\n\nStart the conversation now with a short greeting and your first question.") }, ...history.slice(-16)];
      try {
        const r = await L.askJSON(msgs);
        typing.remove();
        const reply = String(r.reply || "").trim() || "Sorry, could you say that again?";
        history.push({ role: "assistant", content: reply });
        if (userNode) {
          const c = r.correction && r.correction.corrected && !L.same(r.correction.corrected, userText) ? r.correction : null;
          const box = document.createElement("div");
          box.className = c ? "correction" : "correction ok";
          box.innerHTML = c ? `<p>${I.spark} Lebih tepat: <b>${esc(c.corrected)}</b> ${playBtn(String(c.corrected), "small")}</p><small>${esc(c.explanation || "")}</small>` : `<p>${I.check} Kalimatmu sudah benar</p>`;
          bindPlay(box); userNode.appendChild(box);
        }
        add(`<div class="bubble-body">${playBtn(reply, "small")}<div><p>${esc(reply)}</p>${r.reply_id ? `<details><summary>Terjemahan</summary><small>${esc(r.reply_id)}</small></details>` : ""}</div></div>`, "bubble them");
        if (L.state.autoVoice) L.say(reply);
      } catch (err) {
        typing.remove();
        if (userText) history.pop();
        const er = add(`<div class="feedback bad"><p>${esc(L.aiError(err))}</p>${userText ? `<button class="btn small" id="retry">Kirim ulang</button>` : `<button class="btn small" id="retry">Coba lagi</button>`}</div>`, "sys");
        er.querySelector("#retry").onclick = () => { er.remove(); if (userText) send(userText, userNode); else ask(); };
      }
      busy = false;
    }
    function send(text, existingNode) {
      if (busy || !text.trim()) return;
      const node = existingNode || add(`<div class="bubble-body"><div><p>${esc(text)}</p></div></div>`, "bubble me");
      history.push({ role: "user", content: text });
      L.addXp(5);
      ask(text, node);
    }
    on("#chatForm", (e) => { e.preventDefault(); const t = msg.value.trim(); msg.value = ""; send(t); }, "submit");
    msg.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); document.getElementById("chatForm").requestSubmit(); } });
    recorder(document.getElementById("rec"), (said) => send(said), "Bicara");
    ask();
  }

  // ---------- Kosakata ----------
  function vocabHub() {
    const st = L.srsStats(), s = L.state.srs;
    show("vocab", `
      <h1>Kosakata</h1>
      <p class="lead">${st.total} kata dan frasa yang paling sering dipakai orang dewasa sehari-hari. Kartu diulang dengan jadwal pintar: kata yang sulit muncul lebih sering, kata yang mudah makin jarang.</p>
      <div class="tiles">
        <div class="tile"><b>${st.due}</b><span>perlu diulang</span></div>
        <div class="tile"><b>${st.newLeft}</b><span>kata baru hari ini</span></div>
        <div class="tile"><b>${st.mastered}</b><span>dikuasai</span></div>
      </div>
      <button class="btn primary big" id="startRv">${st.due + st.newLeft ? `Mulai sesi · ${st.due + st.newLeft} kartu` : "Belajar 5 kata tambahan"}</button>
      <h2>Kelompok kata</h2>
      <p class="muted">Ketuk kelompok untuk memprioritaskan kata baru dari sana.</p>
      <div class="list">${window.VOCAB.map((d) => { const seen = d.words.filter((w) => s[w[0]]).length; return `<button class="row deck" data-deck="${d.id}"><span class="row-txt"><b>${esc(d.title)}</b><small>${seen} / ${d.words.length} dipelajari</small><span class="bar"><i style="width:${(seen / d.words.length) * 100}%"></i></span></span>${I.arrow}</button>`; }).join("")}</div>`, { live: true, rerender: vocabHub });
    on("#startRv", () => vocabReview(null, !(st.due + st.newLeft)));
    on("[data-deck]", (e, el) => vocabReview(el.dataset.deck));
  }

  function vocabReview(deck = null, extra = false) {
    const t = L.dayNum(), s = L.state, st = L.srsStats();
    let words = L.allWords();
    const due = L.shuffle(words.filter((w) => s.srs[w.en] && s.srs[w.en].due <= t));
    let fresh = words.filter((w) => !s.srs[w.en]);
    if (deck) fresh = [...fresh.filter((w) => w.deck === deck), ...fresh.filter((w) => w.deck !== deck)];
    const nNew = extra ? 5 : deck ? Math.max(st.newLeft, 5) : st.newLeft;
    const queue = [...due, ...fresh.slice(0, nNew).map((w) => ({ ...w, isNew: true }))];
    let reviewed = 0;
    if (!queue.length) return vocabHub();
    function card() {
      if (!queue.length) return finish();
      const w = queue[0], c = s.srs[w.en];
      show("vocab", `
        <div class="ex-head"><button class="back as-btn" id="quit">${I.x}<span>Selesai</span></button><span class="muted">${queue.length} kartu tersisa${w.isNew ? " · kata baru" : ""}</span></div>
        <section class="flash">
          <p class="flash-en">${esc(w.en)}</p>
          <div class="btn-row center">${playBtn(w.en)}</div>
          <div id="back" hidden><p class="flash-id">${esc(w.id)}</p><p class="flash-ex">${playBtn(w.ex, "small")}${esc(w.ex)}</p></div>
        </section>
        <div id="ctrl"><button class="btn primary big" id="reveal">Tampilkan arti</button></div>`);
      bindPlay(); L.say(w.en);
      on("#quit", finish);
      on("#reveal", () => {
        document.getElementById("back").hidden = false;
        const labels = ["Lagi", "Sulit", "Bisa", "Mudah"];
        document.getElementById("ctrl").innerHTML = `<div class="grades">${labels.map((l, g) => `<button class="grade g${g}" data-grade="${g}"><b>${l}</b><small>${L.ivLabel(L.srsNext(c, g).iv)}</small></button>`).join("")}</div>`;
        on("[data-grade]", (e, el) => {
          const g = +el.dataset.grade;
          s.srs[w.en] = L.srsNext(s.srs[w.en], g);
          if (w.isNew) { L.srsStats(); s.newCount.n++; w.isNew = false; }
          queue.shift();
          if (g === 0) queue.push(w);
          reviewed++; L.addXp(2);
          card();
        });
      });
    }
    function finish() {
      L.save();
      const st2 = L.srsStats();
      show("vocab", `<section class="result"><p class="result-score pass">${reviewed}</p><h1>Kartu diulang</h1>
        <p class="lead">${st2.mastered} kata sudah dikuasai, ${st2.seen} dari ${st2.total} sudah dipelajari. Kembali besok, kartu yang jatuh tempo akan menunggumu.</p>
        <div class="btn-row"><button class="btn primary" id="backBtn">Kembali</button></div></section>`);
      on("#backBtn", vocabHub);
    }
    card();
  }

  // ---------- Router ----------
  const ROUTES = { home, grammar: grammarList, pron: pronList, speak: speakHub, vocab: vocabHub };
  function route() { const tab = (location.hash || "#home").slice(1); (ROUTES[tab] || home)(); }
  window.addEventListener("hashchange", route);
  // Klik tab yang sama tetap kembali ke halaman utama tab itu
  document.querySelectorAll("[data-tab]").forEach((a) => a.addEventListener("click", (e) => { if (location.hash === "#" + a.dataset.tab) { e.preventDefault(); route(); } }));
  $view.addEventListener("click", (e) => { const a = e.target.closest("a.back, a.btn"); if (a && a.getAttribute("href") === location.hash) { e.preventDefault(); route(); } });

  renderStats();
  route();
  L.initPlatform();
}
