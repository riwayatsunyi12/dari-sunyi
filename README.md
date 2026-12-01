# Dari Sunyi

![Dari Sunyi](brand/logo-wordmark.png)

*Dari diam jadi fasih.* Dibuat oleh **mhmdfbyanto**.

Logo: gelembung percakapan berisi satu titik (sunyi) yang tumbuh menjadi gelombang suara — dari diam menjadi bicara. File di `brand/`.

Aplikasi belajar bahasa Inggris **dari nol untuk orang dewasa**, dengan penjelasan dalam bahasa Indonesia.

## Isi
| Bagian | Isi |
|---|---|
| **Guru (AI)** | Guru pribadi yang membaca profil belajar (level, pelajaran selesai, kesalahan terbaru) dan menyusun pelajaran harian: penjelasan, contoh, 8 soal baru, tugas bicara yang dinilai. Juga membuat soal baru tanpa batas untuk setiap pelajaran grammar. |
| **Buku Kesalahan** | Setiap jawaban salah dicatat otomatis (maks. 80) dan bisa dilatih ulang; jawab benar sekali untuk menghapusnya. Koreksi dari percakapan AI juga disimpan. |
| **Tes level** | 24 soal campuran A1–B2 (6 per level), hasil per level dan perkiraan CEFR, riwayat 12 tes terakhir. Disarankan sebulan sekali. |
| **Cerita (mendengar)** | 8 cerita bertingkat A1–B1: dengar tanpa teks (kalimat disorot saat dibaca), soal pemahaman, lalu teks + terjemahan + kosakata. Plus cerita orisinal tanpa batas dari Guru AI. |
| **Grammar** | 40 pelajaran A1 → B2 (B2: past perfect, third & mixed conditional, wish, should/could/must have, have something done, although/despite/however, future continuous/perfect, question tags, so/such/too/enough). B1: past continuous, used to, present perfect continuous, conditional 0/1/2, passive, relative clauses, gerund vs infinitive, reported speech, modal deduksi, phrasal verbs). 20 pelajaran A1 → A2 (to be, articles, simple present, do/does, preposisi, there is, can, kata tanya, present continuous, past, future, countable, perbandingan, present perfect, modal). Tiap pelajaran: konsep, rumus, contoh bersuara, kesalahan umum orang Indonesia, 8 latihan (pilihan ganda, perbaiki kalimat, susun kata, isian). |
| **Pelafalan** | 11 modul bunyi yang sulit bagi orang Indonesia: /iː/–/ɪ/, /æ/–/e/, th, v–f, sh–s, z–s, konsonan akhir, -ed, -s, tekanan kata, can/can't. Latihan dengar pasangan minimal, latihan pola, dan tes ucap dengan mikrofon. |
| **Bicara** | 8 dialog situasi (perkenalan, kafe, arah, small talk kantor, wawancara kerja, telepon, hotel, dokter) — pengguna memerankan satu pihak; shadowing; dikte. |
| **Tutor AI** | Percakapan role-play (6 skenario, level A1/A2/B1) dengan koreksi tiap kalimat; periksa tulisan; tanya-jawab di tiap pelajaran grammar. |
| **Kosakata** | ±170 kata/frasa frekuensi tinggi dalam 9 kelompok, kartu hafalan dengan *spaced repetition*. |

Progres: XP, target harian, streak, peta grammar. Tersimpan di browser; saat dibuka sebagai Artifact Claude juga tersinkron ke akun.

## Kemampuan per lingkungan
| Fitur | Dibuka di Claude (Artifact) | Hosting sendiri |
|---|---|---|
| Suara contoh | Suara Claude | Suara browser |
| Mikrofon | Dikte Claude (Chrome/Edge/desktop app) | Web Speech API (Chrome/Edge) |
| Tutor AI | ✓ | — (disembunyikan) |
| Sinkron antar perangkat | ✓ | — |
| Offline / pasang di HP | — | ✓ (PWA) |

## Struktur
```
index.html            kerangka halaman (hosting sendiri)
css/app.css           tampilan
js/core.js            progres, suara, mikrofon, AI, spaced repetition, pembanding kalimat
js/app.js             semua halaman & alur latihan
js/content/*.js       materi: grammar (A1–A2), grammar-b1, grammar-b2, stories, pronunciation, speaking, vocab
sw.js, manifest       mode offline / PWA
```

## Menjalankan
```bash
npx serve .
```
Tanpa build. Materi bisa ditambah langsung di `js/content/`.
