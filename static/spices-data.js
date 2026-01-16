// Data Deskripsi Rempah Indonesia
const SPICES_DATA = {
    "adas": {
        namaLain: "Fennel Seed (Biji Adas)",
        profil: "Manis-hangat dengan wangi anis/licorice yang lembut tapi jelas. Aromanya terasa segar manis seperti permen herbal.",
        pemakaian: "Memberi efek wangi dan mengangkat aroma kuah kari, sup, atau marinasi ikan. Cocok dipadukan dengan ketumbar, jintan, kapulaga.",
        visual: "Biji kecil lonjong beralur, warna hijau pucat sampai cokelat muda dengan garis-garis memanjang terlihat jelas.",
        tips: "Simpan utuh lebih awet aromanya; bubuknya cepat kehilangan wangi. Sering ketuker dengan jinten (mirip lonjong).",
        tags: ["hangat", "manis", "wangi"]
    },
    "andaliman": {
        namaLain: "Merica Batak (Batak Pepper)",
        profil: "Wangi jeruk yang lembut tapi unik, pedas ringan-sedang, dan sensasi kebas/bergetar di lidah (tingling-numbing) yang khas.",
        pemakaian: "Dipakai untuk menetralkan bau amis ikan dan memperkaya aroma bumbu, terutama arsik, saksang, dan sambal khas Batak.",
        visual: "Butiran kecil bulat/oval, sering bergerombol, permukaan agak keriput, warna hijau tua-cokelat kehijauan.",
        tips: "Dataset sebaiknya punya foto andaliman kering dan segar karena warnanya berbeda. Sering ketuker dengan lada hitam.",
        tags: ["pedas", "citrus", "hangat"]
    },
    "asam jawa": {
        namaLain: "Tamarind",
        profil: "Asam tajam yang nendang, dengan manis tipis dan aroma buah yang khas.",
        pemakaian: "Sayur asam, pindang, sambal, rujak, bumbu ikan, dan minuman tradisional. Memberi tulang punggung rasa asam pada kuah.",
        visual: "Sering muncul sebagai pasta cokelat tua yang lengket dan berserat. Kadang berupa bongkahan besar dengan serat kasar dan biji mengkilap.",
        tips: "Lebih tahan lama jika dibungkus rapat; versi pasta siap pakai lebih cepat rusak jika lembap.",
        tags: ["segar", "manis"]
    },
    "bawang bombai": {
        namaLain: "Onion",
        profil: "Tajam saat mentah, lalu berubah jadi manis-gurih setelah ditumis (efek karamelisasi).",
        pemakaian: "Sup, tumisan, kari, saus, nasi goreng gaya tertentu.",
        visual: "Bulat besar, berlapis-lapis seperti cincin, warna kulit biasanya kuning-cokelat atau ungu (varian red onion).",
        tips: "Ukurannya jauh lebih besar dan lebih bulat dari bawang merah. Foto sering punya highlight mengkilap di permukaan.",
        tags: ["gurih", "manis"]
    },
    "bawang merah": {
        namaLain: "Shallot",
        profil: "Lebih wangi dan tajam gurih dibanding bombai, apalagi saat digoreng jadi bawang goreng.",
        pemakaian: "Bumbu dasar merah, sambal, tumisan, sate, dan sebagai topping. Membuat masakan lebih berlapis (depth).",
        visual: "Kecil lonjong, kulit ungu kemerahan, bagian dalam putih keunguan.",
        tips: "Dataset sebaiknya ada foto dikupas dan masih kulit. Sering ketuker dengan bombai kecil.",
        tags: ["gurih", "wangi"]
    },
    "bawang putih": {
        namaLain: "Garlic",
        profil: "Tajam menyengat mentah, lalu jadi gurih umami kuat setelah matang.",
        pemakaian: "Hampir semua masakan Nusantara, dari bumbu dasar sampai marinasi. Penguat rasa, bikin gurih lebih terasa.",
        visual: "Umbi bulat ber-siung, kulit putih, tekstur kering seperti kertas.",
        tips: "Simpan di tempat kering dan berventilasi; kalau lembap cepat tumbuh tunas. Kadang dikira bombai kecil kalau foto jauh.",
        tags: ["gurih", "hangat"]
    },
    "biji ketumbar": {
        namaLain: "Coriander Seed",
        profil: "Hangat, citrus ringan, ada kesan nutty dan sedikit manis.",
        pemakaian: "Bumbu opor, rendang, gulai, marinasi ayam/ikan, bumbu sate. Membuat masakan terasa bulat dan wangi tanpa jadi pedas.",
        visual: "Biji kecil bulat, warna krem-cokelat muda, ada garis alur halus.",
        tips: "Sering ketuker dengan merica putih (sama-sama bulat pucat), bedanya ketumbar biasanya lebih beralur dan agak lebih besar.",
        tags: ["hangat", "citrus", "manis"]
    },
    "bukan rempah": {
        namaLain: "Kelas Negatif (Non-Spice)",
        profil: "Kelas ini berisi objek yang bukan rempah-rempah.",
        pemakaian: "Melatih model mengenali bukan target, supaya prediksi lebih masuk akal di dunia nyata.",
        visual: "Bisa berupa tepung, gula, garam, nasi, sayur, buah, daging, alat dapur, kemasan, dll.",
        tips: "Penting agar model tidak halu semua objek jadi rempah. Masukkan banyak variasi background, zoom, blur, dan kondisi cahaya.",
        tags: []
    },
    "bunga lawang": {
        namaLain: "Star Anise",
        profil: "Manis-hangat dengan wangi anis yang kuat, terasa aromatik dan elegan.",
        pemakaian: "Semur, sup, masakan berkuah, kadang campuran bumbu oriental (five spice). Memberi aroma wangi dalam (deep fragrance).",
        visual: "Bentuk bintang cokelat (biasanya 6-8 kelopak), tampak artistik dan mudah dikenali.",
        tips: "Jarang ketuker karena bentuknya ikonik, kecuali dengan bunga kering lain di foto blur.",
        tags: ["hangat", "manis", "wangi"]
    },
    "cengkeh": {
        namaLain: "Clove",
        profil: "Pedas-hangat, wangi tajam dan medis sedikit, sangat kuat walau sedikit.",
        pemakaian: "Semur, gulai, kari, wedang, juga industri kretek. Mengunci aroma masakan, bikin wangi lebih awet di kuah.",
        visual: "Seperti paku kecil, kepala bulat di atas, warna cokelat tua.",
        tips: "Sering difoto bercampur rempah lain (kayu manis, kapulaga), jadi dataset campuran bagus untuk generalisasi.",
        tags: ["pedas", "hangat", "wangi"]
    },
    "daun jeruk": {
        namaLain: "Kaffir Lime Leaf",
        profil: "Citrus segar, wangi minyak jeruk yang khas dan tajam.",
        pemakaian: "Rendang, soto, sup, tumisan, sambal, pepes. Memberi lift aroma; masakan jadi wangi tanpa harus menambah pedas.",
        visual: "Hijau mengilap, kadang terlihat seperti dua daun menyatu (bentuk unik).",
        tips: "Daun jeruk sering menggulung atau sobek-sobek — masukkan variasinya di dataset.",
        tags: ["citrus", "segar", "wangi"]
    },
    "daun kemangi": {
        namaLain: "Lemon Basil",
        profil: "Segar, sedikit lemony, herbal, kadang terasa dingin di hidung.",
        pemakaian: "Lalap, pepes, ikan bakar, sambal kemangi. Memberi kesan fresh dan bersih pada makanan berlemak.",
        visual: "Daun kecil oval, hijau cerah, batang tipis; sering satu ikat.",
        tips: "Sering ketuker daun ketumbar (kalau foto jauh), tapi kemangi biasanya lebih oval dan tidak bergerigi dalam.",
        tags: ["segar", "herbal", "citrus"]
    },
    "daun ketumbar": {
        namaLain: "Cilantro / Coriander Leaves",
        profil: "Herbal segar dengan aroma khas yang nyolot (orang ada yang suka banget, ada yang kurang).",
        pemakaian: "Taburan sup, soto, bakso, juga masakan Asia modern. Memberi aroma segar di akhir (finishing).",
        visual: "Daun kecil bergerigi/berlekuk, mirip peterseli tapi lebih tipis.",
        tips: "Kalau ada foto daun ketumbar yang sudah layu vs segar, bagus karena teksturnya beda.",
        tags: ["segar", "herbal"]
    },
    "daun salam": {
        namaLain: "Indonesian Bay Leaf",
        profil: "Harum lembut, woody, sedikit teh-tehan. Menambah wangi kalem yang terasa menyatu.",
        pemakaian: "Nasi uduk, semur, soto, sayur lodeh, tumisan.",
        visual: "Lonjong panjang, hijau tua, tulang daun jelas.",
        tips: "Sering ketuker daun jeruk (kalau foto gelap), tapi daun jeruk biasanya lebih mengilap dan bentuknya unik.",
        tags: ["earthy", "wangi", "herbal"]
    },
    "jahe": {
        namaLain: "Ginger",
        profil: "Pedas hangat, segar, sedikit manis alami. Menghangatkan dan mengurangi kesan amis pada protein.",
        pemakaian: "Wedang jahe, soto, tumisan, marinasi ayam/ikan, obat masuk angin tradisional.",
        visual: "Rimpang bercabang seperti jari, warna krem kekuningan, serat halus.",
        tips: "Sering ketuker lengkuas (beda aroma dan tekstur) atau kencur (lebih kecil dan tajam aromanya). Simpan kering agar tidak berjamur.",
        tags: ["pedas", "hangat", "segar"]
    },
    "jinten": {
        namaLain: "Cumin Seed",
        profil: "Earthy, hangat, sedikit smoky, berat dan dalam.",
        pemakaian: "Gulai, kari, kebuli, marinasi daging ala Timur Tengah. Memberi karakter spiced yang kuat.",
        visual: "Biji lonjong ramping, cokelat muda, mirip adas tapi biasanya lebih kecil dan lebih gelap.",
        tips: "Sering difoto bareng ketumbar; pastikan dataset punya foto jinten sendiri.",
        tags: ["earthy", "hangat", "wangi"]
    },
    "kapulaga": {
        namaLain: "Cardamom",
        profil: "Wangi tajam, segar-hangat, ada kesan minty tipis. Bikin aroma kuah lebih mewah dan bertahan lama.",
        pemakaian: "Gulai, kari, opor, wedang, kadang roti/kue.",
        visual: "Polong kecil oval; bisa hijau pucat atau cokelat muda tergantung jenis dan kondisi kering.",
        tips: "Sering ketuker kemiri kecil (kalau blur), tapi kapulaga punya tekstur kulit polong dan garis/ujung.",
        tags: ["hangat", "segar", "wangi"]
    },
    "kayu manis": {
        namaLain: "Cinnamon",
        profil: "Manis-hangat, wangi kayu yang comforting. Memperkaya aroma manis-gurih dan menambah body wangi.",
        pemakaian: "Semur, minuman rempah, kue, dessert, kadang rendang (sedikit).",
        visual: "Gulungan kulit kayu cokelat, berlapis dan kadang menggulung seperti pipa.",
        tips: "Bisa berbentuk batang atau serpihan; sebaiknya dataset punya keduanya.",
        tags: ["manis", "hangat", "wangi"]
    },
    "kayu secang": {
        namaLain: "Secang / Sappan Wood",
        profil: "Ringan, sedikit sepat, aroma kayu halus yang menenangkan. Menghasilkan warna merah saat diseduh.",
        pemakaian: "Wedang secang / wedang uwuh, sering dikombinasikan dengan jahe, serai, cengkeh, kayu manis.",
        visual: "Serpihan kayu kecil, warna merah-oranye sampai merah kecokelatan.",
        tips: "Bisa ambil juga foto secang dalam gelas seduhan untuk variasi.",
        tags: ["earthy", "hangat"]
    },
    "kemiri": {
        namaLain: "Candlenut",
        profil: "Gurih creamy, seperti kacang yang halus.",
        pemakaian: "Opor, gulai, sambal tertentu, bumbu putih, pecel (variasi). Pengental alami, bikin kuah lebih legit dan tidak watery.",
        visual: "Biji bulat pucat putih-krem, permukaan agak berminyak dan terlihat kapuran.",
        tips: "Sering ketuker wijen putih (kalau kemiri dihancurkan). Biasanya disangrai/dimasak dulu sebelum diblender.",
        tags: ["gurih"]
    },
    "kemukus": {
        namaLain: "Cubeb / Tailed Pepper / Lada Berekor",
        profil: "Pedas hangat, ada kesan woody dan sedikit pahit yang elegan. Aromanya berbeda dari merica biasa — lebih tajam kompleks.",
        pemakaian: "Campuran bumbu tradisional, jamu, dan kadang olahan herbal.",
        visual: "Butiran kecil gelap dengan tangkai mini (ekor kecil). Ini fitur kuat banget untuk klasifikasi citra.",
        tips: "Sering ketuker lada hitam — tapi lada hitam tidak punya ekor.",
        tags: ["pedas", "hangat", "earthy"]
    },
    "kencur": {
        namaLain: "Aromatic Ginger",
        profil: "Sangat khas, tajam wangi, sedikit seperti kamper/herbal. Memberi wangi khas Indonesia yang langsung kebaca walau sedikit.",
        pemakaian: "Jamu beras kencur, bumbu seblak, bumbu pecel tertentu, urap.",
        visual: "Rimpang kecil, pendek dan gemuk, kulit cokelat muda, daging putih.",
        tips: "Sering ketuker jahe kecil — bedanya kencur biasanya lebih bulat, tidak berjari panjang.",
        tags: ["wangi", "herbal", "hangat"]
    },
    "kluwek": {
        namaLain: "Kluwak / Keluak (Pangium edule)",
        profil: "Earthy pekat, gelap, sedikit pahit-gurih; memberi rasa kuah yang dalam dan misterius.",
        pemakaian: "Rawon, brongkos, beberapa masakan berkuah hitam.",
        visual: "Biji besar kulit keras cokelat tua-hitam; isinya hitam pekat seperti pasta.",
        tips: "⚠️ Biji mentah TOKSIK (hidrogen sianida), harus diolah/fermentasi dulu. Bisa terlihat seperti batu/arang kalau pencahayaan jelek.",
        tags: ["earthy", "gurih"]
    },
    "kunyit": {
        namaLain: "Turmeric",
        profil: "Earthy hangat, sedikit pahit, dan kaya warna. Pewarna alami kuning-oranye yang bikin masakan terasa tradisional.",
        pemakaian: "Bumbu kuning (ayam goreng kuning, opor), jamu kunyit asam, kari.",
        visual: "Rimpang oranye terang (paling ngejreng di antara rimpang lain).",
        tips: "Sering ketuker jahe muda (kalau pencahayaan salah), tapi kunyit biasanya tetap lebih oranye. Mudah nempel warna ke tangan/alat.",
        tags: ["earthy", "hangat"]
    },
    "lada": {
        namaLain: "Merica (Black/White Pepper)",
        profil: "Pedas hangat tajam, lebih menusuk daripada cabai (beda sensasi).",
        pemakaian: "Sup, tumisan, marinasi, bumbu dasar.",
        visual: "Merica hitam: butiran keriput hitam. Merica putih: bulat pucat krem, lebih halus.",
        tips: "Sering ketuker ketumbar (sama bulat), tapi ketumbar biasanya beralur.",
        tags: ["pedas", "hangat"]
    },
    "lengkuas": {
        namaLain: "Galangal",
        profil: "Wangi tajam woody-citrusy, lebih keras dan tegas dibanding jahe.",
        pemakaian: "Rendang, gulai, soto, sayur lodeh, pepes. Menguatkan aroma bumbu dan membantu mengurangi amis.",
        visual: "Rimpang besar padat, kulit agak kemerahan/pucat, serat lebih kasar.",
        tips: "Sering ketuker jahe — tapi lengkuas biasanya lebih kayu dan tidak semencolok jahe pada seratnya. Bagian dalam lebih putih dan berserat tebal.",
        tags: ["citrus", "hangat", "wangi"]
    },
    "pala": {
        namaLain: "Nutmeg",
        profil: "Hangat manis, nutty, sedikit pedas lembut. Memberi aroma hangat elegan yang terasa mahal.",
        pemakaian: "Semur, sup, kue, minuman rempah.",
        visual: "Biji oval cokelat dengan pola garis halus; fuli/mace berbentuk jaring merah-oranye.",
        tips: "Sering ketuker kemiri gelap (kalau pala sangat tua) tapi pala lebih keras dan berpola.",
        tags: ["hangat", "manis", "wangi"]
    },
    "saffron": {
        namaLain: "Saffron (Impor)",
        profil: "Floral-honey, sedikit earthy, wangi lembut yang khas.",
        pemakaian: "Lebih sering dipakai untuk warna kuning emas dan aroma halus. Kebuli, biryani, masakan modern.",
        visual: "Serabut tipis merah tua seperti benang, sangat ringan dan kecil.",
        tips: "Objeknya kecil, gampang blur, jadi perlu foto close-up tajam.",
        tags: ["wangi", "manis"]
    },
    "serai": {
        namaLain: "Lemongrass",
        profil: "Segar lemony, herbal, dan bersih. Memberi aroma segar dan mengurangi bau amis.",
        pemakaian: "Soto, rendang, sup, ayam bakar, sambal, minuman.",
        visual: "Batang panjang beruas, bagian bawah putih, atas hijau, tekstur seperti rumput tebal.",
        tips: "Sering ketuker daun bawang (kalau dipotong) tapi serai lebih tebal dan berserat.",
        tags: ["segar", "citrus", "herbal"]
    },
    "vanili": {
        namaLain: "Vanilla (Vanilla Bean)",
        profil: "Manis creamy, aroma dessert yang sangat khas.",
        pemakaian: "Kue, susu, es krim, minuman, parfum makanan.",
        visual: "Polong panjang cokelat tua/kehitaman, agak keriput.",
        tips: "Kadang dijual sebagai ekstrak cair atau bubuk. Simpan wadah kedap, jauh dari panas, agar aroma tidak cepat hilang.",
        tags: ["manis", "wangi"]
    },
    "wijen": {
        namaLain: "Sesame Seed",
        profil: "Gurih nutty, makin kuat kalau disangrai.",
        pemakaian: "Topping roti, onde-onde, bumbu saus, taburan masakan.",
        visual: "Biji kecil oval pipih, warna putih-krem atau hitam.",
        tips: "Sering ketuker chia seed (kalau ada), tapi chia lebih bercorak. Sering muncul sebagai hamparan biji (tekstur granular).",
        tags: ["gurih"]
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SPICES_DATA;
}
