/* Dialog situasi nyata. Pengguna memerankan B.
 * lines: [pembicara, kalimat Inggris, arti Indonesia]
 */
window.DIALOGS = [
  {
    id: "intro", lvl: "A1", title: "Memperkenalkan Diri", situation: "Kamu bertemu orang baru di sebuah acara.",
    phrases: [["Nice to meet you.", "Senang bertemu denganmu."], ["I'm from …", "Saya dari …"], ["I work as a …", "Saya bekerja sebagai …"], ["What about you?", "Kalau kamu?"]],
    lines: [
      ["A", "Hi! I'm Emma. What's your name?", "Hai! Saya Emma. Siapa namamu?"],
      ["B", "Hi Emma, I'm Rizky. Nice to meet you.", "Hai Emma, saya Rizky. Senang bertemu denganmu."],
      ["A", "Nice to meet you too. Where are you from?", "Senang bertemu juga. Kamu dari mana?"],
      ["B", "I'm from Indonesia. I live in Jakarta.", "Saya dari Indonesia. Saya tinggal di Jakarta."],
      ["A", "Oh, cool! What do you do?", "Oh, keren! Apa pekerjaanmu?"],
      ["B", "I work as a designer. What about you?", "Saya bekerja sebagai desainer. Kalau kamu?"],
      ["A", "I'm a teacher. How long have you been here?", "Saya guru. Sudah berapa lama kamu di sini?"],
      ["B", "Just two days. It's my first time here.", "Baru dua hari. Ini pertama kalinya saya di sini."]
    ]
  },
  {
    id: "cafe", lvl: "A1", title: "Memesan di Kafe", situation: "Kamu memesan minuman dan makanan di kafe.",
    phrases: [["Can I get …, please?", "Boleh saya pesan …?"], ["For here or to go?", "Makan di sini atau dibawa?"], ["How much is it?", "Berapa harganya?"], ["Can I pay by card?", "Bisa bayar pakai kartu?"]],
    lines: [
      ["A", "Hi there! What can I get for you?", "Halo! Mau pesan apa?"],
      ["B", "Can I get a large iced latte, please?", "Boleh saya pesan latte dingin ukuran besar?"],
      ["A", "Sure. Anything else?", "Tentu. Ada lagi?"],
      ["B", "Yes, a chocolate croissant, please.", "Ya, satu croissant cokelat."],
      ["A", "For here or to go?", "Makan di sini atau dibawa pulang?"],
      ["B", "To go, please. How much is it?", "Dibawa pulang. Berapa totalnya?"],
      ["A", "That's eight fifty.", "Totalnya delapan lima puluh."],
      ["B", "Can I pay by card?", "Bisa bayar pakai kartu?"],
      ["A", "Of course. Tap here, please.", "Tentu. Silakan tempel di sini."]
    ]
  },
  {
    id: "directions", lvl: "A1", title: "Bertanya Arah", situation: "Kamu tersesat dan bertanya kepada orang di jalan.",
    phrases: [["Excuse me, how do I get to …?", "Permisi, bagaimana cara ke …?"], ["Is it far from here?", "Apakah jauh dari sini?"], ["Go straight / Turn left / Turn right", "Lurus / Belok kiri / Belok kanan"], ["Could you say that again?", "Bisa diulangi?"]],
    lines: [
      ["B", "Excuse me, how do I get to the train station?", "Permisi, bagaimana cara ke stasiun kereta?"],
      ["A", "Go straight and turn left at the traffic lights.", "Jalan lurus lalu belok kiri di lampu merah."],
      ["B", "Sorry, could you say that again, please?", "Maaf, bisa tolong diulangi?"],
      ["A", "Sure. Straight on, then left at the lights.", "Tentu. Lurus, lalu kiri di lampu merah."],
      ["B", "Is it far from here?", "Apakah jauh dari sini?"],
      ["A", "Not really. About ten minutes on foot.", "Tidak terlalu. Sekitar sepuluh menit jalan kaki."],
      ["B", "Great, thank you so much!", "Bagus, terima kasih banyak!"],
      ["A", "You're welcome. Have a nice day!", "Sama-sama. Semoga harimu menyenangkan!"]
    ]
  },
  {
    id: "smalltalk", lvl: "A2", title: "Basa-basi dengan Rekan Kerja", situation: "Senin pagi di pantry kantor.",
    phrases: [["How was your weekend?", "Bagaimana akhir pekanmu?"], ["Not bad, thanks.", "Lumayan, terima kasih."], ["Did you do anything fun?", "Ada kegiatan seru?"], ["Same here.", "Sama."]],
    lines: [
      ["A", "Morning! How was your weekend?", "Pagi! Bagaimana akhir pekanmu?"],
      ["B", "Pretty good, thanks. How about yours?", "Lumayan, terima kasih. Kalau kamu?"],
      ["A", "Not bad. Did you do anything fun?", "Lumayan. Ada kegiatan seru?"],
      ["B", "I went to the beach with my family.", "Saya pergi ke pantai bersama keluarga."],
      ["A", "Nice! The weather was perfect for it.", "Asyik! Cuacanya pas sekali."],
      ["B", "Yes, it was. I'm a bit tired today, though.", "Iya. Tapi hari ini saya agak capek."],
      ["A", "Same here. I need another coffee.", "Saya juga. Saya butuh kopi lagi."],
      ["B", "Me too. Let's grab one before the meeting.", "Saya juga. Yuk ambil satu sebelum rapat."]
    ]
  },
  {
    id: "interview", lvl: "A2", title: "Wawancara Kerja", situation: "Pertanyaan dasar dalam wawancara kerja berbahasa Inggris.",
    phrases: [["Tell me about yourself.", "Ceritakan tentang dirimu."], ["I have … years of experience in …", "Saya punya … tahun pengalaman di …"], ["My strength is …", "Kelebihan saya adalah …"], ["I'm looking forward to …", "Saya menantikan …"]],
    lines: [
      ["A", "Good morning. Please, have a seat.", "Selamat pagi. Silakan duduk."],
      ["B", "Good morning. Thank you for having me.", "Selamat pagi. Terima kasih atas kesempatannya."],
      ["A", "So, tell me a little about yourself.", "Jadi, ceritakan sedikit tentang dirimu."],
      ["B", "I'm a marketing graduate. I have two years of experience in social media.", "Saya lulusan pemasaran. Saya punya dua tahun pengalaman di media sosial."],
      ["A", "Why do you want to work here?", "Kenapa kamu ingin bekerja di sini?"],
      ["B", "I like your products, and I want to grow my career.", "Saya suka produk Anda, dan saya ingin mengembangkan karier."],
      ["A", "What is your biggest strength?", "Apa kelebihan terbesarmu?"],
      ["B", "I'm hardworking and I learn quickly.", "Saya pekerja keras dan cepat belajar."],
      ["A", "Great. Do you have any questions for us?", "Bagus. Ada pertanyaan untuk kami?"],
      ["B", "Yes. What does a typical day look like in this role?", "Ya. Seperti apa hari kerja biasa di posisi ini?"]
    ]
  },
  {
    id: "phone", lvl: "A2", title: "Telepon: Membuat Janji", situation: "Kamu menelepon klinik untuk membuat janji.",
    phrases: [["I'd like to make an appointment.", "Saya ingin membuat janji."], ["Is … available?", "Apakah … tersedia?"], ["Could you spell that?", "Bisa dieja?"], ["See you then.", "Sampai jumpa nanti."]],
    lines: [
      ["A", "Good afternoon, City Clinic. How can I help you?", "Selamat siang, Klinik Kota. Ada yang bisa dibantu?"],
      ["B", "Hi, I'd like to make an appointment with a dentist.", "Halo, saya ingin membuat janji dengan dokter gigi."],
      ["A", "Sure. When would you like to come in?", "Baik. Kapan Anda ingin datang?"],
      ["B", "Is Thursday afternoon available?", "Apakah Kamis siang tersedia?"],
      ["A", "We have three o'clock on Thursday. Is that okay?", "Kami ada jam tiga hari Kamis. Bagaimana?"],
      ["B", "Yes, that's perfect.", "Ya, itu pas sekali."],
      ["A", "Can I have your name, please?", "Boleh tahu nama Anda?"],
      ["B", "It's Dewi Lestari. D-E-W-I.", "Dewi Lestari. D-E-W-I."],
      ["A", "Thank you, Dewi. See you on Thursday at three.", "Terima kasih, Dewi. Sampai jumpa Kamis jam tiga."],
      ["B", "Thank you. See you then.", "Terima kasih. Sampai jumpa."]
    ]
  },
  {
    id: "hotel", lvl: "A2", title: "Check-in Hotel", situation: "Kamu tiba di hotel dan melakukan check-in.",
    phrases: [["I have a reservation under …", "Saya punya reservasi atas nama …"], ["What time is breakfast?", "Sarapan jam berapa?"], ["What's the Wi-Fi password?", "Apa kata sandi Wi-Fi?"], ["Could I have a late check-out?", "Bisakah saya check-out lebih lambat?"]],
    lines: [
      ["A", "Good evening. Welcome to the Harbor Hotel.", "Selamat malam. Selamat datang di Harbor Hotel."],
      ["B", "Hi. I have a reservation under the name Putra.", "Halo. Saya punya reservasi atas nama Putra."],
      ["A", "Let me check. Yes, a double room for three nights.", "Saya cek dulu. Ya, kamar double untuk tiga malam."],
      ["B", "That's right. What time is breakfast?", "Betul. Sarapan jam berapa?"],
      ["A", "From six thirty to ten, on the first floor.", "Dari jam setengah tujuh sampai jam sepuluh, di lantai satu."],
      ["B", "Great. And what's the Wi-Fi password?", "Bagus. Lalu apa kata sandi Wi-Fi-nya?"],
      ["A", "It's on your key card. Here you are.", "Ada di kartu kunci Anda. Silakan."],
      ["B", "Thanks. Could I have a late check-out on Sunday?", "Terima kasih. Bisakah saya check-out lebih lambat hari Minggu?"],
      ["A", "Yes, until one p.m. is no problem.", "Bisa, sampai jam satu siang tidak masalah."]
    ]
  },
  {
    id: "doctor", lvl: "A2", title: "Ke Dokter", situation: "Kamu menjelaskan gejala sakit kepada dokter.",
    phrases: [["I don't feel well.", "Saya merasa tidak enak badan."], ["I have a headache / a fever / a sore throat.", "Saya sakit kepala / demam / sakit tenggorokan."], ["It started …", "Mulainya …"], ["How often should I take it?", "Seberapa sering saya harus meminumnya?"]],
    lines: [
      ["A", "Hello. What seems to be the problem?", "Halo. Apa keluhannya?"],
      ["B", "I don't feel well. I have a fever and a sore throat.", "Saya tidak enak badan. Saya demam dan sakit tenggorokan."],
      ["A", "When did it start?", "Kapan mulainya?"],
      ["B", "It started two days ago.", "Mulai dua hari yang lalu."],
      ["A", "Do you have a cough?", "Apakah Anda batuk?"],
      ["B", "Yes, a little, especially at night.", "Ya, sedikit, terutama di malam hari."],
      ["A", "Okay. I'll give you some medicine. Get plenty of rest.", "Baik. Saya beri obat. Banyak-banyak istirahat."],
      ["B", "How often should I take it?", "Seberapa sering saya harus meminumnya?"],
      ["A", "Three times a day, after meals.", "Tiga kali sehari, setelah makan."],
      ["B", "Thank you, doctor.", "Terima kasih, dokter."]
    ]
  }
];

