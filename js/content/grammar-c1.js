/* Kurikulum grammar C1 (mahir) — format sama dengan grammar.js */
window.GRAMMAR.push(
  {
    id: "participle-clauses", lvl: "C1", title: "Participle Clauses", sub: "Kalimat ringkas dengan -ing dan V3",
    intro: "Penutur mahir meringkas dua kalimat menjadi satu dengan <b>-ing</b> (aktif) atau <b>V3</b> (pasif), asal subjeknya <b>sama</b>. <i>Because I felt tired, I went home</i> → <b>Feeling tired</b>, I went home. <i>The report, which was written by Ana…</i> → The report <b>written by Ana</b>… Untuk urutan waktu: <b>Having finished</b> the meeting, we left (setelah selesai).",
    formula: [["Aktif (-ing)", "Walking home, I saw an accident. (= While I was walking…)"], ["Pasif (V3)", "Built in 1920, the house needs repairs. (= Because it was built…)"], ["Selesai lebih dulu", "Having + V3 → Having lived in London, she speaks fluently."], ["Pengganti relative clause", "The man sitting there = the man who is sitting there"]],
    examples: [["Not knowing what to say, I stayed quiet.", "Karena tidak tahu harus bilang apa, saya diam."], ["Having finished the project, the team celebrated.", "Setelah menyelesaikan proyek, tim merayakannya."], ["Written in simple English, the book is easy to read.", "Ditulis dalam bahasa Inggris sederhana, bukunya mudah dibaca."], ["Anyone wanting to join should register today.", "Siapa pun yang ingin bergabung harus mendaftar hari ini."], ["Feeling nervous, he practiced his speech again.", "Karena gugup, dia berlatih pidatonya lagi."]],
    mistakes: [["Walking to the office, the rain started.", "Walking to the office, I got caught in the rain.", "Subjek kedua bagian harus sama (yang berjalan = saya)."], ["Having finish the work, I left.", "Having finished the work, I left.", "Having + V3."], ["Writing in 1990, the book is old.", "Written in 1990, the book is old.", "Makna pasif → V3."]],
    ex: [
      ["mc", "___ the email, she closed her laptop.", ["Having sent", "Sent", "Having send"], 0, "Selesai lebih dulu → Having + V3."],
      ["mc", "___ in 1889, the tower is a symbol of Paris.", ["Building", "Built", "Having building"], 1, "Pasif → V3."],
      ["mc", "___ the answer, he raised his hand.", ["Knowing", "Known", "Knew"], 0, "Aktif → -ing."],
      ["fix", "Arriving late, the meeting had already started.", ["Arriving late, I found that the meeting had already started.", "Arrived late, the meeting had already started.", "Having arrive late, the meeting started."], 0, "Subjek harus sama (saya yang datang terlambat)."],
      ["type", "The woman ___ (stand) by the door is my manager.", ["standing"], "= who is standing."],
      ["order", "Setelah makan siang, kami kembali bekerja.", "Having had lunch, we went back to work."],
      ["mc", "Products ___ in this factory are exported to Japan.", ["made", "making", "having made"], 0, "= which are made → made."],
      ["order", "Karena tidak tahu jalannya, dia bertanya kepada polisi.", "Not knowing the way, she asked a police officer."]
    ]
  },
  {
    id: "inversion", lvl: "C1", title: "Inversion untuk Penekanan", sub: "Never have I seen… / Not only… but also",
    intro: "Dalam bahasa formal atau dramatis, kata keterangan negatif dipindah ke <b>depan</b> lalu urutan subjek & kata bantu <b>dibalik</b> seperti pertanyaan. <i>I have never seen such a mess</i> → <b>Never have I seen</b> such a mess. Ungkapan umum: never, rarely, seldom, not only, no sooner… than, hardly… when, under no circumstances, only then.",
    formula: [["Negatif di depan", "Never / Rarely / Seldom + aux + S + V → Rarely do we see such talent."], ["Not only", "Not only did she win, but she also broke the record."], ["Urutan waktu", "No sooner had I arrived than it started to rain. · Hardly had…when"], ["Larangan tegas", "Under no circumstances should you share your password."], ["Only + waktu", "Only then did I understand."]],
    examples: [["Never have I been so embarrassed.", "Belum pernah saya semalu ini."], ["Not only is he smart, but he's also kind.", "Dia bukan hanya pintar, tapi juga baik."], ["Rarely do we get a chance like this.", "Jarang sekali kita mendapat kesempatan seperti ini."], ["No sooner had we left than it started raining.", "Baru saja kami pergi, hujan langsung turun."], ["Under no circumstances should you open this door.", "Dalam keadaan apa pun, jangan buka pintu ini."]],
    mistakes: [["Never I have seen this.", "Never have I seen this.", "Balik: aux + subjek."], ["Not only she sings, but she dances.", "Not only does she sing, but she also dances.", "Butuh does + V dasar."], ["No sooner had I sat down when the phone rang.", "No sooner had I sat down than the phone rang.", "No sooner … than; hardly … when."]],
    ex: [
      ["mc", "Never ___ such a beautiful sunset.", ["I have seen", "have I seen", "I saw"], 1, "Never + aux + S."],
      ["mc", "Not only ___ late, but he also forgot the documents.", ["he was", "was he", "he is"], 1, "Not only + aux + S."],
      ["mc", "No sooner had she left ___ he arrived.", ["when", "than", "then"], 1, "No sooner … than."],
      ["fix", "Rarely we eat out on weekdays.", ["Rarely do we eat out on weekdays.", "Rarely we do eat out on weekdays.", "Rarely eat we out on weekdays."], 0, "Rarely + do + S + V."],
      ["type", "Under no circumstances ___ you leave the building.", ["should", "must", "can"], "Inversion: should + you."],
      ["order", "Belum pernah saya merasa sebahagia ini.", "Never have I felt so happy."],
      ["mc", "Hardly had I closed my eyes ___ the alarm went off.", ["than", "when", "that"], 1, "Hardly … when."],
      ["type", "Only then ___ I realize my mistake.", ["did"], "Only then + did + S + V."]
    ]
  },
  {
    id: "cleft", lvl: "C1", title: "Cleft Sentences", sub: "What I need is… / It was … who…",
    intro: "Untuk <b>menonjolkan</b> satu bagian kalimat — sangat berguna saat bicara agar maksudmu jelas. <b>It + be + bagian yang ditekankan + that/who…</b>: <i>It was Rina who called</i> (Rina-lah yang menelepon). <b>What + S + V + be…</b>: <i>What I need is more time</i> (Yang saya butuhkan adalah…). Juga: <b>The thing is…</b>, <b>All I want is…</b>, <b>The reason why… is that…</b>",
    formula: [["It-cleft", "It was my boss who/that suggested the idea."], ["What-cleft", "What I love about Bali is the people."], ["Aksi", "What you should do is (to) call her."], ["Variasi", "All I need is… · The thing that worries me is… · The reason (why) I left is that…"]],
    examples: [["What I really need is a holiday.", "Yang benar-benar saya butuhkan adalah liburan."], ["It was in Bandung that we first met.", "Di Bandung-lah kami pertama bertemu."], ["The thing is, I don't have enough time.", "Masalahnya, saya tidak punya cukup waktu."], ["All I want is to speak English confidently.", "Yang saya mau hanyalah bisa bicara bahasa Inggris dengan percaya diri."], ["What surprised me was how friendly everyone was.", "Yang mengejutkan saya adalah betapa ramahnya semua orang."]],
    mistakes: [["What I need it is a break.", "What I need is a break.", "Tanpa 'it' tambahan."], ["It was John which helped me.", "It was John who helped me.", "Orang → who/that."], ["The reason is because I was sick.", "The reason is that I was sick.", "The reason … is that."]],
    ex: [
      ["mc", "___ I like about my job is the flexibility.", ["That", "What", "Which"], 1, "What-cleft."],
      ["mc", "It was my sister ___ taught me to cook.", ["which", "who", "what"], 1, "Orang → who."],
      ["fix", "What I want it is a new laptop.", ["What I want is a new laptop.", "What I want that is a new laptop.", "That I want is a new laptop."], 0, "What + S + V + is."],
      ["type", "The reason I'm late is ___ the train broke down.", ["that"], "The reason … is that."],
      ["order", "Yang saya butuhkan adalah waktu.", "What I need is time."],
      ["mc", "It was in 2019 ___ she moved to Japan.", ["that", "which", "who"], 0, "It + be + waktu + that."],
      ["order", "Yang saya inginkan hanyalah tidur.", "All I want is to sleep."],
      ["mc", "Mana yang paling menekankan 'harga'?", ["The price surprised me.", "What surprised me was the price.", "I was surprised."], 1, "What-cleft menonjolkan bagian akhir."]
    ]
  },
  {
    id: "impersonal-passive", lvl: "C1", title: "It is said that… (Passive Lanjutan)", sub: "Menyampaikan kabar, pendapat umum, dan berita",
    intro: "Gaya berita dan tulisan formal: <b>It is said / believed / reported / thought + that…</b> atau versi yang lebih ringkas <b>S + is said / believed + to + V</b>. <i>People say that he is rich</i> → <b>It is said that</b> he is rich → He <b>is said to be</b> rich. Untuk masa lalu: <b>to have + V3</b> — <i>He is believed to have left the country.</i>",
    formula: [["It + passive + that", "It is believed that the economy will grow."], ["S + passive + to V", "The company is expected to announce new jobs."], ["Masa lalu", "S + is said + to have + V3 → She is said to have earned millions."], ["Kata kerja umum", "say, believe, think, report, expect, know, consider, estimate"]],
    examples: [["It is said that the restaurant is the best in town.", "Konon restoran itu yang terbaik di kota."], ["The minister is expected to resign.", "Menteri itu diperkirakan akan mundur."], ["He is believed to have left the country.", "Dia diyakini sudah meninggalkan negara itu."], ["It is estimated that 2 million people visited.", "Diperkirakan 2 juta orang berkunjung."], ["Coffee is known to improve focus.", "Kopi dikenal dapat meningkatkan fokus."]],
    mistakes: [["It is said he to be rich.", "He is said to be rich. / It is said that he is rich.", "Pilih salah satu pola."], ["She is believed to stole it.", "She is believed to have stolen it.", "Masa lalu → to have + V3."], ["It says that prices will rise. (formal)", "It is said that prices will rise.", "Bentuk pasif: is said."]],
    ex: [
      ["mc", "The thief is believed ___ the city.", ["to leave", "to have left", "leaving"], 1, "Sudah terjadi → to have + V3."],
      ["mc", "It ___ that the new airport will open next year.", ["expects", "is expected", "expected"], 1, "It + is expected + that."],
      ["type", "The castle is said ___ (be) haunted.", ["to be"], "S + is said + to V."],
      ["fix", "It is reported the president to visit Bali.", ["The president is reported to be visiting Bali.", "It is reported the president visit Bali.", "The president reports to visit Bali."], 0, "S + is reported + to V."],
      ["order", "Dia dikenal sebagai koki terbaik di kota.", "She is known to be the best chef in town."],
      ["mc", "It ___ that over 500 people were affected.", ["is estimated", "estimates", "is estimating"], 0, "Pasif: is estimated."],
      ["type", "He is thought to have ___ (make) a mistake.", ["made"], "To have + V3."],
      ["order", "Diyakini bahwa harga akan naik.", "It is believed that prices will rise."]
    ]
  },
  {
    id: "formal-structures", lvl: "C1", title: "I'd rather, It's time, Subjunctive", sub: "Struktur halus yang membuat bahasamu matang",
    intro: "Beberapa pola memakai <b>past simple untuk makna sekarang</b>: <b>It's (high) time</b> you <b>went</b> to bed (sudah waktunya). <b>I'd rather</b> you <b>didn't</b> smoke here (saya lebih suka kamu tidak…). Bahasa formal memakai <b>subjunctive</b> (kata kerja dasar untuk semua subjek) setelah <i>suggest, recommend, insist, essential, important</i>: <i>I suggest that he <b>be</b> on time.</i>",
    formula: [["It's time + S + past", "It's time we left. · It's high time you found a job."], ["It's time + to V", "It's time to go. (umum)"], ["would rather", "I'd rather stay home. · I'd rather you didn't tell him."], ["Subjunctive", "suggest / insist / essential that + S + V dasar → It's vital that she attend."], ["as if / as though", "He talks as if he knew everything."]],
    examples: [["It's time we started the meeting.", "Sudah waktunya kita memulai rapat."], ["I'd rather walk than take a taxi.", "Saya lebih suka jalan kaki daripada naik taksi."], ["I'd rather you didn't call me at night.", "Saya lebih suka kamu tidak menelepon malam-malam."], ["The doctor recommended that he rest for a week.", "Dokter menyarankan agar dia istirahat seminggu."], ["She acts as if she were the boss.", "Dia bertingkah seolah-olah dia bosnya."]],
    mistakes: [["It's time we leave.", "It's time we left.", "It's time + S + past."], ["I'd rather you don't come.", "I'd rather you didn't come.", "Would rather + orang lain + past."], ["I suggest that he goes. (formal)", "I suggest that he go.", "Subjunctive: V dasar (gaya formal)."]],
    ex: [
      ["mc", "It's high time you ___ a decision.", ["make", "made", "will make"], 1, "It's time + S + past."],
      ["mc", "I'd rather ___ at home tonight.", ["stay", "to stay", "stayed"], 0, "I'd rather + V dasar (diri sendiri)."],
      ["mc", "I'd rather you ___ anyone about this.", ["don't tell", "didn't tell", "not tell"], 1, "Orang lain → past."],
      ["fix", "It is essential that every employee attends the training.", ["It is essential that every employee attend the training.", "It is essential that every employee to attend the training.", "It is essential every employee attending the training."], 0, "Subjunctive formal: V dasar."],
      ["type", "He spends money as if he ___ a millionaire. (be)", ["were", "was"], "As if + were (formal)."],
      ["order", "Sudah waktunya kita pulang.", "It's time we went home."],
      ["mc", "The manager insisted that the report ___ finished today.", ["is", "be", "was being"], 1, "Insist that + be."],
      ["order", "Saya lebih suka jalan kaki daripada naik bus.", "I'd rather walk than take the bus."]
    ]
  },
  {
    id: "discourse", lvl: "C1", title: "Penanda Wacana Lanjutan", sub: "whereas, provided that, nevertheless, as long as…",
    intro: "Kunci bicara dan menulis seperti penutur mahir adalah <b>menghubungkan ide</b> dengan tepat. <b>Kontras</b>: whereas, while, nevertheless, on the other hand. <b>Syarat</b>: provided (that), as long as, unless, in case. <b>Akibat</b>: therefore, as a result, consequently. <b>Tambahan</b>: moreover, furthermore, not to mention. <b>Tujuan</b>: so that, in order to.",
    formula: [["Kontras", "I love coffee, whereas my wife prefers tea."], ["Syarat", "You can borrow it provided that you return it tomorrow."], ["Antisipasi", "Take an umbrella in case it rains. (≠ if)"], ["Akibat (formal)", "Sales fell. Consequently, we cut costs."], ["Tujuan", "I saved money so that I could study abroad."]],
    examples: [["Some people love cities, whereas others prefer the countryside.", "Sebagian orang suka kota, sedangkan yang lain lebih suka desa."], ["You can go out as long as you're back by ten.", "Kamu boleh keluar asal kembali jam sepuluh."], ["The plan is risky. Nevertheless, we'll try it.", "Rencananya berisiko. Meskipun demikian, kita akan mencobanya."], ["Bring a jacket in case it gets cold.", "Bawa jaket, jaga-jaga kalau dingin."], ["The flight was cancelled; as a result, we stayed another night.", "Penerbangan dibatalkan; akibatnya kami menginap semalam lagi."]],
    mistakes: [["I'll take an umbrella if it rains. (maksud: jaga-jaga)", "I'll take an umbrella in case it rains.", "In case = untuk berjaga-jaga."], ["Nevertheless it was hard, we finished.", "Although it was hard, we finished. / It was hard. Nevertheless, we finished.", "Nevertheless memulai kalimat baru."], ["I study hard so that pass the exam.", "I study hard so that I can pass the exam.", "So that + S + V."]],
    ex: [
      ["mc", "You can use my car ___ you drive carefully.", ["provided that", "whereas", "in case"], 0, "Syarat → provided that."],
      ["mc", "Save the file now ___ the computer crashes.", ["unless", "in case", "whereas"], 1, "Jaga-jaga → in case."],
      ["mc", "My brother is outgoing, ___ I'm quite shy.", ["whereas", "therefore", "moreover"], 0, "Kontras → whereas."],
      ["fix", "Nevertheless the rain, the event continued.", ["Despite the rain, the event continued.", "Nevertheless of the rain, the event continued.", "Nevertheless it rained, the event continued."], 0, "Despite + noun."],
      ["type", "I'm learning English so ___ I can get a better job.", ["that"], "So that + S + V."],
      ["order", "Kamu boleh ikut asal tidak terlambat.", "You can come as long as you are not late."],
      ["mc", "The company lost money. ___, 200 workers lost their jobs.", ["Whereas", "Consequently", "Provided"], 1, "Akibat → Consequently."],
      ["order", "Bawa payung untuk berjaga-jaga kalau hujan.", "Take an umbrella in case it rains."]
    ]
  }
);
