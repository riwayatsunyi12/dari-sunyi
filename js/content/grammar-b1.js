/* Kurikulum grammar B1 (menengah) — format sama dengan grammar.js */
window.GRAMMAR.push(
  {
    id: "past-continuous", lvl: "B1", title: "Past Continuous", sub: "Sedang terjadi di masa lalu",
    intro: "<b>was/were + V-ing</b> untuk kegiatan yang <b>sedang berlangsung</b> pada suatu saat di masa lalu. Sering dipasangkan dengan simple past: kegiatan panjang (past continuous) <b>terpotong</b> kejadian singkat (simple past). <i>I was cooking when the phone rang.</i> Pakai <b>while</b> untuk dua kegiatan panjang bersamaan.",
    formula: [["Positif", "I/he/she/it was + V-ing · you/we/they were + V-ing"], ["Negatif & tanya", "wasn't/weren't + V-ing · Were you sleeping?"], ["Terpotong", "past continuous + when + simple past"], ["Bersamaan", "While I was working, she was studying."]],
    examples: [["At 8 p.m. yesterday, I was watching TV.", "Jam 8 malam kemarin, saya sedang menonton TV."], ["She was driving when it started to rain.", "Dia sedang menyetir ketika mulai hujan."], ["What were you doing at midnight?", "Kamu sedang apa tengah malam itu?"], ["While I was cooking, my kids were playing.", "Saat saya memasak, anak-anak bermain."], ["I wasn't listening, sorry.", "Maaf, tadi saya tidak mendengarkan."]],
    mistakes: [["I was cook when you called.", "I was cooking when you called.", "Was + V-ing."], ["I was walking when I was seeing him.", "I was walking when I saw him.", "Kejadian singkat yang memotong → simple past."], ["They was working.", "They were working.", "They → were."]],
    ex: [
      ["type", "I ___ (sleep) when the earthquake happened.", ["was sleeping"], "Kegiatan panjang yang terpotong → was sleeping."],
      ["mc", "While she ___ dinner, the lights went out.", ["cooked", "was cooking", "is cooking"], 1, "While + kegiatan panjang → past continuous."],
      ["mc", "I was walking home when I ___ an old friend.", ["was seeing", "saw", "see"], 1, "Kejadian singkat → simple past."],
      ["fix", "We was having lunch at 1 p.m.", ["We were having lunch at 1 p.m.", "We was have lunch at 1 p.m.", "We are having lunch at 1 p.m."], 0, "We → were."],
      ["type", "What ___ you doing when I called?", ["were"], "You → were."],
      ["order", "Dia sedang belajar ketika saya datang.", "She was studying when I came."],
      ["mc", "Pilih kalimat yang benar:", ["I was knowing the answer.", "I knew the answer.", "I was know the answer."], 1, "Know = kata kerja keadaan, tidak pakai -ing."],
      ["order", "Apa yang sedang kamu lakukan tadi malam jam sembilan?", "What were you doing at nine last night?"]
    ]
  },
  {
    id: "used-to", lvl: "B1", title: "Used to", sub: "Kebiasaan masa lalu yang sudah tidak lagi",
    intro: "<b>used to + V dasar</b> = dulu (sering/biasa), sekarang tidak lagi. <i>I used to smoke</i> = dulu saya merokok (sekarang tidak). Negatif & tanya memakai <b>did</b>, dan <i>used</i> menjadi <b>use</b>: <i>I didn't use to… / Did you use to…?</i> Jangan tertukar dengan <b>be used to + V-ing</b> = sudah terbiasa.",
    formula: [["Positif", "used to + V dasar → I used to live in Bogor."], ["Negatif", "didn't use to + V dasar"], ["Pertanyaan", "Did you use to + V dasar?"], ["Beda arti", "be used to + V-ing = terbiasa → I'm used to waking up early."]],
    examples: [["I used to play football every weekend.", "Dulu saya main sepak bola setiap akhir pekan."], ["There used to be a cinema here.", "Dulu ada bioskop di sini."], ["She didn't use to like coffee.", "Dulu dia tidak suka kopi."], ["Did you use to live in Bali?", "Dulu kamu tinggal di Bali?"], ["I'm used to the traffic now.", "Sekarang saya sudah terbiasa dengan macetnya."]],
    mistakes: [["I use to smoke.", "I used to smoke.", "Positif → used."], ["I used to living here.", "I used to live here.", "Used to + V dasar."], ["I'm used to wake up early.", "I'm used to waking up early.", "Be used to + V-ing."]],
    ex: [
      ["type", "I ___ to have long hair when I was in college.", ["used"], "Kebiasaan/keadaan lampau → used to."],
      ["mc", "Did you ___ to walk to school?", ["used", "use", "using"], 1, "Did + use to."],
      ["fix", "He used to living in Medan.", ["He used to live in Medan.", "He use to living in Medan.", "He used to lived in Medan."], 0, "Used to + V dasar."],
      ["mc", "After two years, I'm used to ___ in English at work.", ["speak", "speaking", "spoke"], 1, "Be used to + V-ing."],
      ["order", "Dulu saya bekerja di bank.", "I used to work in a bank."],
      ["type", "We didn't ___ to have a car.", ["use"], "Didn't + use to."],
      ["mc", "\"There ___ to be a park here.\"", ["use", "used", "was"], 1, "There used to be = dulu ada."],
      ["order", "Dulu kamu tinggal di mana?", "Where did you use to live?"]
    ]
  },
  {
    id: "pp-continuous", lvl: "B1", title: "Present Perfect Continuous", sub: "Sudah … selama (dan masih)",
    intro: "<b>have/has been + V-ing</b> untuk kegiatan yang <b>mulai di masa lalu dan masih berlangsung</b> (atau baru saja berhenti dan hasilnya terlihat). Sangat sering dengan <b>for</b> dan <b>since</b> dan pertanyaan <b>How long…?</b> Inilah cara mengatakan \"sudah dua tahun saya belajar bahasa Inggris\".",
    formula: [["Positif", "I/you/we/they have been + V-ing · he/she/it has been + V-ing"], ["Pertanyaan", "How long have you been working here?"], ["Dengan for / since", "for two hours · since 2022 · since I was a kid"], ["Kata kerja keadaan", "know, like, own → pakai present perfect biasa: I've known her for years."]],
    examples: [["I've been learning English for three months.", "Saya sudah belajar bahasa Inggris selama tiga bulan."], ["How long have you been waiting?", "Sudah berapa lama kamu menunggu?"], ["She's been working here since 2021.", "Dia bekerja di sini sejak 2021."], ["It's been raining all day.", "Hujan sepanjang hari."], ["You look tired. Have you been running?", "Kamu kelihatan capek. Habis lari?"]],
    mistakes: [["I am learning English for two years.", "I have been learning English for two years.", "Durasi sampai sekarang → have been + V-ing."], ["I've been knowing him for years.", "I've known him for years.", "Know tidak pakai -ing."], ["She has been work here since May.", "She has been working here since May.", "Been + V-ing."]],
    ex: [
      ["type", "I ___ (wait) for 30 minutes!", ["have been waiting", "'ve been waiting"], "Mulai lalu, masih berlangsung → have been waiting."],
      ["mc", "How long ___ you been living in Jakarta?", ["are", "have", "did"], 1, "How long have you been…?"],
      ["mc", "She has been studying ___ 8 o'clock.", ["for", "since", "from"], 1, "Titik mulai → since."],
      ["fix", "I am working here for five years.", ["I have been working here for five years.", "I worked here for five years now.", "I am work here for five years."], 0, "Durasi sampai sekarang."],
      ["mc", "Pilih yang benar:", ["I've been owning this car since 2019.", "I've owned this car since 2019."], 1, "Own = kata kerja keadaan."],
      ["order", "Sudah berapa lama kamu belajar bahasa Inggris?", "How long have you been learning English?"],
      ["type", "My eyes hurt. I've ___ looking at the screen all day.", ["been"], "Have been + V-ing."],
      ["order", "Dia sudah menelepon saya sepanjang pagi.", "He has been calling me all morning."]
    ]
  },
  {
    id: "conditional-1", lvl: "B1", title: "If: Kondisi Nyata (0 & 1)", sub: "Kalau …, maka …",
    intro: "<b>Zero conditional</b> untuk fakta umum: <i>If you heat ice, it melts.</i> (if + present, present). <b>First conditional</b> untuk kemungkinan <b>nyata di masa depan</b>: <i>If it rains, I'll stay home.</i> Aturan penting: setelah <b>if</b> pakai <b>present</b>, bukan will — walaupun artinya masa depan.",
    formula: [["Zero", "If + present, present → If I drink coffee at night, I can't sleep."], ["First", "If + present, will + V → If you study, you'll pass."], ["Urutan bisa dibalik", "I'll call you if I have time. (tanpa koma)"], ["unless = if not", "I won't go unless you come."]],
    examples: [["If I have time, I'll call you.", "Kalau saya ada waktu, saya akan meneleponmu."], ["If you don't hurry, you'll miss the bus.", "Kalau kamu tidak buru-buru, kamu akan ketinggalan bus."], ["If water boils, it turns into steam.", "Kalau air mendidih, ia berubah jadi uap."], ["What will you do if you get the job?", "Apa yang akan kamu lakukan kalau dapat pekerjaan itu?"], ["We'll go to the beach unless it rains.", "Kita akan ke pantai kecuali hujan."]],
    mistakes: [["If it will rain, I'll stay home.", "If it rains, I'll stay home.", "Setelah if → present."], ["If I will see him, I tell him.", "If I see him, I'll tell him.", "If + present, will + V."], ["Unless you don't study, you'll fail.", "Unless you study, you'll fail.", "Unless sudah berarti if not."]],
    ex: [
      ["mc", "If it ___ tomorrow, we'll cancel the trip.", ["rains", "will rain", "rained"], 0, "Setelah if → present."],
      ["type", "If you study hard, you ___ pass the exam.", ["will", "'ll"], "First conditional → will."],
      ["fix", "If I will have money, I will buy a house.", ["If I have money, I will buy a house.", "If I had money, I will buy a house.", "If I have money, I buy a house."], 0, "If + present, will."],
      ["mc", "If you mix red and blue, you ___ purple.", ["get", "will got", "got"], 0, "Fakta umum → zero conditional."],
      ["order", "Kalau saya ada waktu, saya akan membantumu.", "If I have time, I will help you."],
      ["mc", "I won't come ___ you invite me.", ["if", "unless", "when"], 1, "Unless = kecuali / jika tidak."],
      ["type", "What will you do if she ___ (say) no?", ["says"], "Setelah if → present: says."],
      ["order", "Kamu akan terlambat kalau tidak buru-buru.", "You will be late if you don't hurry."]
    ]
  },
  {
    id: "conditional-2", lvl: "B1", title: "If: Andai-andai (Second Conditional)", sub: "Seandainya …, saya akan …",
    intro: "Untuk situasi <b>tidak nyata atau kecil kemungkinannya</b> di masa sekarang/depan: <b>If + past simple, would + V dasar</b>. <i>If I won the lottery, I would travel the world.</i> Dalam gaya formal, <b>were</b> dipakai untuk semua subjek: <i>If I were you…</i> (Kalau saya jadi kamu…) — ungkapan memberi saran yang sangat umum.",
    formula: [["Pola", "If + past simple, would ('d) + V dasar"], ["Saran", "If I were you, I would…"], ["Pertanyaan", "What would you do if…?"], ["could / might", "If I had more time, I could learn Japanese."]],
    examples: [["If I had more money, I would buy a house.", "Seandainya saya punya lebih banyak uang, saya akan membeli rumah."], ["If I were you, I'd take the job.", "Kalau saya jadi kamu, saya akan ambil pekerjaan itu."], ["What would you do if you lost your phone?", "Apa yang akan kamu lakukan seandainya HP-mu hilang?"], ["She would be happier if she lived closer to her family.", "Dia akan lebih bahagia seandainya tinggal dekat keluarganya."], ["If I spoke English fluently, I could work abroad.", "Seandainya saya fasih berbahasa Inggris, saya bisa bekerja di luar negeri."]],
    mistakes: [["If I would have money, I would buy it.", "If I had money, I would buy it.", "Setelah if → past simple."], ["If I am you, I would go.", "If I were you, I would go.", "Ungkapan tetap: If I were you."], ["If I had time, I will help.", "If I had time, I would help.", "Pasangannya would."]],
    ex: [
      ["mc", "If I ___ rich, I would travel the world.", ["am", "were", "will be"], 1, "Tidak nyata → were."],
      ["type", "If she had a car, she ___ drive to work.", ["would", "'d", "could"], "If + past, would + V."],
      ["fix", "If I would know the answer, I would tell you.", ["If I knew the answer, I would tell you.", "If I know the answer, I would tell you.", "If I knew the answer, I will tell you."], 0, "If + past simple."],
      ["mc", "What would you do if you ___ a million dollars?", ["win", "won", "would win"], 1, "If + past simple."],
      ["order", "Kalau saya jadi kamu, saya akan bicara dengan bosmu.", "If I were you, I would talk to your boss."],
      ["mc", "Mana yang menunjukkan situasi TIDAK nyata?", ["If it rains, I'll stay home.", "If it rained, I'd stay home."], 1, "Second conditional = andai-andai."],
      ["type", "If I ___ (live) near the office, I'd walk to work.", ["lived"], "Past simple: lived."],
      ["order", "Seandainya saya punya waktu, saya akan belajar memasak.", "If I had time, I would learn to cook."]
    ]
  },
  {
    id: "passive", lvl: "B1", title: "Passive Voice", sub: "Di-…: fokus pada objeknya",
    intro: "Bahasa Indonesia sering memakai bentuk <b>di-</b> (dibuat, dikirim). Bahasa Inggris: <b>to be + V3</b>. Pakai passive jika pelakunya tidak penting, tidak diketahui, atau sudah jelas. Bentuk to be mengikuti tense: <b>is made</b> (sekarang), <b>was made</b> (lampau), <b>will be made</b>, <b>has been made</b>. Pelaku (jika perlu) ditulis setelah <b>by</b>.",
    formula: [["Present", "am/is/are + V3 → English is spoken here."], ["Past", "was/were + V3 → The bridge was built in 1990."], ["Future / modal", "will be / can be + V3 → It will be delivered tomorrow."], ["Present perfect", "has/have been + V3 → My bag has been stolen."], ["Pelaku", "… by + pelaku → written by J.K. Rowling"]],
    examples: [["Coffee is grown in Aceh.", "Kopi ditanam di Aceh."], ["My phone was stolen yesterday.", "HP saya dicuri kemarin."], ["The meeting has been cancelled.", "Rapatnya sudah dibatalkan."], ["The package will be delivered tomorrow.", "Paketnya akan dikirim besok."], ["This song was written by my friend.", "Lagu ini ditulis oleh teman saya."]],
    mistakes: [["The car was wash.", "The car was washed.", "Passive butuh V3."], ["It made in China.", "It is made in China.", "Butuh to be."], ["The email sent yesterday.", "The email was sent yesterday.", "Lampau → was + V3."]],
    ex: [
      ["type", "Indonesian ___ (speak) by over 200 million people.", ["is spoken"], "Present passive: is + V3."],
      ["mc", "The Eiffel Tower ___ in 1889.", ["built", "was built", "is built"], 1, "Lampau → was built."],
      ["fix", "My wallet stolen on the bus.", ["My wallet was stolen on the bus.", "My wallet was steal on the bus.", "My wallet stole on the bus."], 0, "Was + V3."],
      ["mc", "Your order ___ tomorrow.", ["will deliver", "will be delivered", "is deliver"], 1, "Future passive: will be + V3."],
      ["type", "The report has ___ finished.", ["been"], "Has been + V3."],
      ["order", "Rumah ini dibangun tahun 1950.", "This house was built in 1950."],
      ["mc", "Mana yang passive?", ["They clean the office every day.", "The office is cleaned every day."], 1, "Is + V3."],
      ["order", "Rapatnya dibatalkan.", "The meeting was cancelled."]
    ]
  },
  {
    id: "relative", lvl: "B1", title: "Who, Which, That, Where", sub: "Menggabungkan kalimat (relative clauses)",
    intro: "Kata <b>yang</b> dalam bahasa Indonesia punya beberapa padanan: <b>who</b> untuk orang, <b>which</b> untuk benda/hewan, <b>that</b> untuk keduanya (paling umum dalam percakapan), <b>where</b> untuk tempat, <b>whose</b> untuk kepemilikan. <i>The man who lives next door is a doctor.</i>",
    formula: [["Orang", "who / that → the woman who called you"], ["Benda", "which / that → the phone which I bought"], ["Tempat", "where → the city where I was born"], ["Milik", "whose → the man whose car was stolen"]],
    examples: [["I have a friend who speaks five languages.", "Saya punya teman yang bisa lima bahasa."], ["This is the laptop that I told you about.", "Ini laptop yang saya ceritakan."], ["That's the restaurant where we first met.", "Itu restoran tempat kita pertama bertemu."], ["The movie which we watched was boring.", "Film yang kami tonton membosankan."], ["She's the student whose essay won.", "Dia murid yang esainya menang."]],
    mistakes: [["The man which called you.", "The man who called you.", "Orang → who."], ["The house where I live in.", "The house where I live. / The house I live in.", "Jangan dobel where + in."], ["The book who I read.", "The book that I read.", "Benda → which/that."]],
    ex: [
      ["mc", "The woman ___ works here is my aunt.", ["which", "who", "where"], 1, "Orang → who."],
      ["mc", "This is the hotel ___ we stayed last year.", ["which", "who", "where"], 2, "Tempat → where."],
      ["mc", "I lost the watch ___ my father gave me.", ["who", "that", "whose"], 1, "Benda → that/which."],
      ["fix", "The people which live there are friendly.", ["The people who live there are friendly.", "The people where live there are friendly.", "The people whose live there are friendly."], 0, "Orang → who."],
      ["type", "That's the man ___ dog bit me.", ["whose"], "Kepemilikan → whose."],
      ["order", "Saya punya teman yang tinggal di Kanada.", "I have a friend who lives in Canada."],
      ["mc", "Do you remember the day ___ we met?", ["when", "who", "which"], 0, "Waktu → when."],
      ["order", "Ini kota tempat saya lahir.", "This is the city where I was born."]
    ]
  },
  {
    id: "gerund-infinitive", lvl: "B1", title: "-ing atau to + V?", sub: "enjoy doing vs want to do",
    intro: "Setelah kata kerja tertentu, kata kerja kedua harus <b>-ing</b> (gerund), setelah yang lain harus <b>to + V</b> (infinitive). Ini harus dihafal per kata, tapi polanya sering muncul. Setelah <b>preposisi</b> (in, of, about, at, for, without) selalu <b>-ing</b>: <i>I'm interested in learning…</i>",
    formula: [["+ -ing", "enjoy, finish, mind, avoid, keep, suggest, practice, stop → I enjoy cooking."], ["+ to V", "want, need, decide, hope, plan, learn, promise, would like → I want to learn."], ["Preposisi + -ing", "good at singing · thank you for helping · before leaving"], ["Keduanya (arti sama)", "like, love, hate, start, begin → I like swimming / to swim."]],
    examples: [["I enjoy listening to podcasts.", "Saya suka mendengarkan podcast."], ["She decided to quit her job.", "Dia memutuskan untuk berhenti kerja."], ["Do you mind opening the window?", "Keberatan membuka jendelanya?"], ["I'm thinking about moving to Bali.", "Saya sedang berpikir untuk pindah ke Bali."], ["We need to talk.", "Kita perlu bicara."]],
    mistakes: [["I enjoy to cook.", "I enjoy cooking.", "Enjoy + -ing."], ["I want going home.", "I want to go home.", "Want + to V."], ["I'm interested in learn English.", "I'm interested in learning English.", "Setelah preposisi → -ing."]],
    ex: [
      ["mc", "I'm planning ___ a new laptop.", ["buying", "to buy", "buy"], 1, "Plan + to V."],
      ["mc", "Have you finished ___ the report?", ["writing", "to write", "write"], 0, "Finish + -ing."],
      ["fix", "She avoids to eat sugar.", ["She avoids eating sugar.", "She avoids eat sugar.", "She avoids to eating sugar."], 0, "Avoid + -ing."],
      ["type", "Thank you for ___ (help) me.", ["helping"], "Setelah preposisi for → -ing."],
      ["mc", "I hope ___ you again soon.", ["seeing", "to see", "see"], 1, "Hope + to V."],
      ["order", "Saya suka membaca sebelum tidur.", "I enjoy reading before bed."],
      ["type", "He promised ___ (call) me back.", ["to call"], "Promise + to V."],
      ["order", "Dia jago berbicara di depan umum.", "She is good at speaking in public."]
    ]
  },
  {
    id: "reported", lvl: "B1", title: "Reported Speech", sub: "Dia bilang bahwa …",
    intro: "Untuk menyampaikan ucapan orang lain. Pakai <b>said (that)</b> atau <b>told + orang + (that)</b>. Tense biasanya <b>mundur satu langkah</b>: present → past, will → would, can → could. Kata ganti dan keterangan waktu ikut menyesuaikan (I → he/she, tomorrow → the next day). Untuk perintah: <b>told me to + V</b>.",
    formula: [["say vs tell", "She said (that)… · She told me (that)… (tell butuh orang)"], ["Mundur tense", "\"I am tired\" → He said he was tired."], ["will / can", "\"I will come\" → She said she would come. · can → could"], ["Perintah", "\"Wait here.\" → He told me to wait there."], ["Pertanyaan", "\"Where do you live?\" → She asked me where I lived."]],
    examples: [["He said he was busy.", "Dia bilang dia sibuk."], ["She told me she would call later.", "Dia bilang ke saya dia akan menelepon nanti."], ["My boss told me to finish the report.", "Bos menyuruh saya menyelesaikan laporan."], ["They asked me where I worked.", "Mereka bertanya di mana saya bekerja."], ["He said he couldn't come.", "Dia bilang dia tidak bisa datang."]],
    mistakes: [["She said me that she was tired.", "She told me that she was tired.", "Ada orangnya → told me."], ["He told that he was hungry.", "He said that he was hungry.", "Tanpa orang → said."], ["She asked me where do I live.", "She asked me where I lived.", "Pertanyaan tidak langsung: urutan subjek + kata kerja."]],
    ex: [
      ["mc", "He ___ me that he was leaving.", ["said", "told", "say"], 1, "Ada 'me' → told."],
      ["type", "\"I am hungry.\" → She said she ___ hungry.", ["was"], "Am → was."],
      ["mc", "\"I will help you.\" → He said he ___ help me.", ["will", "would", "can"], 1, "Will → would."],
      ["fix", "My mom said me to come home early.", ["My mom told me to come home early.", "My mom said to me come home early.", "My mom told me come home early."], 0, "Perintah → told me to + V."],
      ["order", "Dia bilang dia tidak bisa datang.", "She said she couldn't come."],
      ["mc", "She asked me where ___.", ["do I work", "I worked", "did I work"], 1, "Pertanyaan tidak langsung: subjek + kata kerja."],
      ["type", "The doctor told me ___ rest for a few days.", ["to"], "Told + orang + to + V."],
      ["order", "Bos menyuruh saya menunggu.", "My boss told me to wait."]
    ]
  },
  {
    id: "deduction", lvl: "B1", title: "Must be, Might be, Can't be", sub: "Menebak dengan yakin atau ragu",
    intro: "Modal juga dipakai untuk <b>menebak</b>. <b>must</b> = pasti (yakin ~95%): <i>He must be tired.</i> <b>might / may / could</b> = mungkin (~50%). <b>can't</b> = tidak mungkin: <i>That can't be true!</i> Polanya: modal + <b>be</b> / V dasar.",
    formula: [["Yakin ya", "must + be/V → She must be at home. The lights are on."], ["Mungkin", "might / may / could + be/V → It might rain later."], ["Yakin tidak", "can't + be/V → He can't be 50. He looks 30!"], ["Sedang berlangsung", "must be + V-ing → They must be sleeping."]],
    examples: [["You must be Sarah. Nice to meet you!", "Kamu pasti Sarah. Senang bertemu!"], ["He might be in a meeting.", "Dia mungkin sedang rapat."], ["That can't be right.", "Itu tidak mungkin benar."], ["She must be very happy.", "Dia pasti sangat senang."], ["The shop may be closed today.", "Tokonya mungkin tutup hari ini."]],
    mistakes: [["He must is tired.", "He must be tired.", "Modal + be."], ["It mustn't be true. (maksud: tidak mungkin)", "It can't be true.", "Kebalikan must (tebakan) = can't."], ["She might comes later.", "She might come later.", "Modal + V dasar."]],
    ex: [
      ["mc", "He's been working for 14 hours. He ___ be exhausted.", ["must", "can't", "might not"], 0, "Yakin → must."],
      ["mc", "That ___ be my phone. Mine is black, not white.", ["must", "can't", "might"], 1, "Yakin tidak → can't."],
      ["mc", "Take an umbrella. It ___ rain later.", ["must", "might", "can't"], 1, "Mungkin → might."],
      ["fix", "She must to be at work now.", ["She must be at work now.", "She must is at work now.", "She musts be at work now."], 0, "Must + be."],
      ["type", "Nobody is answering. They ___ be sleeping. (yakin)", ["must"], "Yakin → must."],
      ["order", "Itu tidak mungkin benar.", "That can't be true."],
      ["order", "Dia mungkin terlambat.", "She might be late."],
      ["mc", "\"You ___ be Budi! I've heard so much about you.\"", ["must", "can't", "may not"], 0, "Menebak dengan yakin."]
    ]
  },
  {
    id: "phrasal-verbs", lvl: "B1", title: "Phrasal Verbs Penting", sub: "Kata kerja + partikel yang dipakai setiap hari",
    intro: "Penutur asli sangat sering memakai <b>phrasal verb</b>: kata kerja + partikel (up, out, on, off…) yang artinya berbeda dari kata aslinya. <i>Give up</i> bukan \"memberi ke atas\" tapi <b>menyerah</b>. Kuasai yang paling umum dulu — ini yang membuat bahasa Inggrismu terdengar natural.",
    formula: [["Rutinitas", "wake up · get up · turn on/off · put on (pakaian)"], ["Mencari", "look for (mencari) · find out (mengetahui) · look up (mencari di kamus/internet)"], ["Proses", "give up (menyerah) · carry on (melanjutkan) · set up (menyiapkan)"], ["Hubungan", "get along (with) (akur) · call back (menelepon balik) · hang out (nongkrong)"], ["Objek di tengah", "Turn it off. (bukan: turn off it)"]],
    examples: [["Don't give up! You're doing great.", "Jangan menyerah! Kamu hebat."], ["I'm looking for my keys.", "Saya sedang mencari kunci."], ["Can you turn off the lights?", "Bisa matikan lampunya?"], ["I found out the truth yesterday.", "Saya tahu kebenarannya kemarin."], ["I get along well with my colleagues.", "Saya akur dengan rekan kerja."]],
    mistakes: [["I search my phone.", "I'm looking for my phone.", "Mencari barang hilang → look for."], ["Turn off it.", "Turn it off.", "Kata ganti di tengah."], ["I will pick you at 7.", "I will pick you up at 7.", "Menjemput = pick up; partikelnya jangan hilang."]],
    ex: [
      ["mc", "I'm ___ a new job. Do you know any companies hiring?", ["looking for", "looking up", "finding out"], 0, "Mencari → look for."],
      ["mc", "Learning English is hard, but don't ___.", ["give up", "give in up", "get up"], 0, "Menyerah → give up."],
      ["mc", "It's cold. ___ your jacket.", ["Put on", "Turn on", "Get on"], 0, "Memakai pakaian → put on."],
      ["fix", "The TV is too loud. Please turn down it.", ["Please turn it down.", "Please turn down to it.", "Please down turn it."], 0, "Kata ganti di tengah: turn it down."],
      ["type", "I don't know this word. I'll look it ___ in the dictionary.", ["up"], "Look up = mencari di kamus."],
      ["order", "Saya akan meneleponmu balik nanti.", "I will call you back later."],
      ["mc", "Do you ___ with your roommate?", ["get along", "get up", "give up"], 0, "Akur → get along."],
      ["order", "Saya mencari tahu jawabannya.", "I found out the answer."]
    ]
  }
);
