/* Inti aplikasi: utilitas, progres (lokal + sinkron akun), suara, mikrofon, AI, SRS. */
window.L = window.L || {};
{
  const L = window.L;

  // ---------- Utilitas ----------
  L.esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  L.shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  L.pick = (a, n) => L.shuffle(a).slice(0, n);
  L.today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  L.dayNum = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
  const listeners = {};
  L.on = (ev, fn) => (listeners[ev] = listeners[ev] || []).push(fn);
  L.emit = (ev, x) => (listeners[ev] || []).forEach((fn) => { try { fn(x); } catch (e) { console.error(e); } });

  // ---------- Normalisasi & perbandingan kalimat ----------
  const CONTR = {
    "i'm": "i am", "you're": "you are", "he's": "he is", "she's": "she is", "it's": "it is", "we're": "we are", "they're": "they are",
    "isn't": "is not", "aren't": "are not", "wasn't": "was not", "weren't": "were not", "don't": "do not", "doesn't": "does not", "didn't": "did not",
    "can't": "can not", "cannot": "can not", "won't": "will not", "i'll": "i will", "you'll": "you will", "he'll": "he will", "she'll": "she will", "we'll": "we will", "they'll": "they will",
    "i've": "i have", "you've": "you have", "we've": "we have", "they've": "they have", "haven't": "have not", "hasn't": "has not",
    "what's": "what is", "that's": "that is", "there's": "there is", "where's": "where is", "let's": "let us", "i'd": "i would",
    "couldn't": "could not", "shouldn't": "should not", "mustn't": "must not", "wouldn't": "would not"
  };
  const cleanTok = (w) => w.toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9']/g, "").replace(/^'+|'+$/g, "");
  const expand = (w) => (CONTR[w] || w).split(" ");
  L.norm = (s) => String(s).split(/[\s\-–—/]+/).map(cleanTok).filter(Boolean).flatMap(expand).join(" ");
  L.same = (a, b) => L.norm(a) === L.norm(b);

  /* Bandingkan ucapan/ketikan dengan kalimat target, kata per kata (LCS).
     Hasil: {score 0..100, html} — kata target yang terlewat ditandai. */
  L.diff = (target, said) => {
    const tokens = String(target).split(/\s+/).filter(Boolean);
    const tw = [], owner = [];
    tokens.forEach((t, i) => { const c = cleanTok(t); if (c) expand(c).forEach((w) => { tw.push(w); owner.push(i); }); });
    const sw = L.norm(said).split(" ").filter(Boolean);
    const n = tw.length, m = sw.length;
    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
      dp[i][j] = tw[i] === sw[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const hit = new Array(n).fill(false);
    for (let i = 0, j = 0; i < n && j < m;) {
      if (tw[i] === sw[j]) { hit[i] = true; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
    }
    const tokHit = tokens.map((_, k) => { const idx = owner.map((o, i) => (o === k ? i : -1)).filter((i) => i >= 0); return idx.length === 0 || idx.every((i) => hit[i]); });
    const score = n ? Math.round((hit.filter(Boolean).length / n) * 100) : 0;
    const html = tokens.map((t, k) => `<span class="${tokHit[k] ? "w-hit" : "w-miss"}">${L.esc(t)}</span>`).join(" ");
    return { score, html };
  };

  // ---------- Progres ----------
  const KEY = "lancar-english:v2";
  const fresh = () => ({ v: 2, updatedAt: 0, xp: 0, streak: 0, lastDay: null, days: {}, grammar: {}, pron: {}, dialogs: {}, srs: {}, newCount: { d: null, n: 0 }, goal: 80, autoVoice: true, mistakes: [], notes: [], guru: { sessions: 0, last: null }, stories: {}, tests: [], podcasts: {}, writing: {}, newPerDay: 10, onboarded: false });
  const readLocal = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
  L.state = Object.assign(fresh(), readLocal() || {});
  L.DAILY_NEW = 10;

  let cloudRef = null, writing = false, pending = false, cloudTimer = null;
  async function pushCloud() {
    if (!cloudRef) return;
    if (writing) { pending = true; return; }
    writing = true;
    try { await cloudRef.set(JSON.parse(JSON.stringify(L.state))); } catch (e) { console.warn("sync", e); }
    writing = false;
    if (pending) { pending = false; pushCloud(); }
  }
  L.save = () => {
    L.state.updatedAt = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(L.state)); } catch {}
    clearTimeout(cloudTimer); cloudTimer = setTimeout(pushCloud, 1500);
  };
  L.reset = () => { L.state = fresh(); L.save(); L.emit("stats"); };
  /* Pulihkan dari kode cadangan */
  L.exportCode = () => "DS1:" + btoa(unescape(encodeURIComponent(JSON.stringify(L.state))));
  L.importCode = (code) => {
    const raw = String(code || "").trim().replace(/^DS1:/, "");
    const data = JSON.parse(decodeURIComponent(escape(atob(raw))));
    if (!data || typeof data !== "object" || typeof data.xp !== "number" || !data.grammar) throw new Error("bad");
    L.state = Object.assign(fresh(), data); L.save(); L.emit("stats");
  };

  L.addXp = (n) => {
    const s = L.state, t = L.today();
    s.xp += n;
    s.days[t] = (s.days[t] || 0) + n;
    if (s.lastDay !== t) {
      const y = new Date(Date.now() - 864e5); const ys = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, "0")}-${String(y.getDate()).padStart(2, "0")}`;
      s.streak = s.lastDay === ys ? s.streak + 1 : 1;
      s.lastDay = t;
    }
    const keys = Object.keys(s.days).sort(); while (keys.length > 30) delete s.days[keys.shift()];
    L.save(); L.emit("stats");
  };
  L.todayXp = () => L.state.days[L.today()] || 0;
  L.liveStreak = () => { const s = L.state; if (!s.lastDay) return 0; const diff = (new Date(L.today()) - new Date(s.lastDay)) / 864e5; return diff <= 1 ? s.streak : 0; };

  // ---------- Kemampuan platform (Claude) ----------
  const use = (name) => (window.claude && typeof window.claude.use === "function" ? window.claude.use(name).catch(() => null) : Promise.resolve(null));
  L.cap = { tts: null, dictation: null, ai: null, cloud: false };

  L.initPlatform = async () => {
    const [tts, dict, ai] = await Promise.all([use("tts"), use("dictation"), use("sample")]);
    L.cap.tts = tts; L.cap.ai = ai;
    if (dict) setupDictation(dict);
    L.emit("caps");
    // Sinkron progres dengan akun (jika tersedia)
    const [db, user] = await Promise.all([use("db"), use("user")]);
    if (!db || !user) return;
    try {
      const id = await user.id();
      if (!id) return;
      const ref = db.doc(`data/users/${id}/progress`);
      const snap = await Promise.race([ref.get(), new Promise((_, r) => setTimeout(() => r(new Error("timeout")), 10000))]);
      cloudRef = ref; L.cap.cloud = true;
      const remote = snap.exists ? snap.data() : null;
      if (remote && (remote.updatedAt || 0) > (L.state.updatedAt || 0)) {
        L.state = Object.assign(fresh(), remote);
        try { localStorage.setItem(KEY, JSON.stringify(L.state)); } catch {}
        L.emit("synced");
      } else if (L.state.updatedAt) pushCloud();
      L.emit("caps");
    } catch (e) { console.warn("cloud", e); }
  };

  // ---------- Suara (Text-to-Speech) ----------
  let browserVoice = null;
  const pickVoice = () => { const vs = window.speechSynthesis ? speechSynthesis.getVoices() : []; browserVoice = vs.find((v) => /en[-_]US/i.test(v.lang) && /Google|Samantha|Natural/i.test(v.name)) || vs.find((v) => /en[-_]US/i.test(v.lang)) || vs.find((v) => /^en/i.test(v.lang)) || null; };
  if (window.speechSynthesis) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  const PITCH = { airy: 1.2, glassy: 1.1, rounded: 0.85, buttery: 0.95 };
  function browserSay(text, slow, voice) {
    return new Promise((res) => {
      if (!window.speechSynthesis) return res();
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = "en-US"; u.rate = slow ? 0.7 : 0.95; if (browserVoice) u.voice = browserVoice;
        if (voice && PITCH[voice]) u.pitch = PITCH[voice];
        u.onend = u.onerror = () => res();
        speechSynthesis.speak(u);
      } catch { res(); }
    });
  }
  L.canSpeak = () => !!(L.cap.tts || window.speechSynthesis);
  /* Ucapkan teks bahasa Inggris. Memakai suara Claude bila ada, jika tidak suara browser. */
  L.say = async (text, opts = {}) => {
    if (!text) return;
    const tts = L.cap.tts;
    if (tts) {
      try { await tts.speak(text, Object.assign({ language: "en", rate: opts.slow ? 0.75 : 1 }, opts.voice ? { voice: opts.voice } : {})); return; }
      catch (e) {
        const c = e && e.code;
        if (c === "not_granted") { L.cap.tts = null; L.ttsOff = true; L.emit("caps"); return; }
        if (c === "stopped" || c === "no_gesture" || c === "busy" || c === "rate_limited") return;
        // unavailable / upstream_error → coba suara browser
      }
    }
    if (L.ttsOff) return;
    return browserSay(text, opts.slow, opts.voice);
  };
  /* Bacakan beberapa kalimat berurutan dalam SATU permintaan (suara Claude butuh klik untuk mulai).
     onLine(i) dipanggil saat kalimat ke-i mulai dibaca. */
  L.sayLines = async (lines, opts = {}) => {
    const tts = L.cap.tts, onLine = opts.onLine || (() => {});
    if (tts) {
      let un = null;
      try {
        un = tts.onLine(({ line }) => onLine(line));
        await tts.speak(lines.map((x) => (typeof x === "string" ? { text: x, language: "en" } : Object.assign({ language: "en" }, x))), { rate: opts.slow ? 0.75 : 1 });
        return;
      } catch (e) {
        const c = e && e.code;
        if (c === "not_granted") { L.cap.tts = null; L.ttsOff = true; L.emit("caps"); return; }
        if (c === "stopped" || c === "no_gesture" || c === "busy" || c === "rate_limited") return;
      } finally { if (un) un(); }
    }
    if (L.ttsOff) return;
    L._linesStop = false;
    for (let i = 0; i < lines.length && !L._linesStop; i++) { const x = lines[i]; onLine(i); await browserSay(typeof x === "string" ? x : x.text, opts.slow, typeof x === "string" ? null : x.voice); }
  };
  L.stopSay = () => { L._linesStop = true; try { L.cap.tts && L.cap.tts.stop(); } catch {} try { window.speechSynthesis && speechSynthesis.cancel(); } catch {} };

  // ---------- Mikrofon (Speech-to-Text) ----------
  const WebRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  let dict = null, cur = null, buf = "", quietTimer = null;
  function finish(reason) { clearTimeout(quietTimer); const c = cur; cur = null; if (c) c.onDone(buf.trim(), reason); }
  function setupDictation(d) {
    dict = d;
    d.onPartial(({ text }) => { if (cur) { cur.onPartial && cur.onPartial((buf + " " + text).trim()); armQuiet(); } });
    d.onFinal(({ text }) => { if (!cur) return; buf += text; cur.onPartial && cur.onPartial(buf.trim()); armQuiet(); });
    d.onState(({ state, reason }) => { if (cur && cur.onState) cur.onState(state); if (state === "idle" && cur) finish(reason); });
  }
  // Berhenti otomatis setelah ~1,4 detik hening setelah ada kata
  function armQuiet() { clearTimeout(quietTimer); if (buf.trim()) quietTimer = setTimeout(() => L.mic.stop(), 1400); }

  L.mic = {
    available: () => !!dict || !!WebRec,
    active: () => !!cur,
    /* Panggil LANGSUNG dari klik. handlers: {onPartial(text), onDone(text, reason), onState(state)} */
    start(handlers) {
      if (cur) return;
      buf = ""; cur = handlers;
      if (dict) {
        dict.start({ language: "en" }).catch((e) => { if (cur) finish(e && e.code); });
        return;
      }
      if (!WebRec) return finish("unavailable");
      const r = new WebRec();
      r.lang = "en-US"; r.interimResults = true; r.continuous = false;
      r.onresult = (e) => {
        let fin = "", part = "";
        for (const res of e.results) (res.isFinal ? (fin += res[0].transcript + " ") : (part += res[0].transcript));
        buf = fin; cur && cur.onPartial && cur.onPartial((fin + part).trim());
      };
      r.onerror = (e) => { r._err = e.error === "not-allowed" ? "not_granted" : e.error; };
      r.onend = () => finish(r._err || "stopped");
      L.mic._rec = r;
      handlers.onState && handlers.onState("listening");
      try { r.start(); } catch { finish("upstream_error"); }
    },
    stop() {
      clearTimeout(quietTimer);
      if (dict && dict.active()) { dict.stop().catch(() => {}); return; }
      if (L.mic._rec) try { L.mic._rec.stop(); } catch {}
    }
  };
  L.micError = (reason) => ({
    not_granted: "Izin mikrofon ditolak. Aktifkan lewat menu izin halaman ini atau pengaturan browser.",
    unavailable: "Mikrofon / pengenalan suara tidak tersedia di browser ini. Coba Chrome di laptop.",
    rate_limited: "Mikrofon sedang dipakai. Coba lagi sebentar.",
    dismissed: "Permintaan izin mikrofon ditutup. Klik lagi untuk mencoba."
  }[reason] || "Suara tidak terdengar. Coba lagi lebih dekat ke mikrofon.");

  // ---------- AI (Claude) ----------
  L.aiError = (e) => ({
    not_granted: "Akses tutor AI tidak diizinkan untuk halaman ini.",
    rate_limited: "Tutor AI sedang sibuk. Tunggu sebentar lalu coba lagi.",
    invalid_json: "Jawaban AI tidak terbaca. Coba kirim lagi.",
    refused: "AI tidak bisa menjawab pesan itu. Coba kalimat lain.",
    session_expired: "Sesi berakhir. Muat ulang halaman."
  }[e && e.code] || "Tutor AI gagal merespons. Coba lagi.");
  L.askJSON = (input, opts = {}) => L.cap.ai.json(input, Object.assign({ cache: false }, opts));
  L.askText = (input, opts = {}) => L.cap.ai(input, Object.assign({ cache: false }, opts));

  // ---------- Kartu hafalan (spaced repetition) ----------
  L.srsNext = (c, g) => {
    c = Object.assign({ iv: 0, ef: 2.5, reps: 0 }, c || {});
    const t = L.dayNum();
    if (g === 0) { c.reps = 0; c.iv = 0; c.ef = Math.max(1.3, c.ef - 0.2); c.due = t; return c; }
    if (g === 1) { c.iv = Math.max(1, Math.round(c.iv * 1.2)); c.ef = Math.max(1.3, c.ef - 0.15); }
    if (g === 2) c.iv = c.reps === 0 ? 1 : c.reps === 1 ? 3 : Math.round(Math.max(c.iv, 1) * c.ef);
    if (g === 3) { c.iv = c.reps === 0 ? 4 : Math.round(Math.max(c.iv, 1) * c.ef * 1.3); c.ef += 0.15; }
    c.reps++; c.due = t + c.iv; return c;
  };
  L.ivLabel = (iv) => (iv <= 0 ? "< 10 mnt" : iv === 1 ? "1 hari" : iv < 14 ? `${iv} hari` : iv < 60 ? `${Math.round(iv / 7)} mgg` : `${Math.round(iv / 30)} bln`);
  L.allWords = () => window.VOCAB.flatMap((d) => d.words.map((w) => ({ deck: d.id, en: w[0], id: w[1], ex: w[2] })));
  L.srsStats = () => {
    const t = L.dayNum(), s = L.state.srs, words = L.allWords();
    const seen = words.filter((w) => s[w.en]);
    if (L.state.newCount.d !== L.today()) L.state.newCount = { d: L.today(), n: 0 };
    return {
      total: words.length,
      seen: seen.length,
      mastered: seen.filter((w) => s[w.en].iv >= 7).length,
      due: seen.filter((w) => s[w.en].due <= t).length,
      newLeft: Math.max(0, Math.min((L.state.newPerDay || L.DAILY_NEW) - L.state.newCount.n, words.length - seen.length))
    };
  };

  // ---------- Buku kesalahan ----------
  /* Simpan soal yang dijawab salah supaya bisa diulang & dipakai Guru AI. */
  L.logMistake = (item, topic, given) => {
    const list = L.state.mistakes || (L.state.mistakes = []);
    const key = (item.kind || "") + "|" + (item.prompt || item.audio || "");
    const old = list.find((m) => m.key === key);
    if (old) { old.n++; old.at = Date.now(); old.given = given; }
    else list.unshift({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), key, topic, given, n: 1, at: Date.now(), item: JSON.parse(JSON.stringify(item)) });
    if (list.length > 80) list.length = 80;
  };
  L.clearMistake = (key) => { L.state.mistakes = (L.state.mistakes || []).filter((m) => m.key !== key); };
  /* Koreksi dari percakapan AI (untuk profil Guru) */
  L.logNote = (wrong, right, why) => {
    const n = L.state.notes || (L.state.notes = []);
    n.unshift({ wrong, right, why, at: Date.now() });
    if (n.length > 30) n.length = 30;
  };

  // ---------- Status selesai ----------
  L.done = {
    grammar: (id) => (L.state.grammar[id]?.best || 0) >= 80,
    pron: (id) => { const p = L.state.pron[id] || {}; return Math.max(p.listen || 0, p.drill || 0) >= 80; },
    dialog: (id) => (L.state.dialogs[id]?.best || 0) >= 70
  };
}
