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
    gear: svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>'),
    arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    guru: svg('<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5M22 9v6"/>'),
    book: svg('<path d="M4 4h6a2 2 0 012 2v14a2 2 0 00-2-2H4zM20 4h-6a2 2 0 00-2 2v14a2 2 0 012-2h6z"/>')
  };

  // ---------- Tema ----------
  const ACCENTS = {
    blue: { name: "Biru", brand: ["#2340e6", "#8195ff"], field: ["#2340e6", "#161c3c"], soft: ["#e8ecff", "#1b2241"], fm: ["#c4cdff", "#a9b3e6"] },
    green: { name: "Hijau", brand: ["#0f7a55", "#4fd19c"], field: ["#0f6b4b", "#0f2a20"], soft: ["#e2f5ec", "#12291f"], fm: ["#bfe8d6", "#9fd4bd"] },
    purple: { name: "Ungu", brand: ["#6d3fd8", "#b59bff"], field: ["#5b2fc4", "#221838"], soft: ["#efe8ff", "#251c3d"], fm: ["#d8cbff", "#c0b2e6"] },
    orange: { name: "Oranye", brand: ["#c2410c", "#ff9a66"], field: ["#c2410c", "#2e1a10"], soft: ["#fff0e6", "#2e1d14"], fm: ["#ffd5bd", "#e6b9a0"] },
    mono: { name: "Monokrom", brand: ["#14161b", "#eceef3"], field: ["#14161b", "#000000"], soft: ["#eceef3", "#20242c"], fm: ["#b9bec9", "#9ba2b1"] }
  };
  function applyTheme() {
    const root = document.documentElement, mode = L.state.theme || "auto", a = ACCENTS[L.state.accent] || ACCENTS.blue;
    if (mode === "auto") { if (root.dataset.userTheme) { delete root.dataset.theme; delete root.dataset.userTheme; } }
    else { root.dataset.theme = mode; root.dataset.userTheme = "1"; }
    const ld = (pair) => `light-dark(${pair[0]}, ${pair[1]})`;
    root.style.setProperty("--brand", ld(a.brand));
    root.style.setProperty("--field", ld(a.field));
    root.style.setProperty("--brand-soft", ld(a.soft));
    root.style.setProperty("--field-muted", ld(a.fm));
    const meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.content = a.field[0];
  }
  applyTheme();
  L.on("synced", () => { applyTheme(); if (L.state.pinHash && !unlocked) lockScreen(route); });

  // ---------- Kunci PIN ----------
  async function hashPin(pin) {
    const txt = "dari-sunyi:" + pin;
    try { const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(txt)); return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join(""); }
    catch { let h = 5381; for (const ch of txt) h = ((h << 5) + h + ch.charCodeAt(0)) >>> 0; return "x" + h.toString(16); }
  }
  let unlocked = false;
  function lockScreen(onOpen) {
    if (document.getElementById("lock")) return;
    L.stopSay();
    const el = document.createElement("div");
    el.id = "lock"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Aplikasi terkunci");
    el.innerHTML = `<form class="lock-box" id="lockForm">
        <svg class="welcome-mark" viewBox="80 96 352 336" aria-hidden="true"><path fill="#ffe45c" d="M160 112h192a64 64 0 0 1 64 64v108a64 64 0 0 1-64 64H226l-86 62 12-62h8a64 64 0 0 1-64-64V176a64 64 0 0 1 64-64z"/><circle cx="170" cy="230" r="15" fill="#14161b"/><rect x="207" y="202" width="30" height="56" rx="15" fill="#14161b"/><rect x="263" y="178" width="30" height="104" rx="15" fill="#14161b"/><rect x="319" y="154" width="30" height="152" rx="15" fill="#14161b"/></svg>
        <h2>Dari Sunyi terkunci</h2>
        <p class="muted">Masukkan PIN untuk membuka.</p>
        <input id="lockPin" type="password" inputmode="numeric" autocomplete="off" maxlength="6" placeholder="••••" aria-label="PIN">
        <button class="btn primary big" type="submit">Buka</button>
        <p class="lock-msg" id="lockMsg"></p>
        <button class="link" type="button" id="forgot">Lupa PIN?</button>
      </form>`;
    document.body.appendChild(el);
    const inp = el.querySelector("#lockPin"), msg = el.querySelector("#lockMsg");
    setTimeout(() => inp.focus(), 50);
    el.querySelector("#lockForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      if ((await hashPin(inp.value.trim())) === L.state.pinHash) { unlocked = true; el.remove(); onOpen && onOpen(); }
      else { msg.textContent = "PIN salah. Coba lagi."; inp.value = ""; inp.focus(); }
    });
    el.querySelector("#forgot").addEventListener("click", (e) => {
      const b = e.currentTarget;
      if (!b.dataset.armed) { b.dataset.armed = "1"; msg.textContent = "PIN tidak bisa dipulihkan. Untuk membuka tanpa PIN, semua progres harus dihapus. Klik sekali lagi kalau yakin."; b.textContent = "Hapus progres & buka"; return; }
      L.reset(); unlocked = true; el.remove(); applyTheme(); onOpen && onOpen();
    });
  }
  const guarded = (fn) => () => (L.state.pinHash && !unlocked ? lockScreen(fn) : fn());

  // ---------- Kerangka ----------
  const TABS = [["home", "Beranda", I.home], ["guru", "Guru", I.guru], ["grammar", "Grammar", I.grammar], ["pron", "Pelafalan", I.pron], ["speak", "Bicara", I.speak], ["vocab", "Kosakata", I.vocab]];
  const navHtml = (cls) => TABS.map(([id, label, ic]) => `<a href="#${id}" class="${cls}" data-tab="${id}">${ic}<span>${label}</span></a>`).join("");
  document.getElementById("sideNav").innerHTML = navHtml("nav-link") + `<a href="#settings" class="nav-link nav-set" data-tab="settings">${I.gear}<span>Pengaturan</span></a>`;
  const topGear = document.getElementById("topGear"); if (topGear) topGear.innerHTML = I.gear;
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
    const cnt = (l) => { const all = G.filter((g) => g.lvl === l); return [all.filter((g) => L.done.grammar(g.id)).length, all.length]; };
    const [d1, n1] = cnt("A1"), [d2, n2] = cnt("A2"), [d3, n3] = cnt("B1"), [d4, n4] = cnt("B2"), [d5, n5] = cnt("C1");
    if (d1 < n1) return { code: "A1", name: "Pemula", note: `${d1} dari ${n1} pelajaran A1 selesai` };
    if (d2 < n2) return { code: "A2", name: "Dasar", note: `A1 tuntas · ${d2} dari ${n2} pelajaran A2 selesai` };
    if (d3 < n3) return { code: "B1", name: "Menengah", note: `A2 tuntas · ${d3} dari ${n3} pelajaran B1 selesai` };
    if (d4 < n4) return { code: "B2", name: "Menengah atas", note: `B1 tuntas · ${d4} dari ${n4} pelajaran B2 selesai` };
    if (d5 < n5) return { code: "C1", name: "Mahir", note: `B2 tuntas · ${d5} dari ${n5} pelajaran C1 selesai` };
    return { code: "C1+", name: "Fasih", note: "Seluruh kurikulum tuntas — jaga dengan bicara, membaca, dan menulis setiap hari" };
  }
  function greeting() { const h = new Date().getHours(); return h < 11 ? "Selamat pagi" : h < 15 ? "Selamat siang" : h < 19 ? "Selamat sore" : "Selamat malam"; }

  function home() {
    if (!L.state.onboarded && !L.state.xp) return welcome();
    const st = L.srsStats(), lv = levelInfo();
    const nextG = G.find((g) => !L.done.grammar(g.id)), nextP = P.find((p) => !L.done.pron(p.id)), nextD = D.find((d) => !L.done.dialog(d.id));
    const gDone = G.filter((g) => L.done.grammar(g.id)).length, pDone = P.filter((p) => L.done.pron(p.id)).length, dDone = D.filter((d) => L.done.dialog(d.id)).length;
    const map = ["A1", "A2", "B1", "B2", "C1"].map((lvl) => `<div class="map-row"><span class="map-lvl">${lvl}</span><div class="map-cells">${G.filter((g) => g.lvl === lvl).map((g) => {
      const best = L.state.grammar[g.id]?.best, done = L.done.grammar(g.id), isNext = nextG && nextG.id === g.id;
      return `<button class="cell ${done ? "done" : best != null ? "tried" : ""} ${isNext ? "next" : ""}" data-lesson="${g.id}" title="${esc(g.title)}"><span>${G.indexOf(g) + 1}</span></button>`;
    }).join("")}</div></div>`).join("");
    const nMist = (L.state.mistakes || []).length, guruToday = (L.state.guru || {}).last === L.today();
    const plan = [
      L.cap.ai ? { ic: I.guru, t: "Pelajaran hari ini bersama Guru", s: "Disusun dari level & kesalahanmu · ±10 menit", go: "guru", done: guruToday } : nMist && { ic: I.book, t: "Latih ulang buku kesalahan", s: `${nMist} soal yang pernah salah`, go: "guru" },
      (() => { const t = (L.state.tests || [])[0]; const due = !t || (new Date(L.today()) - new Date(t.d)) / 864e5 >= 30; return due && (L.state.xp || 0) >= 200 ? { ic: I.check, t: "Tes level bulanan", s: t ? `Terakhir ${t.d} · ${t.est}` : "Ukur levelmu: 25 soal, ±10 menit", go: "test" } : null; })(),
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
          <h2>Aktivitas 14 hari</h2>
          ${(() => { const days = Array.from({ length: 14 }, (_, k) => { const d = new Date(Date.now() - (13 - k) * 864e5); const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; return { key, xp: L.state.days[key] || 0, lab: ["M", "S", "S", "R", "K", "J", "S"][d.getDay()] }; });
            const max = Math.max(L.state.goal, ...days.map((d) => d.xp));
            return `<div class="act-chart" role="img" aria-label="XP 14 hari terakhir">${days.map((d) => `<div class="act-col" title="${d.key}: ${d.xp} XP"><span class="act-bar ${d.xp >= L.state.goal ? "hit" : ""}" style="height:${Math.max(d.xp ? 6 : 2, (d.xp / max) * 100)}%"></span><small>${d.lab}</small></div>`).join("")}</div><small class="muted">Batang kuning = target harian tercapai.</small>`; })()}
          <h2>Kemampuan</h2>
          ${skill("Grammar", gDone, G.length)}
          ${skill("Pelafalan", pDone, P.length)}
          ${skill("Dialog", dDone, D.length)}
          ${skill("Mendengar", window.STORIES.filter((x) => ((L.state.stories || {})[x.id]?.best || 0) >= 75).length + window.PODCASTS.filter((x) => ((L.state.podcasts || {})[x.id]?.best || 0) >= 75).length, window.STORIES.length + window.PODCASTS.length)}
          ${skill("Menulis", window.WRITING.filter((x) => ((L.state.writing || {})[x.id]?.best || 0) >= 70).length, window.WRITING.length)}
          ${skill("Kosakata dikuasai", st.mastered, st.total, `${st.seen} kata sudah dipelajari`)}
        </section>
      </div>
      <footer class="foot">
        <span class="muted"><b>Dari Sunyi</b> — dari diam jadi fasih. Oleh mhmdfbyanto.<br>${L.cap.cloud ? "Progres tersinkron dengan akun Claude kamu." : "Progres tersimpan di browser ini."} Total ${L.state.xp} XP.</span>
        <button class="link" id="setBtn">Pengaturan</button>
      </footer>`, { live: true, rerender: home });
    on("#setBtn", settings);
    on("[data-lesson]", (e, el) => lesson(el.dataset.lesson));
    on("[data-go]", (e, el) => go(el.dataset.go));
  }
  function go(target) {
    const [k, id] = target.split(":");
    ({ test: () => levelTest(), guru: () => (L.cap.ai ? guruSession() : guruHome()), "vocab-review": () => vocabReview(), lesson: () => lesson(id), pron: () => pronModule(id), dialog: () => dialog(id), ai: () => aiPick() })[k]();
  }

  // ---------- Grammar ----------
  function grammarList() {
    const rows = (lvl) => G.filter((g) => g.lvl === lvl).map((g) => {
      const best = L.state.grammar[g.id]?.best, done = L.done.grammar(g.id);
      return `<button class="row" data-lesson="${g.id}"><span class="row-num ${done ? "ok" : ""}">${done ? I.check : G.indexOf(g) + 1}</span><span class="row-txt"><b>${esc(g.title)}</b><small>${esc(g.sub)}</small></span><span class="row-meta">${best != null ? `${best}%` : ""}</span></button>`;
    }).join("");
    show("grammar", `
      <h1>Grammar</h1>
      <p class="lead">${G.length} pelajaran inti dari A1 sampai C1, dijelaskan dalam bahasa Indonesia. Kerjakan berurutan; skor ≥ 80% menandai pelajaran selesai.</p>
      ${L.cap.ai ? `<button class="feature" id="checkBtn"><span class="feature-ic">${I.spark}</span><span><b>Periksa tulisanmu</b><small>Tulis kalimat bahasa Inggris apa saja, tutor AI mengoreksi dan menjelaskan kesalahannya.</small></span>${I.arrow}</button>` : ""}
      <h2 class="lvl-head"><span class="lvl">A1</span> Pemula</h2><div class="list">${rows("A1")}</div>
      <h2 class="lvl-head"><span class="lvl">A2</span> Dasar</h2><div class="list">${rows("A2")}</div>
      <h2 class="lvl-head"><span class="lvl">B1</span> Menengah</h2><div class="list">${rows("B1")}</div>
      <h2 class="lvl-head"><span class="lvl">B2</span> Menengah atas</h2><div class="list">${rows("B2")}</div>
      <h2 class="lvl-head"><span class="lvl">C1</span> Mahir</h2><div class="list">${rows("C1")}</div>`, { live: true, rerender: grammarList });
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
      <div class="cta-bar"><button class="btn primary big" id="startEx">Mulai latihan · ${g.ex.length} soal</button>${L.cap.ai ? `<button class="btn big" id="moreEx">${I.spark} Soal baru dari Guru</button>` : ""}</div>`);
    bindPlay();
    on("#startEx", () => grammarPractice(id));
    on("#moreEx", () => guruExtra(id));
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
      tab: "grammar", title: g.title, topic: g.title, back: () => lesson(id), items: L.shuffle(grammarItems(g)), xpEach: 5,
      onDone: (score) => {
        const prev = L.state.grammar[id]?.best || 0;
        L.state.grammar[id] = { best: Math.max(prev, score) };
        if (score >= 80 && prev < 80) L.addXp(20); else L.save();
      },
      next: idx < G.length - 1 ? { label: `Lanjut: ${G[idx + 1].title}`, fn: () => lesson(G[idx + 1].id) } : null
    });
  }

  // ---------- Mesin latihan ----------
  const mkey = (it) => (it.kind || "") + "|" + (it.prompt || it.audio || "");
  function runEx({ tab, title, items, back, onDone, next, xpEach = 5, passAt = 80, topic = null, alwaysNext = false, onAnswer = null, finishView = null }) {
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
        on(".opt", (e, el) => check(el.dataset.o === it.ans, el, el.dataset.o));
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
          on("#chk", () => { const t = built.map((b) => b.w).join(" "); check(L.same(t, it.ans), null, t); });
        };
        draw();
      } else {
        body.innerHTML = `<button class="btn primary" id="chk">Periksa</button>`;
        const inp = document.getElementById("typeIn");
        inp.focus();
        const go = () => { if (inp.value.trim()) check(it.answers.some((a) => L.same(a, inp.value)), null, inp.value.trim()); };
        on("#chk", go);
        inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); go(); } });
      }
      on("#quit", back);
    }
    function check(ok, el, given) {
      if (answered) return; answered = true;
      const it = items[i];
      if (onAnswer) onAnswer(it, ok);
      if (ok) { right++; L.clearMistake(mkey(it)); L.addXp(xpEach); }
      else if (it.topic || topic) { L.logMistake(it, it.topic || topic, given || ""); L.save(); }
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
      if (finishView) return finishView(score);
      show(tab, `
        <section class="result">
          <p class="result-score ${score >= passAt ? "pass" : ""}">${score}<small>%</small></p>
          <h1>${score >= passAt ? "Lulus!" : "Hampir!"}</h1>
          <p class="lead">${right} dari ${items.length} benar di <b>${esc(title)}</b>. ${score >= passAt ? "Pertahankan, lanjut ke materi berikutnya." : `Butuh ${passAt}% untuk lulus. Baca lagi penjelasannya, lalu coba lagi.`}</p>
          <div class="btn-row">
            <button class="btn" id="again">Ulangi</button>
            <button class="btn" id="backBtn">Kembali</button>
            ${next && (score >= passAt || alwaysNext) ? `<button class="btn primary" id="nextBtn">${esc(next.label)}</button>` : ""}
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
      tab: "pron", title: p.title, topic: "Pelafalan: " + p.title, back: () => pronModule(id), xpEach: 3,
      items: Array.from({ length: 10 }, () => { const pr = p.pairs[Math.floor(Math.random() * p.pairs.length)], w = pr[Math.random() < 0.5 ? 0 : 1]; return { kind: "mc", label: "Dengarkan. Kata mana yang diucapkan?", audio: w, opts: pr, ans: w, explain: `${pr[0]} vs ${pr[1]}` }; }),
      onDone: (sc) => save("listen", sc)
    }));
    on("#actDrill", () => runEx({
      tab: "pron", title: p.title, topic: "Pelafalan: " + p.title, back: () => pronModule(id), xpEach: 3,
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
      <h2>Cerita untuk didengar</h2>
      <p class="muted">Latih telinga dengan cerita pendek. Dengarkan tanpa teks, jawab pertanyaannya, lalu cek teksnya.</p>
      ${L.cap.ai ? `<button class="feature slim" id="aiStoryBtn"><span class="feature-ic">${I.spark}</span><span><b>Cerita baru dari Guru</b><small>Cerita orisinal sesuai levelmu, tidak pernah habis</small></span>${I.arrow}</button>` : ""}
      <div class="list">${window.STORIES.map((st) => { const b = (L.state.stories || {})[st.id]?.best; return `<button class="row" data-story="${st.id}"><span class="row-num ${b >= 75 ? "ok" : ""}">${b >= 75 ? I.check : `<small>${st.lvl}</small>`}</span><span class="row-txt"><b>${esc(st.title)}</b><small>${st.s.length} kalimat · ${st.q.length} pertanyaan</small></span><span class="row-meta">${b != null ? b + "%" : ""}</span></button>`; }).join("")}</div>
      <h2>Podcast mini</h2>
      <p class="muted">Percakapan dua orang dengan suara berbeda — latihan memahami bahasa Inggris alami.</p>
      ${L.cap.ai ? `<button class="feature slim" id="aiPodBtn"><span class="feature-ic">${I.spark}</span><span><b>Podcast baru dari Guru</b><small>Topik baru sesuai levelmu, tidak pernah habis</small></span>${I.arrow}</button>` : ""}
      <div class="list">${window.PODCASTS.map((pc) => { const b = (L.state.podcasts || {})[pc.id]?.best; return `<button class="row" data-pod="${pc.id}"><span class="row-num ${b >= 75 ? "ok" : ""}">${b >= 75 ? I.check : `<small>${pc.lvl}</small>`}</span><span class="row-txt"><b>${esc(pc.title)}</b><small>${esc(pc.desc)}</small></span><span class="row-meta">${b != null ? b + "%" : ""}</span></button>`; }).join("")}</div>
      <h2>Dialog situasi</h2>
      <p class="muted">Kamu memerankan B. Dengarkan lawan bicara, lalu ucapkan bagianmu.</p>
      <div class="list">${D.map((d) => { const b = L.state.dialogs[d.id]?.best; return `<button class="row" data-dialog="${d.id}"><span class="row-num ${L.done.dialog(d.id) ? "ok" : ""}">${L.done.dialog(d.id) ? I.check : `<small>${d.lvl}</small>`}</span><span class="row-txt"><b>${esc(d.title)}</b><small>${esc(d.situation)}</small></span><span class="row-meta">${b != null ? b + "%" : ""}</span></button>`; }).join("")}</div>`, { live: true, rerender: speakHub });
    on("#aiBtn", aiPick); on("#shBtn", shadowing); on("#dtBtn", dictationEx);
    on("[data-dialog]", (e, el) => dialog(el.dataset.dialog));
    on("[data-story]", (e, el) => storyView(window.STORIES.find((x) => x.id === el.dataset.story)));
    on("#aiStoryBtn", aiStory);
    on("[data-pod]", (e, el) => storyView(podcastToStory(window.PODCASTS.find((x) => x.id === el.dataset.pod)), false, false, "podcasts"));
    on("#aiPodBtn", aiPodcast);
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
    ...P.flatMap((p) => p.sentences.map((en) => ({ en, idn: "" }))),
    ...window.STORIES.flatMap((st) => st.s.map(([en, idn]) => ({ en, idn }))),
    ...window.PODCASTS.flatMap((pc) => pc.lines.map(([, en, idn]) => ({ en, idn })))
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
    aiLevel = aiLevel || levelInfo().code.replace("+", "");
    show("speak", `
      ${backBtn("Bicara", "#speak")}
      <header class="page-head"><h1>Tutor AI</h1><p class="lead">Pilih situasi. Tutor membalas dengan bahasa Inggris sesuai levelmu, dan mengoreksi setiap kalimatmu dengan penjelasan bahasa Indonesia.</p></header>
      <div class="seg" role="group" aria-label="Level bahasa tutor">${["A1", "A2", "B1", "B2", "C1"].map((l) => `<button class="seg-btn ${aiLevel === l ? "on" : ""}" data-lvl="${l}">${l}</button>`).join("")}</div>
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
          if (c) { L.logNote(userText, String(c.corrected), String(c.explanation || "")); L.save(); }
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

  // ---------- Guru (AI pribadi) ----------
  function learnerProfile() {
    const lv = levelInfo();
    const done = G.filter((g) => L.done.grammar(g.id)).map((g) => g.title);
    const next = G.find((g) => !L.done.grammar(g.id));
    const ms = (L.state.mistakes || []).slice(0, 12).map((m) => `- [${m.topic}] ${m.item.prompt || m.item.audio} → correct: ${m.item.ans || (m.item.answers || [])[0]}; learner answered: ${m.given || "?"} (${m.n}x)`);
    const notes = (L.state.notes || []).slice(0, 8).map((n) => `- "${n.wrong}" → "${n.right}"`);
    return `Learner profile:
- Indonesian adult (20s), started English from zero, goal: become truly fluent.
- Current level: ${lv.code} (${lv.note}).
- Grammar lessons completed: ${done.length ? done.join(", ") : "none yet"}.
- Next lesson in the curriculum: ${next ? next.title : "curriculum finished"}.
- Recent exercise mistakes:
${ms.join("\n") || "- none recorded"}
- Recent mistakes in conversation:
${notes.join("\n") || "- none"}
- Guru sessions completed: ${(L.state.guru || {}).sessions || 0}.
- Writing tasks scored: ${Object.entries(L.state.writing || {}).map(([k, v]) => k + " " + v.best + "/100").join(", ") || "none yet"}.
- Latest level test: ${(L.state.tests || [])[0] ? `${L.state.tests[0].est} on ${L.state.tests[0].d} (scores: ${Object.entries(L.state.tests[0].per).map(([k, v]) => k + " " + v + "%").join(", ")})` : "not taken yet"}.`;
  }
  const EX_SHAPES = `{"kind": "mc", "prompt": "English sentence with ___ or a short question", "options": ["…", "…", "…"], "answer": "exactly one of the options", "explain": "alasan singkat dalam bahasa Indonesia"}
   {"kind": "type", "prompt": "English sentence with exactly one ___ (you may add a base verb in brackets, e.g. (go))", "answers": ["accepted answer", "other accepted form"], "explain": "alasan singkat dalam bahasa Indonesia"}
   {"kind": "order", "prompt": "kalimat dalam bahasa Indonesia", "answer": "The English translation, 4-10 words."}`;
  function aiItems(arr, topic) {
    return (Array.isArray(arr) ? arr : []).map((x) => {
      if (!x || typeof x !== "object") return null;
      const p = String(x.prompt || "").trim(), explain = x.explain ? String(x.explain) : "";
      if (x.kind === "mc") {
        const opts = [...new Set((x.options || []).map((o) => String(o).trim()).filter(Boolean))], ans = String(x.answer || "").trim();
        if (!p || opts.length < 2 || opts.length > 5 || !opts.includes(ans)) return null;
        return { kind: "mc", label: "Pilih jawaban yang tepat", prompt: p, opts: L.shuffle(opts), ans, explain, say: p.includes("___") ? p.replace(/\s*\([^)]*\)/g, "").replace("___", ans) : null, topic };
      }
      if (x.kind === "type") {
        const answers = (x.answers || []).map((a) => String(a).trim()).filter(Boolean);
        if (p.split("___").length !== 2 || !answers.length) return null;
        return { kind: "type", label: "Ketik kata yang hilang", prompt: p, answers, explain, say: p.replace(/\s*\([^)]*\)/g, "").replace("___", answers[0]), topic };
      }
      if (x.kind === "order") {
        const ans = String(x.answer || "").trim(), n = ans.split(/\s+/).length;
        if (!p || n < 3 || n > 14) return null;
        return { kind: "order", label: "Susun menjadi kalimat bahasa Inggris", prompt: p, ans, say: ans, topic };
      }
      return null;
    }).filter(Boolean);
  }
  const loadingView = (tab, back, text) => show(tab, `${back}<div class="loading"><span class="dots"><i></i><i></i><i></i></span><p>${esc(text)}</p></div>`);
  const errorView = (tab, back, err, retry) => { show(tab, `${back}<div class="feedback bad"><p>${esc(L.aiError(err))}</p></div><div class="btn-row"><button class="btn primary" id="retry">Coba lagi</button></div>`); on("#retry", retry); };

  function guruHome() {
    const ms = L.state.mistakes || [], notes = L.state.notes || [], g = L.state.guru || {};
    const doneToday = g.last === L.today();
    const byTopic = {}; ms.forEach((m) => { byTopic[m.topic] = (byTopic[m.topic] || 0) + m.n; });
    const topics = Object.entries(byTopic).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const ansOf = (it) => it.ans || (it.answers || [])[0] || "";
    show("guru", `
      <h1>Guru</h1>
      <p class="lead">Guru pribadimu. Dia tahu levelmu, pelajaran yang sudah selesai, dan kesalahan yang sering kamu buat — lalu menyusun pelajaran khusus untukmu setiap hari.</p>
      ${L.cap.ai ? `<button class="feature" id="todayBtn"><span class="feature-ic">${I.guru}</span><span><b>${doneToday ? "Pelajaran tambahan" : "Mulai pelajaran hari ini"}</b><small>±10 menit · penjelasan, 8 soal baru, dan tugas bicara yang dinilai${doneToday ? " · pelajaran hari ini sudah selesai ✓" : ""}</small></span>${I.arrow}</button>`
        : `<div class="card"><p class="muted">Guru AI aktif saat aplikasi dibuka di Claude. Buku kesalahan di bawah tetap bisa dipakai.</p></div>`}
      ${(() => { const t = (L.state.tests || [])[0]; const days = t ? Math.round((new Date(L.today()) - new Date(t.d)) / 864e5) : null;
        return `<section class="test-card"><div><b>Tes level</b><small>${t ? `Terakhir ${esc(t.d)} · hasil <span class="lvl">${esc(t.est)}</span>${days >= 30 ? " · sudah waktunya tes lagi" : ""}` : "Ukur levelmu yang sebenarnya: 25 soal campuran A1–C1, ±10 menit."}</small></div><button class="btn ${!t || days >= 30 ? "primary" : ""}" id="testBtn">${t ? "Tes lagi" : "Mulai tes"}</button></section>`; })()}
      <div class="tiles">
        <div class="tile"><b>${g.sessions || 0}</b><span>sesi dengan Guru</span></div>
        <div class="tile"><b>${ms.length}</b><span>soal di buku kesalahan</span></div>
        <div class="tile"><b>${notes.length}</b><span>koreksi percakapan</span></div>
      </div>
      <div class="block-head"><h2>Buku kesalahan</h2>${ms.length ? `<button class="btn primary" id="rvBtn">Latih ulang ${Math.min(10, ms.length)} soal</button>` : ""}</div>
      ${ms.length ? `<p class="muted">Jawab benar sekali untuk menghapus soal dari buku. Topik yang paling sering salah:</p>
        <div class="topic-chips">${topics.map(([t, n]) => `<span class="tchip">${esc(t)} <b>${n}</b></span>`).join("")}</div>
        <div class="list">${ms.slice(0, 12).map((m) => `<div class="row static"><span class="row-num bad">${m.n}×</span><span class="row-txt"><b>${esc(m.item.prompt || "(soal dengar) " + (m.item.audio || ""))}</b><small><s>${esc(m.given || "—")}</s> → <span class="right">${esc(ansOf(m.item))}</span> · ${esc(m.topic)}</small></span></div>`).join("")}</div>`
        : `<p class="muted">Belum ada kesalahan tercatat. Kerjakan latihan; soal yang salah otomatis masuk ke sini.</p>`}
      <div class="block-head"><h2>Tugas menulis</h2>${L.cap.ai ? `<button class="btn small" id="freeWrite">Periksa tulisan bebas</button>` : ""}</div>
      <p class="muted">Tulis email, cerita, opini, dan esai. Guru menilai isi, grammar, kosakata, dan susunannya.</p>
      <div class="list">${window.WRITING.map((w) => { const b = (L.state.writing || {})[w.id]?.best; return `<button class="row" data-write="${w.id}"><span class="row-num ${b >= 70 ? "ok" : ""}">${b >= 70 ? I.check : `<small>${w.lvl}</small>`}</span><span class="row-txt"><b>${esc(w.title)}</b><small>${esc(w.type)} · ${w.words[0]}–${w.words[1]} kata</small></span><span class="row-meta">${b != null ? b : ""}</span></button>`; }).join("")}</div>
      ${notes.length ? `<h2>Koreksi dari percakapan</h2><div class="mistakes">${notes.slice(0, 6).map((n) => `<div class="mistake"><p class="wrong">${I.x}<s>${esc(n.wrong)}</s></p><p class="right">${I.check}<b>${esc(n.right)}</b></p><small>${esc(n.why)}</small></div>`).join("")}</div>` : ""}`, { live: true, rerender: guruHome });
    on("#todayBtn", guruSession);
    on("#testBtn", levelTest);
    on("[data-write]", (e, el) => writingTask(el.dataset.write));
    on("#freeWrite", writingCheck);
    on("#rvBtn", () => runEx({ tab: "guru", title: "Buku kesalahan", items: L.shuffle(ms.slice(0, 10).map((m) => ({ ...m.item, topic: m.topic }))), back: guruHome, xpEach: 5, onDone: () => L.save() }));
  }

  async function guruSession() {
    const back = backBtn("Guru", "#guru");
    loadingView("guru", back, "Guru sedang menyiapkan pelajaran khusus untukmu…");
    const token = current;
    let r;
    try {
      r = await L.askJSON(`You are "Guru", a warm, demanding-but-kind personal English teacher. Your student wants to become truly fluent.
${learnerProfile()}

Plan today's ~10-minute lesson. Choose ONE focus: prefer fixing their most frequent recent mistakes; if there are none, reinforce or preview the next curriculum lesson, or teach a practical speaking pattern for their level. Explanations in Indonesian (casual, clear); every example and exercise in natural English at their level, with adult everyday contexts (work, family, travel, life in Indonesia).
Reply with ONLY a JSON object:
{"greeting": "1 kalimat sapaan penyemangat (Indonesia)", "focus": "judul fokus hari ini (Indonesia, singkat)", "why": "1 kalimat kenapa topik ini dipilih untuknya (Indonesia)", "explanation": "penjelasan inti dalam bahasa Indonesia, maks 120 kata, boleh **tebal**", "examples": [{"en": "…", "id": "…"}, 4 items],
 "exercises": [exactly 8 items mixing these shapes:
   ${EX_SHAPES}
 ],
 "speaking": {"question": "one English question the learner answers aloud in 2-4 sentences about their own life, using today's focus", "hint": "petunjuk singkat bahasa Indonesia + contoh awal jawaban"}}`);
    } catch (err) { if (current === token) errorView("guru", back, err, guruSession); return; }
    if (current !== token) return;
    const focus = String(r.focus || "Pelajaran hari ini");
    const items = aiItems(r.exercises, "Guru: " + focus);
    if (items.length < 3) return errorView("guru", back, { code: "invalid_json" }, guruSession);
    const examples = (Array.isArray(r.examples) ? r.examples : []).filter((x) => x && x.en);
    const sp = r.speaking && r.speaking.question ? r.speaking : { question: "Tell me about your day. What did you do?", hint: "Ceritakan harimu dalam 2–4 kalimat." };
    function lessonView() {
      show("guru", `
        ${back}
        <header class="page-head"><p class="meta"><span class="lvl">${esc(levelInfo().code)}</span> Pelajaran dari Guru</p><h1>${esc(focus)}</h1>
          ${r.greeting ? `<p class="lead">${esc(r.greeting)}</p>` : ""}${r.why ? `<p class="muted why">${esc(r.why)}</p>` : ""}</header>
        <section class="card prose">${md(String(r.explanation || ""))}</section>
        ${examples.length ? `<h2>Contoh</h2><div class="examples">${examples.map((x) => `<div class="ex-row">${playBtn(String(x.en))}<div><b>${esc(x.en)}</b><small>${esc(x.id || "")}</small></div></div>`).join("")}</div>` : ""}
        <div class="cta-bar"><button class="btn primary big" id="go">Mulai latihan · ${items.length} soal</button></div>`);
      bindPlay();
      on("#go", () => runEx({ tab: "guru", title: focus, items, back: lessonView, xpEach: 5, alwaysNext: true, next: { label: "Lanjut: tugas bicara", fn: speakTask } }));
    }
    function speakTask() {
      show("guru", `
        ${back}
        <header class="page-head"><p class="meta">Tugas bicara · ${esc(focus)}</p><h1 class="q-title">${esc(sp.question)}</h1>
          <div class="btn-row">${playBtn(String(sp.question))}<span class="muted">${esc(sp.hint || "")}</span></div></header>
        <div id="rec" class="rec-wrap"></div>
        <form id="spForm" class="card"><textarea id="spText" rows="4" placeholder="Jawab dengan bicara (tombol di atas) atau ketik di sini, 2–4 kalimat."></textarea>
          <div class="btn-row"><button class="btn primary" type="submit" id="spBtn">Kirim ke Guru</button><span class="muted" id="spState"></span></div></form>
        <div id="spOut"></div>`);
      bindPlay();
      const ta = document.getElementById("spText");
      recorder(document.getElementById("rec"), (said) => { ta.value = (ta.value ? ta.value + " " : "") + said; });
      on("#spForm", async (e) => {
        e.preventDefault();
        const ans = ta.value.trim(); if (!ans) return;
        const btn = document.getElementById("spBtn"), st = document.getElementById("spState"), out = document.getElementById("spOut");
        btn.disabled = true; st.textContent = "Guru sedang menilai…";
        try {
          const v = await L.askJSON(`You are an English teacher. A ${levelInfo().code} learner (Indonesian adult) answered this question aloud or in writing: "${sp.question}". Today's focus: ${focus}.
Learner's answer (may be a speech transcript; ignore punctuation and capitalization): """${ans.slice(0, 1500)}"""
Reply with ONLY a JSON object: {"score": integer 0-100 (communication + accuracy for their level), "corrected": "their answer with errors fixed, keeping their meaning", "feedback": "2-3 kalimat umpan balik dalam bahasa Indonesia: apa yang sudah bagus, apa yang perlu diperbaiki", "better": "a more natural version a fluent speaker might say (1-3 sentences)"}`);
          const score = Math.max(0, Math.min(100, Math.round(+v.score || 0)));
          if (v.corrected && !L.same(String(v.corrected), ans)) L.logNote(ans, String(v.corrected), String(v.feedback || ""));
          const g = L.state.guru || (L.state.guru = { sessions: 0 });
          const first = g.last !== L.today();
          g.sessions = (g.sessions || 0) + 1; g.last = L.today();
          L.addXp(first ? 30 : 15);
          out.innerHTML = `<section class="card">
            <p class="fb-title ${score >= 70 ? "ok" : ""}">Nilai bicara: ${score}/100</p>
            <p>${esc(v.feedback || "")}</p>
            ${v.corrected ? `<h3>Versi benar</h3><p class="big-text">${playBtn(String(v.corrected))}${esc(v.corrected)}</p>` : ""}
            ${v.better ? `<h3>Lebih natural</h3><p>${playBtn(String(v.better))}${esc(v.better)}</p>` : ""}
            <div class="btn-row"><a class="btn primary" href="#guru">Selesai</a><button class="btn" id="redo">Jawab lagi</button></div></section>`;
          bindPlay(out);
          document.getElementById("redo").onclick = () => { out.innerHTML = ""; ta.focus(); };
        } catch (err) { out.innerHTML = `<p class="feedback bad">${esc(L.aiError(err))}</p>`; }
        btn.disabled = false; st.textContent = "";
      }, "submit");
    }
    lessonView();
  }

  async function guruExtra(id) {
    const g = G.find((x) => x.id === id), back = backBtn(g.title, "#grammar");
    loadingView("grammar", back, "Guru sedang membuat soal baru…");
    const token = current;
    let r;
    try {
      r = await L.askJSON(`You are an English teacher.
${learnerProfile()}

Create 8 NEW practice exercises (different from typical textbook ones) for the grammar lesson "${g.title}" (${g.lvl}): ${g.intro.replace(/<[^>]+>/g, "")}
Use natural English and adult everyday contexts (work, family, travel, life in Indonesia). If the learner has recent mistakes on this topic, target them.
Reply with ONLY a JSON object: {"exercises": [8 items mixing these shapes:
   ${EX_SHAPES}
]}`);
    } catch (err) { if (current === token) errorView("grammar", back, err, () => guruExtra(id)); return; }
    if (current !== token) return;
    const items = aiItems(r.exercises, g.title);
    if (items.length < 3) return errorView("grammar", back, { code: "invalid_json" }, () => guruExtra(id));
    runEx({ tab: "grammar", title: g.title + " (soal Guru)", items, back: () => lesson(id), xpEach: 5, next: { label: "Soal baru lagi", fn: () => guruExtra(id) } });
  }

  // ---------- Cerita (latihan mendengar) ----------
  function storyView(st, isAi = false, openText = false, kind = "stories") {
    const store = () => L.state[kind] || (L.state[kind] = {});
    const best = isAi ? null : store()[st.id]?.best;
    const sp = st.speakers || null, label = kind === "podcasts" ? "Podcast" : "Cerita";
    let playing = false;
    show("speak", `
      ${backBtn("Bicara", "#speak")}
      <header class="page-head"><p class="meta"><span class="lvl">${esc(st.lvl)}</span> ${label}${isAi ? " dari Guru" : ""}${best != null ? ` · skor terbaik ${best}%` : ""}</p><h1>${esc(st.title)}</h1>
        <p class="lead">${st.desc ? esc(st.desc) + " " : ""}1. Dengarkan dulu tanpa membaca. 2. Jawab pertanyaannya. 3. Buka teks, cek bagian yang terlewat, lalu dengarkan sekali lagi.</p></header>
      <section class="player">
        <button class="play huge" id="pl" aria-label="Putar">${I.play}</button>
        <div class="player-txt"><b id="plState">Putar ${label.toLowerCase()}</b><small class="muted">${st.s.length} kalimat${sp ? ` · ${esc(sp.A.name)} & ${esc(sp.B.name)}` : ""}</small>
          <label class="toggle small"><input type="checkbox" id="slow"> Putar pelan</label></div>
      </section>
      <div class="btn-row"><button class="btn primary" id="qBtn">Jawab ${st.q.length} pertanyaan</button><button class="btn" id="txBtn">${openText ? "Sembunyikan teks" : "Tampilkan teks"}</button></div>
      <section id="tx" class="story-text" ${openText ? "" : "hidden"}>${st.s.map(([en, idn, who], k) => `<button class="sent" data-k="${k}">${sp && who ? `<span class="who who-${who}">${esc(sp[who].name)}</span>` : ""}<span class="en">${esc(en)}</span><small>${esc(idn)}</small></button>`).join("")}</section>
      ${st.g.length ? `<h2>Kosakata penting</h2><div class="pairs">${st.g.map(([w, m]) => `<button class="word" data-say="${esc(w)}">${I.play}<span>${esc(w)} <small class="muted">${esc(m)}</small></span></button>`).join("")}</div>` : ""}`);
    bindPlay();
    const token = current, pl = document.getElementById("pl"), stLabel = document.getElementById("plState");
    const voiceOf = (r) => (sp && r[2] && sp[r[2]] ? sp[r[2]].voice : null);
    const mark = (k) => $view.querySelectorAll(".sent").forEach((el) => el.classList.toggle("now", +el.dataset.k === k));
    const setBtn = () => { pl.innerHTML = playing ? I.stop : I.play; stLabel.textContent = playing ? "Sedang diputar… ketuk untuk berhenti" : `Putar ${label.toLowerCase()}`; };
    pl.onclick = async () => {
      if (playing) { playing = false; L.stopSay(); setBtn(); mark(-1); return; }
      playing = true; setBtn();
      await L.sayLines(st.s.map((r) => (voiceOf(r) ? { text: r[0], voice: voiceOf(r) } : r[0])), { slow: document.getElementById("slow").checked, onLine: (k) => { if (current === token) mark(k); } });
      if (current !== token) return;
      playing = false; setBtn(); mark(-1);
    };
    on(".sent", (e, el) => { const r = st.s[+el.dataset.k]; playing = false; L.stopSay(); setBtn(); mark(+el.dataset.k); L.say(r[0], { slow: document.getElementById("slow").checked, voice: voiceOf(r) }); });
    on("#txBtn", (e, el) => { const tx = document.getElementById("tx"); tx.hidden = !tx.hidden; el.textContent = tx.hidden ? "Tampilkan teks" : "Sembunyikan teks"; });
    on("#qBtn", () => runEx({
      tab: "speak", title: st.title, topic: "Mendengar: " + st.title, xpEach: 5, passAt: 75, alwaysNext: true,
      items: st.q.map(([q, opts, a]) => ({ kind: "mc", label: `Pertanyaan tentang ${label.toLowerCase()}`, prompt: q, opts, ans: opts[a] })),
      back: () => storyView(st, isAi, false, kind),
      onDone: (score) => {
        if (isAi) return L.save();
        const all = store(), prev = all[st.id]?.best || 0;
        all[st.id] = { best: Math.max(prev, score) };
        if (score >= 75 && prev < 75) L.addXp(15); else L.save();
      },
      next: { label: "Buka teks & dengarkan lagi", fn: () => storyView(st, isAi, true, kind) }
    }));
  }
  const podcastToStory = (pc) => ({ ...pc, s: pc.lines.map(([w, en, idn]) => [en, idn, w]) });
  async function aiPodcast() {
    const back = backBtn("Bicara", "#speak"), lvl = levelInfo().code.replace("+", "");
    loadingView("speak", back, "Guru sedang merekam podcast baru…");
    const token = current;
    let r;
    try {
      r = await L.askJSON(`Write an ORIGINAL short podcast conversation between two hosts for English listening practice.
${learnerProfile()}

Level: ${lvl} (CEFR). 8-12 turns, natural spoken English with fillers and reactions ("Really?", "That makes sense"), grammar and vocabulary suitable for ${lvl}. Topic: something adults talk about (work, money, travel, health, technology, culture, relationships, life in Indonesia). Vary the topic.
Reply with ONLY a JSON object: {"title": "…", "desc": "1 kalimat deskripsi (Indonesia)", "hosts": {"A": "first name", "B": "first name"}, "lines": [{"who": "A" or "B", "en": "…", "id": "terjemahan bahasa Indonesia"}], "glossary": [{"en": "…", "id": "…"}] (4-6), "questions": [{"q": "English comprehension question", "options": ["…", "…", "…"], "answer": "exactly one of the options"}] (4-5)}`);
    } catch (err) { if (current === token) errorView("speak", back, err, aiPodcast); return; }
    if (current !== token) return;
    const s = (r.lines || []).filter((x) => x && x.en && (x.who === "A" || x.who === "B")).map((x) => [String(x.en), String(x.id || ""), x.who]);
    const g = (r.glossary || []).filter((x) => x && x.en).map((x) => [String(x.en), String(x.id || "")]);
    const q = (r.questions || []).map((x) => { const opts = (x && x.options || []).map(String); const a = opts.indexOf(String(x && x.answer)); return x && x.q && opts.length >= 2 && a >= 0 ? [String(x.q), opts, a] : null; }).filter(Boolean);
    if (s.length < 4 || q.length < 2) return errorView("speak", back, { code: "invalid_json" }, aiPodcast);
    const h = r.hosts || {};
    storyView({ id: "ai", lvl, title: String(r.title || "Podcast baru"), desc: String(r.desc || ""), speakers: { A: { name: String(h.A || "Host A"), voice: "airy" }, B: { name: String(h.B || "Host B"), voice: "rounded" } }, s, g, q }, true, false, "podcasts");
  }
  async function aiStory() {
    const back = backBtn("Bicara", "#speak"), lvl = levelInfo().code.replace("+", "");
    loadingView("speak", back, "Guru sedang menulis cerita baru untukmu…");
    const token = current;
    let r;
    try {
      r = await L.askJSON(`Write a short ORIGINAL story for English listening practice.
${learnerProfile()}

Level: ${lvl} (CEFR). 8-10 sentences of natural spoken English with grammar and vocabulary suitable for ${lvl}. Topic: an everyday adult situation (work, family, travel, money, health, friendship, life in Indonesia or abroad) with a small problem and a resolution. Vary the topic; don't reuse common textbook stories.
Reply with ONLY a JSON object: {"title": "short English title", "sentences": [{"en": "…", "id": "terjemahan bahasa Indonesia"}], "glossary": [{"en": "word or phrase from the story", "id": "arti"}] (4-6 items), "questions": [{"q": "English comprehension question", "options": ["…", "…", "…"], "answer": "exactly one of the options"}] (5 items)}`);
    } catch (err) { if (current === token) errorView("speak", back, err, aiStory); return; }
    if (current !== token) return;
    const s = (r.sentences || []).filter((x) => x && x.en).map((x) => [String(x.en), String(x.id || "")]);
    const g = (r.glossary || []).filter((x) => x && x.en).map((x) => [String(x.en), String(x.id || "")]);
    const q = (r.questions || []).map((x) => { const opts = (x && x.options || []).map(String); const a = opts.indexOf(String(x && x.answer)); return x && x.q && opts.length >= 2 && a >= 0 ? [String(x.q), opts, a] : null; }).filter(Boolean);
    if (s.length < 4 || q.length < 2) return errorView("speak", back, { code: "invalid_json" }, aiStory);
    storyView({ id: "ai", lvl, title: String(r.title || "Cerita baru"), s, g, q }, true);
  }

  // ---------- Tes level ----------
  const LEVELS = ["A1", "A2", "B1", "B2", "C1"];
  function levelTest() {
    const items = LEVELS.flatMap((l) => L.pick(G.filter((g) => g.lvl === l), 5).map((g) => ({ ...L.pick(grammarItems(g), 1)[0], lvl: l, topic: g.title })));
    const tally = {};
    runEx({
      tab: "guru", title: "Tes level", items, back: guruHome, xpEach: 2,
      onAnswer: (it, ok) => { const t = tally[it.lvl] || (tally[it.lvl] = { r: 0, n: 0 }); t.n++; if (ok) t.r++; },
      finishView: () => {
        const per = {}; LEVELS.forEach((l) => { const t = tally[l] || { r: 0, n: 1 }; per[l] = Math.round((t.r / t.n) * 100); });
        let est = "Pra-A1"; for (const l of LEVELS) { if (per[l] >= 70) est = l; else break; }
        const tests = L.state.tests || (L.state.tests = []), prev = tests[0];
        tests.unshift({ d: L.today(), est, per }); if (tests.length > 12) tests.length = 12;
        L.addXp(20);
        const nextL = LEVELS[LEVELS.indexOf(est) + 1];
        show("guru", `
          <section class="result">
            <p class="muted">Perkiraan levelmu</p>
            <p class="result-score pass">${esc(est)}</p>
            <p class="lead">${est === "Pra-A1" ? "Masih awal — tidak apa-apa! Fokus ke pelajaran A1 berurutan." : nextL ? `Kamu sudah menguasai ${est}. Fokus berikutnya: pelajaran ${nextL}.` : "Luar biasa — grammar sampai C1 sudah kuat. Jaga dengan bicara, membaca, dan menulis setiap hari."}${prev ? ` Tes sebelumnya (${esc(prev.d)}): ${esc(prev.est)}.` : ""}</p>
          </section>
          <div class="test-bars">${LEVELS.map((l) => `<div class="skill"><div class="skill-top"><span><span class="lvl">${l}</span></span><b>${per[l]}%</b></div><div class="bar thick"><i style="width:${per[l]}%"></i></div></div>`).join("")}</div>
          <p class="muted center">Batas lulus per level 70%. Ulangi tes sebulan sekali untuk melihat kemajuanmu.</p>
          <div class="btn-row center"><a class="btn primary" href="#guru">Kembali ke Guru</a></div>`);
      }
    });
  }

  // ---------- Tugas menulis ----------
  const W = window.WRITING;
  const wc = (t) => (String(t).trim().match(/[A-Za-z0-9'’-]+/g) || []).length;
  function writingTask(id) {
    const w = W.find((x) => x.id === id), prev = (L.state.writing || {})[id];
    let draft = ""; try { draft = localStorage.getItem("ds-draft-" + id) || ""; } catch {}
    show("guru", `
      ${backBtn("Guru", "#guru")}
      <header class="page-head"><p class="meta"><span class="lvl">${w.lvl}</span> ${esc(w.type)} · ${w.words[0]}–${w.words[1]} kata${prev ? ` · nilai terbaik ${prev.best}` : ""}</p><h1>${esc(w.title)}</h1><p class="lead">${esc(w.task)}</p></header>
      <h2>Frasa yang membantu</h2>
      <div class="examples">${w.phrases.map(([en, idn]) => `<div class="ex-row">${playBtn(en.replace(/…/g, ""))}<div><b>${esc(en)}</b><small>${esc(idn)}</small></div></div>`).join("")}</div>
      <form id="wf" class="card write-box">
        <textarea id="wt" rows="10" placeholder="Tulis jawabanmu di sini dalam bahasa Inggris…">${esc(draft)}</textarea>
        <div class="btn-row"><span class="muted" id="wcount"></span>${L.cap.ai ? `<button class="btn primary" type="submit" id="wb">Nilai tulisanku</button>` : `<span class="muted">Penilaian Guru aktif saat dibuka di Claude.</span>`}</div>
      </form>
      <details class="card model"><summary>Lihat contoh jawaban</summary><div class="model-text">${md(w.model)}</div><div class="btn-row">${playBtn(w.model.replace(/\n+/g, " "))}<span class="muted">Coba tulis versimu dulu sebelum membaca contoh.</span></div></details>
      <div id="wo"></div>`);
    bindPlay();
    const ta = document.getElementById("wt"), cnt = document.getElementById("wcount");
    const upd = () => { const n = wc(ta.value); cnt.textContent = `${n} kata · target ${w.words[0]}–${w.words[1]}`; cnt.className = n >= w.words[0] && n <= w.words[1] * 1.3 ? "ok-text" : "muted"; try { localStorage.setItem("ds-draft-" + id, ta.value); } catch {} };
    ta.addEventListener("input", upd); upd();
    on("#wf", async (e) => {
      e.preventDefault();
      const text = ta.value.trim(); if (wc(text) < 5) { cnt.textContent = "Tulis minimal beberapa kalimat dulu."; return; }
      const btn = document.getElementById("wb"), out = document.getElementById("wo");
      btn.disabled = true; btn.textContent = "Guru sedang menilai…"; out.innerHTML = "";
      try {
        const r = await L.askJSON(`You are an experienced, encouraging English writing examiner for an Indonesian adult learner (current level: ${levelInfo().code}).
Task (${w.lvl}, ${w.type}, ${w.words[0]}-${w.words[1]} words): ${w.task}
Learner's text:
"""${text.slice(0, 4000)}"""

Assess it fairly for a ${w.lvl} task. Reply with ONLY a JSON object:
{"overall": integer 0-100, "level": "the CEFR level this writing shows, e.g. A2", "scores": {"task": 0-5, "grammar": 0-5, "vocabulary": 0-5, "organization": 0-5}, "strengths": ["poin dalam bahasa Indonesia"], "improvements": ["poin dalam bahasa Indonesia, spesifik dan bisa langsung dipraktikkan"], "corrections": [{"wrong": "exact phrase from the text", "right": "corrected phrase", "why": "penjelasan singkat bahasa Indonesia"}] (most important first, max 8), "improved": "the learner's text rewritten one level higher, keeping their ideas"}`);
        const overall = Math.max(0, Math.min(100, Math.round(+r.overall || 0)));
        const sc = r.scores || {}, crit = [["task", "Isi & tugas"], ["grammar", "Grammar"], ["vocabulary", "Kosakata"], ["organization", "Susunan"]];
        const corr = (Array.isArray(r.corrections) ? r.corrections : []).filter((x) => x && x.wrong && x.right);
        const all = L.state.writing || (L.state.writing = {}), was = all[id]?.best || 0;
        all[id] = { best: Math.max(was, overall), last: overall, d: L.today() };
        corr.slice(0, 3).forEach((x) => L.logNote(String(x.wrong), String(x.right), String(x.why || "")));
        if (overall >= 70 && was < 70) L.addXp(25); else L.addXp(10);
        out.innerHTML = `
          <section class="card">
            <div class="grade-head"><p class="result-score ${overall >= 70 ? "pass" : ""}">${overall}</p><div><b>Nilai tulisan</b><small class="muted">Setara level <span class="lvl">${esc(r.level || "?")}</span></small></div></div>
            <div class="rubric">${crit.map(([k, lab]) => { const v = Math.max(0, Math.min(5, +sc[k] || 0)); return `<div class="skill"><div class="skill-top"><span>${lab}</span><b>${v}<small> / 5</small></b></div><div class="bar"><i style="width:${v * 20}%"></i></div></div>`; }).join("")}</div>
            ${(r.strengths || []).length ? `<h3>${I.check} Yang sudah bagus</h3><ul>${r.strengths.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
            ${(r.improvements || []).length ? `<h3>${I.arrow} Yang perlu ditingkatkan</h3><ul>${r.improvements.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
            ${corr.length ? `<h3>Koreksi</h3><div class="mistakes">${corr.map((x) => `<div class="mistake"><p class="wrong">${I.x}<s>${esc(x.wrong)}</s></p><p class="right">${I.check}<b>${esc(x.right)}</b></p><small>${esc(x.why || "")}</small></div>`).join("")}</div>` : ""}
            ${r.improved ? `<h3>Versi yang lebih tinggi</h3><div class="model-text">${md(String(r.improved))}</div><div class="btn-row">${playBtn(String(r.improved).replace(/\n+/g, " "))}</div>` : ""}
          </section>`;
        bindPlay(out); out.scrollIntoView({ behavior: "smooth", block: "start" });
      } catch (err) { out.innerHTML = `<p class="feedback bad">${esc(L.aiError(err))}</p>`; }
      btn.disabled = false; btn.textContent = "Nilai lagi";
    }, "submit");
  }

  // ---------- Pengaturan ----------
  function settings() {
    const s = L.state;
    show("settings", `
      ${backBtn("Beranda", "#home")}
      <h1>Pengaturan</h1>
      <section class="card set"><h3>Target XP harian</h3><div class="seg">${[40, 80, 120, 200].map((g) => `<button class="seg-btn ${s.goal === g ? "on" : ""}" data-goal="${g}">${g}</button>`).join("")}</div><small class="muted">40 santai · 80 normal · 120 serius · 200 intensif</small></section>
      <section class="card set"><h3>Kata baru per hari</h3><div class="seg">${[5, 10, 15, 20].map((n) => `<button class="seg-btn ${(s.newPerDay || 10) === n ? "on" : ""}" data-new="${n}">${n}</button>`).join("")}</div><small class="muted">Lebih banyak kata baru berarti lebih banyak kartu ulangan di hari-hari berikutnya.</small></section>
      <section class="card set"><h3>Tampilan</h3>
        <div class="seg">${[["auto", "Otomatis"], ["light", "Terang"], ["dark", "Gelap"]].map(([k, l]) => `<button class="seg-btn ${(s.theme || "auto") === k ? "on" : ""}" data-mode="${k}">${l}</button>`).join("")}</div>
        <small class="muted">Otomatis mengikuti pengaturan HP / Claude-mu.</small>
        <div class="swatches">${Object.entries(ACCENTS).map(([k, a]) => `<button class="swatch ${(s.accent || "blue") === k ? "on" : ""}" data-accent="${k}" aria-label="Warna ${a.name}"><span style="background:${a.field[0]}"></span>${a.name}</button>`).join("")}</div></section>
      <section class="card set"><h3>Kunci aplikasi</h3>
        ${s.pinHash ? `<p class="muted">PIN aktif. Aplikasi meminta PIN setiap kali dibuka.</p>
          <div class="btn-row"><button class="btn" id="lockNow">Kunci sekarang</button></div>
          <div class="pin-row"><input id="pinOld" type="password" inputmode="numeric" maxlength="6" placeholder="PIN sekarang" autocomplete="off"><button class="btn" id="pinOff">Hapus PIN</button></div>`
        : `<p class="muted">Pasang PIN 4–6 angka supaya orang lain yang memakai perangkatmu tidak bisa membuka aplikasi dan progresmu.</p>
          <div class="pin-row"><input id="pin1" type="password" inputmode="numeric" maxlength="6" placeholder="PIN baru" autocomplete="off"><input id="pin2" type="password" inputmode="numeric" maxlength="6" placeholder="Ulangi PIN" autocomplete="off"><button class="btn primary" id="pinOn">Pasang PIN</button></div>`}
        <small class="muted" id="pinMsg"></small></section>
      <section class="card set"><h3>Suara</h3><label class="toggle"><input type="checkbox" id="av" ${s.autoVoice ? "checked" : ""}> Bacakan balasan Tutor AI secara otomatis</label></section>
      <section class="card set"><h3>Cadangan progres</h3>
        <p class="muted">${L.cap.cloud ? "Progresmu sudah tersinkron otomatis dengan akun Claude. Kode cadangan berguna untuk berjaga-jaga." : "Progres saat ini hanya tersimpan di browser ini. Buat kode cadangan untuk memindahkannya ke perangkat lain."}</p>
        <div class="btn-row"><button class="btn" id="exp">Buat kode cadangan</button><span class="muted" id="expMsg"></span></div>
        <textarea id="bk" rows="3" readonly hidden></textarea>
        <h3>Pulihkan dari kode</h3>
        <textarea id="imp" rows="3" placeholder="Tempel kode cadangan (diawali DS1:) di sini"></textarea>
        <div class="btn-row"><button class="btn" id="impBtn">Pulihkan</button><span class="muted" id="impMsg"></span></div></section>
      <section class="card set"><h3>Atur ulang</h3><p class="muted">Menghapus semua progres, XP, streak, buku kesalahan, dan riwayat tes.</p><div class="btn-row"><button class="btn" id="resetBtn">Atur ulang progres</button></div></section>
      <p class="muted center foot-note">Dari Sunyi — dari diam jadi fasih. Oleh mhmdfbyanto.</p>`);
    on("[data-goal]", (e, el) => { L.state.goal = +el.dataset.goal; L.save(); renderStats(); settings(); });
    const pinMsg = () => document.getElementById("pinMsg");
    on("#pinOn", async () => {
      const a = document.getElementById("pin1").value.trim(), b = document.getElementById("pin2").value.trim();
      if (!/^\d{4,6}$/.test(a)) { pinMsg().textContent = "PIN harus 4–6 angka."; return; }
      if (a !== b) { pinMsg().textContent = "Kedua PIN tidak sama."; return; }
      L.state.pinHash = await hashPin(a); unlocked = true; L.save(); settings();
    });
    on("#pinOff", async () => {
      if ((await hashPin(document.getElementById("pinOld").value.trim())) !== L.state.pinHash) { pinMsg().textContent = "PIN sekarang salah."; return; }
      delete L.state.pinHash; L.save(); settings();
    });
    on("#lockNow", () => { unlocked = false; lockScreen(home); });
    on("[data-mode]", (e, el) => { L.state.theme = el.dataset.mode; L.save(); applyTheme(); settings(); });
    on("[data-accent]", (e, el) => { L.state.accent = el.dataset.accent; L.save(); applyTheme(); settings(); });
    on("[data-new]", (e, el) => { L.state.newPerDay = +el.dataset.new; L.save(); settings(); });
    on("#av", (e, el) => { L.state.autoVoice = el.checked; L.save(); }, "change");
    on("#exp", () => {
      const ta = document.getElementById("bk"), msg = document.getElementById("expMsg");
      ta.value = L.exportCode(); ta.hidden = false; ta.select();
      (navigator.clipboard ? navigator.clipboard.writeText(ta.value) : Promise.reject()).then(() => { msg.textContent = "Tersalin ke clipboard. Simpan di tempat aman."; }).catch(() => { msg.textContent = "Salin kode di bawah secara manual."; });
    });
    on("#impBtn", (e, el) => {
      const msg = document.getElementById("impMsg"), code = document.getElementById("imp").value;
      if (!code.trim()) { msg.textContent = "Tempel kodenya dulu."; return; }
      if (!el.dataset.armed) { el.dataset.armed = "1"; el.textContent = "Yakin? Progres sekarang akan diganti"; return; }
      try { L.importCode(code); msg.textContent = "Berhasil dipulihkan!"; renderStats(); setTimeout(home, 800); }
      catch { msg.textContent = "Kode tidak valid. Pastikan tersalin lengkap."; el.dataset.armed = ""; el.textContent = "Pulihkan"; }
    });
    on("#resetBtn", (e, el) => {
      if (el.dataset.armed) { L.reset(); home(); return; }
      el.dataset.armed = "1"; el.textContent = "Yakin? Klik lagi untuk menghapus semuanya";
    });
  }

  // ---------- Perkenalan (pengguna baru) ----------
  function welcome() {
    show("home", `
      <section class="welcome">
        <svg class="welcome-mark" viewBox="80 96 352 336" aria-hidden="true"><path fill="#ffe45c" d="M160 112h192a64 64 0 0 1 64 64v108a64 64 0 0 1-64 64H226l-86 62 12-62h8a64 64 0 0 1-64-64V176a64 64 0 0 1 64-64z"/><circle cx="170" cy="230" r="15" fill="#14161b"/><rect x="207" y="202" width="30" height="56" rx="15" fill="#14161b"/><rect x="263" y="178" width="30" height="104" rx="15" fill="#14161b"/><rect x="319" y="154" width="30" height="152" rx="15" fill="#14161b"/></svg>
        <h1>Selamat datang di Dari Sunyi.</h1>
        <p class="lead">Dari diam jadi fasih. Aplikasi ini akan menemanimu belajar bahasa Inggris dari nol sampai level mahir (C1), langkah demi langkah.</p>
      </section>
      <div class="how">
        <div><b>${I.guru} Guru</b><small>Guru AI pribadi: pelajaran harian sesuai level & kesalahanmu, tugas bicara dan menulis yang dinilai.</small></div>
        <div><b>${I.grammar} Grammar</b><small>${G.length} pelajaran A1–C1 dengan penjelasan bahasa Indonesia dan latihan.</small></div>
        <div><b>${I.pron} Pelafalan</b><small>Bunyi yang sulit bagi orang Indonesia, latihan dengar & tes ucap.</small></div>
        <div><b>${I.speak} Bicara</b><small>Dialog, Tutor AI, cerita, podcast, shadowing, dan dikte.</small></div>
        <div><b>${I.vocab} Kosakata</b><small>${L.allWords().length} kata & ungkapan dengan kartu hafalan berjadwal.</small></div>
      </div>
      <section class="card set"><h3>Berapa serius targetmu?</h3><div class="seg">${[[40, "Santai"], [80, "Normal"], [120, "Serius"], [200, "Intensif"]].map(([g, l]) => `<button class="seg-btn ${L.state.goal === g ? "on" : ""}" data-goal="${g}">${l}<small> ${g} XP</small></button>`).join("")}</div><small class="muted">Kira-kira 80 XP = 20–30 menit belajar. Bisa diubah kapan saja di Pengaturan.</small></section>
      <div class="btn-row center"><button class="btn primary big" id="startBtn">Mulai dari nol</button><button class="btn big" id="testBtn">Saya sudah bisa sedikit — tes level dulu</button></div>`);
    on("[data-goal]", (e, el) => { L.state.goal = +el.dataset.goal; L.save(); renderStats(); $view.querySelectorAll("[data-goal]").forEach((b) => b.classList.toggle("on", b === el)); });
    on("#startBtn", () => { L.state.onboarded = true; L.save(); lesson(G[0].id); });
    on("#testBtn", () => { L.state.onboarded = true; L.save(); levelTest(); });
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
      <div class="list">${window.VOCAB.map((d) => { const seen = d.words.filter((w) => s[w[0]]).length; return `<button class="row deck" data-deck="${d.id}"><span class="row-txt"><b>${esc(d.title)} <span class="lvl">${esc(d.lvl || "A1–A2")}</span></b><small>${seen} / ${d.words.length} dipelajari</small><span class="bar"><i style="width:${(seen / d.words.length) * 100}%"></i></span></span>${I.arrow}</button>`; }).join("")}</div>`, { live: true, rerender: vocabHub });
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
  const ROUTES = { settings, home, guru: guruHome, grammar: grammarList, pron: pronList, speak: speakHub, vocab: vocabHub };
  function route() { if (L.state.pinHash && !unlocked) return lockScreen(route); const tab = (location.hash || "#home").slice(1); (ROUTES[tab] || home)(); }
  window.addEventListener("hashchange", route);
  // Klik tab yang sama tetap kembali ke halaman utama tab itu
  document.querySelectorAll("[data-tab]").forEach((a) => a.addEventListener("click", (e) => { if (location.hash === "#" + a.dataset.tab) { e.preventDefault(); route(); } }));
  $view.addEventListener("click", (e) => { const a = e.target.closest("a.back, a.btn"); if (a && a.getAttribute("href") === location.hash) { e.preventDefault(); route(); } });

  renderStats();
  route();
  L.initPlatform();
}
