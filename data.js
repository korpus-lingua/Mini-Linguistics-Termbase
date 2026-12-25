
const terms = [
{
id:1, source:"Alphabet", target:"Abjad",
definition:"Sistem tanda tulisan yang terdiri daripada huruf yang mewakili bunyi bahasa dan disusun mengikut urutan tertentu.",
context:"Kajian sistem tulisan seperti abjad Rumi dan Jawi.",
example:"Abjad Rumi digunakan secara meluas dalam sistem penulisan Bahasa Melayu."
},
{
id:2, source:"Affix", target:"Afiks (Imbuhan)",
definition:"Bentuk terikat yang ditambahkan pada kata dasar untuk mengubah atau membentuk makna dan fungsi gramatikal.",
context:"Kajian morfologi dan proses pembentukan kata.",
example:"Imbuhan ber- dalam perkataan berjalan merupakan contoh afiks."
},
{
id:3, source:"Ablative Absolute", target:"Ablatif Absolut",
definition:"Binaan tatabahasa yang terdiri daripada partisip dan kata nama yang kedua-duanya menggunakan kasus ablatif.",
context:"Analisis struktur ayat bahasa Latin.",
example:"Ahli linguistik mengkaji binaan ablatif absolut dalam teks bahasa Latin."
},
{
id:4, source:"Ablaut", target:"Ablaut",
definition:"Perubahan vokal dalam sesuatu kata untuk menandakan fungsi gramatikal yang berbeza.",
context:"Kajian morfologi bahasa yang menggunakan perubahan vokal.",
example:"Perubahan vokal dalam sesuatu kata boleh menandakan perbezaan fungsi gramatikal."
},
{
id:5, source:"Absorption", target:"Absorpsi",
definition:"Proses asimilasi bunyi yang mengakibatkan kehilangan sesuatu fonem.",
context:"Kajian perubahan dan proses fonologi.",
example:"Proses absorpsi berlaku apabila asimilasi menyebabkan kehilangan sesuatu fonem."
},
{
id:6, source:"Adnominal", target:"Adnominal",
definition:"Kata atau frasa yang berfungsi menerangkan kata nama.",
context:"Analisis unsur penerang dalam frasa nama.",
example:"Dalam frasa rumah besar, perkataan besar berfungsi sebagai penerang adnominal."
},
{
id:7, source:"Adposition", target:"Adposisi",
definition:"Unsur tatabahasa yang merangkumi preposisi dan posposisi untuk menunjukkan hubungan antara perkataan.",
context:"Kajian hubungan tatabahasa dan kata sendi.",
example:"Kata sendi nama merupakan unsur yang berkaitan dengan adposisi."
},
{
id:8, source:"Adverb", target:"Adverba",
definition:"Kata yang menerangkan kata kerja, kata adjektif atau kata adverba yang lain.",
context:"Pengelasan golongan kata dan penerangan makna.",
example:"Perkataan sangat dalam ayat Dia sangat rajin berfungsi sebagai adverba."
},
{
id:9, source:"Aphasia", target:"Afasia",
definition:"Kehilangan sebahagian atau keseluruhan keupayaan menggunakan bahasa akibat penyakit atau kecederaan otak.",
context:"Kajian neurolinguistik dan gangguan bahasa.",
example:"Pesakit yang mengalami afasia mungkin menghadapi kesukaran menghasilkan pertuturan."
},
{
id:10, source:"Aphaeresis", target:"Aferesis",
definition:"Proses pengguguran bunyi atau perkataan pada bahagian awal sesuatu ujaran.",
context:"Kajian perubahan bunyi dan proses fonologi.",
example:"Aferesis berlaku apabila bunyi pada awal sesuatu ujaran digugurkan."
},
{
id:11, source:"Language", target:"Bahasa",
definition:"Sistem lambang yang bersifat arbitrari dan digunakan oleh masyarakat untuk berkomunikasi, berinteraksi serta mengenal pasti identiti.",
context:"Kajian sistem komunikasi manusia.",
example:"Bahasa Melayu digunakan sebagai bahasa komunikasi dalam masyarakat Malaysia."
},
{
id:12, source:"Bilingualism", target:"Bilingualisme (Kedwibahasaan)",
definition:"Keadaan apabila seseorang individu atau masyarakat menggunakan dua bahasa atau lebih.",
context:"Kajian pemerolehan dan penggunaan lebih daripada satu bahasa.",
example:"Bilingualisme dapat dilihat apabila seseorang menggunakan bahasa Melayu dan bahasa Inggeris."
},
{
id:13, source:"Agglutinative Language", target:"Bahasa Aglutinatif",
definition:"Jenis bahasa yang membentuk hubungan gramatikal melalui penggabungan unsur morfologi pada kata dasar.",
context:"Kajian sistem morfologi dan penggabungan morfem.",
example:"Bahasa aglutinatif menggunakan gabungan morfem untuk menyampaikan maklumat gramatikal."
},
{
id:14, source:"Analytic Language", target:"Bahasa Analitis",
definition:"Jenis bahasa yang menyatakan hubungan gramatikal terutamanya melalui perkataan berasingan dan susunan kata.",
context:"Kajian bahasa yang bergantung pada susunan kata.",
example:"Bahasa analitis menggunakan susunan kata untuk menunjukkan hubungan antara unsur ayat."
},
{
id:15, source:"Foreign Language", target:"Bahasa Asing",
definition:"Bahasa yang dipelajari, biasanya melalui pendidikan formal, dan tidak dianggap sebagai bahasa sendiri dari segi sosiobudaya.",
context:"Pembelajaran bahasa yang bukan bahasa pertama.",
example:"Bahasa Jepun dipelajari sebagai bahasa asing oleh penutur bahasa Melayu."
},
{
id:16, source:"Artificial Language", target:"Bahasa Buatan",
definition:"Bahasa yang direka khas untuk tujuan tertentu seperti komunikasi antarabangsa atau sistem kod komputer.",
context:"Kajian bahasa yang dicipta untuk tujuan khusus.",
example:"Esperanto merupakan contoh bahasa buatan yang dibangunkan untuk komunikasi antarabangsa."
},
{
id:17, source:"Vernacular", target:"Bahasa Daerah",
definition:"Bahasa yang digunakan oleh penduduk asal sesuatu kawasan, khususnya dalam masyarakat multilingual.",
context:"Kajian variasi bahasa masyarakat setempat.",
example:"Bahasa daerah digunakan oleh penduduk tempatan dalam komunikasi harian."
},
{
id:18, source:"Ergative Language", target:"Bahasa Ergatif",
definition:"Bahasa yang menggunakan penanda kasus tertentu untuk membezakan pelaku dan argumen lain seperti penderita.",
context:"Kajian sistem kasus dan struktur argumen bahasa.",
example:"Bahasa ergatif menggunakan penanda kasus untuk membezakan pelaku dan penderita."
},
{
id:19, source:"Flectional Language", target:"Bahasa Flektif",
definition:"Jenis bahasa yang menggunakan perubahan bentuk kata untuk menandakan hubungan gramatikal.",
context:"Kajian perubahan bentuk kata mengikut fungsi tatabahasa.",
example:"Bahasa flektif menggunakan perubahan bentuk kata untuk menandakan hubungan tatabahasa."
},
{
id:20, source:"Native Language / Mother Language", target:"Bahasa Ibunda",
definition:"Bahasa pertama yang dikuasai seseorang sejak awal kehidupannya melalui interaksi dengan masyarakat sekeliling.",
context:"Kajian pemerolehan bahasa pertama.",
example:"Bahasa Melayu menjadi bahasa ibunda bagi kanak-kanak yang membesar dalam keluarga penutur bahasa Melayu."
},
{
id:21, source:"Manner of Articulation", target:"Cara Artikulasi",
definition:"Cara aliran udara disempitkan, dihalang atau dilepaskan ketika menghasilkan bunyi bahasa.",
context:"Kajian fonetik artikulatori.",
example:"Cara artikulasi menentukan sama ada sesuatu bunyi dihasilkan sebagai bunyi letupan atau geseran."
},
{
id:22, source:"Distinctive Feature", target:"Ciri Pembeda",
definition:"Ciri fonologi yang membezakan satu unit bunyi bahasa daripada unit bunyi yang lain.",
context:"Analisis fonologi untuk membezakan fonem.",
example:"Ciri pembeda antara bunyi /p/ dengan /b/ ialah ciri penyuaraan."
},
{
id:23, source:"Speech Defect / Speech Disorder", target:"Gangguan Bahasa",
definition:"Kelainan atau gangguan bahasa yang berkaitan dengan masalah atau kecederaan psikofisiologi.",
context:"Kajian gangguan bahasa dan pertuturan.",
example:"Gangguan bahasa boleh menjejaskan keupayaan seseorang menyampaikan maklumat secara lisan."
},
{
id:24, source:"Lambdacism", target:"Cedal",
definition:"Gangguan artikulasi yang menyebabkan bunyi /r/ digantikan dengan bunyi /l/.",
context:"Kajian gangguan artikulasi bunyi.",
example:"Individu yang mengalami cedal mungkin menyebut bunyi /r/ sebagai /l/."
},
{
id:25, source:"Click", target:"Bunyi Ceklik",
definition:"Bunyi bahasa yang dihasilkan melalui mekanisme aliran udara masuk dengan menggunakan hentian velum.",
context:"Kajian fonetik bunyi klik.",
example:"Bunyi ceklik terdapat dalam sistem bunyi sesetengah bahasa di Afrika."
},
{
id:26, source:"Acoustic Feature", target:"Ciri Akustik",
definition:"Ciri fizikal bunyi bahasa yang dianalisis berdasarkan sifat akustik seperti nada dan amplitud.",
context:"Analisis akustik pertuturan dan gelombang bunyi.",
example:"Penyelidik menganalisis ciri akustik bunyi berdasarkan frekuensi dan amplitud."
},
{
id:27, source:"Extralinguistic Feature", target:"Ciri Ekstralinguistik",
definition:"Ciri komunikasi yang berada di luar struktur bahasa tetapi boleh mempengaruhi penyampaian maklumat.",
context:"Kajian komunikasi bukan linguistik.",
example:"Gerak badan dan mimik muka merupakan contoh ciri ekstralinguistik."
},
{
id:28, source:"Suprasegmental Feature", target:"Ciri Suprasegmental",
definition:"Ciri ujaran yang melibatkan lebih daripada satu segmen bunyi seperti nada, tekanan, jeda dan intonasi.",
context:"Kajian prosodi dan penghasilan ujaran.",
example:"Intonasi menaik pada akhir ayat boleh menunjukkan pertanyaan."
},
{
id:29, source:"Deixis", target:"Deiksis",
definition:"Unsur bahasa yang merujuk kepada sesuatu berdasarkan konteks penutur, tempat atau masa.",
context:"Kajian makna berdasarkan konteks penutur dan situasi.",
example:"Perkataan di sini merupakan unsur deiksis yang merujuk kepada lokasi penutur."
},
{
id:30, source:"Denotation", target:"Denotasi",
definition:"Makna langsung atau objektif sesuatu perkataan berdasarkan rujukan atau konvensi bahasa.",
context:"Analisis makna literal sesuatu perkataan.",
example:"Denotasi perkataan mawar merujuk kepada sejenis bunga."
},
{
id:31, source:"Derivation", target:"Derivasi",
definition:"Proses pembentukan kata melalui penambahan afiks bukan infleksi pada kata dasar.",
context:"Kajian pembentukan kata melalui proses pengimbuhan.",
example:"Proses derivasi menghasilkan perkataan pelajaran daripada kata dasar ajar."
},
{
id:32, source:"Diachronic", target:"Diakronis",
definition:"Pendekatan kajian bahasa yang meneliti perubahan dan perkembangan bahasa sepanjang masa.",
context:"Kajian sejarah dan perkembangan bahasa.",
example:"Kajian diakronis meneliti perubahan bahasa Melayu dari zaman dahulu hingga kini."
},
{
id:33, source:"Dialect", target:"Dialek",
definition:"Variasi bahasa yang berbeza berdasarkan faktor geografi, sosial atau zaman.",
context:"Kajian variasi bahasa berdasarkan kawasan atau kelompok sosial.",
example:"Dialek Kelantan mempunyai ciri sebutan yang berbeza daripada dialek Kedah."
},
{
id:34, source:"Diphthong", target:"Diftong",
definition:"Bunyi vokal yang mengalami perubahan kedudukan lidah dalam satu suku kata.",
context:"Kajian fonetik dan fonologi vokal.",
example:"Bunyi /ai/ dalam perkataan pandai dianalisis sebagai diftong."
},
{
id:35, source:"Diglossia", target:"Diglosia",
definition:"Situasi penggunaan dua variasi bahasa yang mempunyai fungsi sosial berbeza, biasanya variasi tinggi dan rendah.",
context:"Kajian sosiolinguistik tentang pembahagian fungsi variasi bahasa.",
example:"Diglosia dapat dilihat melalui penggunaan variasi bahasa formal dan tidak formal dalam situasi berbeza."
},
{
id:36, source:"Dissimilation", target:"Disimilasi",
definition:"Proses perubahan bunyi apabila dua bunyi yang sama atau hampir sama menjadi berbeza.",
context:"Kajian perubahan bunyi dalam sesuatu bahasa.",
example:"Disimilasi menyebabkan dua bunyi yang hampir sama berubah menjadi bunyi yang berlainan."
},
{
id:37, source:"Spelling", target:"Ejaan",
definition:"Sistem peraturan yang digunakan untuk menggambarkan bunyi bahasa melalui tulisan secara standard.",
context:"Kajian sistem tulisan dan standardisasi bahasa.",
example:"Ejaan Bahasa Melayu perlu mematuhi sistem ejaan Rumi yang standard."
},
{
id:38, source:"Ellipsis", target:"Elipsis",
definition:"Pengguguran perkataan atau unsur bahasa yang maknanya masih dapat difahami melalui konteks.",
context:"Analisis struktur ayat dan penggunaan konteks.",
example:"Dalam ayat Ali makan nasi, Abu mi, berlaku elipsis pada unsur makan."
},
{
id:39, source:"Enclitic", target:"Enklitik",
definition:"Bentuk klitik yang melekat pada unsur perkataan sebelumnya.",
context:"Kajian klitik dan struktur morfologi.",
example:"Partikel -lah dalam perkataan pergilah merupakan contoh enklitik."
},
{
id:40, source:"Epenthesis", target:"Epentesis",
definition:"Proses penyisipan bunyi atau huruf ke dalam sesuatu perkataan.",
context:"Kajian penyesuaian fonologi kata pinjaman.",
example:"Epentesis berlaku apabila bunyi tertentu disisipkan untuk memudahkan sebutan sesuatu perkataan."
},
{
id:41, source:"Etymology", target:"Etimologi",
definition:"Kajian tentang asal usul perkataan serta perubahan bentuk dan maknanya sepanjang masa.",
context:"Kajian sejarah perkataan dan perubahan makna.",
example:"Etimologi membantu penyelidik mengenal pasti asal usul sesuatu perkataan."
},
{
id:42, source:"Ethnolinguistics", target:"Etnolinguistik",
definition:"Cabang linguistik yang mengkaji hubungan antara bahasa dengan budaya dan kehidupan masyarakat.",
context:"Kajian hubungan bahasa dengan budaya masyarakat.",
example:"Etnolinguistik mengkaji penggunaan bahasa dalam adat dan tradisi sesuatu masyarakat."
},
{
id:43, source:"Euphemism", target:"Eufemisme",
definition:"Penggunaan perkataan atau ungkapan yang lebih halus untuk menggantikan ungkapan yang dianggap kasar atau tabu.",
context:"Komunikasi sopan dan penghindaran ungkapan tabu.",
example:"Ungkapan meninggal dunia digunakan sebagai eufemisme bagi perkataan mati."
},
{
id:44, source:"Euphony", target:"Eufoni",
definition:"Gabungan bunyi bahasa yang menghasilkan kesan yang menyenangkan atau merdu apabila didengar.",
context:"Kajian keindahan bunyi bahasa dan gaya bahasa sastera.",
example:"Penyair menggunakan gabungan bunyi yang menghasilkan eufoni dalam puisi."
},
{
id:45, source:"Phoneme", target:"Fonem",
definition:"Unit bunyi terkecil dalam sesuatu bahasa yang berupaya membezakan makna perkataan.",
context:"Kajian fonologi untuk mengenal pasti bunyi yang membezakan makna.",
example:"Fonem /p/ dan /b/ membezakan perkataan paku dan baku."
},
{
id:46, source:"Phonetics", target:"Fonetik",
definition:"Cabang linguistik yang mengkaji penghasilan, penyampaian dan penerimaan bunyi bahasa.",
context:"Kajian cara alat pertuturan menghasilkan bunyi.",
example:"Fonetik mengkaji bagaimana lidah dan bibir menghasilkan bunyi bahasa."
},
{
id:47, source:"Phonology", target:"Fonologi",
definition:"Cabang linguistik yang mengkaji bunyi bahasa berdasarkan fungsi dan sistemnya.",
context:"Kajian fonem, pola bunyi dan struktur suku kata.",
example:"Fonologi mengkaji perbezaan fungsi bunyi /p/ dan /b/ dalam bahasa Melayu."
},
{
id:48, source:"Phrase", target:"Frasa",
definition:"Gabungan dua perkataan atau lebih yang membentuk satu unit tatabahasa dan tidak mempunyai hubungan predikatif.",
context:"Analisis struktur tatabahasa.",
example:"Frasa rumah yang besar merupakan contoh frasa nama."
},
{
id:49, source:"Glossary", target:"Glosarium",
definition:"Senarai istilah khusus dalam sesuatu bidang yang disertakan dengan penerangan atau definisinya.",
context:"Rujukan istilah dalam bidang tertentu.",
example:"Pelajar menyediakan glosarium istilah linguistik untuk tugasan penterjemahan."
},
{
id:50, source:"Grammar", target:"Gramatika (Tatabahasa)",
definition:"Sistem bahasa yang mengatur penggabungan unit bermakna untuk membentuk unit yang lebih besar.",
context:"Kajian peraturan pembentukan perkataan dan ayat.",
example:"Tatabahasa Melayu menentukan susunan unsur dalam sesuatu ayat."
},
{
id:51, source:"Grapheme", target:"Grafem",
definition:"Unit terkecil yang membezakan sesuatu sistem tulisan.",
context:"Kajian sistem aksara dan tulisan.",
example:"Huruf b merupakan grafem yang berbeza daripada huruf d."
},
{
id:52, source:"Consonant Cluster", target:"Gugus Konsonan",
definition:"Gabungan dua atau lebih bunyi konsonan yang berlainan dalam satu suku kata tanpa diselangi vokal.",
context:"Kajian struktur suku kata.",
example:"Gabungan /str/ dalam perkataan bahasa Inggeris street merupakan gugus konsonan."
},
{
id:53, source:"Hyponymy", target:"Hiponimi",
definition:"Hubungan semantik antara makna khusus dengan makna yang lebih umum.",
context:"Analisis hubungan makna perkataan.",
example:"Perkataan mawar merupakan hiponim kepada perkataan bunga."
},
{
id:54, source:"Homonym", target:"Homonim",
definition:"Perkataan yang mempunyai bentuk tulisan dan atau sebutan yang sama tetapi tidak mempunyai hubungan makna.",
context:"Kajian hubungan makna dan bentuk perkataan.",
example:"Homonim mempunyai bentuk yang sama tetapi maknanya tidak berkaitan."
},
{
id:55, source:"Homophone", target:"Homofon",
definition:"Dua perkataan atau lebih yang mempunyai sebutan sama tetapi makna berbeza.",
context:"Kajian hubungan bunyi dan makna perkataan.",
example:"Perkataan bank dan bang dalam bahasa Inggeris ialah contoh homofon."
},
{
id:56, source:"Homograph", target:"Homograf",
definition:"Dua perkataan atau lebih yang mempunyai ejaan sama tetapi makna berbeza.",
context:"Kajian makna dan bentuk tulisan.",
example:"Perkataan tahu yang bermaksud makanan berbeza daripada tahu yang bermaksud mengetahui."
},
{
id:57, source:"Idiom", target:"Idiom (Simpulan Bahasa)",
definition:"Ungkapan yang membawa makna tertentu dan tidak dapat ditafsirkan berdasarkan gabungan makna perkataan secara langsung.",
context:"Kajian semantik dan ungkapan tetap.",
example:"Ungkapan kaki bangku bermaksud seseorang yang tidak pandai bermain bola."
},
{
id:58, source:"Infix", target:"Infiks (Sisipan)",
definition:"Afiks yang disisipkan di dalam kata dasar.",
context:"Kajian morfologi dan proses pengimbuhan.",
example:"Sisipan -el- dalam perkataan telunjuk merupakan contoh infiks."
},
{
id:59, source:"Inflection", target:"Infleksi",
definition:"Perubahan bentuk kata untuk menunjukkan pelbagai hubungan atau fungsi gramatikal.",
context:"Kajian perubahan bentuk kata mengikut fungsi tatabahasa.",
example:"Perubahan kata kerja mengikut kala dalam bahasa Inggeris merupakan contoh infleksi."
},
{
id:60, source:"Intonation", target:"Intonasi",
definition:"Pola perubahan nada suara ketika seseorang mengucapkan ayat atau sebahagian daripada ayat.",
context:"Kajian prosodi dan komunikasi lisan.",
example:"Intonasi menaik pada akhir ayat boleh menandakan pertanyaan."
},
{
id:61, source:"Jargon", target:"Jargon",
definition:"Kosa kata atau istilah khusus yang digunakan oleh kelompok masyarakat atau bidang tertentu.",
context:"Komunikasi profesional dan akademik.",
example:"Istilah fonem dan morfem merupakan jargon dalam bidang linguistik."
},
{
id:62, source:"Pause", target:"Jeda",
definition:"Hentian sementara dalam pertuturan antara bunyi, perkataan atau bahagian ujaran.",
context:"Kajian kelancaran pertuturan dan struktur ujaran.",
example:"Pembaca memberikan jeda selepas koma ketika membaca ayat tersebut."
},
{
id:63, source:"Sentence", target:"Ayat",
definition:"Unit bahasa yang dapat berdiri sendiri, mempunyai pola intonasi akhir dan terdiri daripada satu klausa atau lebih.",
context:"Analisis sintaksis.",
example:"Ayat Murid itu sedang membaca buku mempunyai subjek dan predikat."
},
{
id:64, source:"Clause", target:"Klausa",
definition:"Unit tatabahasa yang sekurang-kurangnya terdiri daripada subjek dan predikat serta berpotensi membentuk ayat.",
context:"Kajian pembentukan ayat.",
example:"Ali sedang tidur merupakan satu klausa yang mempunyai subjek dan predikat."
},
{
id:65, source:"Clitics", target:"Klitik",
definition:"Bentuk bahasa yang tidak mempunyai tekanan fonologi sendiri dan bergantung pada perkataan lain dalam frasa atau klausa.",
context:"Kajian fonologi dan morfologi.",
example:"Klitik melekat pada perkataan lain dan tidak mempunyai tekanan sendiri."
},
{
id:66, source:"Connotation", target:"Konotasi",
definition:"Makna tambahan sesuatu perkataan yang berkaitan dengan perasaan, tanggapan atau nilai yang dikaitkan dengannya.",
context:"Kajian makna tersirat dan unsur emosi.",
example:"Perkataan mawar mempunyai konotasi cinta dan kasih sayang."
},
{
id:67, source:"Lexeme", target:"Leksem",
definition:"Unit leksikal abstrak yang menjadi asas kepada pelbagai bentuk kata yang mengalami perubahan infleksi.",
context:"Kajian leksikologi dan morfologi.",
example:"Leksem makan menjadi asas kepada bentuk kata seperti memakan dan dimakan."
},
{
id:68, source:"Lexicography", target:"Leksikografi",
definition:"Bidang linguistik terapan yang mengkaji kaedah dan teknik penyusunan kamus.",
context:"Penyediaan kamus dan pangkalan data istilah.",
example:"Leksikografi melibatkan pemilihan kata, penyediaan definisi dan penyusunan entri kamus."
},
{
id:69, source:"Lexicon", target:"Leksikon",
definition:"Komponen bahasa yang mengandungi maklumat tentang makna dan penggunaan perkataan dalam sesuatu bahasa.",
context:"Kajian kosa kata dan sistem leksikal bahasa.",
example:"Leksikon Bahasa Melayu mengandungi pelbagai perkataan yang digunakan oleh penuturnya."
},
{
id:70, source:"Linguistics", target:"Linguistik",
definition:"Ilmu yang mengkaji bahasa manusia secara sistematik dan saintifik.",
context:"Kajian fonetik, fonologi, morfologi, sintaksis dan semantik.",
example:"Linguistik mengkaji struktur dan penggunaan bahasa manusia."
},
{
id:71, source:"Morpheme", target:"Morfem",
definition:"Unit bahasa terkecil yang mempunyai makna atau fungsi gramatikal dan tidak boleh dipecahkan kepada unit bermakna yang lebih kecil.",
context:"Analisis struktur dan pembentukan perkataan.",
example:"Perkataan berjalan terdiri daripada morfem ber- dan jalan."
},
{
id:72, source:"Morphology", target:"Morfologi",
definition:"Cabang linguistik yang mengkaji struktur perkataan, morfem dan kombinasi unsur pembentuk kata.",
context:"Kajian pengimbuhan, penggandaan dan pemajmukan.",
example:"Morfologi mengkaji pembentukan perkataan berlari daripada kata dasar lari."
},
{
id:73, source:"Metaphor", target:"Metafora",
definition:"Penggunaan sesuatu perkataan atau ungkapan untuk merujuk kepada perkara lain berdasarkan persamaan atau kiasan.",
context:"Kajian semantik dan gaya bahasa.",
example:"Ungkapan lautan manusia merupakan metafora yang menggambarkan jumlah manusia yang ramai."
},
{
id:74, source:"Metonymy", target:"Metonimia",
definition:"Penggunaan nama sesuatu benda untuk merujuk kepada benda lain yang mempunyai hubungan atau perkaitan dengannya.",
context:"Analisis makna kiasan berdasarkan perkaitan.",
example:"Ungkapan Istana mengumumkan keputusan tersebut menggunakan metonimia."
},
{
id:75, source:"Nasal", target:"Nasal (Sengau)",
definition:"Bunyi yang dihasilkan apabila udara keluar melalui rongga hidung.",
context:"Kajian fonetik artikulatori.",
example:"Bunyi /m/, /n/ dan /ŋ/ merupakan contoh bunyi nasal."
},
{
id:76, source:"Noun", target:"Nomina (Kata Nama)",
definition:"Golongan kata yang lazimnya berfungsi sebagai subjek atau objek dalam sesuatu klausa.",
context:"Pengelasan golongan kata dan analisis ayat.",
example:"Perkataan guru dalam ayat Guru itu mengajar murid ialah nomina."
},
{
id:77, source:"Object", target:"Objek",
definition:"Konstituen sintaksis dalam klausa transitif yang menerima atau dikenai tindakan oleh kata kerja.",
context:"Analisis struktur ayat transitif.",
example:"Dalam ayat Ali membaca buku, perkataan buku berfungsi sebagai objek."
},
{
id:78, source:"Onomatopoeia", target:"Onomatope",
definition:"Pembentukan perkataan yang meniru bunyi asal sesuatu benda atau peristiwa.",
context:"Kajian pembentukan kata dan gaya bahasa.",
example:"Perkataan kokok meniru bunyi yang dihasilkan oleh ayam."
},
{
id:79, source:"Pragmatics", target:"Pragmatik",
definition:"Cabang linguistik yang mengkaji penggunaan bahasa dalam konteks komunikasi sebenar serta maksud penutur.",
context:"Kajian makna berdasarkan situasi, penutur dan pendengar.",
example:"Kajian pragmatik membantu menjelaskan maksud sindiran dalam sesuatu perbualan."
},
{
id:80, source:"Prefix", target:"Prefiks (Awalan)",
definition:"Afiks yang ditambahkan pada bahagian hadapan kata dasar untuk membentuk perkataan atau mengubah fungsinya.",
context:"Kajian morfologi dan proses pengimbuhan.",
example:"Imbuhan ber- dalam perkataan berjalan merupakan contoh prefiks."
},
{
id:81, source:"Qamariyah Letters", target:"Huruf Qamariyah",
definition:"Huruf dalam tradisi bahasa Arab yang menyebabkan bunyi /l/ pada artikel al- disebut dengan jelas dan tidak mengalami peleburan.",
context:"Kajian fonologi dan sebutan bahasa Arab.",
example:"Dalam perkataan al-qamar, bunyi /l/ pada artikel al- disebut dengan jelas."
},
{
id:82, source:"Quantifier", target:"Pengkuantifikasi",
definition:"Kata atau ungkapan yang menyatakan jumlah atau kuantiti sesuatu kata nama.",
context:"Kajian tatabahasa dan frasa nama.",
example:"Perkataan beberapa dalam frasa beberapa orang murid merupakan pengkuantifikasi."
},
{
id:83, source:"Reduplication", target:"Reduplikasi (Penggandaan)",
definition:"Proses pengulangan keseluruhan atau sebahagian bentuk dasar kata.",
context:"Kajian morfologi dan proses pembentukan kata.",
example:"Perkataan buku-buku terbentuk melalui proses reduplikasi penuh."
},
{
id:84, source:"Register", target:"Laras Bahasa",
definition:"Variasi bahasa yang digunakan berdasarkan situasi sosial, bidang tugas atau hubungan antara penutur.",
context:"Kajian sosiolinguistik dan penggunaan bahasa mengikut situasi.",
example:"Laras bahasa akademik digunakan dalam penulisan jurnal ilmiah."
},
{
id:85, source:"Semantics", target:"Semantik",
definition:"Cabang linguistik yang mengkaji makna dalam bahasa.",
context:"Kajian makna perkataan, frasa dan ayat.",
example:"Semantik mengkaji perbezaan makna denotasi dan konotasi sesuatu perkataan."
},
{
id:86, source:"Syntax", target:"Sintaksis",
definition:"Cabang linguistik yang mengkaji aturan pembentukan frasa, klausa dan ayat.",
context:"Analisis struktur dan susunan perkataan.",
example:"Sintaksis menjelaskan susunan subjek dan predikat dalam ayat bahasa Melayu."
},
{
id:87, source:"Tagmeme", target:"Tagmem",
definition:"Unit tatabahasa asas dalam teori tagmemik yang menggabungkan fungsi atau kedudukan dengan kelas unsur yang mengisinya.",
context:"Analisis struktur tatabahasa berdasarkan teori tagmemik.",
example:"Ahli linguistik menggunakan konsep tagmem untuk menganalisis fungsi unsur dalam struktur ayat."
},
{
id:88, source:"Transcription", target:"Transkripsi",
definition:"Proses merekod atau menulis bunyi ujaran menggunakan lambang fonetik atau fonemik.",
context:"Kajian fonetik, fonologi dan dokumentasi pertuturan.",
example:"Penyelidik menggunakan simbol IPA untuk menghasilkan transkripsi bunyi perkataan."
},
{
id:89, source:"Utterance", target:"Ujaran",
definition:"Segmen bahasa lisan sebenar yang dihasilkan oleh seseorang penutur dalam situasi tertentu.",
context:"Kajian komunikasi lisan dan analisis pertuturan.",
example:"Ujaran Selamat pagi, apa khabar? digunakan dalam situasi pertemuan."
},
{
id:90, source:"Umlaut", target:"Umlaut",
definition:"Perubahan vokal dalam suku kata akar akibat pengaruh vokal pada suku kata berikutnya.",
context:"Kajian perubahan fonologi bahasa seperti bahasa Jerman.",
example:"Penyelidik mengkaji proses umlaut dalam perubahan bentuk perkataan bahasa Jerman."
},
{
id:91, source:"Verb", target:"Verba (Kata Kerja)",
definition:"Golongan kata yang lazimnya menyatakan perbuatan, proses atau keadaan.",
context:"Pengelasan golongan kata dan analisis predikat.",
example:"Perkataan membaca dalam ayat Siti membaca buku ialah verba."
},
{
id:92, source:"Vowel", target:"Vokal",
definition:"Bunyi bahasa yang dihasilkan tanpa halangan aliran udara yang ketara dalam saluran suara.",
context:"Kajian fonetik dan fonologi bunyi bahasa.",
example:"Bunyi /a/, /i/ dan /u/ merupakan contoh vokal dalam bahasa Melayu."
},
{
id:93, source:"Discourse", target:"Wacana",
definition:"Unit bahasa yang lengkap dan lebih besar daripada ayat serta mempunyai hubungan kohesi dan koherensi.",
context:"Kajian teks, komunikasi dan kesinambungan idea.",
example:"Sebuah esei yang mempunyai hubungan idea antara perenggan merupakan contoh wacana."
},
{
id:94, source:"Speech", target:"Pertuturan",
definition:"Proses penghasilan bunyi bahasa secara fizikal sebagai medium komunikasi lisan.",
context:"Kajian penghasilan bunyi dan komunikasi lisan.",
example:"Pertuturan membolehkan manusia menyampaikan maklumat melalui bahasa lisan."
},
{
id:95, source:"Xenophone", target:"Xenofon",
definition:"Bunyi asing yang diserap ke dalam sistem bunyi sesuatu bahasa bersama-sama dengan perkataan pinjaman.",
context:"Kajian fonologi dan penyesuaian bunyi bahasa pinjaman.",
example:"Ahli fonologi mengkaji bunyi asing yang muncul dalam perkataan pinjaman sebagai xenofon."
},
{
id:96, source:"X-bar Theory", target:"Teori X-Palang",
definition:"Model sintaksis generatif yang menerangkan struktur hierarki frasa berdasarkan prinsip struktur yang bersifat sejagat.",
context:"Analisis struktur frasa nama dan frasa kerja.",
example:"Teori X-palang digunakan untuk menerangkan hubungan antara inti dan penerang dalam sesuatu frasa."
},
{
id:97, source:"Yodization", target:"Yodisasi",
definition:"Proses penambahan atau penyisipan bunyi geluncuran palatal /j/ sebelum bunyi vokal atau konsonan tertentu.",
context:"Kajian perubahan bunyi dan proses fonologi.",
example:"Penyisipan bunyi /j/ dalam sesuatu perkataan dikaji sebagai proses yodisasi."
},
{
id:98, source:"Forensic Linguistics", target:"Linguistik Forensik",
definition:"Penerapan ilmu linguistik dalam bidang perundangan dan analisis bukti bahasa.",
context:"Analisis dokumen, mesej, rakaman pertuturan dan bukti linguistik.",
example:"Pakar linguistik forensik menganalisis mesej bertulis untuk membantu penyiasatan."
},
{
id:99, source:"Zero Morpheme", target:"Morfem Zero",
definition:"Unsur gramatikal yang mempunyai fungsi atau makna tertentu tetapi tidak mempunyai bentuk fonologi yang nyata.",
context:"Analisis morfologi apabila fungsi tatabahasa hadir tanpa imbuhan yang kelihatan.",
example:"Ahli morfologi mengenal pasti morfem zero apabila fungsi gramatikal wujud tanpa penanda bunyi yang nyata."
},
{
id:100, source:"Zeugma", target:"Zeugma",
definition:"Gaya bahasa yang menggunakan satu perkataan, biasanya kata kerja, untuk menghubungkan dua perkataan lain dalam makna yang berbeza.",
context:"Kajian gaya bahasa dan retorik.",
example:"Penulis menggunakan satu kata kerja untuk menghubungkan dua unsur yang membawa makna berlainan dalam ayat yang sama sebagai contoh zeugma."
}
];
