# Dari Sunyi

![Dari Sunyi](brand/logo-wordmark.png)

*Dari diam jadi fasih.* Dibuat oleh **mhmdfbyanto**.

🌐 **Website:** https://riwayatsunyi12.github.io/dari-sunyi/ · 🤖 Versi lengkap (Guru AI, suara Claude, sinkron akun) dibuka lewat Claude.

Aplikasi belajar bahasa Inggris **dari nol sampai C1** untuk orang dewasa Indonesia, dengan guru AI pribadi.
Logo: gelembung percakapan berisi satu titik (sunyi) yang tumbuh menjadi gelombang suara. File di `brand/`.

## Isi

| Bagian | Isi |
|---|---|
| **Guru (AI)** | Pelajaran harian yang disusun dari profil belajar (level, pelajaran selesai, kesalahan, hasil tes, nilai menulis): penjelasan, contoh, 8 soal baru, tugas bicara yang dinilai. Soal baru tanpa batas untuk setiap pelajaran grammar. |
| **Tes level** | 25 soal campuran A1–C1 (5 per level), perkiraan CEFR, riwayat 12 tes, pengingat bulanan. |
| **Buku Kesalahan** | Jawaban salah tercatat otomatis dan bisa dilatih ulang; koreksi dari percakapan & tulisan ikut disimpan. |
| **Grammar** | 46 pelajaran: A1 (11), A2 (9), B1 (11), B2 (9), C1 (6). Konsep dalam bahasa Indonesia, rumus, contoh bersuara, kesalahan umum orang Indonesia, 8 latihan (pilihan ganda, perbaiki kalimat, susun kata, isian). |
| **Pelafalan** | 14 modul: /iː/–/ɪ/, /æ/–/e/, th, v–f, sh–s, z–s, konsonan akhir, -ed, -s, tekanan kata, can/can't, /ɜː/, menyambung kata, tekanan kalimat & intonasi. Latihan dengar, latihan pola, tes ucap. |
| **Bicara** | 13 dialog A1–B2 (perkenalan, kafe, arah, small talk, wawancara, telepon, hotel, dokter, rapat, negosiasi gaji, komplain, presentasi, networking); Tutor AI 9 skenario (A1–C1) dengan koreksi tiap kalimat; shadowing; dikte. |
| **Mendengar** | 11 cerita A1–B2 dan 4 podcast dua pembicara (suara berbeda), dengan sorotan kalimat, soal pemahaman, teks & terjemahan; cerita & podcast baru tanpa batas dari Guru. |
| **Menulis** | 10 tugas A1–B2 (perkenalan, keluarga, cerita, email informal/formal, opini, narasi, komplain, esai, laporan) dengan frasa bantu dan contoh jawaban; dinilai Guru dengan rubrik isi/grammar/kosakata/susunan + versi yang lebih tinggi. Periksa tulisan bebas. |
| **Kosakata** | 308 kata & ungkapan dalam 16 kelompok (A1–A2 sampai idiom & kolokasi B2), kartu hafalan dengan *spaced repetition*. |
| **Beranda & Pengaturan** | Perkenalan pengguna baru, peta grammar A1–C1, rencana hari ini, grafik aktivitas 14 hari, 6 kemampuan; target XP harian, kata baru per hari, suara otomatis, kode cadangan progres, atur ulang. |

## Kemampuan per lingkungan
| Fitur | Dibuka di Claude (Artifact) | Hosting sendiri |
|---|---|---|
| Suara contoh | Suara Claude (beberapa karakter suara) | Suara browser |
| Mikrofon | Dikte Claude (Chrome/Edge/desktop app) | Web Speech API (Chrome/Edge) |
| Guru & Tutor AI | ✓ | — (disembunyikan; contoh jawaban tetap ada) |
| Sinkron antar perangkat | ✓ otomatis | Kode cadangan manual |
| Offline / pasang di HP | — | ✓ (PWA) |

## Struktur
```
index.html            kerangka halaman (hosting sendiri)
css/app.css           tampilan
js/core.js            progres, suara, mikrofon, AI, spaced repetition, pembanding kalimat, cadangan
js/app.js             semua halaman & alur latihan
js/content/           materi: grammar(-b1/-b2/-c1), stories, listening-extra, pronunciation,
                      speaking, advanced-extra, vocab(-advanced), writing
brand/                logo, wordmark, sampul
sw.js, manifest       mode offline / PWA
```

## Menjalankan
```bash
npx serve .
```
Tanpa build. Materi bisa ditambah langsung di `js/content/`.
