# Belajar Inggris

Aplikasi web untuk belajar bahasa Inggris **dari nol**, dengan antarmuka berbahasa Indonesia.

## Fitur
- 12 unit berurutan: Alfabet → Salam & Perkenalan → Angka → Warna → Keluarga → To Be (am/is/are) → Kata Kerja Dasar → Benda Sehari-hari → Hari & Bulan → Makanan & Minuman → Jam & Waktu → Past Tense
- Kartu kosakata: kata, cara baca, arti, contoh kalimat, dan suara (Web Speech API)
- Kuis campuran: arti (EN→ID), terjemah (ID→EN), soal dengar, dan isian tata bahasa
- **Latihan Bicara 🎤**: ucapkan kata, aplikasi menilai kemiripan pengucapan (Chrome/Edge/Safari)
- **Ulangi Kata Sulit 📝**: kata yang dijawab salah dikumpulkan dan dilatih ulang sampai dikuasai
- Skor ≥ 70% membuka unit berikutnya; XP & hari beruntun (streak)
- Progres tersimpan di browser (localStorage); mendukung mode gelap & tampilan HP
- Bisa dipasang di HP (PWA) dan dipakai offline setelah dibuka sekali lewat http/https

## Menjalankan
Tanpa instalasi — buka `index.html` di browser. Untuk mode offline / pasang di HP,
jalankan lewat server (mis. hosting statis seperti GitHub Pages, Netlify, Vercel) atau:

```bash
npx serve .
```

## Menambah materi
Semua materi ada di `data.js`. Tambahkan objek unit baru ke array `UNITS`
(`words` untuk kosakata, `fill` opsional untuk soal isian tata bahasa).