/* Skenario untuk Tutor AI */
window.AI_SCENARIOS = [
  { id: "free", title: "Ngobrol Bebas", desc: "Topik apa saja: hobi, kerjaan, keseharian.", prompt: "a friendly casual chat about everyday life. Start by greeting the learner and asking how their day is going." },
  { id: "intro", title: "Perkenalan", desc: "Latihan memperkenalkan diri.", prompt: "meeting someone new at a community event. Introduce yourself briefly and ask the learner's name, where they are from and what they do." },
  { id: "interview", title: "Wawancara Kerja", desc: "Simulasi wawancara kerja tingkat dasar.", prompt: "a simple job interview for an entry-level office job. You are the interviewer. Ask one common interview question at a time." },
  { id: "cafe", title: "Pelayan Kafe", desc: "Memesan makanan & minuman.", prompt: "a cafe. You are the barista taking the learner's order. Offer options, ask size, for here or to go, and give a total." },
  { id: "travel", title: "Turis di Luar Negeri", desc: "Hotel, arah jalan, transportasi.", prompt: "the learner is a tourist in London. You are a helpful local. Help with directions, transport and recommendations." },
  { id: "work", title: "Rapat Kantor", desc: "Update pekerjaan & rencana.", prompt: "a short weekly team meeting at work. You are the team lead asking the learner for a progress update and plans." }
];
