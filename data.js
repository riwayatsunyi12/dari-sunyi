// Kurikulum: dari nol. Tiap unit berisi kosakata (en, id, contoh, cara baca) + catatan tata bahasa singkat.
window.UNITS = [
  {
    id: "alphabet",
    title: "Alfabet",
    emoji: "🔤",
    listenOnly: true,
    desc: "Cara membaca huruf A–Z dalam bahasa Inggris",
    note: "Huruf Inggris sama dengan huruf Indonesia, tapi cara bacanya berbeda. Contoh: A dibaca \"ei\", E dibaca \"i\", I dibaca \"ai\". Tekan 🔊 untuk mendengar.",
    words: [
      { en: "A", id: "huruf A", say: "ei", ex: "A is for apple." },
      { en: "B", id: "huruf B", say: "bi", ex: "B is for book." },
      { en: "C", id: "huruf C", say: "si", ex: "C is for cat." },
      { en: "E", id: "huruf E", say: "i", ex: "E is for egg." },
      { en: "G", id: "huruf G", say: "ji", ex: "G is for girl." },
      { en: "H", id: "huruf H", say: "eic", ex: "H is for house." },
      { en: "I", id: "huruf I", say: "ai", ex: "I is for ice." },
      { en: "J", id: "huruf J", say: "jei", ex: "J is for juice." },
      { en: "R", id: "huruf R", say: "ar", ex: "R is for rice." },
      { en: "W", id: "huruf W", say: "dabel-yu", ex: "W is for water." },
      { en: "Y", id: "huruf Y", say: "wai", ex: "Y is for yellow." },
      { en: "Z", id: "huruf Z", say: "zi / zed", ex: "Z is for zoo." }
    ]
  },
  {
    id: "greetings",
    title: "Salam & Perkenalan",
    emoji: "👋",
    desc: "Menyapa dan memperkenalkan diri",
    note: "Untuk memperkenalkan diri: \"My name is ...\" (Nama saya ...). Untuk bertanya kabar: \"How are you?\" — jawab \"I'm fine, thank you.\"",
    words: [
      { en: "Hello", id: "Halo", say: "he-lou", ex: "Hello, my name is Budi." },
      { en: "Good morning", id: "Selamat pagi", say: "gud mor-ning", ex: "Good morning, teacher!" },
      { en: "Good night", id: "Selamat malam (tidur)", say: "gud nait", ex: "Good night, Mom." },
      { en: "Thank you", id: "Terima kasih", say: "thenk yu", ex: "Thank you very much." },
      { en: "Please", id: "Tolong / Silakan", say: "pliz", ex: "Please sit down." },
      { en: "Sorry", id: "Maaf", say: "so-ri", ex: "Sorry, I am late." },
      { en: "Goodbye", id: "Selamat tinggal", say: "gud-bai", ex: "Goodbye, see you tomorrow." },
      { en: "My name is", id: "Nama saya", say: "mai neim iz", ex: "My name is Sari." },
      { en: "How are you?", id: "Apa kabar?", say: "hau ar yu", ex: "Hi Andi, how are you?" },
      { en: "Nice to meet you", id: "Senang bertemu denganmu", say: "nais tu mit yu", ex: "Nice to meet you, Rina." }
    ]
  },
  {
    id: "numbers",
    title: "Angka",
    emoji: "🔢",
    desc: "Berhitung 1–20 dan puluhan",
    note: "Angka 13–19 berakhiran \"-teen\" (thirteen, fourteen). Puluhan berakhiran \"-ty\" (twenty, thirty). Hati-hati: fifteen (15) ≠ fifty (50).",
    words: [
      { en: "one", id: "satu (1)", say: "wan", ex: "I have one cat." },
      { en: "two", id: "dua (2)", say: "tu", ex: "Two apples, please." },
      { en: "three", id: "tiga (3)", say: "thri", ex: "Three books." },
      { en: "four", id: "empat (4)", say: "for", ex: "Four chairs." },
      { en: "five", id: "lima (5)", say: "faiv", ex: "Five fingers." },
      { en: "ten", id: "sepuluh (10)", say: "ten", ex: "Ten minutes." },
      { en: "twelve", id: "dua belas (12)", say: "twelv", ex: "Twelve months." },
      { en: "fifteen", id: "lima belas (15)", say: "fif-tin", ex: "She is fifteen." },
      { en: "twenty", id: "dua puluh (20)", say: "twen-ti", ex: "Twenty students." },
      { en: "fifty", id: "lima puluh (50)", say: "fif-ti", ex: "Fifty thousand rupiah." },
      { en: "one hundred", id: "seratus (100)", say: "wan han-dred", ex: "One hundred people." }
    ]
  },
  {
    id: "colors",
    title: "Warna",
    emoji: "🎨",
    desc: "Nama-nama warna",
    note: "Dalam bahasa Inggris, warna diletakkan SEBELUM benda: \"a red car\" (mobil merah), bukan \"a car red\".",
    words: [
      { en: "red", id: "merah", say: "red", ex: "A red apple." },
      { en: "blue", id: "biru", say: "blu", ex: "The sky is blue." },
      { en: "green", id: "hijau", say: "grin", ex: "Green leaves." },
      { en: "yellow", id: "kuning", say: "ye-lou", ex: "A yellow banana." },
      { en: "black", id: "hitam", say: "blek", ex: "A black cat." },
      { en: "white", id: "putih", say: "wait", ex: "White rice." },
      { en: "orange", id: "oranye", say: "o-rinj", ex: "An orange shirt." },
      { en: "brown", id: "cokelat", say: "braun", ex: "Brown shoes." },
      { en: "pink", id: "merah muda", say: "pink", ex: "A pink bag." }
    ]
  },
  {
    id: "family",
    title: "Keluarga",
    emoji: "👨‍👩‍👧",
    desc: "Anggota keluarga",
    note: "\"This is my ...\" = \"Ini ... saya\". Contoh: \"This is my mother.\" (Ini ibu saya.) Perhatikan urutan: my + benda.",
    words: [
      { en: "father", id: "ayah", say: "fa-der", ex: "This is my father." },
      { en: "mother", id: "ibu", say: "ma-der", ex: "My mother is kind." },
      { en: "brother", id: "saudara laki-laki", say: "bra-der", ex: "I have one brother." },
      { en: "sister", id: "saudara perempuan", say: "sis-ter", ex: "My sister is a student." },
      { en: "grandfather", id: "kakek", say: "gren-fa-der", ex: "My grandfather is old." },
      { en: "grandmother", id: "nenek", say: "gren-ma-der", ex: "I love my grandmother." },
      { en: "son", id: "anak laki-laki", say: "san", ex: "Their son is five." },
      { en: "daughter", id: "anak perempuan", say: "do-ter", ex: "She has a daughter." },
      { en: "family", id: "keluarga", say: "fe-mi-li", ex: "I love my family." }
    ]
  },
  {
    id: "tobe",
    title: "To Be: am / is / are",
    emoji: "🧩",
    desc: "Kalimat pertama: I am, you are, he is",
    note: "I → am. You / We / They → are. He / She / It → is. Contoh: \"I am happy.\" (Saya senang.) \"She is a teacher.\" (Dia seorang guru.)",
    words: [
      { en: "I am", id: "saya (adalah)", say: "ai em", ex: "I am a student." },
      { en: "You are", id: "kamu (adalah)", say: "yu ar", ex: "You are my friend." },
      { en: "He is", id: "dia laki-laki (adalah)", say: "hi iz", ex: "He is tall." },
      { en: "She is", id: "dia perempuan (adalah)", say: "syi iz", ex: "She is smart." },
      { en: "It is", id: "itu (adalah)", say: "it iz", ex: "It is hot today." },
      { en: "We are", id: "kami / kita (adalah)", say: "wi ar", ex: "We are happy." },
      { en: "They are", id: "mereka (adalah)", say: "dei ar", ex: "They are at home." }
    ],
    fill: [
      { q: "I ___ hungry.", a: "am", opts: ["am", "is", "are"], id: "Saya lapar." },
      { q: "She ___ a doctor.", a: "is", opts: ["am", "is", "are"], id: "Dia seorang dokter." },
      { q: "They ___ my friends.", a: "are", opts: ["am", "is", "are"], id: "Mereka teman-teman saya." },
      { q: "It ___ a cat.", a: "is", opts: ["am", "is", "are"], id: "Itu seekor kucing." },
      { q: "We ___ students.", a: "are", opts: ["am", "is", "are"], id: "Kami pelajar." },
      { q: "You ___ late.", a: "are", opts: ["am", "is", "are"], id: "Kamu terlambat." }
    ]
  },
  {
    id: "verbs",
    title: "Kata Kerja Dasar",
    emoji: "🏃",
    desc: "Kegiatan sehari-hari (Simple Present)",
    note: "Untuk kebiasaan, pakai bentuk dasar: \"I eat rice.\" Untuk He/She/It, tambahkan -s: \"She eats rice.\" \"He drinks water.\"",
    words: [
      { en: "eat", id: "makan", say: "it", ex: "I eat rice every day." },
      { en: "drink", id: "minum", say: "drink", ex: "She drinks milk." },
      { en: "sleep", id: "tidur", say: "slip", ex: "I sleep at ten." },
      { en: "go", id: "pergi", say: "gou", ex: "We go to school." },
      { en: "read", id: "membaca", say: "rid", ex: "He reads a book." },
      { en: "write", id: "menulis", say: "rait", ex: "I write a letter." },
      { en: "speak", id: "berbicara", say: "spik", ex: "They speak English." },
      { en: "listen", id: "mendengarkan", say: "li-sen", ex: "Listen to the teacher." },
      { en: "study", id: "belajar", say: "sta-di", ex: "I study English." },
      { en: "work", id: "bekerja", say: "werk", ex: "My father works in Jakarta." }
    ],
    fill: [
      { q: "She ___ coffee every morning.", a: "drinks", opts: ["drink", "drinks"], id: "Dia minum kopi setiap pagi." },
      { q: "I ___ English at home.", a: "study", opts: ["study", "studies"], id: "Saya belajar bahasa Inggris di rumah." },
      { q: "He ___ to school by bus.", a: "goes", opts: ["go", "goes"], id: "Dia pergi ke sekolah naik bus." },
      { q: "They ___ in an office.", a: "work", opts: ["work", "works"], id: "Mereka bekerja di kantor." },
      { q: "My mother ___ a newspaper.", a: "reads", opts: ["read", "reads"], id: "Ibu saya membaca koran." }
    ]
  },
  {
    id: "daily",
    title: "Benda Sehari-hari",
    emoji: "🏠",
    desc: "Benda di rumah dan sekolah",
    note: "Pakai \"a\" sebelum bunyi konsonan (a book) dan \"an\" sebelum bunyi vokal (an egg, an umbrella).",
    words: [
      { en: "book", id: "buku", say: "buk", ex: "This is a book." },
      { en: "table", id: "meja", say: "tei-bel", ex: "The book is on the table." },
      { en: "chair", id: "kursi", say: "cer", ex: "Sit on the chair." },
      { en: "door", id: "pintu", say: "dor", ex: "Close the door, please." },
      { en: "water", id: "air", say: "wo-ter", ex: "I drink water." },
      { en: "phone", id: "telepon / HP", say: "foun", ex: "Where is my phone?" },
      { en: "bag", id: "tas", say: "beg", ex: "My bag is black." },
      { en: "umbrella", id: "payung", say: "am-bre-la", ex: "I have an umbrella." },
      { en: "house", id: "rumah", say: "haus", ex: "My house is small." },
      { en: "car", id: "mobil", say: "kar", ex: "A red car." }
    ]
  },
  {
    id: "days",
    title: "Hari & Bulan",
    emoji: "📅",
    desc: "Nama hari, bulan, dan kata waktu",
    note: "Nama hari dan bulan selalu diawali huruf besar: Monday, January. Pakai \"on\" untuk hari (on Monday) dan \"in\" untuk bulan (in July).",
    words: [
      { en: "Monday", id: "Senin", say: "man-dei", ex: "I go to school on Monday." },
      { en: "Tuesday", id: "Selasa", say: "tyuz-dei", ex: "See you on Tuesday." },
      { en: "Wednesday", id: "Rabu", say: "wenz-dei", ex: "Wednesday is busy." },
      { en: "Thursday", id: "Kamis", say: "therz-dei", ex: "We meet on Thursday." },
      { en: "Friday", id: "Jumat", say: "frai-dei", ex: "Friday is my favorite day." },
      { en: "Saturday", id: "Sabtu", say: "se-ter-dei", ex: "I play football on Saturday." },
      { en: "Sunday", id: "Minggu", say: "san-dei", ex: "We rest on Sunday." },
      { en: "January", id: "Januari", say: "je-nyu-e-ri", ex: "My birthday is in January." },
      { en: "today", id: "hari ini", say: "tu-dei", ex: "Today is Monday." },
      { en: "tomorrow", id: "besok", say: "tu-mo-rou", ex: "See you tomorrow." },
      { en: "yesterday", id: "kemarin", say: "yes-ter-dei", ex: "Yesterday was Sunday." }
    ],
    fill: [
      { q: "I have a class ___ Monday.", a: "on", opts: ["on", "in", "at"], id: "Saya ada kelas hari Senin." },
      { q: "We go on holiday ___ July.", a: "in", opts: ["on", "in", "at"], id: "Kami berlibur bulan Juli." },
      { q: "The shop is closed ___ Sunday.", a: "on", opts: ["on", "in", "at"], id: "Tokonya tutup hari Minggu." }
    ]
  },
  {
    id: "food",
    title: "Makanan & Minuman",
    emoji: "🍜",
    desc: "Memesan makanan dan menyatakan suka",
    note: "\"I like ...\" = Saya suka. \"I don't like ...\" = Saya tidak suka. Untuk memesan dengan sopan: \"I would like ..., please.\" (Saya mau ..., ya.)",
    words: [
      { en: "rice", id: "nasi", say: "rais", ex: "I eat rice every day." },
      { en: "chicken", id: "ayam", say: "ci-ken", ex: "I like fried chicken." },
      { en: "fish", id: "ikan", say: "fisy", ex: "Fish is healthy." },
      { en: "egg", id: "telur", say: "eg", ex: "I want an egg." },
      { en: "bread", id: "roti", say: "bred", ex: "Bread and butter." },
      { en: "vegetables", id: "sayuran", say: "vej-te-bels", ex: "Eat your vegetables." },
      { en: "fruit", id: "buah", say: "frut", ex: "I like fruit." },
      { en: "tea", id: "teh", say: "ti", ex: "A cup of tea, please." },
      { en: "coffee", id: "kopi", say: "ko-fi", ex: "My father drinks coffee." },
      { en: "hungry", id: "lapar", say: "hang-gri", ex: "I am hungry." },
      { en: "delicious", id: "enak / lezat", say: "di-li-syes", ex: "This food is delicious!" }
    ],
    fill: [
      { q: "I ___ like spicy food.", a: "don't", opts: ["don't", "doesn't", "not"], id: "Saya tidak suka makanan pedas." },
      { q: "She ___ like coffee.", a: "doesn't", opts: ["don't", "doesn't", "not"], id: "Dia tidak suka kopi." },
      { q: "I would ___ a glass of water, please.", a: "like", opts: ["like", "likes", "liking"], id: "Saya mau segelas air, ya." }
    ]
  },
  {
    id: "time",
    title: "Jam & Waktu",
    emoji: "⏰",
    desc: "Bertanya dan menyebut jam",
    note: "Bertanya jam: \"What time is it?\" Jawab: \"It's seven o'clock.\" (jam 7 tepat). \"half past seven\" = jam setengah delapan (7.30). Pakai \"at\" untuk jam: at 8 o'clock.",
    words: [
      { en: "What time is it?", id: "Jam berapa sekarang?", say: "wot taim iz it", ex: "Excuse me, what time is it?" },
      { en: "o'clock", id: "tepat (jam)", say: "o-klok", ex: "It's nine o'clock." },
      { en: "half past", id: "lewat setengah (… .30)", say: "haf past", ex: "It's half past six." },
      { en: "quarter past", id: "lewat seperempat (… .15)", say: "kwor-ter past", ex: "It's quarter past ten." },
      { en: "morning", id: "pagi", say: "mor-ning", ex: "I study in the morning." },
      { en: "afternoon", id: "siang / sore", say: "af-ter-nun", ex: "Good afternoon!" },
      { en: "evening", id: "malam (awal)", say: "iv-ning", ex: "Good evening, everyone." },
      { en: "minute", id: "menit", say: "mi-nit", ex: "Wait a minute." },
      { en: "hour", id: "jam (durasi)", say: "awer", ex: "One hour is sixty minutes." },
      { en: "early", id: "pagi-pagi / lebih awal", say: "er-li", ex: "I wake up early." },
      { en: "late", id: "terlambat", say: "leit", ex: "Don't be late!" }
    ],
    fill: [
      { q: "The class starts ___ 8 o'clock.", a: "at", opts: ["at", "on", "in"], id: "Kelas mulai jam 8." },
      { q: "I wake up ___ the morning.", a: "in", opts: ["at", "on", "in"], id: "Saya bangun di pagi hari." },
      { q: "___ time is it?", a: "What", opts: ["What", "Where", "Who"], id: "Jam berapa sekarang?" }
    ]
  },
  {
    id: "past",
    title: "Past Tense (Kemarin)",
    emoji: "⏪",
    desc: "Bercerita tentang kejadian lampau",
    note: "Untuk kejadian lampau, kebanyakan kata kerja + \"-ed\": play → played. Ada juga yang berubah bentuk: go → went, eat → ate. To be lampau: I/He/She was, You/We/They were.",
    words: [
      { en: "went", id: "pergi (lampau dari go)", say: "went", ex: "I went to Bali last year." },
      { en: "ate", id: "makan (lampau dari eat)", say: "eit", ex: "She ate noodles yesterday." },
      { en: "drank", id: "minum (lampau dari drink)", say: "drenk", ex: "We drank tea." },
      { en: "saw", id: "melihat (lampau dari see)", say: "so", ex: "I saw a movie." },
      { en: "played", id: "bermain (lampau dari play)", say: "pleid", ex: "They played football." },
      { en: "studied", id: "belajar (lampau dari study)", say: "sta-did", ex: "I studied last night." },
      { en: "was", id: "adalah (lampau, I/he/she/it)", say: "woz", ex: "I was tired." },
      { en: "were", id: "adalah (lampau, you/we/they)", say: "wer", ex: "They were happy." },
      { en: "last night", id: "tadi malam", say: "last nait", ex: "I slept early last night." },
      { en: "last week", id: "minggu lalu", say: "last wik", ex: "We met last week." }
    ],
    fill: [
      { q: "Yesterday I ___ to the market.", a: "went", opts: ["go", "went", "goes"], id: "Kemarin saya pergi ke pasar." },
      { q: "She ___ sick last week.", a: "was", opts: ["was", "were", "is"], id: "Dia sakit minggu lalu." },
      { q: "We ___ at home last night.", a: "were", opts: ["was", "were", "are"], id: "Kami di rumah tadi malam." },
      { q: "He ___ football yesterday.", a: "played", opts: ["play", "plays", "played"], id: "Dia bermain sepak bola kemarin." },
      { q: "I ___ fried rice this morning.", a: "ate", opts: ["eat", "ate", "eats"], id: "Saya makan nasi goreng tadi pagi." }
    ]
  }
];
