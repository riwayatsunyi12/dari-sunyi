/* Modul pelafalan — fokus pada bunyi yang sulit bagi penutur bahasa Indonesia.
 * pairs:  pasangan minimal [kataA, kataB] untuk latihan dengar & ucap
 * drills: ["mc", soal, [pilihan], indexBenar, penjelasan, kataUntukDiputar?]
 */
window.PRON = [
  {
    id: "i-long-short", title: "Sheep vs Ship", ipa: "/iː/ · /ɪ/",
    explain: "Bahasa Indonesia hanya punya satu bunyi <b>i</b>. Bahasa Inggris punya dua: <b>/iː/ panjang & tegang</b> (sheep, seat, leave) dan <b>/ɪ/ pendek & santai</b> (ship, sit, live). Salah ucap bisa mengubah arti: <i>leave</i> (pergi) vs <i>live</i> (tinggal).",
    tips: ["/iː/: tarik bibir seperti tersenyum lebar, tahan sedikit lebih lama — \"iii\".", "/ɪ/: bibir rileks, rahang sedikit turun, pendek — antara \"i\" dan \"e\".", "Ejaan ee, ea, ie biasanya /iː/: see, eat, piece."],
    pairs: [["sheep", "ship"], ["seat", "sit"], ["leave", "live"], ["feet", "fit"], ["heat", "hit"], ["reach", "rich"], ["wheel", "will"], ["eat", "it"], ["green", "grin"], ["deep", "dip"]],
    sentences: ["Please sit in this seat.", "I live here, but I leave at six.", "The sheep is on the ship."]
  },
  {
    id: "ae-e", title: "Bad vs Bed", ipa: "/æ/ · /e/",
    explain: "Bunyi <b>/æ/</b> (cat, bad, man) tidak ada di bahasa Indonesia, sehingga sering diucapkan seperti <b>e</b> biasa. Padahal <i>bad</i> (buruk) dan <i>bed</i> (ranjang) berbeda. /æ/ dibuka lebih lebar, di antara \"e\" dan \"a\".",
    tips: ["Buka mulut lebar seperti akan mengucapkan \"a\", lalu ucapkan \"e\".", "Lidah rendah dan rata, sudut bibir ditarik ke samping.", "Huruf a dalam kata pendek (cat, map, bag) biasanya /æ/."],
    pairs: [["bad", "bed"], ["man", "men"], ["sad", "said"], ["pan", "pen"], ["had", "head"], ["bag", "beg"], ["laughed", "left"], ["sat", "set"]],
    sentences: ["That man has a black cat.", "The bad bed is in the back.", "I had a headache."]
  },
  {
    id: "th", title: "Think & This", ipa: "/θ/ · /ð/",
    explain: "Bunyi <b>th</b> punya dua versi. <b>/θ/</b> tanpa suara (think, three, thank) — orang Indonesia sering mengganti dengan <b>t</b> atau <b>s</b>. <b>/ð/</b> bersuara (this, the, mother) — sering diganti <b>d</b>. Hasilnya <i>three</i> terdengar seperti <i>tree</i>.",
    tips: ["Letakkan ujung lidah di antara gigi atas dan bawah (sedikit keluar).", "/θ/: tiup udara tanpa getaran — seperti mendesis lembut.", "/ð/: sama, tapi tenggorokan bergetar (sentuh leher untuk merasakan)."],
    pairs: [["think", "sink"], ["three", "tree"], ["thank", "tank"], ["thin", "tin"], ["path", "pass"], ["they", "day"], ["then", "den"], ["though", "dough"]],
    sentences: ["Thank you for the three things.", "This is the thing I think about.", "My mother and father are there."]
  },
  {
    id: "v-f", title: "Very vs Fery", ipa: "/v/ · /f/",
    explain: "Banyak orang Indonesia mengucapkan <b>v</b> sama dengan <b>f</b> (bahkan dalam kata Indonesia seperti \"visa\"). Dalam bahasa Inggris, <b>/v/ bersuara</b> dan <b>/f/ tidak</b>: <i>van</i> (mobil van) ≠ <i>fan</i> (kipas).",
    tips: ["Gigi atas menyentuh lembut bibir bawah untuk keduanya.", "/f/: hanya udara, tanpa getaran.", "/v/: sama, tapi tenggorokan bergetar — rasakan bibir bergetar \"vvvv\"."],
    pairs: [["van", "fan"], ["very", "ferry"], ["view", "few"], ["vine", "fine"], ["leave", "leaf"], ["save", "safe"], ["have", "half"], ["vast", "fast"]],
    sentences: ["I have a very good view.", "Save your file before you leave.", "Five of the vans are new."]
  },
  {
    id: "sh-s", title: "She vs See", ipa: "/ʃ/ · /s/",
    explain: "Bunyi <b>/ʃ/</b> seperti \"sy\" (syukur), dieja <b>sh</b>, kadang juga -tion, -sure. Jika diucapkan /s/, <i>she</i> terdengar <i>see</i>, dan <i>ship</i> menjadi <i>sip</i>.",
    tips: ["/s/: ujung lidah dekat gigi atas, bibir datar.", "/ʃ/: lidah sedikit mundur, bibir dibulatkan dan maju — seperti menyuruh diam \"shhh\".", "-tion selalu /ʃən/: station, information."],
    pairs: [["she", "see"], ["ship", "sip"], ["shoe", "sue"], ["sheet", "seat"], ["shell", "sell"], ["mesh", "mess"], ["shine", "sign"], ["shock", "sock"]],
    sentences: ["She sells shoes at the station.", "Show me the information sheet.", "Sure, I'll wash the dishes."]
  },
  {
    id: "z-s", title: "Zoo vs Sue", ipa: "/z/ · /s/",
    explain: "<b>/z/</b> adalah versi <b>bersuara</b> dari /s/. Sering muncul di tengah atau akhir kata walau dieja <b>s</b>: <i>is, was, music, easy, rose</i>. Membedakan <i>price</i> (harga) dan <i>prize</i> (hadiah), <i>ice</i> dan <i>eyes</i>.",
    tips: ["Posisi lidah sama dengan /s/.", "/z/: tenggorokan bergetar seperti dengung lebah \"zzzz\".", "is, was, has, does selalu diakhiri /z/."],
    pairs: [["zoo", "sue"], ["zip", "sip"], ["prize", "price"], ["eyes", "ice"], ["rise", "rice"], ["lose", "loose"], ["buzz", "bus"], ["peas", "peace"]],
    sentences: ["His eyes are easy to see.", "She was the one who won the prize.", "Close the door, please."]
  },
  {
    id: "final", title: "Konsonan Akhir", ipa: "/d/ · /t/ · /b/ · /p/ · /g/ · /k/",
    explain: "Bahasa Indonesia jarang membedakan konsonan akhir (\"sebab\" dibaca \"sebap\"). Dalam bahasa Inggris, konsonan akhir <b>bersuara</b> (b, d, g, v, z) harus tetap terdengar, dan <b>vokal sebelumnya sedikit lebih panjang</b>. <i>bag</i> (tas) ≠ <i>back</i> (punggung).",
    tips: ["Jangan menelan bunyi akhir — ucapkan sampai selesai.", "Sebelum konsonan bersuara, panjangkan vokal sedikit: baaag vs back.", "Jangan menambah vokal: bukan \"bed-e\", cukup bed."],
    pairs: [["bag", "back"], ["bed", "bet"], ["cab", "cap"], ["dog", "dock"], ["card", "cart"], ["need", "neat"], ["rob", "rope"], ["led", "let"]],
    sentences: ["I need a bag for my food.", "Put the card in the cab.", "The dog had a good day."]
  },
  {
    id: "ed", title: "Akhiran -ed", ipa: "/t/ · /d/ · /ɪd/",
    explain: "Akhiran -ed (past tense) <b>tidak selalu dibaca \"ed\"</b>. Tiga aturan: setelah bunyi <b>tak bersuara</b> (p, k, s, sh, ch, f) → <b>/t/</b>: worked = \"workt\". Setelah bunyi <b>bersuara</b> → <b>/d/</b>: played = \"playd\". Setelah <b>t</b> atau <b>d</b> → <b>/ɪd/</b> (tambah suku kata): wanted, needed.",
    tips: ["Kesalahan umum: \"work-ed\" (2 suku kata). Yang benar 1 suku kata: /wɜːkt/.", "Hanya kata dasar berakhiran t/d yang mendapat suku kata tambahan.", "Ucapkan pelan dulu, lalu cepatkan."],
    pairs: [],
    drills: [
      ["mc", "Bagaimana -ed di \"worked\" dibaca?", ["/t/", "/d/", "/ɪd/"], 0, "k tak bersuara → /t/: workt.", "worked"],
      ["mc", "Bagaimana -ed di \"played\" dibaca?", ["/t/", "/d/", "/ɪd/"], 1, "Vokal (bersuara) → /d/.", "played"],
      ["mc", "Bagaimana -ed di \"wanted\" dibaca?", ["/t/", "/d/", "/ɪd/"], 2, "Berakhiran t → /ɪd/.", "wanted"],
      ["mc", "Bagaimana -ed di \"stopped\" dibaca?", ["/t/", "/d/", "/ɪd/"], 0, "p tak bersuara → /t/.", "stopped"],
      ["mc", "Bagaimana -ed di \"needed\" dibaca?", ["/t/", "/d/", "/ɪd/"], 2, "Berakhiran d → /ɪd/.", "needed"],
      ["mc", "Bagaimana -ed di \"called\" dibaca?", ["/t/", "/d/", "/ɪd/"], 1, "l bersuara → /d/.", "called"],
      ["mc", "Bagaimana -ed di \"watched\" dibaca?", ["/t/", "/d/", "/ɪd/"], 0, "ch tak bersuara → /t/.", "watched"],
      ["mc", "Bagaimana -ed di \"decided\" dibaca?", ["/t/", "/d/", "/ɪd/"], 2, "Berakhiran d → /ɪd/.", "decided"],
      ["mc", "Bagaimana -ed di \"lived\" dibaca?", ["/t/", "/d/", "/ɪd/"], 1, "v bersuara → /d/.", "lived"],
      ["mc", "Bagaimana -ed di \"laughed\" dibaca?", ["/t/", "/d/", "/ɪd/"], 0, "Bunyi akhir /f/ tak bersuara → /t/.", "laughed"],
      ["mc", "Kata mana yang punya suku kata tambahan saat ditambah -ed?", ["cook", "visit", "open"], 1, "visit → visited (/ɪd/).", null],
      ["mc", "Berapa suku kata \"asked\"?", ["1", "2", "3"], 0, "asked = /ɑːskt/, satu suku kata.", "asked"]
    ],
    words: ["worked", "played", "wanted", "stopped", "needed", "watched", "lived", "decided"],
    sentences: ["I worked late and watched a movie.", "She wanted to visit, but she needed to rest.", "We played football and talked for hours."]
  },
  {
    id: "s-endings", title: "Akhiran -s / -es", ipa: "/s/ · /z/ · /ɪz/",
    explain: "Akhiran -s (jamak, he/she/it, kepemilikan) juga punya tiga bunyi. Setelah bunyi <b>tak bersuara</b> (p, t, k, f) → <b>/s/</b>: cats, books. Setelah bunyi <b>bersuara</b> → <b>/z/</b>: dogs, plays, cars. Setelah bunyi desis (s, z, sh, ch, j) → <b>/ɪz/</b>: buses, watches, pages.",
    tips: ["Jangan dilupakan! Tanpa -s, kalimat terdengar salah: \"She work\".", "/z/ lebih sering dari yang dikira: is, has, does, goes, lives.", "/ɪz/ menambah satu suku kata."],
    pairs: [],
    drills: [
      ["mc", "Akhiran di \"books\" dibaca?", ["/s/", "/z/", "/ɪz/"], 0, "k tak bersuara → /s/.", "books"],
      ["mc", "Akhiran di \"dogs\" dibaca?", ["/s/", "/z/", "/ɪz/"], 1, "g bersuara → /z/.", "dogs"],
      ["mc", "Akhiran di \"buses\" dibaca?", ["/s/", "/z/", "/ɪz/"], 2, "s (desis) → /ɪz/.", "buses"],
      ["mc", "Akhiran di \"plays\" dibaca?", ["/s/", "/z/", "/ɪz/"], 1, "Vokal → /z/.", "plays"],
      ["mc", "Akhiran di \"watches\" dibaca?", ["/s/", "/z/", "/ɪz/"], 2, "ch → /ɪz/.", "watches"],
      ["mc", "Akhiran di \"cups\" dibaca?", ["/s/", "/z/", "/ɪz/"], 0, "p tak bersuara → /s/.", "cups"],
      ["mc", "Akhiran di \"phones\" dibaca?", ["/s/", "/z/", "/ɪz/"], 1, "n bersuara → /z/.", "phones"],
      ["mc", "Akhiran di \"pages\" dibaca?", ["/s/", "/z/", "/ɪz/"], 2, "Bunyi /dʒ/ → /ɪz/.", "pages"],
      ["mc", "Akhiran di \"laughs\" dibaca?", ["/s/", "/z/", "/ɪz/"], 0, "Bunyi /f/ → /s/.", "laughs"],
      ["mc", "Akhiran di \"goes\" dibaca?", ["/s/", "/z/", "/ɪz/"], 1, "Vokal → /z/.", "goes"]
    ],
    words: ["books", "dogs", "buses", "plays", "watches", "cups", "phones", "pages"],
    sentences: ["She watches movies and reads books.", "He likes cats, dogs, and horses.", "My boss's office closes at five."]
  },
  {
    id: "stress", title: "Tekanan Kata", ipa: "ˈ suku kata",
    explain: "Setiap kata bahasa Inggris (2+ suku kata) punya satu suku kata yang <b>ditekan</b>: lebih keras, lebih panjang, nada lebih tinggi. Suku kata lain melemah, sering menjadi /ə/. Bahasa Indonesia cenderung rata, sehingga orang Indonesia sering terdengar kurang jelas. Tekanan yang salah lebih mengganggu pemahaman daripada aksen.",
    tips: ["Kebanyakan kata benda & sifat 2 suku kata: tekanan di depan — TA-ble, HAP-py.", "Kebanyakan kata kerja 2 suku kata: tekanan di belakang — be-GIN, de-CIDE.", "Akhiran -tion, -ic: tekanan tepat sebelumnya — in-for-MA-tion, e-co-NO-mic."],
    pairs: [],
    drills: [
      ["mc", "Tekanan di kata \"computer\"?", ["COM-pu-ter", "com-PU-ter", "com-pu-TER"], 1, "com-PU-ter.", "computer"],
      ["mc", "Tekanan di kata \"hotel\"?", ["HO-tel", "ho-TEL"], 1, "ho-TEL — berbeda dengan bahasa Indonesia.", "hotel"],
      ["mc", "Tekanan di kata \"photograph\"?", ["PHO-to-graph", "pho-TO-graph", "pho-to-GRAPH"], 0, "PHO-to-graph.", "photograph"],
      ["mc", "Tekanan di kata \"photographer\"?", ["PHO-to-gra-pher", "pho-TO-gra-pher", "pho-to-GRA-pher"], 1, "pho-TO-gra-pher — tekanan berpindah!", "photographer"],
      ["mc", "Tekanan di kata \"information\"?", ["IN-for-ma-tion", "in-FOR-ma-tion", "in-for-MA-tion"], 2, "-tion → tekanan tepat sebelumnya.", "information"],
      ["mc", "Tekanan di kata \"begin\"?", ["BE-gin", "be-GIN"], 1, "Kata kerja → be-GIN.", "begin"],
      ["mc", "Tekanan di kata \"important\"?", ["IM-por-tant", "im-POR-tant", "im-por-TANT"], 1, "im-POR-tant.", "important"],
      ["mc", "Tekanan di kata \"comfortable\"?", ["COM-for-ta-ble", "com-FOR-ta-ble", "com-for-TA-ble"], 0, "COM-fta-ble (sering hanya 3 suku kata).", "comfortable"],
      ["mc", "Tekanan di kata \"develop\"?", ["DE-ve-lop", "de-VE-lop", "de-ve-LOP"], 1, "de-VE-lop.", "develop"],
      ["mc", "Tekanan di kata \"economic\"?", ["E-co-no-mic", "e-CO-no-mic", "e-co-NO-mic"], 2, "-ic → tekanan sebelumnya.", "economic"],
      ["mc", "Tekanan di kata \"Indonesia\"?", ["IN-do-ne-sia", "in-do-NE-sia", "in-DO-ne-sia"], 1, "in-do-NE-sia.", "Indonesia"],
      ["mc", "Tekanan di kata \"vegetable\"?", ["VE-ge-ta-ble", "ve-GE-ta-ble", "ve-ge-TA-ble"], 0, "VEJ-ta-ble.", "vegetable"]
    ],
    words: ["computer", "hotel", "photograph", "photographer", "information", "important", "comfortable", "develop"],
    sentences: ["The hotel has free information.", "It's important to develop your skills.", "The photographer took a photograph."]
  },
  {
    id: "can-cant", title: "Can vs Can't & Bentuk Lemah", ipa: "/kən/ · /kɑːnt/",
    explain: "Dalam kalimat, kata fungsi (can, to, for, and, of, a, the) diucapkan <b>lemah</b> dengan bunyi /ə/. Contoh paling penting: <i>I can swim</i> → \"ai kən SWIM\" (can lemah, swim ditekan), sedangkan <i>I can't swim</i> → \"ai KAANT swim\" (can't jelas & ditekan). Kuncinya bukan bunyi t, tapi <b>tekanan dan vokal</b>.",
    tips: ["Can positif: /kən/, cepat, kata kerja sesudahnya yang ditekan.", "Can't: vokal penuh dan ditekan; t di akhir sering hampir tidak terdengar.", "to → /tə/, for → /fə/, and → /ən/: \"bread 'n' butter\"."],
    pairs: [["I can go", "I can't go"], ["She can drive", "She can't drive"], ["We can come", "We can't come"], ["He can swim", "He can't swim"], ["You can park here", "You can't park here"]],
    sentences: ["I can speak English, but I can't speak French.", "I want to go for a walk.", "Fish and chips, please."]
  }
];
