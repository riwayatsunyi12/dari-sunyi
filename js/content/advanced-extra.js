/* Modul pelafalan lanjutan + dialog B1/B2. */
window.PRON.push(
  {
    id: "er-sound", title: "Bird, Work, Learn", ipa: "/ɜː/",
    explain: "Bunyi <b>/ɜː/</b> (bird, work, learn, first, early) tidak ada di bahasa Indonesia. Orang Indonesia sering membacanya sesuai ejaan: <i>work</i> → \"wok\", <i>bird</i> → \"bird\" dengan i. Akibatnya <i>work</i> (bekerja) terdengar seperti <i>walk</i> (berjalan). /ɜː/ adalah vokal <b>panjang di tengah mulut</b>, bibir rileks.",
    tips: ["Mulai dari bunyi \"e\" pada kata \"ember\", lalu tarik lidah sedikit ke belakang dan tahan panjang.", "Bibir rileks, tidak bulat — kalau bibir membulat, jadinya /ɔː/ seperti walk.", "Ejaan er, ir, ur, or (setelah w), ear sering /ɜː/: her, first, nurse, word, learn."],
    pairs: [["work", "walk"], ["word", "ward"], ["bird", "bored"], ["shirt", "short"], ["firm", "farm"], ["hurt", "heart"], ["burn", "born"], ["turn", "torn"]],
    sentences: ["I work early on Thursdays.", "The first word I learned was 'thirty'.", "Her shirt was dirty, so she turned around."]
  },
  {
    id: "linking", title: "Menyambung Kata", ipa: "‿ linking",
    explain: "Penutur asli tidak mengucapkan kata satu per satu, tetapi <b>menyambungnya</b>. Inilah alasan bahasa Inggris asli terdengar cepat. Aturan utama: <b>konsonan + vokal tersambung</b> (<i>turn‿off</i> → \"tur-noff\", <i>an‿apple</i> → \"a-napple\"). <b>Dua konsonan sama melebur</b> (<i>bad‿day</i>). <b>t/d + you</b> → \"ch/j\" (<i>did you</i> → \"di-ju\", <i>meet you</i> → \"mee-chu\").",
    tips: ["Konsonan akhir 'pindah' ke kata berikutnya yang diawali vokal: pick‿it‿up → \"pi-ki-tup\".", "Jangan berhenti di antara kata dalam satu frasa — ucapkan seperti satu kata panjang.", "Latih dulu pelan, lalu cepatkan sampai terdengar mengalir."],
    pairs: [],
    drills: [
      ["mc", "\"Turn it off\" diucapkan seperti…", ["turn / it / off (terpisah)", "tur-ni-toff", "turn-it-of"], 1, "Konsonan + vokal tersambung.", "Turn it off"],
      ["mc", "\"Did you eat?\" dalam ucapan cepat terdengar seperti…", ["did-you-eat", "di-ju-eat", "dee-dyou-eat"], 1, "d + you → \"ju\".", "Did you eat?"],
      ["mc", "\"Nice to meet you\" — bagian \"meet you\" sering terdengar…", ["mee-chu", "meet-you", "mee-tu"], 0, "t + you → \"chu\".", "Nice to meet you"],
      ["mc", "\"An apple\" diucapkan…", ["an / apple", "a-napple", "an-ap-ple dengan jeda"], 1, "n pindah ke vokal berikutnya.", "an apple"],
      ["mc", "\"Bad day\" diucapkan…", ["bad-de-day", "ba-day (dua d melebur, sedikit ditahan)", "bat-day"], 1, "Konsonan sama melebur.", "bad day"],
      ["mc", "\"What are you doing?\" dalam percakapan santai sering terdengar…", ["what-are-you-doing", "wha-da-ya-doing", "wat-ar-yu-du-ing"], 1, "Bentuk lemah + linking.", "What are you doing?"],
      ["mc", "\"Pick it up\" diucapkan…", ["pi-ki-tup", "pick / it / up", "pik-it-ap"], 0, "Konsonan + vokal tersambung.", "Pick it up"],
      ["mc", "\"Going to\" dalam percakapan santai sering terdengar…", ["go-ing-tu", "gonna", "go-in"], 1, "going to (+ V) → gonna.", "I'm going to call you"]
    ],
    words: ["turn it off", "pick it up", "an apple", "did you", "meet you", "bad day", "look at it", "not at all"],
    sentences: ["Can I have a look at it?", "Did you get it?", "Not at all. It's an easy one."]
  },
  {
    id: "intonation", title: "Tekanan Kalimat & Intonasi", ipa: "↗ ↘",
    explain: "Dalam kalimat, kata <b>isi</b> (kata benda, kata kerja utama, kata sifat, negatif) <b>ditekan</b>, kata <b>fungsi</b> (a, the, to, is, are, can) <b>dilemahkan</b>. Ini membuat irama bahasa Inggris \"naik-turun\". <b>Intonasi</b>: turun ↘ di akhir pernyataan dan pertanyaan Wh- (<i>Where do you live?↘</i>); naik ↗ di pertanyaan Yes/No (<i>Do you live here?↗</i>). Tekanan juga bisa mengubah makna.",
    tips: ["Ucapkan hanya kata isi dulu (\"WANT GO BEACH WEEKEND\"), lalu sisipkan kata fungsi dengan cepat.", "Pertanyaan Yes/No: naikkan nada di kata terakhir.", "Pertanyaan Wh- dan pernyataan: nada turun di akhir — terdengar yakin, bukan ragu."],
    pairs: [],
    drills: [
      ["mc", "Kata mana yang ditekan dalam \"I want to go to the beach\"?", ["I, to, the", "want, go, beach", "to, go, the"], 1, "Kata isi: want, go, beach.", "I want to go to the beach"],
      ["mc", "\"Do you like coffee?\" — intonasi di akhir…", ["naik ↗", "turun ↘", "datar"], 0, "Pertanyaan Yes/No → naik.", "Do you like coffee?"],
      ["mc", "\"Where do you work?\" — intonasi di akhir…", ["naik ↗", "turun ↘"], 1, "Pertanyaan Wh- → turun.", "Where do you work?"],
      ["mc", "\"I didn't take your PEN\" (tekanan di PEN) artinya…", ["Bukan saya yang mengambil", "Saya mengambil sesuatu yang lain, bukan pulpen", "Saya tidak mengambil, saya meminjam"], 1, "Tekanan menunjukkan kontras: bukan pulpennya.", "I didn't take your pen"],
      ["mc", "\"I didn't take your pen\" (tekanan di I) artinya…", ["Orang lain yang mengambil", "Saya mengambil buku", "Saya membelinya"], 0, "Tekanan di I: bukan saya, orang lain.", "I didn't take your pen"],
      ["mc", "Dalam \"She can SPEAK English\", kata can diucapkan…", ["/kæn/ jelas", "/kən/ lemah", "tidak diucapkan"], 1, "Kata fungsi dilemahkan.", "She can speak English"],
      ["mc", "Mana kata yang biasanya TIDAK ditekan?", ["never", "the", "beautiful"], 1, "the = kata fungsi.", null],
      ["mc", "\"You're coming, aren't you?\" dengan intonasi turun ↘ berarti…", ["Saya benar-benar tidak tahu", "Saya cukup yakin, minta konfirmasi", "Saya marah"], 1, "Tag dengan nada turun = minta setuju.", "You're coming, aren't you?"]
    ],
    words: ["I want to go to the beach", "Do you like coffee?", "Where do you work?", "I didn't say that"],
    sentences: ["I'd LOVE to come, but I'm WORKING.", "Do you want TEA or COFFEE?", "WHAT did you SAY?"]
  }
);

