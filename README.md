# Belajar Inggris

Aplikasi web untuk belajar bahasa Inggris **dari nol**, dengan antarmuka berbahasa Indonesia.

## Fitur
- 8 unit berurutan: Alfabet → Salam & Perkenalan → Angka → Warna → Keluarga → To Be (am/is/are) → Kata Kerja Dasar → Benda Sehari-hari
- Kartu kosakata: kata, cara baca, arti, contoh kalimat, dan suara (Web Speech API)
- Kuis campuran: arti (EN→ID), terjemah (ID→EN), soal dengar, dan isian tata bahasa
- Skor ≥ 70% membuka unit berikutnya; XP & hari beruntun (streak)
- Progres tersimpan di browser (localStorage); mendukung mode gelap & tampilan HP

## Menjalankan
Tanpa instalasi — buka `index.html` di browser, atau:

```bash
npx serve .
```

## Menambah materi
Semua materi ada di `data.js`. Tambahkan objek unit baru ke array `UNITS`
(`words` untuk kosakata, `fill` opsional untuk soal isian tata bahasa).
