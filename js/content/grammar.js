/* Kurikulum grammar A1 → A2.
 * Latihan (ex):
 *   ["mc",   soal, [pilihan], indexBenar, penjelasan]
 *   ["fix",  kalimatSalah, [pilihan], indexBenar, penjelasan]   — pilih perbaikan yang benar
 *   ["order", artiIndonesia, "Kalimat Inggris yang benar."]      — susun kata
 *   ["type", "kalimat dengan ___", [jawabanDiterima], penjelasan] — ketik jawaban
 */
window.GRAMMAR = [
  {
    id: "to-be", lvl: "A1", title: "To Be: am, is, are", sub: "Kalimat paling dasar: saya adalah, dia adalah",
    intro: "Bahasa Indonesia sering tidak memakai kata kerja: <i>Saya guru. Dia lelah.</i> Bahasa Inggris <b>wajib</b> punya kata kerja, jadi kita pakai <b>to be</b> sebagai penghubung. Bentuknya mengikuti subjek: <b>I → am</b>, <b>he / she / it → is</b>, <b>you / we / they → are</b>.",
    formula: [["Subjek + am/is/are + kata benda", "I am a nurse."], ["Subjek + am/is/are + kata sifat", "She is tired."], ["Subjek + am/is/are + tempat", "They are at home."], ["Singkatan (lisan)", "I'm · you're · he's · she's · it's · we're · they're"]],
    examples: [["I am a student.", "Saya seorang pelajar."], ["He is from Surabaya.", "Dia (laki-laki) dari Surabaya."], ["It is cold today.", "Hari ini dingin."], ["We are friends.", "Kami berteman."], ["You're late.", "Kamu terlambat."]],
    mistakes: [["She tired.", "She is tired.", "Jangan hilangkan to be sebelum kata sifat."], ["I is happy.", "I am happy.", "I selalu berpasangan dengan am."], ["They is my parents.", "They are my parents.", "They (jamak) → are."]],
    ex: [
      ["mc", "My brother ___ a driver.", ["am", "is", "are"], 1, "My brother = he → is."],
      ["mc", "You and I ___ a team.", ["am", "is", "are"], 2, "You and I = we → are."],
      ["type", "I ___ twenty-two years old.", ["am", "'m"], "Umur memakai to be: I am 22 years old (bukan I have 22 years)."],
      ["fix", "My office very big.", ["My office is very big.", "My office are very big.", "My office am very big."], 0, "Office = it → is. Kata sifat butuh to be."],
      ["order", "Mereka ada di kantor.", "They are at the office."],
      ["type", "The coffee ___ hot.", ["is", "'s"], "The coffee = it → is."],
      ["mc", "Pilih singkatan yang benar untuk \"we are\":", ["we'are", "we're", "w'are"], 1, "We are → we're."],
      ["order", "Dia (perempuan) seorang manajer.", "She is a manager."]
    ]
  },
  {
    id: "to-be-neg", lvl: "A1", title: "To Be: Negatif & Pertanyaan", sub: "I'm not… / Are you…?",
    intro: "Untuk <b>negatif</b>, tambahkan <b>not</b> setelah am/is/are. Untuk <b>pertanyaan</b>, pindahkan am/is/are ke <b>depan</b> subjek. Jawaban singkatnya memakai to be yang sama: <i>Yes, I am. / No, she isn't.</i>",
    formula: [["Negatif", "Subjek + am/is/are + not → I'm not busy."], ["Singkatan negatif", "is not → isn't · are not → aren't · (am not → I'm not)"], ["Pertanyaan", "Am/Is/Are + subjek + …? → Is he your boss?"], ["Jawaban singkat", "Yes, he is. / No, he isn't."]],
    examples: [["I'm not hungry.", "Saya tidak lapar."], ["She isn't at work today.", "Dia tidak di kantor hari ini."], ["Are you ready?", "Kamu sudah siap?"], ["Is it expensive?", "Apakah itu mahal?"], ["No, they aren't.", "Tidak, mereka tidak."]],
    mistakes: [["You are ready?", "Are you ready?", "Dalam tulisan & bahasa formal, to be pindah ke depan."], ["I amn't sure.", "I'm not sure.", "Tidak ada bentuk amn't."], ["Is she a teacher? Yes, she's.", "Yes, she is.", "Jawaban singkat positif tidak boleh disingkat."]],
    ex: [
      ["mc", "___ your manager in the office?", ["Is", "Are", "Am"], 0, "Your manager = he/she → Is."],
      ["type", "We ___ late. We're early! (negatif, singkat)", ["aren't", "are not", "'re not"], "We are not → we aren't / we're not."],
      ["fix", "He not is a doctor.", ["He is not a doctor.", "He not a doctor.", "He no is a doctor."], 0, "Not diletakkan SETELAH to be."],
      ["order", "Apakah kamu sibuk?", "Are you busy?"],
      ["mc", "\"Are they from Bandung?\" — \"Yes, ___.\"", ["they're", "they are", "they is"], 1, "Jawaban singkat positif: Yes, they are (tidak disingkat)."],
      ["order", "Saya tidak lelah.", "I am not tired."],
      ["type", "___ it far from here?", ["is"], "It → is. Pertanyaan: to be di depan."],
      ["mc", "Mana kalimat yang benar?", ["She isn't ready.", "She aren't ready.", "She not ready."], 0, "She → is → isn't."]
    ]
  },
  {
    id: "articles", lvl: "A1", title: "Articles: a, an, the", sub: "Kapan pakai a, an, atau the",
    intro: "Bahasa Indonesia tidak punya kata sandang, jadi ini sering terlupa. <b>a / an</b> = satu, untuk benda tunggal yang <b>disebut pertama kali</b> atau tidak spesifik. Pakai <b>an</b> jika kata berikutnya diawali <b>bunyi</b> vokal (an hour, an umbrella). <b>the</b> = benda yang <b>sudah jelas/spesifik</b> bagi pendengar.",
    formula: [["a + bunyi konsonan", "a car · a university (bunyi /ju/)"], ["an + bunyi vokal", "an apple · an hour (h tidak dibaca)"], ["the + benda spesifik", "the car in front of my house"], ["Profesi", "She is a doctor. (wajib pakai a/an)"]],
    examples: [["I have a car. The car is red.", "Saya punya mobil. Mobil itu merah."], ["He is an engineer.", "Dia seorang insinyur."], ["Can you close the door?", "Bisa tolong tutup pintunya?"], ["I waited for an hour.", "Saya menunggu satu jam."], ["The sun is hot.", "Matahari panas."]],
    mistakes: [["I am teacher.", "I am a teacher.", "Profesi tunggal butuh a/an."], ["a hour", "an hour", "h di 'hour' tidak dibunyikan → bunyi vokal."], ["an university", "a university", "University dibaca /ju-/ → bunyi konsonan."]],
    ex: [
      ["mc", "She works in ___ office.", ["a", "an", "—"], 1, "Office diawali bunyi vokal /o/."],
      ["mc", "I need ___ umbrella.", ["a", "an", "the"], 1, "Umbrella diawali bunyi vokal /ʌ/."],
      ["mc", "Please turn off ___ lights before you leave.", ["a", "an", "the"], 2, "Lampu yang spesifik (di ruangan ini) → the."],
      ["fix", "My father is driver.", ["My father is a driver.", "My father is the driver.", "My father is an driver."], 0, "Profesi → a/an."],
      ["type", "It's ___ honest answer.", ["an"], "Honest: h tidak dibunyikan → an."],
      ["mc", "He is ___ European man.", ["a", "an"], 0, "European dibaca /jʊə-/ → bunyi konsonan → a."],
      ["order", "Saya makan sebuah apel.", "I eat an apple."],
      ["order", "Dia seorang insinyur.", "She is an engineer."]
    ]
  },
  {
    id: "plural-this", lvl: "A1", title: "Jamak & This / That / These / Those", sub: "Satu atau banyak, dekat atau jauh",
    intro: "Kata benda jamak umumnya + <b>-s</b>. Bahasa Indonesia mengulang kata (buku-buku), bahasa Inggris tidak: cukup <i>books</i>. Ada bentuk tidak beraturan: man → men, child → children, person → people. <b>this</b> (ini, tunggal), <b>these</b> (ini, jamak), <b>that</b> (itu, tunggal), <b>those</b> (itu, jamak).",
    formula: [["Umum", "book → books · car → cars"], ["-s, -sh, -ch, -x → +es", "bus → buses · box → boxes"], ["Konsonan + y → -ies", "city → cities · baby → babies"], ["Tidak beraturan", "man → men · woman → women · child → children · person → people · foot → feet"], ["Dekat / jauh", "this pen · these pens · that car · those cars"]],
    examples: [["These shoes are new.", "Sepatu-sepatu ini baru."], ["That man is my uncle.", "Pria itu paman saya."], ["Those people are tourists.", "Orang-orang itu turis."], ["I have two children.", "Saya punya dua anak."], ["This is my desk.", "Ini meja saya."]],
    mistakes: [["two book", "two books", "Setelah angka > 1, kata benda wajib jamak."], ["This shoes are nice.", "These shoes are nice.", "Shoes jamak → these."], ["many peoples", "many people", "People sudah jamak."]],
    ex: [
      ["mc", "___ bags are mine. (dekat)", ["This", "These", "That"], 1, "Bags jamak + dekat → these."],
      ["type", "I have three ___. (child)", ["children"], "Child → children (tidak beraturan)."],
      ["type", "There are many ___ in Jakarta. (city)", ["cities"], "Konsonan + y → -ies."],
      ["fix", "Those car is expensive.", ["That car is expensive.", "Those car are expensive.", "This cars is expensive."], 0, "Car tunggal → that."],
      ["mc", "Plural dari \"box\":", ["boxs", "boxes", "boxies"], 1, "Akhiran -x → +es."],
      ["order", "Orang-orang itu ramah.", "Those people are friendly."],
      ["type", "Two ___ are waiting outside. (woman)", ["women"], "Woman → women."],
      ["order", "Ini kunci-kunci saya.", "These are my keys."]
    ]
  },
  {
    id: "present-simple", lvl: "A1", title: "Simple Present", sub: "Kebiasaan, rutinitas, dan fakta",
    intro: "Dipakai untuk hal yang <b>rutin</b> (I work every day), <b>fakta</b> (Water boils at 100°C), dan <b>jadwal</b>. Aturan terpenting: subjek <b>he / she / it</b> → kata kerja <b>+s/es</b>. Ini kesalahan paling sering orang Indonesia: <i>She work</i> ✗ → <i>She works</i> ✓.",
    formula: [["I / you / we / they", "+ kata kerja dasar → I work in a bank."], ["he / she / it", "+ kata kerja + s/es → She works in a bank."], ["-o, -s, -sh, -ch, -x → +es", "go → goes · watch → watches"], ["Konsonan + y → -ies", "study → studies · (play → plays)"], ["Tak beraturan", "have → has"]],
    examples: [["I get up at six.", "Saya bangun jam enam."], ["My sister lives in Bali.", "Kakak perempuan saya tinggal di Bali."], ["He goes to the gym on Mondays.", "Dia ke gym setiap Senin."], ["The store opens at nine.", "Toko buka jam sembilan."], ["She has two cats.", "Dia punya dua kucing."]],
    mistakes: [["She work in Jakarta.", "She works in Jakarta.", "He/she/it → +s."], ["He haves a car.", "He has a car.", "Have → has."], ["I am work here.", "I work here.", "Jangan tambah am/is/are sebelum kata kerja."]],
    ex: [
      ["type", "My father ___ coffee every morning. (drink)", ["drinks"], "My father = he → drinks."],
      ["type", "She ___ English at night. (study)", ["studies"], "Konsonan + y → studies."],
      ["mc", "We ___ in the same office.", ["work", "works", "are work"], 0, "We → kata kerja dasar."],
      ["fix", "He watch TV every night.", ["He watches TV every night.", "He watchs TV every night.", "He is watch TV every night."], 0, "-ch → +es: watches."],
      ["type", "The train ___ at 7:15. (leave)", ["leaves"], "Jadwal → simple present; the train = it → leaves."],
      ["order", "Dia (laki-laki) punya dua saudara perempuan.", "He has two sisters."],
      ["fix", "I am live in Bekasi.", ["I live in Bekasi.", "I lives in Bekasi.", "I living in Bekasi."], 0, "Tidak perlu 'am' sebelum kata kerja."],
      ["order", "Ibu saya bekerja di rumah sakit.", "My mother works in a hospital."]
    ]
  },
  {
    id: "do-does", lvl: "A1", title: "Do / Does: Negatif & Pertanyaan", sub: "I don't… / Does she…?",
    intro: "Kalimat simple present (kata kerja biasa) butuh <b>do/does</b> untuk negatif dan pertanyaan. Pakai <b>does</b> untuk he/she/it — dan karena <b>does</b> sudah membawa -s, kata kerjanya kembali ke <b>bentuk dasar</b>: <i>She doesn't work</i> (bukan works).",
    formula: [["Negatif", "I/you/we/they + don't + V dasar → I don't smoke."], ["Negatif (he/she/it)", "doesn't + V dasar → He doesn't smoke."], ["Pertanyaan", "Do/Does + subjek + V dasar? → Do you like it?"], ["Jawaban singkat", "Yes, I do. / No, she doesn't."]],
    examples: [["I don't eat meat.", "Saya tidak makan daging."], ["She doesn't speak Japanese.", "Dia tidak bisa berbahasa Jepang."], ["Do you work on Saturdays?", "Kamu kerja hari Sabtu?"], ["Does he drive to work?", "Apakah dia menyetir ke kantor?"], ["What do you do?", "Apa pekerjaanmu?"]],
    mistakes: [["She don't like it.", "She doesn't like it.", "She → doesn't."], ["Does he works here?", "Does he work here?", "Setelah does → V dasar."], ["You like coffee?", "Do you like coffee?", "Pertanyaan formal butuh do."]],
    ex: [
      ["mc", "___ your brother live with you?", ["Do", "Does", "Is"], 1, "Your brother = he → Does."],
      ["type", "I ___ understand. Can you repeat? (negatif singkat)", ["don't", "do not"], "I → don't."],
      ["fix", "He doesn't likes spicy food.", ["He doesn't like spicy food.", "He don't like spicy food.", "He not likes spicy food."], 0, "Setelah doesn't → V dasar."],
      ["mc", "\"Do they have kids?\" — \"No, they ___.\"", ["don't", "doesn't", "aren't"], 0, "They → don't."],
      ["order", "Apakah kamu berbicara bahasa Inggris?", "Do you speak English?"],
      ["type", "Where ___ she work?", ["does"], "Wh-question + does + she + V dasar."],
      ["fix", "Do she know you?", ["Does she know you?", "Does she knows you?", "Is she know you?"], 0, "She → Does + V dasar."],
      ["order", "Ayah saya tidak minum kopi.", "My father doesn't drink coffee."]
    ]
  },
  {
    id: "possessive", lvl: "A1", title: "Kepemilikan: my, your, 's", sub: "Punya saya, punya dia, punya Andi",
    intro: "Dalam bahasa Indonesia pemilik di belakang (<i>buku saya</i>); bahasa Inggris di <b>depan</b> (<i>my book</i>). Kata kepemilikan: <b>my, your, his, her, its, our, their</b>. Untuk nama/orang, tambahkan <b>'s</b>: <i>Andi's car</i> (mobil Andi).",
    formula: [["I → my", "my phone"], ["you → your · we → our · they → their", "your name · our team · their house"], ["he → his · she → her · it → its", "his job · her bag · its color"], ["Nama + 's", "Rina's laptop · my boss's office"], ["Jamak berakhiran -s + '", "my parents' house"]],
    examples: [["What's your name?", "Siapa namamu?"], ["Her husband is a pilot.", "Suaminya seorang pilot."], ["This is Budi's room.", "Ini kamar Budi."], ["Their kids are cute.", "Anak-anak mereka lucu."], ["The company changed its logo.", "Perusahaan itu mengganti logonya."]],
    mistakes: [["car Andi", "Andi's car", "Pemilik di depan + 's."], ["She loves his mother. (maksud: ibunya sendiri)", "She loves her mother.", "Pemilik perempuan → her."], ["It's color is blue.", "Its color is blue.", "it's = it is; its = miliknya."]],
    ex: [
      ["mc", "Sarah is with ___ brother.", ["his", "her", "their"], 1, "Sarah (perempuan) → her."],
      ["mc", "We love ___ new apartment.", ["our", "their", "us"], 0, "We → our."],
      ["type", "This is ___ phone. (milik Dimas)", ["Dimas's", "Dimas'"], "Nama + 's (Dimas's atau Dimas')."],
      ["fix", "The dog is eating it's food.", ["The dog is eating its food.", "The dog is eating it food.", "The dog is eating his's food."], 0, "Its = miliknya (benda/hewan)."],
      ["order", "Ini kantor bos saya.", "This is my boss's office."],
      ["mc", "John and Lisa sold ___ car.", ["his", "her", "their"], 2, "Dua orang → their."],
      ["order", "Siapa namanya? (perempuan)", "What is her name?"],
      ["type", "The kids are in ___ room. (they)", ["their"], "They → their."]
    ]
  },
  {
    id: "prepositions", lvl: "A1", title: "Preposisi: in, on, at", sub: "Waktu dan tempat",
    intro: "Pikirkan dari besar ke kecil. <b>Waktu</b>: <b>in</b> untuk periode panjang (bulan, tahun, pagi), <b>on</b> untuk hari & tanggal, <b>at</b> untuk jam & titik waktu. <b>Tempat</b>: <b>in</b> = di dalam (kota, ruangan), <b>on</b> = di atas permukaan (meja, lantai, jalan), <b>at</b> = di titik/lokasi (at the station, at home, at work).",
    formula: [["in + waktu", "in July · in 2025 · in the morning"], ["on + hari/tanggal", "on Monday · on 17 August · on the weekend (AmE)"], ["at + jam/titik", "at 7 o'clock · at night · at lunchtime"], ["in + tempat", "in Jakarta · in the car · in the room"], ["on / at + tempat", "on the table · on the 3rd floor · at home · at the bus stop"]],
    examples: [["The meeting is at 10 on Tuesday.", "Rapatnya jam 10 hari Selasa."], ["I was born in 2001.", "Saya lahir tahun 2001."], ["She's at work now.", "Dia sedang di kantor sekarang."], ["Your keys are on the table.", "Kuncimu di atas meja."], ["We live in Depok.", "Kami tinggal di Depok."]],
    mistakes: [["in Monday", "on Monday", "Hari → on."], ["at the morning", "in the morning", "Pagi/siang/sore → in (kecuali at night)."], ["in home", "at home", "Ungkapan tetap: at home, at work, at school."]],
    ex: [
      ["mc", "My flight is ___ Friday.", ["in", "on", "at"], 1, "Hari → on."],
      ["mc", "I usually wake up ___ 5:30.", ["in", "on", "at"], 2, "Jam → at."],
      ["mc", "He was born ___ December.", ["in", "on", "at"], 0, "Bulan → in."],
      ["type", "Is your father ___ home?", ["at"], "At home (ungkapan tetap)."],
      ["fix", "I study English in night.", ["I study English at night.", "I study English on night.", "I study English in the night time."], 0, "At night (pengecualian)."],
      ["mc", "The picture is ___ the wall.", ["in", "on", "at"], 1, "Menempel di permukaan → on."],
      ["order", "Saya tinggal di Medan.", "I live in Medan."],
      ["order", "Kelasnya mulai jam delapan pagi.", "The class starts at eight in the morning."]
    ]
  },
  {
    id: "there-is", lvl: "A1", title: "There is / There are", sub: "Ada …",
    intro: "Untuk mengatakan <b>ada</b> sesuatu di suatu tempat, jangan pakai <i>have</i> (✗ <i>In my house have a garden</i>). Pakai <b>there is</b> (tunggal / tak terhitung) dan <b>there are</b> (jamak).",
    formula: [["Tunggal", "There is a bank near here."], ["Jamak", "There are two banks near here."], ["Negatif", "There isn't any milk. · There aren't any chairs."], ["Pertanyaan", "Is there a toilet? · Are there any questions?"]],
    examples: [["There is a problem with my laptop.", "Ada masalah dengan laptop saya."], ["There are 30 people in the room.", "Ada 30 orang di ruangan itu."], ["Is there a pharmacy nearby?", "Apakah ada apotek di dekat sini?"], ["There isn't enough time.", "Waktunya tidak cukup."], ["Are there any messages for me?", "Ada pesan untuk saya?"]],
    mistakes: [["In Bandung have many cafes.", "There are many cafes in Bandung.", "'Ada' → there is/are, bukan have."], ["There is many cars.", "There are many cars.", "Jamak → are."], ["Have a meeting today?", "Is there a meeting today?", "Pertanyaan: Is/Are there…?"]],
    ex: [
      ["mc", "___ a good restaurant on this street.", ["There is", "There are", "It has"], 0, "Tunggal → there is."],
      ["mc", "___ any eggs in the fridge?", ["Is there", "Are there", "Have"], 1, "Eggs jamak → Are there."],
      ["fix", "In my office have a big window.", ["There is a big window in my office.", "My office there is a big window.", "In my office has a big window."], 0, "Gunakan there is."],
      ["type", "There ___ three bedrooms in the house.", ["are"], "Three bedrooms (jamak) → are."],
      ["type", "There ___ any water left. (negatif singkat)", ["isn't", "is not"], "Water tak terhitung → isn't."],
      ["order", "Apakah ada ATM di dekat sini?", "Is there an ATM near here?"],
      ["order", "Ada banyak orang di sini.", "There are many people here."],
      ["mc", "\"Is there a bus to the airport?\" — \"Yes, ___.\"", ["there is", "it is", "there are"], 0, "Jawaban singkat: Yes, there is."]
    ]
  },
  {
    id: "can", lvl: "A1", title: "Can / Can't", sub: "Kemampuan, izin, dan permintaan",
    intro: "<b>Can</b> = bisa/boleh. Setelah can selalu <b>kata kerja dasar</b>, dan bentuknya sama untuk semua subjek (tidak ada <i>cans</i>). Untuk permintaan sopan pakai <b>Could you…?</b> Dalam ucapan, <i>can</i> biasanya dibaca lemah /kən/, sedangkan <i>can't</i> jelas dan bertekanan.",
    formula: [["Positif", "Subjek + can + V dasar → She can swim."], ["Negatif", "can't / cannot → I can't come."], ["Pertanyaan", "Can + subjek + V dasar? → Can you help me?"], ["Lebih sopan", "Could you open the window, please?"]],
    examples: [["I can speak a little English.", "Saya bisa sedikit bahasa Inggris."], ["He can't drive.", "Dia tidak bisa menyetir."], ["Can I sit here?", "Boleh saya duduk di sini?"], ["Could you say that again, please?", "Bisa tolong ulangi?"], ["Can you hear me?", "Kamu bisa dengar saya?"]],
    mistakes: [["She cans cook.", "She can cook.", "Can tidak berubah."], ["I can to swim.", "I can swim.", "Tanpa 'to' setelah can."], ["Can you to help me?", "Can you help me?", "Tanpa 'to'."]],
    ex: [
      ["fix", "My son can reads.", ["My son can read.", "My son cans read.", "My son can to read."], 0, "Can + V dasar."],
      ["mc", "Pilih permintaan yang paling sopan:", ["Give me the menu.", "Could you give me the menu, please?", "You give me menu?"], 1, "Could you…, please? sangat sopan."],
      ["type", "Sorry, I ___ come tomorrow. I'm busy. (negatif)", ["can't", "cannot", "can not"], "Can't / cannot."],
      ["order", "Bisakah kamu membantu saya?", "Can you help me?"],
      ["order", "Dia tidak bisa berenang.", "She can't swim."],
      ["mc", "___ I use your phone?", ["Can", "Do", "Am"], 0, "Minta izin → Can I…?"],
      ["fix", "Can you to speak slowly?", ["Can you speak slowly?", "Can you speaking slowly?", "Can you speaks slowly?"], 0, "Can + V dasar tanpa to."],
      ["type", "___ you repeat that, please? (sopan)", ["could", "can"], "Could you… (lebih sopan)."]
    ]
  },
  {
    id: "wh-questions", lvl: "A1", title: "Kata Tanya: What, Where, When, Who, Why, How", sub: "Menyusun pertanyaan informasi",
    intro: "Pola pertanyaan informasi: <b>Kata tanya + kata bantu (am/is/are/do/does/can) + subjek + …?</b> Kata tanya selalu di depan — tidak seperti bahasa Indonesia lisan (<i>Kamu tinggal di mana?</i>). <b>How</b> punya banyak variasi: how much (harga/tak terhitung), how many (jumlah), how old, how long, how often.",
    formula: [["Dengan to be", "Where is the toilet?"], ["Dengan do/does", "What do you do? · Where does she live?"], ["Dengan can", "How can I get there?"], ["How + …", "How much is it? · How many people? · How often do you…?"]],
    examples: [["Where do you live?", "Kamu tinggal di mana?"], ["What time is it?", "Jam berapa sekarang?"], ["Why are you sad?", "Kenapa kamu sedih?"], ["Who is that woman?", "Siapa wanita itu?"], ["How much is this shirt?", "Berapa harga kemeja ini?"]],
    mistakes: [["You live where?", "Where do you live?", "Kata tanya di depan + do."], ["Where she works?", "Where does she work?", "Butuh does + V dasar."], ["How much people?", "How many people?", "People bisa dihitung → many."]],
    ex: [
      ["mc", "___ is your birthday? — In May.", ["What", "When", "Who"], 1, "Waktu → When."],
      ["mc", "___ do you go to work? — By train.", ["How", "Why", "Where"], 0, "Cara → How."],
      ["mc", "___ brothers do you have?", ["How much", "How many", "How often"], 1, "Brothers dapat dihitung → How many."],
      ["fix", "Where you work?", ["Where do you work?", "Where are you work?", "Where does you work?"], 0, "Wh + do + you + V dasar."],
      ["order", "Kamu tinggal di mana?", "Where do you live?"],
      ["order", "Mengapa dia terlambat?", "Why is she late?"],
      ["type", "How ___ do you exercise? — Twice a week.", ["often"], "Frekuensi → How often."],
      ["order", "Apa pekerjaanmu?", "What do you do?"]
    ]
  },
  {
    id: "present-continuous", lvl: "A2", title: "Present Continuous", sub: "Sedang terjadi sekarang",
    intro: "Untuk hal yang <b>sedang</b> terjadi saat bicara atau sementara ini: <b>am/is/are + V-ing</b>. Bandingkan: <i>I work in Jakarta</i> (rutin/permanen) vs <i>I'm working from home this week</i> (sementara). Kata kerja keadaan (know, like, want, need, understand) <b>tidak</b> memakai -ing.",
    formula: [["Positif", "Subjek + am/is/are + V-ing → She's cooking."], ["Negatif", "I'm not listening. · They aren't working."], ["Pertanyaan", "Are you coming? · What are you doing?"], ["Ejaan -ing", "make → making · run → running · lie → lying"]],
    examples: [["I'm talking to my boss right now.", "Saya sedang bicara dengan bos saya sekarang."], ["It's raining.", "Sedang hujan."], ["What are you doing?", "Kamu sedang apa?"], ["She isn't working today.", "Dia tidak bekerja hari ini."], ["We're learning English this year.", "Kami sedang belajar bahasa Inggris tahun ini."]],
    mistakes: [["I working now.", "I'm working now.", "Butuh am/is/are."], ["I am knowing him.", "I know him.", "Know = kata kerja keadaan, tanpa -ing."], ["She is cook dinner.", "She is cooking dinner.", "Setelah is → V-ing."]],
    ex: [
      ["type", "Be quiet! The baby ___ (sleep).", ["is sleeping", "'s sleeping"], "Sedang terjadi → is sleeping."],
      ["mc", "Look! It ___.", ["snows", "is snowing", "snow"], 1, "Look! → sedang terjadi."],
      ["mc", "I ___ what you mean.", ["understand", "am understanding"], 0, "Understand = kata kerja keadaan."],
      ["fix", "They are play football now.", ["They are playing football now.", "They playing football now.", "They plays football now."], 0, "Are + V-ing."],
      ["type", "What ___ you doing?", ["are"], "You → are."],
      ["order", "Saya sedang menunggu bus.", "I am waiting for the bus."],
      ["mc", "\"Where's Tom?\" — \"He ___ a shower.\"", ["takes", "is taking", "take"], 1, "Saat ini → is taking."],
      ["order", "Dia tidak sedang mendengarkan.", "She is not listening."]
    ]
  },
  {
    id: "past-be", lvl: "A2", title: "Was / Were", sub: "To be di masa lampau",
    intro: "Bentuk lampau dari am/is → <b>was</b>; are → <b>were</b>. Dipakai untuk keadaan di masa lalu: <i>I was tired yesterday</i>. Bahasa Indonesia cukup menambah 'kemarin', bahasa Inggris <b>mengubah kata kerjanya</b>.",
    formula: [["I / he / she / it", "was → She was at home."], ["you / we / they", "were → They were happy."], ["Negatif", "wasn't · weren't"], ["Pertanyaan", "Was it good? · Where were you?"]],
    examples: [["I was sick last week.", "Saya sakit minggu lalu."], ["The movie was great.", "Filmnya bagus."], ["Where were you last night?", "Kamu di mana tadi malam?"], ["We weren't ready.", "Kami belum siap."], ["Was the hotel expensive?", "Apakah hotelnya mahal?"]],
    mistakes: [["Yesterday I am tired.", "Yesterday I was tired.", "Lampau → was."], ["They was late.", "They were late.", "They → were."], ["I was go to Bali.", "I went to Bali.", "Was bukan untuk kata kerja biasa."]],
    ex: [
      ["mc", "My parents ___ in Japan last year.", ["was", "were", "are"], 1, "Parents (jamak) → were."],
      ["type", "It ___ very hot yesterday.", ["was"], "It → was."],
      ["fix", "I were at the office.", ["I was at the office.", "I am were at the office.", "I be at the office."], 0, "I → was."],
      ["mc", "___ you at the party on Saturday?", ["Was", "Were", "Did"], 1, "You → Were."],
      ["type", "The test ___ difficult. It was easy. (negatif)", ["wasn't", "was not"], "Wasn't."],
      ["order", "Di mana kamu kemarin?", "Where were you yesterday?"],
      ["order", "Makanannya enak sekali.", "The food was very good."],
      ["mc", "\"Was she angry?\" — \"No, she ___.\"", ["wasn't", "weren't", "didn't"], 0, "She → wasn't."]
    ]
  },
  {
    id: "past-simple", lvl: "A2", title: "Simple Past", sub: "Kejadian yang sudah selesai",
    intro: "Untuk kejadian yang <b>selesai di masa lalu</b> (yesterday, last week, in 2020, ago). Kata kerja <b>beraturan</b> + <b>-ed</b> (work → worked). Banyak kata kerja penting <b>tidak beraturan</b> dan harus dihafal: go → went, have → had, see → saw, buy → bought, eat → ate, make → made, get → got, take → took.",
    formula: [["Beraturan", "V + ed → I worked late yesterday."], ["Ejaan", "live → lived · stop → stopped · study → studied"], ["Tidak beraturan", "go → went · come → came · say → said · tell → told · think → thought"], ["Penanda waktu", "yesterday · last night · two days ago · in 2019"]],
    examples: [["I visited my grandmother last Sunday.", "Saya mengunjungi nenek hari Minggu lalu."], ["She bought a new phone.", "Dia membeli HP baru."], ["We had dinner at seven.", "Kami makan malam jam tujuh."], ["He told me the truth.", "Dia memberi tahu saya yang sebenarnya."], ["They moved to Bandung two years ago.", "Mereka pindah ke Bandung dua tahun lalu."]],
    mistakes: [["Yesterday I go to the mall.", "Yesterday I went to the mall.", "Lampau → went."], ["I buyed a shirt.", "I bought a shirt.", "Buy tidak beraturan."], ["She studyed hard.", "She studied hard.", "Konsonan + y → -ied."]],
    ex: [
      ["type", "Last night I ___ a movie. (watch)", ["watched"], "Beraturan → watched."],
      ["type", "We ___ to Lombok last year. (go)", ["went"], "Go → went."],
      ["mc", "She ___ her keys at home this morning.", ["leave", "left", "leaved"], 1, "Leave → left."],
      ["fix", "He eated all the cake.", ["He ate all the cake.", "He eat all the cake.", "He was eat all the cake."], 0, "Eat → ate."],
      ["type", "I ___ my boss about the problem. (tell)", ["told"], "Tell → told."],
      ["order", "Saya bertemu dia tiga hari yang lalu.", "I met him three days ago."],
      ["mc", "Lampau dari \"think\":", ["thinked", "thought", "thank"], 1, "Think → thought."],
      ["order", "Kami membeli rumah tahun lalu.", "We bought a house last year."]
    ]
  },
  {
    id: "past-neg", lvl: "A2", title: "Did: Negatif & Pertanyaan Lampau", sub: "I didn't… / Did you…?",
    intro: "Sama seperti do/does, simple past memakai <b>did</b> untuk negatif & pertanyaan — untuk <b>semua</b> subjek. Karena <b>did</b> sudah menunjukkan lampau, kata kerjanya kembali ke <b>bentuk dasar</b>: <i>I didn't go</i> (bukan went).",
    formula: [["Negatif", "Subjek + didn't + V dasar → I didn't sleep well."], ["Pertanyaan", "Did + subjek + V dasar? → Did you call her?"], ["Wh-question", "What did you eat? · Where did they go?"], ["Jawaban singkat", "Yes, I did. / No, he didn't."]],
    examples: [["I didn't see the message.", "Saya tidak melihat pesannya."], ["Did you finish the report?", "Kamu sudah menyelesaikan laporannya?"], ["What did she say?", "Dia bilang apa?"], ["We didn't have time.", "Kami tidak punya waktu."], ["Where did you buy that?", "Kamu beli itu di mana?"]],
    mistakes: [["I didn't went.", "I didn't go.", "Setelah didn't → V dasar."], ["Did you saw it?", "Did you see it?", "Setelah did → V dasar."], ["She not came.", "She didn't come.", "Negatif lampau butuh didn't."]],
    ex: [
      ["fix", "Did she called you?", ["Did she call you?", "Did she calls you?", "Was she call you?"], 0, "Did + V dasar."],
      ["type", "I ___ understand the question. (negatif)", ["didn't", "did not"], "Didn't + V dasar."],
      ["mc", "Where ___ you go on holiday?", ["did", "do", "were"], 0, "Lampau → did."],
      ["fix", "They didn't paid the bill.", ["They didn't pay the bill.", "They don't paid the bill.", "They not paid the bill."], 0, "Didn't + V dasar."],
      ["order", "Apa yang kamu makan tadi pagi?", "What did you eat this morning?"],
      ["mc", "\"Did you enjoy the trip?\" — \"Yes, I ___.\"", ["did", "was", "enjoyed"], 0, "Jawaban singkat: Yes, I did."],
      ["order", "Dia tidak datang ke rapat.", "He didn't come to the meeting."],
      ["type", "What time ___ the meeting start?", ["did"], "Lampau → did."]
    ]
  },
  {
    id: "future", lvl: "A2", title: "Masa Depan: will & going to", sub: "Rencana, prediksi, keputusan spontan",
    intro: "<b>going to</b> = rencana yang <b>sudah diputuskan</b> sebelumnya (<i>I'm going to study abroad next year</i>). <b>will</b> = keputusan <b>spontan</b> saat bicara, janji, tawaran, dan prediksi umum (<i>I'll help you! · It will be fine.</i>). Untuk janji/jadwal pribadi yang sudah diatur, penutur asli juga sering memakai present continuous: <i>I'm meeting Sarah tomorrow.</i>",
    formula: [["going to", "am/is/are + going to + V dasar"], ["will", "will ('ll) + V dasar → I'll call you."], ["Negatif", "won't (= will not) · I'm not going to…"], ["Pertanyaan", "Will you…? · Are you going to…?"]],
    examples: [["I'm going to visit my parents this weekend.", "Saya akan mengunjungi orang tua akhir pekan ini."], ["The phone is ringing. — I'll get it!", "Teleponnya bunyi. — Biar saya angkat!"], ["I think it will rain.", "Saya rasa akan hujan."], ["I won't tell anyone.", "Saya tidak akan memberi tahu siapa pun."], ["What are you going to do after work?", "Kamu mau ngapain setelah kerja?"]],
    mistakes: [["I will to call you.", "I will call you.", "Will + V dasar, tanpa to."], ["I going to buy a car.", "I'm going to buy a car.", "Butuh am/is/are."], ["She will goes.", "She will go.", "Setelah will → V dasar."]],
    ex: [
      ["mc", "\"I'm cold.\" — \"I ___ close the window.\" (spontan)", ["will", "am going to", "going"], 0, "Keputusan spontan → will."],
      ["mc", "We've booked the tickets. We ___ fly to Bali in June.", ["will", "are going to", "go to"], 1, "Rencana yang sudah diputuskan → going to."],
      ["fix", "He will helps you.", ["He will help you.", "He wills help you.", "He will to help you."], 0, "Will + V dasar."],
      ["type", "Don't worry. I ___ forget. (will, negatif)", ["won't", "will not"], "Won't = will not."],
      ["order", "Saya akan meneleponmu nanti.", "I will call you later."],
      ["order", "Kami akan pindah bulan depan.", "We are going to move next month."],
      ["type", "Look at those clouds! It's going ___ rain.", ["to"], "Going to + V dasar."],
      ["mc", "___ you be at the office tomorrow?", ["Will", "Are", "Do"], 0, "Will + subjek + be."]
    ]
  },
  {
    id: "countable", lvl: "A2", title: "Countable & Uncountable", sub: "much, many, some, any, a lot of",
    intro: "Kata benda <b>dapat dihitung</b> (an apple, two apples) vs <b>tak terhitung</b> (water, money, information, advice, rice — tidak bisa + s). <b>many</b> untuk yang dihitung, <b>much</b> untuk tak terhitung (biasanya di negatif/pertanyaan). <b>a lot of</b> untuk keduanya. <b>some</b> di kalimat positif & tawaran, <b>any</b> di negatif & pertanyaan.",
    formula: [["many + jamak", "How many people? · not many chairs"], ["much + tak terhitung", "How much money? · not much time"], ["a lot of + keduanya", "a lot of friends · a lot of work"], ["some / any", "I have some water. · Do you have any questions? · I don't have any cash."]],
    examples: [["How much sugar do you want?", "Mau gula berapa banyak?"], ["There aren't many tourists today.", "Tidak banyak turis hari ini."], ["Can I give you some advice?", "Boleh saya beri saran?"], ["I don't have any money.", "Saya tidak punya uang sama sekali."], ["She has a lot of experience.", "Dia punya banyak pengalaman."]],
    mistakes: [["many informations", "a lot of information", "Information tak terhitung."], ["How much people?", "How many people?", "People dihitung."], ["I don't have some money.", "I don't have any money.", "Negatif → any."]],
    ex: [
      ["mc", "How ___ water should I drink?", ["much", "many"], 0, "Water tak terhitung."],
      ["mc", "There are ___ cars on the road today.", ["much", "a lot of", "any"], 1, "Positif + jamak → a lot of."],
      ["fix", "Can you give me some advices?", ["Can you give me some advice?", "Can you give me an advice?", "Can you give me many advices?"], 0, "Advice tak terhitung."],
      ["type", "Do you have ___ questions?", ["any"], "Pertanyaan → any."],
      ["mc", "I don't have ___ time today.", ["many", "much", "a"], 1, "Time (waktu) tak terhitung + negatif → much."],
      ["order", "Saya tidak punya uang tunai.", "I don't have any cash."],
      ["type", "Would you like ___ tea?", ["some"], "Tawaran → some."],
      ["order", "Berapa banyak orang yang datang?", "How many people came?"]
    ]
  },
  {
    id: "comparatives", lvl: "A2", title: "Perbandingan: -er / more, -est / most", sub: "Lebih … dari, paling …",
    intro: "Kata sifat pendek (1 suku kata): <b>+er than</b> / <b>the +est</b>. Kata sifat panjang (2+ suku kata, kecuali berakhiran -y): <b>more … than</b> / <b>the most …</b>. Berakhiran -y → -ier/-iest. Tidak beraturan: good → better → best, bad → worse → worst, far → farther/further.",
    formula: [["Pendek", "cheap → cheaper → the cheapest"], ["Konsonan ganda", "big → bigger → the biggest"], ["-y", "easy → easier → the easiest"], ["Panjang", "expensive → more expensive → the most expensive"], ["Tak beraturan", "good → better → best · bad → worse → worst"]],
    examples: [["Jakarta is bigger than Bandung.", "Jakarta lebih besar dari Bandung."], ["This phone is more expensive than that one.", "HP ini lebih mahal dari yang itu."], ["She is the best student in the class.", "Dia murid terbaik di kelas."], ["Today is hotter than yesterday.", "Hari ini lebih panas dari kemarin."], ["It's the most beautiful beach I've seen.", "Itu pantai terindah yang pernah saya lihat."]],
    mistakes: [["more cheaper", "cheaper", "Jangan gabung more dan -er."], ["gooder", "better", "Good tidak beraturan."], ["bigger from", "bigger than", "Perbandingan memakai than."]],
    ex: [
      ["type", "A car is ___ than a bike. (fast)", ["faster"], "Pendek → +er."],
      ["type", "This is the ___ day of my life. (good)", ["best"], "Good → best."],
      ["mc", "English is ___ than I thought.", ["more easy", "easier", "easyer"], 1, "Easy → easier."],
      ["fix", "My job is more harder than yours.", ["My job is harder than yours.", "My job is more hard than yours.", "My job is hardest than yours."], 0, "Pilih -er ATAU more, bukan keduanya."],
      ["mc", "It's the ___ hotel in the city.", ["most expensive", "expensivest", "more expensive"], 0, "Panjang → the most."],
      ["order", "Dia lebih tinggi dari saya.", "She is taller than me."],
      ["type", "The weather today is ___ than yesterday. (bad)", ["worse"], "Bad → worse."],
      ["order", "Ini restoran termurah di sini.", "This is the cheapest restaurant here."]
    ]
  },
  {
    id: "present-perfect", lvl: "A2", title: "Present Perfect", sub: "Pengalaman & hal yang masih berkaitan dengan sekarang",
    intro: "<b>have/has + V3</b> (past participle). Dipakai untuk <b>pengalaman</b> tanpa waktu spesifik (<i>I've been to Singapore</i>), hal yang <b>baru/sudah/belum</b> terjadi (already, just, yet), dan keadaan yang <b>berlangsung sampai sekarang</b> (for / since). Jika waktunya disebut (yesterday, in 2020) → pakai simple past.",
    formula: [["Positif", "I/you/we/they have ('ve) + V3 · he/she/it has ('s) + V3"], ["Negatif", "haven't / hasn't + V3"], ["Pertanyaan", "Have you ever…? · Has she finished yet?"], ["for / since", "for 3 years (durasi) · since 2020 (titik mulai)"], ["V3 penting", "be → been · do → done · see → seen · eat → eaten · go → gone/been · write → written"]],
    examples: [["Have you ever been to Japan?", "Pernahkah kamu ke Jepang?"], ["I've never eaten durian.", "Saya belum pernah makan durian."], ["She has just left.", "Dia baru saja pergi."], ["We've lived here for five years.", "Kami sudah tinggal di sini selama lima tahun."], ["I haven't finished yet.", "Saya belum selesai."]],
    mistakes: [["I have seen him yesterday.", "I saw him yesterday.", "Waktu spesifik → simple past."], ["I live here since 2019.", "I have lived here since 2019.", "Sampai sekarang + since → present perfect."], ["She has went home.", "She has gone home.", "Has + V3 (gone)."]],
    ex: [
      ["type", "I have never ___ sushi. (eat)", ["eaten"], "Eat → eaten (V3)."],
      ["mc", "___ you ever been to Bali?", ["Did", "Have", "Has"], 1, "Pengalaman → Have you ever…"],
      ["mc", "I ___ my keys yesterday.", ["have lost", "lost"], 1, "Yesterday (waktu spesifik) → simple past."],
      ["mc", "She has worked here ___ 2018.", ["for", "since", "from"], 1, "Titik mulai → since."],
      ["fix", "He has went to the bank.", ["He has gone to the bank.", "He has go to the bank.", "He have gone to the bank."], 0, "Has + gone."],
      ["order", "Saya sudah menyelesaikan laporannya.", "I have finished the report."],
      ["type", "We have known each other ___ ten years.", ["for"], "Durasi → for."],
      ["order", "Apakah kamu sudah makan?", "Have you eaten yet?"]
    ]
  },
  {
    id: "modals", lvl: "A2", title: "Should, Must, Have to", sub: "Saran, kewajiban, dan larangan",
    intro: "<b>should</b> = sebaiknya (saran). <b>must</b> = harus (kewajiban kuat, sering dari diri sendiri atau aturan tertulis). <b>have to</b> = harus karena aturan/keadaan (paling umum dalam percakapan). Hati-hati: <b>mustn't</b> = <b>dilarang</b>, sedangkan <b>don't have to</b> = <b>tidak perlu</b>.",
    formula: [["should + V dasar", "You should see a doctor."], ["must + V dasar", "You must wear a helmet."], ["have/has to + V dasar", "I have to work on Saturday. · She has to leave early."], ["mustn't vs don't have to", "You mustn't smoke here. (dilarang) · You don't have to come. (tidak wajib)"]],
    examples: [["You should drink more water.", "Kamu sebaiknya minum lebih banyak air."], ["I have to finish this today.", "Saya harus menyelesaikan ini hari ini."], ["Passengers must show their tickets.", "Penumpang wajib menunjukkan tiket."], ["You don't have to pay. It's free.", "Kamu tidak perlu bayar. Gratis."], ["Should I bring anything?", "Perlukah saya membawa sesuatu?"]],
    mistakes: [["You should to rest.", "You should rest.", "Tanpa to setelah should/must."], ["She have to go.", "She has to go.", "She → has to."], ["You mustn't come. (maksud: tidak wajib)", "You don't have to come.", "Mustn't = dilarang."]],
    ex: [
      ["mc", "You look tired. You ___ go to bed early.", ["should", "mustn't", "don't have to"], 0, "Saran → should."],
      ["mc", "It's Sunday. I ___ get up early.", ["mustn't", "don't have to", "must"], 1, "Tidak perlu → don't have to."],
      ["mc", "You ___ use your phone during the exam. It's not allowed.", ["mustn't", "don't have to", "should"], 0, "Dilarang → mustn't."],
      ["fix", "He have to work late.", ["He has to work late.", "He has to works late.", "He must to work late."], 0, "He → has to + V dasar."],
      ["type", "You ___ try this restaurant. It's great! (saran)", ["should", "must"], "Saran → should (must = sangat dianjurkan)."],
      ["order", "Saya harus pergi sekarang.", "I have to go now."],
      ["fix", "You should to call her.", ["You should call her.", "You should calling her.", "You should calls her."], 0, "Should + V dasar."],
      ["order", "Kamu tidak perlu khawatir.", "You don't have to worry."]
    ]
  }
];