window.DIALOGS.push(
  {
    id: "meeting", lvl: "B1", title: "Rapat: Menyampaikan Pendapat", situation: "Rapat tim tentang peluncuran produk; kamu tidak sepenuhnya setuju dengan rencana.",
    phrases: [["I see your point, but …", "Saya paham maksudnya, tapi …"], ["Could I add something?", "Boleh saya menambahkan?"], ["What if we …?", "Bagaimana kalau kita …?"], ["That sounds reasonable.", "Itu masuk akal."]],
    lines: [
      ["A", "So the plan is to launch the app next Monday. Any thoughts?", "Jadi rencananya meluncurkan aplikasi Senin depan. Ada pendapat?"],
      ["B", "Could I add something? I'm a bit worried about the timing.", "Boleh saya menambahkan? Saya agak khawatir soal waktunya."],
      ["A", "Go ahead. What's the concern?", "Silakan. Apa kekhawatirannya?"],
      ["B", "We still have some bugs in the payment system.", "Kita masih punya beberapa bug di sistem pembayaran."],
      ["A", "I see. But we've already announced the date to our customers.", "Begitu. Tapi kita sudah mengumumkan tanggalnya ke pelanggan."],
      ["B", "I see your point, but launching with bugs could damage our reputation.", "Saya paham maksudnya, tapi meluncur dengan bug bisa merusak reputasi kita."],
      ["A", "Fair enough. What do you suggest?", "Masuk akal. Apa saranmu?"],
      ["B", "What if we launch on Monday without the payment feature, and add it a week later?", "Bagaimana kalau kita meluncur Senin tanpa fitur pembayaran, lalu menambahkannya seminggu kemudian?"],
      ["A", "That sounds reasonable. Let's discuss it with the developers.", "Itu masuk akal. Mari kita bahas dengan tim developer."]
    ]
  },
  {
    id: "salary", lvl: "B2", title: "Negosiasi Gaji", situation: "Kamu ditawari pekerjaan dan ingin menegosiasikan gaji dengan sopan.",
    phrases: [["I'm very excited about the role.", "Saya sangat antusias dengan posisi ini."], ["Based on my experience, I was hoping for …", "Berdasarkan pengalaman saya, saya berharap …"], ["Is there any flexibility?", "Apakah ada fleksibilitas?"], ["Would it be possible to …?", "Apakah memungkinkan untuk …?"]],
    lines: [
      ["A", "We'd like to offer you the position, with a salary of twelve million rupiah per month.", "Kami ingin menawarkan posisi ini, dengan gaji dua belas juta rupiah per bulan."],
      ["B", "Thank you so much. I'm very excited about the role.", "Terima kasih banyak. Saya sangat antusias dengan posisi ini."],
      ["A", "Great. Do you have any questions about the offer?", "Bagus. Ada pertanyaan tentang tawarannya?"],
      ["B", "Yes. Based on my experience and the market rate, I was hoping for around fifteen million.", "Ya. Berdasarkan pengalaman saya dan standar pasar, saya berharap sekitar lima belas juta."],
      ["A", "I understand. Our budget for this role is quite fixed, though.", "Saya mengerti. Tapi anggaran untuk posisi ini cukup tetap."],
      ["B", "Is there any flexibility, perhaps after a probation period?", "Apakah ada fleksibilitas, mungkin setelah masa percobaan?"],
      ["A", "We could review your salary after three months, depending on your performance.", "Kami bisa meninjau gajimu setelah tiga bulan, tergantung kinerjamu."],
      ["B", "That sounds fair. Would it be possible to put that in the contract?", "Itu adil. Apakah memungkinkan hal itu dicantumkan di kontrak?"],
      ["A", "Yes, I'll ask HR to include it.", "Ya, saya akan minta HR mencantumkannya."],
      ["B", "Thank you. In that case, I'm happy to accept.", "Terima kasih. Kalau begitu, saya senang menerimanya."]
    ]
  },
  {
    id: "complaint-restaurant", lvl: "B1", title: "Komplain di Restoran", situation: "Pesananmu salah dan sudah lama menunggu. Komplain dengan sopan.",
    phrases: [["Excuse me, I'm afraid there's a problem.", "Permisi, sepertinya ada masalah."], ["This isn't what I ordered.", "Ini bukan yang saya pesan."], ["We've been waiting for …", "Kami sudah menunggu selama …"], ["I'd appreciate it if …", "Saya akan menghargai jika …"]],
    lines: [
      ["B", "Excuse me, I'm afraid there's a problem with my order.", "Permisi, sepertinya ada masalah dengan pesanan saya."],
      ["A", "Oh, I'm sorry. What's wrong?", "Oh, maaf. Ada apa?"],
      ["B", "I ordered the grilled chicken, but this is fried chicken.", "Saya pesan ayam bakar, tapi ini ayam goreng."],
      ["A", "I'm so sorry about that. I'll change it right away.", "Mohon maaf sekali. Saya akan segera menggantinya."],
      ["B", "Thank you. Also, we've been waiting for almost forty minutes.", "Terima kasih. Selain itu, kami sudah menunggu hampir empat puluh menit."],
      ["A", "I apologize. The kitchen is very busy tonight.", "Saya mohon maaf. Dapur sangat sibuk malam ini."],
      ["B", "I understand, but I'd appreciate it if it could be a bit faster this time.", "Saya mengerti, tapi saya akan menghargai jika kali ini bisa sedikit lebih cepat."],
      ["A", "Of course. And your drinks are on the house tonight.", "Tentu. Dan minuman Anda gratis malam ini."],
      ["B", "That's very kind of you. Thanks.", "Baik sekali. Terima kasih."]
    ]
  },
  {
    id: "presentation", lvl: "B2", title: "Membuka Presentasi", situation: "Kamu membuka presentasi hasil penjualan di depan tim internasional.",
    phrases: [["Good morning, everyone. Thanks for coming.", "Selamat pagi semuanya. Terima kasih sudah hadir."], ["Today I'm going to talk about …", "Hari ini saya akan membahas …"], ["I've divided my presentation into three parts.", "Saya membagi presentasi menjadi tiga bagian."], ["Feel free to ask questions at the end.", "Silakan bertanya di akhir."]],
    lines: [
      ["A", "Okay, everyone, let's begin. Over to you.", "Baik semuanya, mari mulai. Silakan."],
      ["B", "Thank you. Good morning, everyone, and thanks for coming.", "Terima kasih. Selamat pagi semuanya, dan terima kasih sudah hadir."],
      ["B", "Today I'm going to talk about our sales results for the last quarter.", "Hari ini saya akan membahas hasil penjualan kuartal lalu."],
      ["B", "I've divided my presentation into three parts: the results, the challenges, and our plans.", "Saya membagi presentasi menjadi tiga bagian: hasil, tantangan, dan rencana kami."],
      ["A", "How long will it take?", "Berapa lama kira-kira?"],
      ["B", "About fifteen minutes. Feel free to ask questions at the end.", "Sekitar lima belas menit. Silakan bertanya di akhir."],
      ["B", "Let's start with the good news. Sales increased by eighteen percent.", "Mari mulai dengan kabar baik. Penjualan naik delapan belas persen."],
      ["A", "That's impressive. What was the main reason?", "Mengesankan. Apa alasan utamanya?"],
      ["B", "Mainly our new online campaign, which I'll explain in more detail in a moment.", "Terutama kampanye online baru kami, yang akan saya jelaskan lebih rinci sebentar lagi."]
    ]
  },
  {
    id: "networking", lvl: "B1", title: "Networking di Acara", situation: "Kamu berkenalan dengan profesional lain di sebuah konferensi.",
    phrases: [["What brings you here?", "Apa yang membawamu ke sini?"], ["What line of work are you in?", "Kamu bekerja di bidang apa?"], ["That sounds interesting.", "Kedengarannya menarik."], ["Let's keep in touch.", "Mari tetap berhubungan."]],
    lines: [
      ["A", "Hi, I don't think we've met. I'm Laura.", "Hai, sepertinya kita belum kenal. Saya Laura."],
      ["B", "Hi Laura, I'm Fajar. Nice to meet you. What brings you here?", "Hai Laura, saya Fajar. Senang bertemu. Apa yang membawamu ke sini?"],
      ["A", "I'm giving a talk this afternoon about digital marketing.", "Saya akan memberi presentasi sore ini tentang pemasaran digital."],
      ["B", "That sounds interesting. I work in e-commerce, so it's very relevant to me.", "Kedengarannya menarik. Saya bekerja di e-commerce, jadi sangat relevan bagi saya."],
      ["A", "Oh, really? Which company are you with?", "Oh ya? Kamu di perusahaan apa?"],
      ["B", "A small startup in Jakarta. We sell handmade furniture online.", "Startup kecil di Jakarta. Kami menjual furnitur buatan tangan secara online."],
      ["A", "I love that. Do you sell internationally?", "Saya suka itu. Apakah kalian menjual ke luar negeri?"],
      ["B", "Not yet, but we're planning to. Maybe you could give me some advice.", "Belum, tapi kami berencana. Mungkin kamu bisa memberi saya saran."],
      ["A", "Sure! Here's my card.", "Tentu! Ini kartu nama saya."],
      ["B", "Thanks. Let's keep in touch.", "Terima kasih. Mari tetap berhubungan."]
    ]
  }
);

window.AI_SCENARIOS.push(
  { id: "debate", title: "Debat Santai", desc: "Berargumen tentang topik ringan (B1+).", prompt: "a friendly debate. Pick a light, everyday debate topic (e.g. city vs village life, working from home), state your opinion briefly, and ask the learner to agree or disagree with reasons. Push back gently to make them justify their view." },
  { id: "complain", title: "Layanan Pelanggan", desc: "Latihan komplain dengan sopan tapi tegas.", prompt: "a phone call to customer service. You are a customer service agent. The learner has a problem with a product or service they bought; ask what happened and try to resolve it." },
  { id: "doctor", title: "Ke Dokter", desc: "Menjelaskan gejala dan bertanya soal obat.", prompt: "a doctor's appointment. You are the doctor. Ask about symptoms, how long they've had them, and give simple advice." }
);
