/* Kurikulum grammar B2 (menengah atas) — format sama dengan grammar.js */
window.GRAMMAR.push(
  {
    id: "past-perfect", lvl: "B2", title: "Past Perfect", sub: "Sudah terjadi sebelum kejadian lampau lain",
    intro: "<b>had + V3</b> untuk kejadian yang terjadi <b>lebih dulu</b> sebelum kejadian lain di masa lalu. Bandingkan: <i>When I arrived, the train left</i> (tiba bersamaan) vs <i>When I arrived, the train <b>had left</b></i> (keretanya sudah berangkat duluan). Sangat berguna saat bercerita.",
    formula: [["Positif", "had + V3 (semua subjek) → She had finished."], ["Negatif & tanya", "hadn't + V3 · Had you ever…?"], ["Penanda", "before, after, by the time, already, just, never … before"], ["Singkatan", "I'd = I had (diikuti V3) / I would (diikuti V dasar)"]],
    examples: [["By the time we got there, the movie had started.", "Saat kami tiba, filmnya sudah mulai."], ["I had never seen snow before I went to Japan.", "Saya belum pernah melihat salju sebelum ke Jepang."], ["She was tired because she hadn't slept.", "Dia lelah karena belum tidur."], ["Had you met him before the interview?", "Apakah kamu sudah pernah bertemu dia sebelum wawancara?"], ["After he had eaten, he went back to work.", "Setelah makan, dia kembali bekerja."]],
    mistakes: [["When I arrived, she already left.", "When I arrived, she had already left.", "Terjadi lebih dulu → had + V3."], ["I had went there before.", "I had gone there before.", "Had + V3 (gone)."], ["By the time he called, I have finished.", "By the time he called, I had finished.", "Cerita lampau → had, bukan have."]],
    ex: [
      ["type", "When I got to the station, the train ___ (leave).", ["had left", "'d left"], "Berangkat lebih dulu → had left."],
      ["mc", "I ___ never flown before that trip.", ["have", "had", "was"], 1, "Sebelum kejadian lampau → had."],
      ["fix", "She was hungry because she didn't eat all day.", ["She was hungry because she hadn't eaten all day.", "She was hungry because she hasn't eaten all day.", "She was hungry because she not ate all day."], 0, "Sebab yang terjadi lebih dulu → hadn't eaten."],
      ["mc", "By the time the police arrived, the thief ___.", ["escaped", "had escaped", "has escaped"], 1, "Lebih dulu → had escaped."],
      ["order", "Saya sudah makan sebelum dia datang.", "I had eaten before she came."],
      ["type", "___ you ever been abroad before you moved to Singapore?", ["had"], "Pertanyaan past perfect: Had you…?"],
      ["mc", "Mana yang benar?", ["I'd seen the film, so I didn't go.", "I'd saw the film, so I didn't go."], 0, "Had + V3: seen."],
      ["order", "Rapatnya sudah selesai ketika saya tiba.", "The meeting had finished when I arrived."]
    ]
  },
  {
    id: "conditional-3", lvl: "B2", title: "If: Penyesalan Masa Lalu (Third Conditional)", sub: "Seandainya dulu …, pasti …",
    intro: "Untuk membayangkan masa lalu yang <b>berbeda</b> — sesuatu yang <b>tidak</b> terjadi. <b>If + had + V3, would have + V3</b>. <i>If I had studied, I would have passed</i> = seandainya dulu saya belajar, saya pasti lulus (kenyataannya tidak belajar, tidak lulus). Dalam ucapan: <i>would have</i> → \"would've\" /ˈwʊdəv/.",
    formula: [["Pola", "If + had + V3, would have + V3"], ["could / might", "If you had told me, I could have helped."], ["Negatif", "If I hadn't missed the bus, I wouldn't have been late."], ["Mixed (masa lalu → sekarang)", "If I had taken that job, I would be rich now."]],
    examples: [["If I had known, I would have come.", "Seandainya saya tahu, saya pasti datang."], ["If she hadn't helped me, I would have failed.", "Kalau bukan karena bantuannya, saya pasti gagal."], ["We could have won if we had played better.", "Kami bisa saja menang kalau mainnya lebih bagus."], ["What would you have done if you had lost your passport?", "Apa yang akan kamu lakukan seandainya paspormu hilang?"], ["If I had learned English earlier, I would have a better job now.", "Seandainya saya belajar bahasa Inggris lebih awal, pekerjaan saya sekarang pasti lebih baik."]],
    mistakes: [["If I would have known, I would have come.", "If I had known, I would have come.", "Setelah if → had + V3."], ["If I had studied, I would pass.", "If I had studied, I would have passed.", "Masa lalu → would have + V3."], ["If you had called me, I would have came.", "…I would have come.", "Would have + V3 (come)."]],
    ex: [
      ["type", "If I ___ (know) about the party, I would have gone.", ["had known", "'d known"], "If + had + V3."],
      ["mc", "If we had left earlier, we ___ the flight.", ["wouldn't miss", "wouldn't have missed", "didn't miss"], 1, "Would have + V3."],
      ["fix", "If she would have asked, I would have helped.", ["If she had asked, I would have helped.", "If she asked, I would have helped.", "If she has asked, I would have helped."], 0, "If + had + V3."],
      ["mc", "Kalimat \"If I had saved money, I would have bought a car\" artinya…", ["Saya menabung dan membeli mobil.", "Saya tidak menabung dan tidak membeli mobil.", "Saya akan menabung untuk mobil."], 1, "Third conditional = kebalikan kenyataan."],
      ["order", "Seandainya kamu memberi tahu saya, saya pasti membantu.", "If you had told me, I would have helped."],
      ["type", "If he hadn't been late, he ___ have got the job.", ["would", "might", "could"], "Would/might/could + have + V3."],
      ["mc", "If I had taken the job in Jakarta, I ___ there now.", ["would live", "would have lived", "will live"], 0, "Mixed: akibat di masa sekarang → would + V dasar."],
      ["order", "Kami bisa saja menang.", "We could have won."]
    ]
  },
  {
    id: "wish", lvl: "B2", title: "I wish & If only", sub: "Mengungkapkan keinginan dan penyesalan",
    intro: "<b>wish</b> untuk keadaan yang kita harap berbeda. Tense-nya <b>mundur</b>: keinginan tentang <b>sekarang</b> → past simple (<i>I wish I <b>had</b> more time</i>), penyesalan tentang <b>masa lalu</b> → past perfect (<i>I wish I <b>had studied</b> harder</i>), kekesalan pada orang lain → <b>would</b> (<i>I wish you <b>would</b> stop talking</i>). <b>If only</b> = versi yang lebih kuat.",
    formula: [["Sekarang", "wish + past simple → I wish I lived near the beach."], ["To be", "I wish I were taller. (were untuk semua subjek)"], ["Masa lalu", "wish + had + V3 → I wish I hadn't said that."], ["Kebiasaan orang lain", "wish + would → I wish it would stop raining."], ["Kemampuan", "wish + could → I wish I could speak English fluently."]],
    examples: [["I wish I could speak English fluently.", "Andai saya bisa berbahasa Inggris dengan fasih."], ["I wish I had more free time.", "Andai saya punya lebih banyak waktu luang."], ["She wishes she hadn't quit her job.", "Dia menyesal sudah berhenti kerja."], ["If only I had listened to my parents.", "Andai saja dulu saya mendengarkan orang tua."], ["I wish you would call me more often.", "Saya harap kamu lebih sering menelepon."]],
    mistakes: [["I wish I can swim.", "I wish I could swim.", "Mundur: can → could."], ["I wish I didn't eat so much yesterday.", "I wish I hadn't eaten so much yesterday.", "Penyesalan lampau → had + V3."], ["I wish I am rich.", "I wish I were rich.", "Wish + past (were)."]],
    ex: [
      ["mc", "I wish I ___ a car. Taking the bus is exhausting.", ["have", "had", "will have"], 1, "Sekarang → past simple."],
      ["mc", "I failed the test. I wish I ___ harder.", ["studied", "had studied", "would study"], 1, "Penyesalan lampau → had + V3."],
      ["type", "I wish I ___ speak Japanese. (kemampuan)", ["could"], "Wish + could."],
      ["fix", "I wish I am taller.", ["I wish I were taller.", "I wish I will be taller.", "I wish I be taller."], 0, "Wish + were."],
      ["mc", "I wish my neighbors ___ so loud at night.", ["wouldn't be", "aren't", "won't be"], 0, "Kekesalan pada orang lain → would(n't)."],
      ["order", "Andai saya punya lebih banyak waktu.", "I wish I had more time."],
      ["type", "If only I ___ (not / say) that to her.", ["hadn't said", "had not said"], "Penyesalan lampau → hadn't said."],
      ["order", "Andai saja saya bisa bicara bahasa Inggris dengan lancar.", "I wish I could speak English fluently."]
    ]
  },
  {
    id: "past-modals", lvl: "B2", title: "Should have, Could have, Must have", sub: "Menilai dan menebak masa lalu",
    intro: "Modal + <b>have + V3</b> untuk masa lalu. <b>should have</b> = seharusnya (tapi tidak dilakukan) — menyesal/kritik. <b>could have</b> = bisa saja (tapi tidak terjadi). <b>must have</b> = pasti (tebakan yakin). <b>can't have</b> = tidak mungkin. <b>might have</b> = mungkin. Dalam ucapan: should've, could've, must've.",
    formula: [["Penyesalan / kritik", "should have + V3 → You should have told me."], ["Kemungkinan yang tidak terjadi", "could have + V3 → We could have died!"], ["Tebakan yakin", "must have + V3 → She must have forgotten."], ["Tidak mungkin", "can't have + V3 → He can't have finished already."], ["Mungkin", "might / may have + V3 → They might have missed the bus."]],
    examples: [["I should have saved more money.", "Seharusnya saya menabung lebih banyak."], ["You shouldn't have said that.", "Kamu seharusnya tidak bilang begitu."], ["He must have been really tired.", "Dia pasti sangat capek."], ["She could have been a doctor, but she chose art.", "Dia bisa saja jadi dokter, tapi memilih seni."], ["They might have got lost.", "Mereka mungkin tersesat."]],
    mistakes: [["I should went to the doctor.", "I should have gone to the doctor.", "Should have + V3."], ["She must forgot.", "She must have forgotten.", "Tebakan lampau → must have + V3."], ["You should of called.", "You should have called.", "\"should of\" salah tulis dari should've."]],
    ex: [
      ["mc", "I'm so tired. I ___ to bed earlier last night.", ["should go", "should have gone", "must have gone"], 1, "Penyesalan → should have + V3."],
      ["mc", "The ground is wet. It ___ during the night.", ["must have rained", "should have rained", "can't have rained"], 0, "Tebakan yakin → must have."],
      ["mc", "He ___ the report already — he only started 10 minutes ago!", ["must have finished", "can't have finished", "should have finished"], 1, "Tidak mungkin → can't have."],
      ["fix", "You should of told me earlier.", ["You should have told me earlier.", "You should told me earlier.", "You should had told me earlier."], 0, "Should have + V3."],
      ["type", "Why didn't you ask me? I could ___ helped you.", ["have"], "Could have + V3."],
      ["order", "Seharusnya saya belajar lebih giat.", "I should have studied harder."],
      ["mc", "\"Where's Rina?\" — \"I'm not sure. She ___ gone home.\"", ["might have", "must", "should have"], 0, "Ragu → might have."],
      ["order", "Dia pasti lupa.", "She must have forgotten."]
    ]
  },
  {
    id: "causative", lvl: "B2", title: "Have / Get Something Done", sub: "Menyuruh orang lain melakukan sesuatu",
    intro: "Kalau kamu tidak melakukannya sendiri tetapi <b>menyuruh/membayar orang lain</b>: <b>have/get + objek + V3</b>. <i>I cut my hair</i> = saya memotong rambut sendiri. <i>I <b>had my hair cut</b></i> = saya potong rambut (di tukang cukur). Juga untuk hal buruk yang menimpa kita: <i>I had my phone stolen.</i>",
    formula: [["Pola", "have / get + objek + V3"], ["Tense mengikuti have", "I'm having my car repaired. · I had it fixed yesterday. · I'll get it cleaned."], ["Kejadian buruk", "She had her bag stolen."], ["Menyuruh orang (aktif)", "have someone do / get someone to do → I had the mechanic check it."]],
    examples: [["I need to get my phone fixed.", "Saya perlu memperbaiki HP saya (di tukang servis)."], ["We had our house painted last year.", "Kami mengecat rumah (pakai tukang) tahun lalu."], ["Where do you get your hair cut?", "Kamu potong rambut di mana?"], ["He had his wallet stolen on the train.", "Dompetnya dicuri di kereta."], ["I'm having my eyes tested tomorrow.", "Besok mata saya diperiksa."]],
    mistakes: [["I cut my hair yesterday. (di salon)", "I had my hair cut yesterday.", "Dilakukan orang lain → have + objek + V3."], ["I had repaired my car.", "I had my car repaired.", "Objek di tengah, sebelum V3."], ["She got her nails do.", "She got her nails done.", "Pakai V3."]],
    ex: [
      ["mc", "My laptop is broken. I need to get it ___.", ["repair", "repaired", "repairing"], 1, "Get + objek + V3."],
      ["fix", "I repaired my car at the garage yesterday.", ["I had my car repaired at the garage yesterday.", "I had repaired my car at the garage yesterday.", "I have my car repair at the garage yesterday."], 0, "Dikerjakan bengkel → had my car repaired."],
      ["type", "She had her bag ___ (steal) at the market.", ["stolen"], "Kejadian buruk → had + objek + V3."],
      ["mc", "We're ___ a new kitchen installed next week.", ["having", "making", "doing"], 0, "Having + objek + V3."],
      ["order", "Saya potong rambut kemarin.", "I had my hair cut yesterday."],
      ["mc", "Pilih yang benar:", ["I'm going to get my suit cleaned.", "I'm going to get cleaned my suit."], 0, "Objek sebelum V3."],
      ["type", "Where can I get these photos ___ (print)?", ["printed"], "Get + objek + V3."],
      ["order", "Dia memperbaiki HP-nya (di tukang servis).", "He had his phone fixed."]
    ]
  },
  {
    id: "contrast", lvl: "B2", title: "Although, Despite, However", sub: "Menyatakan pertentangan dengan rapi",
    intro: "Semuanya berarti <b>meskipun / namun</b>, tapi strukturnya berbeda. <b>although / even though + kalimat lengkap</b>. <b>despite / in spite of + kata benda / V-ing</b> (bukan kalimat!). <b>however</b> menghubungkan dua kalimat terpisah: titik/titik koma sebelumnya, koma sesudahnya. <b>but</b> untuk percakapan sehari-hari.",
    formula: [["although + S + V", "Although it was raining, we went out."], ["despite + noun / V-ing", "Despite the rain, we went out. · Despite feeling sick, she worked."], ["despite the fact that + S + V", "Despite the fact that it was raining…"], ["However", "The hotel was expensive. However, the service was excellent."], ["even though (lebih kuat)", "Even though I was tired, I kept studying."]],
    examples: [["Although he's rich, he's not happy.", "Meskipun kaya, dia tidak bahagia."], ["Despite the traffic, we arrived on time.", "Meskipun macet, kami tiba tepat waktu."], ["She passed the exam despite not studying much.", "Dia lulus ujian meskipun tidak banyak belajar."], ["The job pays well. However, the hours are long.", "Gajinya bagus. Namun, jam kerjanya panjang."], ["Even though I've lived here for years, I still get lost.", "Walaupun sudah bertahun-tahun di sini, saya masih suka tersesat."]],
    mistakes: [["Despite it was raining, we went out.", "Although it was raining, we went out. / Despite the rain…", "Despite tidak diikuti kalimat."], ["Although the rain, we went out.", "Despite the rain, we went out.", "Although butuh subjek + kata kerja."], ["Although it was late, but I called her.", "Although it was late, I called her.", "Jangan pakai although dan but bersamaan."]],
    ex: [
      ["mc", "___ the bad weather, the flight left on time.", ["Although", "Despite", "However"], 1, "Diikuti kata benda → despite."],
      ["mc", "___ she was tired, she finished the report.", ["Despite", "Although", "In spite of"], 1, "Diikuti kalimat lengkap → although."],
      ["fix", "Although he is young, but he is very wise.", ["Although he is young, he is very wise.", "Despite he is young, he is very wise.", "Although young, but he is wise."], 0, "Jangan dobel although + but."],
      ["type", "He went to work ___ feeling sick. (meskipun)", ["despite", "in spite of"], "Despite + V-ing."],
      ["mc", "The phone is cheap. ___, the camera is excellent.", ["Although", "Despite", "However"], 2, "Menghubungkan dua kalimat terpisah → However."],
      ["order", "Meskipun macet, kami tiba tepat waktu.", "Despite the traffic, we arrived on time."],
      ["mc", "Despite ___ hard, he didn't pass.", ["he studied", "studying", "study"], 1, "Despite + V-ing."],
      ["order", "Meskipun lelah, saya terus belajar.", "Although I was tired, I kept studying."]
    ]
  },
  {
    id: "future-perfect", lvl: "B2", title: "Future Continuous & Future Perfect", sub: "Sedang … dan sudah … di masa depan",
    intro: "<b>Future continuous (will be + V-ing)</b>: sedang berlangsung pada saat tertentu di masa depan — <i>This time tomorrow, I'll be flying to Tokyo.</i> <b>Future perfect (will have + V3)</b>: sudah selesai <b>sebelum</b> titik tertentu di masa depan — <i>By 2030, I will have finished my degree.</i> Penanda khas: <b>by</b> (paling lambat).",
    formula: [["Future continuous", "will be + V-ing → At 9 p.m. I'll be working."], ["Future perfect", "will have + V3 → By Friday, I'll have finished."], ["by + waktu", "by next year · by the time you arrive"], ["Bertanya sopan", "Will you be using the car tonight?"]],
    examples: [["Don't call at 8. I'll be having dinner.", "Jangan telepon jam 8. Saya sedang makan malam."], ["By the end of the year, I'll have saved enough money.", "Akhir tahun nanti, uang saya sudah cukup terkumpul."], ["This time next week, we'll be lying on the beach.", "Minggu depan jam segini, kami sedang berbaring di pantai."], ["Will you be working late tonight?", "Apakah kamu akan lembur malam ini?"], ["By the time you get home, I'll have cooked dinner.", "Saat kamu sampai di rumah, saya sudah memasak makan malam."]],
    mistakes: [["By 2030 I will finish my degree.", "By 2030 I will have finished my degree.", "Selesai sebelum titik waktu → will have + V3."], ["At 10 tomorrow I will work.", "At 10 tomorrow I will be working.", "Sedang berlangsung → will be + V-ing."], ["I will have finish soon.", "I will have finished soon.", "Will have + V3."]],
    ex: [
      ["mc", "This time tomorrow, I ___ on the plane.", ["will sit", "will be sitting", "will have sat"], 1, "Sedang berlangsung di masa depan."],
      ["mc", "By next June, she ___ here for ten years.", ["will work", "will be working", "will have worked"], 2, "Durasi sampai titik masa depan → will have + V3."],
      ["type", "By the time you arrive, we ___ (finish) the meeting.", ["will have finished", "'ll have finished"], "Selesai sebelumnya → will have finished."],
      ["fix", "Don't come at 7 — I will cook then.", ["Don't come at 7 — I will be cooking then.", "Don't come at 7 — I will have cook then.", "Don't come at 7 — I cooking then."], 0, "Sedang berlangsung → will be cooking."],
      ["order", "Saya sedang bekerja jam sembilan malam ini.", "I will be working at nine tonight."],
      ["mc", "___ you be using your laptop this afternoon?", ["Will", "Are", "Have"], 0, "Pertanyaan sopan: Will you be…?"],
      ["order", "Akhir bulan ini saya sudah menyelesaikan proyeknya.", "By the end of the month, I will have finished the project."],
      ["type", "In two hours, I'll ___ landed in Bali.", ["have"], "Will have + V3."]
    ]
  },
  {
    id: "question-tags", lvl: "B2", title: "Question Tags", sub: "…, kan? …, bukan?",
    intro: "Ekor pertanyaan untuk minta konfirmasi, seperti <i>\"…, kan?\"</i>. Aturannya: kalimat <b>positif → tag negatif</b>, kalimat <b>negatif → tag positif</b>, memakai kata bantu yang sama (be/do/have/can/will). Intonasi <b>turun</b> = yakin, minta setuju; intonasi <b>naik</b> = benar-benar bertanya.",
    formula: [["Positif → negatif", "You're Indonesian, aren't you?"], ["Negatif → positif", "She doesn't eat meat, does she?"], ["Kata kerja biasa → do/does/did", "You live here, don't you? · He called, didn't he?"], ["Khusus", "I'm late, aren't I? · Let's go, shall we? · Open the door, will you?"]],
    examples: [["It's a beautiful day, isn't it?", "Hari yang indah, ya?"], ["You can drive, can't you?", "Kamu bisa menyetir, kan?"], ["They haven't arrived yet, have they?", "Mereka belum datang, ya?"], ["She works at a bank, doesn't she?", "Dia kerja di bank, kan?"], ["Let's take a break, shall we?", "Kita istirahat dulu, yuk?"]],
    mistakes: [["You are tired, isn't it?", "You are tired, aren't you?", "Tag memakai subjek & kata bantu yang sama."], ["He likes coffee, isn't he?", "He likes coffee, doesn't he?", "Kata kerja biasa → does."], ["You didn't call, didn't you?", "You didn't call, did you?", "Negatif → tag positif."]],
    ex: [
      ["mc", "You're coming tonight, ___?", ["aren't you", "isn't it", "don't you"], 0, "Are → aren't you."],
      ["mc", "She doesn't speak French, ___?", ["doesn't she", "does she", "is she"], 1, "Negatif → tag positif."],
      ["type", "He went to Bali last week, ___ he?", ["didn't"], "Went (lampau) → didn't."],
      ["fix", "You like spicy food, isn't it?", ["You like spicy food, don't you?", "You like spicy food, aren't you?", "You like spicy food, do you?"], 0, "Like → don't you."],
      ["mc", "I'm right, ___?", ["amn't I", "aren't I", "am not I"], 1, "Khusus: I'm…, aren't I?"],
      ["type", "They have finished, ___ they?", ["haven't"], "Have → haven't."],
      ["order", "Kamu bisa berenang, kan?", "You can swim, can't you?"],
      ["mc", "Let's order pizza, ___?", ["shall we", "don't we", "will we"], 0, "Let's → shall we."]
    ]
  },
  {
    id: "so-such", lvl: "B2", title: "So, Such, Too, Enough", sub: "Sangat …, terlalu …, cukup …",
    intro: "<b>so + kata sifat</b> (<i>so tired</i>) dan <b>such + (a) + kata sifat + kata benda</b> (<i>such a long day</i>) untuk penekanan, sering diikuti <b>that</b> (sehingga). <b>too</b> = terlalu (negatif, ada masalah): <i>too expensive to buy</i>. <b>enough</b> = cukup: setelah kata sifat (<i>old enough</i>) tetapi sebelum kata benda (<i>enough money</i>).",
    formula: [["so + adj (that…)", "It was so hot that we stayed inside."], ["such (a) + adj + noun", "It was such a hot day that… · such nice people"], ["too + adj (+ to V)", "This bag is too heavy to carry."], ["adj + enough (+ to V)", "He's old enough to drive."], ["enough + noun", "We don't have enough time."]],
    examples: [["The movie was so boring that I fell asleep.", "Filmnya sangat membosankan sampai saya tertidur."], ["She's such a kind person.", "Dia orang yang sangat baik."], ["It's too late to call him now.", "Sudah terlalu malam untuk meneleponnya."], ["Is the room big enough for six people?", "Apakah ruangannya cukup besar untuk enam orang?"], ["I didn't have enough money for a taxi.", "Uang saya tidak cukup untuk taksi."]],
    mistakes: [["It was such hot.", "It was so hot.", "Kata sifat saja → so."], ["He is enough old.", "He is old enough.", "Enough setelah kata sifat."], ["This coffee is too much hot.", "This coffee is too hot.", "Too + kata sifat langsung."]],
    ex: [
      ["mc", "It was ___ a great concert!", ["so", "such", "too"], 1, "Such + a + adj + noun."],
      ["mc", "I'm ___ tired that I can't think.", ["so", "such", "enough"], 0, "So + adj + that."],
      ["fix", "She isn't enough old to vote.", ["She isn't old enough to vote.", "She isn't too old to vote.", "She isn't enough age to vote."], 0, "Adj + enough."],
      ["mc", "This shirt is ___ small for me. I need a bigger size.", ["too", "enough", "so much"], 0, "Ada masalah → too."],
      ["type", "We don't have ___ chairs for everyone.", ["enough"], "Enough + noun."],
      ["order", "Tasnya terlalu berat untuk diangkat.", "The bag is too heavy to carry."],
      ["mc", "They are ___ friendly people.", ["so", "such", "such a"], 1, "Such + adj + noun jamak (tanpa a)."],
      ["order", "Dia cukup pintar untuk menyelesaikannya.", "She is smart enough to finish it."]
    ]
  }
);
