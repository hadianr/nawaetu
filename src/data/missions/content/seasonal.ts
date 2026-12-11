/**
 * Nawaetu - Islamic Habit Tracker
 * Copyright (C) 2026 Hadian Rahmat
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published
 * by the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */

import { MissionContent } from './types';

export const SEASONAL_MISSION_CONTENTS: Record<string, MissionContent> = {
    'cek_kesehatan': {
        id: 'cek_kesehatan',
        intro: 'Memastikan kondisi fisik prima sebelum memasuki bulan Ramadhan agar dapat menjalankan ibadah puasa dengan optimal.',
        fadhilah: [
            'Menjaga amanah tubuh pemberian Allah',
            'Ibadah menjadi lebih optimal jika fisik sehat (Kuat puasa & Tarawih)',
            'Mencegah mudharat (bahaya) saat berpuasa bagi yang memiliki kondisi khusus'
        ],
        guides: [
            'Cek Gula Darah: Pastikan kadar gula darah normal (Puasa & Sewaktu). Hipoglikemia saat puasa bisa berbahaya.',
            'Cek Tekanan Darah: Kontrol hipertensi atau hipotensi agar stabil saat puasa.',
            'Cek Kolesterol & Asam Urat: Hindari komplikasi setelah berbuka puasa dengan makanan berat.',
            'Lambung (Maag/GERD): Konsultasi dokter jika memiliki riwayat asam lambung kronis untuk strategi obat.',
            'Gigi & Mulut: Cek kesehatan gigi, sakit gigi saat puasa sangat mengganggu.',
            'Pola Tidur & Hidrasi: Mulai biasakan minum air putih cukup (8 gelas) dan kurangi begadang.'
        ],
        source: 'Anjuran Medis & Konteks Fiqih Kesehatan'
    },

    'maaf_maafan': {
        id: 'maaf_maafan',
        intro: 'Membersihkan hati dari dendam dan permusuhan sebelum Ramadhan agar amal ibadah tidak terhalang (terhijab) oleh sengketa sesama manusia.',
        fadhilah: [
            'Meraih ampunan Allah (Allah memaafkan hamba yang memaafkan saudaranya)',
            'Diangkat derajatnya dan dimuliakan oleh Allah',
            'Melapangkan dada dan menenangkan hati saat beribadah',
            'Bebas dari ancaman tertolaknya amal di malam Nisfu Sya\'ban (karena permusuhan)'
        ],
        readings: [
            {
                title: "Doa Memohon Ampunan untuk Orang Tua",
                arabic: "رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
                latin: "Rabbighfir lī wa liwālidayya warḥamhumā kamā rabbayānī ṣaghīrā",
                translation: "Ya Tuhanku, ampunilah dosaku dan dosa kedua orang tuaku, dan sayangilah keduanya sebagaimana mereka mendidikku di waktu kecil.",
                note: "Mulailah dengan meminta ridho orang tua"
            },
            {
                title: "Doa Menghilangkan Dendam (Ghill)",
                arabic: "رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ وَلَا تَجْعَلْ فِي قُلُوبِنَا غِلًّا لِلَّذِينَ آمَنُوا رَبَّنَا إِنَّكَ رَءُوفٌ رَحِيمٌ",
                latin: "Rabbanaghfir lanā wa li-ikhwāninallażīna sabaqūnā bil-īmān, wa lā taj'al fī qulūbinā gillal lillażīna āmanū rabbanā innaka ra'ụfur raḥīm",
                translation: "Ya Rabb kami, beri ampunlah kami dan saudara-saudara kami yang telah beriman lebih dulu dari kami, dan janganlah Engkau membiarkan kedengkian dalam hati kami terhadap orang-orang yang beriman; Ya Rabb kami, Sesungguhnya Engkau Maha Penyantun lagi Maha Penyayang.",
                note: "QS. Al-Hasyr: 10"
            }
        ],
        guides: [
            'Hubungi Orang Tua: Telepon atau kunjungi, minta maaf dengan tulus atas kesalahan lisan/perbuatan.',
            'Sapa Sahabat/Kerabat: Jika ada yang sedang "diam-diaman", jadilah yang pertama menyapa (Mendapat pahala terbaik).',
            'Lunasi Tanggungan: Jika ada hutang atau janji pada sesama, segera selesaikan atau minta kehalalan.',
            'Maafkan Kesalahan Orang: Lapangkan hati, maafkan kesalahan orang lain pada kita agar Allah memaafkan kita.'
        ],
        source: 'QS. Ali Imran: 134, HR. Muslim No. 2565'
    },

    'puasa_sunnah_ramadhan_prep': {
        id: 'puasa_sunnah_ramadhan_prep',
        intro: 'Latihan puasa sunnah di bulan Sya\'ban sebagai pemanasan fisik dan mental menyambut Ramadhan.',
        fadhilah: [
            'Membiasakan lambung dan fisik agar tidak kaget saat Ramadhan',
            'Menghidupkan sunnah di bulan yang sering dilalaikan manusia',
            'Diangkatnya amal tahunan di bulan Sya\'ban dalam keadaan berpuasa'
        ],
        niat: {
            munfarid: {
                title: "Niat Puasa Sya'ban",
                arabic: "نَوَيْتُ صَوْمَ غَدٍ عَنْ أَدَاءِ سُنَّةِ شَعْبَانَ لِلهِ تَعَالَى",
                latin: "Nawaitu shauma ghadin 'an ada'i sunnati Sya'bana lillahi ta'ala",
                translation: "Aku berniat puasa sunnah Sya'ban esok hari karena Allah Ta'ala."
            }
        },
        source: 'HR. An-Nasa\'i no. 2357'
    },

    'sedekah_subuh': {
        id: 'sedekah_subuh',
        intro: 'Setiap pagi dua malaikat turun; satu mendoakan keberkahan bagi yang berinfak, satu mendoakan kehancuran bagi yang pelit.',
        fadhilah: [
            'Didoakan langsung oleh Malaikat',
            'Tidak akan mengurangi harta, justru menambah keberkahan',
            'Menghapus dosa sebagaimana air memadamkan api'
        ],
        guides: [
            'Siapkan kaleng/kotak amal khusus di rumah, isi setiap subuh',
            'Transfer donasi online (QRIS/E-Wallet) di waktu subuh',
            'Beri makan kucing liar/makhluk Allah di pagi hari',
            'Titipkan infaq ke masjid saat sholat subuh berjamaah'
        ],
        source: 'HR. Bukhari no. 1442 & Muslim no. 1010; HR. Muslim no. 2588; HR. Tirmidzi no. 614'
    },

    'qadha_puasa': {
        id: 'qadha_puasa',
        intro: 'Hutang kepada Allah (puasa wajib) lebih berhak untuk ditunaikan. Lunasi segera sebelum masuk Ramadhan berikutnya.',
        fadhilah: [
            'Gugurnya kewajiban/dosa meninggalkan puasa',
            'Bentuk keseriusan dan ketaatan hamba',
            'Meringankan beban di akhirat'
        ],
        niat: {
            munfarid: {
                title: "Niat Puasa Qadha",
                arabic: "نَوَيْتُ صَوْمَ غَدٍ عَنْ قَضَاءِ فَرْضِ شَهْرِ رَمَضَانَ لِلهِ تَعَالَى",
                latin: "Nawaitu shauma ghadin 'an qadhā'I fardhi syahri Ramadhāna lillâhi ta'ālā.",
                translation: "Aku berniat untuk mengqadha puasa Bulan Ramadhan esok hari karena Allah Ta'ala."
            }
        },
        source: 'QS. Al-Baqarah: 184'
    },

    'puasa_syaban': {
        id: 'puasa_syaban',
        intro: 'Bulan Sya\'ban adalah bulan di mana Rasulullah SAW paling banyak berpuasa sunnah selain Ramadhan.',
        fadhilah: [
            'Rasulullah mencintai amalnya diangkat saat sedang berpuasa',
            'Melalaikan manusia (karena diapit Rajab & Ramadhan), ibadah saat orang lalai pahalanya besar',
            'Persiapan fisik terbaik jelang Ramadhan'
        ],
        niat: {
            munfarid: {
                title: "Niat Puasa Sya'ban",
                arabic: "نَوَيْتُ صَوْمَ غَدٍ عَنْ أَدَاءِ سُنَّةِ شَعْبَانَ لِلهِ تَعَالَى",
                latin: "Nawaitu shauma ghadin 'an ada'i sunnati Sya'bana lillahi ta'ala",
                translation: "Aku berniat puasa sunnah Sya'ban esok hari karena Allah Ta'ala."
            }
        },
        guides: [
            'Waktu Utama: Perbanyak puasa di awal hingga pertengahan Sya\'ban.',
            'Hari Larangan: Sebagian ulama memakruhkan puasa setelah Nisfu Sya\'ban (tgl 16-30) kecuali bagi yang sudah terbiasa (Senin-Kamis/Daud) atau Qadha.',
            'Sahur: Disunnahkan makan sahur untuk keberkahan dan kekuatan.',
            'Persiapan: Gunakan momen ini untuk melatih menahan hawa nafsu sebelum "pertandingan sesungguhnya" di Ramadhan.'
        ],
        source: 'HR. Bukhari no. 1969 & Muslim no. 1156; HR. An-Nasa\'i no. 2357'
    },

    'baca_quran_syaban': {
        id: 'baca_quran_syaban',
        intro: 'Para ulama salaf menyebut Sya\'ban sebagai "Syahrul Qurra" (Bulannya para pembaca Al-Quran).',
        fadhilah: [
            'Melembutkan hati yang keras sebelum masuk Ramadhan',
            'Melancarkan lisan agar tidak kaku saat Tadarus Ramadhan',
            'Meraih syafaat Al-Quran'
        ],
        guides: [
            'Mulai targetkan khatam 1x di bulan Sya\'ban',
            'Perbaiki tajwid (Tahsin) bacaan',
            'Baca terjemahan untuk tadabbur makna'
        ],
        source: 'Atsar Salaf (Ibnu Rajab)'
    },

    'malam_nisfu_syaban': {
        id: 'malam_nisfu_syaban',
        intro: 'Malam pertengahan Sya\'ban (tgl 15), malam di mana Allah melihat kepada makhluk-Nya dan memberikan ampunan luas.',
        fadhilah: [
            'Ampunan Allah bagi seluruh makhluk kecuali musyrik dan orang yang bermusuhan (Musaahin)',
            'Malam dikabulkannya doa (menurut sebagian ulama)',
            'Momen introspeksi diri pertengahan bulan'
        ],
        readings: [
            {
                title: "Doa Nisfu Sya'ban (Umum)",
                arabic: "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي",
                latin: "Allahumma innaka 'afuwwun tuhibbul 'afwa fa'fu 'annii",
                translation: "Ya Allah, sesungguhnya Engkau Maha Pemaaf dan suka memaafkan, maka maafkanlah aku."
            },
            {
                title: "Yasin 3x (Tradisi Ulama)",
                arabic: "يس",
                latin: "Yasin",
                translation: "Surat Yasin",
                note: "1. Niat panjang umur taat, 2. Niat tolak bala, 3. Niat kaya hati/rezeki (Boleh diamalkan sebagai wasilah doa)"
            }
        ],
        guides: [
            'Perbanyak Istighfar dan Taubat',
            'Bersihkan hati dari dendam/permusuhan dengan sesama muslim',
            'Hidupkan malam dengan sholat sunnah dan doa',
            'Hindari perbuatan syirik dan bid\'ah yang dilarang'
        ],
        source: 'HR. Ibnu Majah no. 1390 (sanadnya dha\'if; dihasankan Al-Albani karena syawahid, Ash-Shahihah 1144)'
    },

    'target_khatam': {
        id: 'target_khatam',
        intro: 'Tanpa target yang jelas, keinginan khatam hanya akan jadi angan-angan. Buat strategi realistis.',
        fadhilah: [
            'Disiplin dalam berinteraksi dengan Quran',
            'Motivasi untuk terus membaca',
            'Manajemen waktu ibadah yang lebih baik'
        ],
        guides: [
            'One Day One Juz (ODOJ): 1 Juz per hari = Khatam 30 hari',
            'Metode Sholat: Baca 2 lembar (4 halaman) setiap selesai sholat fardhu (5x4 = 20 halaman = 1 Juz)',
            'Metode Waktu: Alokasikan 30-45 menit khusus per hari'
        ],
        source: 'Tips Manajemen Ibadah'
    },

    'persiapan_ilmu': {
        id: 'persiapan_ilmu',
        intro: 'Ibadah tanpa ilmu bagaikan debu yang beterbangan. Pelajari fiqih puasa agar ibadah sah dan berkualitas.',
        fadhilah: [
            'Mengetahui mana yang membatalkan dan mana yang makruh',
            'Ibadah menjadi sah dan diterima',
            'Menghindari keragu-raguan (was-was) saat berpuasa'
        ],
        guides: [
            'Pelajari Rukun Puasa (Niat & Menahan diri)',
            'Pelajari Pembatal Puasa (Makan, Minum, Jima\', Muntah sengaja, Haid/Nifas, Gila, Murtad)',
            'Pelajari Sunnah Puasa (Sahur, Segera Berbuka, Doa)',
            'Pelajari Qadha & Fidyah'
        ],
        source: 'Kitab Fiqih'
    },

    'baca_article': { // Alias to persiapan_ilmu
        id: 'baca_article',
        intro: 'Membaca artikel atau buku tentang fiqih Ramadhan untuk memperdalam wawasan.',
        fadhilah: [
            'Pahala menuntut ilmu (Jihad fii sabilillah)',
            'Ibadah menjadi lebih berkualitas',
            'Bisa mengajarkan orang lain (Dakwah)'
        ],
        guides: [
            'Baca artikel tentang "Hal yang membatalkan puasa"',
            'Baca artikel tentang "Keutamaan Lailatul Qadar"',
            'Baca artikel tentang "Zakat Fitrah"'
        ],
        source: 'Perintah Iqra (Bacalah)'
    },

    'sholat_tarawih': {
        id: 'sholat_tarawih',
        intro: 'Sholat sunnah muakkad yang hanya ada di bulan Ramadhan. Syiar agung yang menghidupkan malam.',
        fadhilah: [
            'Diampuni dosa yang telah lalu (Man qoma romadhona iimanan wahtisaban...)',
            'Pahala sholat semalam suntuk (jika tuntas bersama imam hingga witir)',
            'Memeriahkan masjid dengan zikir dan doa'
        ],
        niat: {
            munfarid: {
                title: "Niat Sholat Tarawih (Sendiri)",
                arabic: "اُصَلِّى سُنَّةَ التَّرَاوِيْحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ لِلهِ تَعَالَى",
                latin: "Ushalli sunnatat tarāwīhi rak'ataini mustaqbilal qiblati lillāhi ta'ālā",
                translation: "Aku niat sholat sunnah tarawih dua rakaat menghadap kiblat karena Allah Ta'ala"
            },
            makmum: {
                title: "Niat Sholat Tarawih (Makmum)",
                arabic: "اُصَلِّى سُنَّةَ التَّرَاوِيْحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ مَأْمُوْمًا لِلهِ تَعَالَى",
                latin: "Ushalli sunnatat tarāwīhi rak'ataini mustaqbilal qiblati ma'mūman lillāhi ta'ālā",
                translation: "Aku niat sholat sunnah tarawih dua rakaat menghadap kiblat sebagai makmum karena Allah Ta'ala"
            }
        },
        source: 'HR. Bukhari no. 37 & Muslim no. 759; HR. Abu Dawud no. 1375 & Tirmidzi no. 806'
    },

    'bukber_hemat': {
        id: 'bukber_hemat',
        intro: 'Bukber (Buka Bersama) boleh, tapi jangan sampai israf (berlebihan) dan melalaikan sholat Maghrib/Isya.',
        fadhilah: [
            'Menghindari sifat setan (pemboros)',
            'Menjaga kesehatan pencernaan',
            'Sisa harta bisa dialokasikan untuk sedekah'
        ],
        guides: [
            'Makan secukupnya saat berbuka (Sunnah: Kurma & Air)',
            'Jangan "lapar mata" membeli semua takjil',
            'Pastikan lokasi bukber ada tempat sholat yang layak',
            'Prioritaskan sholat Maghrib sebelum makan berat'
        ],
    },

    'sahur_berkah': {
        id: 'sahur_berkah',
        intro: 'Sahur adalah pembeda puasa kita dengan Ahli Kitab, dan di dalamnya terdapat keberkahan yang besar.',
        fadhilah: [
            'Keberkahan (Barakah) dari Allah dan doa Malaikat',
            'Memberikan kekuatan fisik untuk berpuasa seharian',
            'Pembeda dengan puasa Ahli Kitab',
            'Waktu mustajab untuk beristighfar di waktu sahur'
        ],
        guides: [
            'Waktu Utama: Mengakhirkan sahur mendekati waktu Subuh (Imtak).',
            'Menu: Tidak harus berat, seteguk air pun terhitung sahur.',
            'Sunnah: Sahur dengan kurma adalah sebaik-baik sahur mukmin.',
            'Niat: Sempurnakan niat puasa saat sahur.'
        ],
        source: 'HR. Bukhari no. 1923 & Muslim no. 1095; HR. Muslim no. 1096; HR. Abu Dawud no. 2345'
    },
    'makeup_fasting': {
        id: 'makeup_fasting',
        intro: "Puasa Ramadhan yang terlewat karena uzur wajib diganti di hari lain.",
        fadhilah: ["Menunaikan kewajiban yang Allah tetapkan dalam QS. Al-Baqarah: 184", "Utang kepada Allah lebih berhak untuk ditunaikan (HR. Bukhari no. 1953)", "Lebih tenang menyambut Ramadhan tanpa utang puasa"],
        guides: ["Hitung jumlah hari yang perlu diganti.", "Pasang niat qadha sejak malam, sebelum Subuh.", "Boleh dicicil dan tidak harus berturut-turut. Usahakan selesai sebelum Ramadhan berikutnya; Aisyah RA mengqadha sampai bulan Sya'ban (HR. Bukhari no. 1950)."],
        source: "QS. Al-Baqarah: 184"
    },
    'health_checkup': {
        id: 'health_checkup',
        intro: "Tubuh yang sehat membantu ibadah Ramadhan lebih maksimal.",
        fadhilah: ["Mukmin yang kuat lebih baik dan lebih dicintai Allah daripada mukmin yang lemah (HR. Muslim no. 2664)", "Lebih siap menjalani puasa sebulan penuh", "Menjaga tubuh sebagai amanah dari Allah"],
        guides: ["Cek tekanan darah, gula darah, dan kolesterol, terutama jika punya riwayat penyakit.", "Jika punya penyakit kronis atau minum obat rutin, konsultasikan puasa dengan dokter.", "Mulai atur pola tidur dan minum air dari sekarang."],
        source: "HR. Muslim no. 2664"
    },
    'sunnah_fasting_ramadan_prep': {
        id: 'sunnah_fasting_ramadan_prep',
        intro: "Puasa Senin atau Kamis melatih tubuh dan hati sebelum Ramadhan tiba.",
        fadhilah: ["Amal diperlihatkan kepada Allah setiap Senin dan Kamis, dan Nabi Muhammad SAW suka amalnya diperlihatkan saat beliau berpuasa (HR. Tirmidzi no. 747)", "Nabi Muhammad SAW paling banyak berpuasa sunnah di bulan Sya'ban (HR. Bukhari no. 1969)", "Tubuh lebih siap menghadapi puasa sebulan penuh"],
        guides: ["Pilih Senin atau Kamis minggu ini.", "Niat bisa sejak malam, atau di pagi hari selama belum makan dan minum.", "Sahur walau sedikit, dan segerakan berbuka saat Maghrib."],
        source: "HR. Tirmidzi no. 747"
    },
    'read_fiqh_article': {
        id: 'read_fiqh_article',
        intro: "Ibadah yang dilandasi ilmu lebih tenang dan lebih terjaga dari kesalahan.",
        fadhilah: ["Menuntut ilmu adalah kewajiban setiap muslim (HR. Ibnu Majah no. 224; sanad riwayat ini sangat lemah, tetapi dishahihkan Al-Albani karena banyak jalur)", "Siapa yang Allah kehendaki kebaikan, Allah pahamkan dia dalam agama (HR. Bukhari no. 71)", "Puasa dan zakat jadi lebih yakin sah"],
        guides: ["Pilih satu topik: pembatal puasa, qadha dan fidyah, atau zakat fitrah.", "Gunakan sumber terpercaya yang mencantumkan dalil.", "Catat satu hal baru yang kamu pelajari hari ini."],
        source: "HR. Ibnu Majah no. 224"
    },
    'ramadan_fiqh_study': {
        id: 'ramadan_fiqh_study',
        intro: "Ibadah yang dilandasi ilmu lebih tenang dan lebih terjaga dari kesalahan.",
        fadhilah: ["Menuntut ilmu adalah kewajiban setiap muslim (HR. Ibnu Majah no. 224; sanad riwayat ini sangat lemah, tetapi dishahihkan Al-Albani karena banyak jalur)", "Siapa yang Allah kehendaki kebaikan, Allah pahamkan dia dalam agama (HR. Bukhari no. 71)", "Puasa dan zakat jadi lebih yakin sah"],
        guides: ["Pilih satu topik: pembatal puasa, qadha dan fidyah, atau zakat fitrah.", "Gunakan sumber terpercaya yang mencantumkan dalil.", "Catat satu hal baru yang kamu pelajari hari ini."],
        source: "HR. Ibnu Majah no. 224"
    },
    'fajr_charity': {
        id: 'fajr_charity',
        intro: "Setiap pagi ada malaikat yang mendoakan orang yang berinfak.",
        fadhilah: ["Setiap pagi dua malaikat berdoa agar Allah memberi ganti bagi yang berinfak (HR. Bukhari no. 1442)", "Sedekah tidak akan mengurangi harta (HR. Muslim no. 2588)", "Membiasakan memberi sejak awal hari"],
        guides: ["Tentukan nominal kecil yang konsisten; transfer terjadwal bisa membantu.", "Salurkan ke masjid, keluarga yang membutuhkan, atau lembaga terpercaya.", "Sedekah tidak harus uang: membantu orang dan senyum juga sedekah."],
        source: "HR. Bukhari no. 1442"
    },
    'seek_forgiveness': {
        id: 'seek_forgiveness',
        intro: "Masuki Ramadhan dengan hati yang lapang dan hubungan yang sudah diperbaiki.",
        fadhilah: ["Allah menambah kemuliaan bagi hamba yang pemaaf (HR. Muslim no. 2588)", "Hati lebih ringan menyambut Ramadhan", "Menyambung kembali silaturahmi yang renggang"],
        guides: ["Mulai dari orang tua dan keluarga terdekat.", "Sampaikan langsung atau lewat pesan yang tulus, sebutkan kesalahannya bila perlu.", "Jika ada hak orang lain, seperti utang atau barang pinjaman, kembalikan."],
        source: "HR. Muslim no. 2588"
    },
    'tarawih_prayer': {
        id: 'tarawih_prayer',
        intro: "Sholat malam Ramadhan yang menghapus dosa bagi yang mengerjakannya dengan iman.",
        fadhilah: ["Siapa yang sholat malam di bulan Ramadhan karena iman dan mengharap pahala, diampuni dosanya yang telah lalu (HR. Bukhari no. 37)", "Siapa yang sholat bersama imam sampai selesai, dicatat seperti sholat semalam suntuk (HR. Tirmidzi no. 806)", "Menghidupkan malam-malam Ramadhan"],
        niat: {
            munfarid: { title: "Niat Sholat Tarawih (Sendiri)", arabic: "أُصَلِّي سُنَّةَ التَّرَاوِيْحِ رَكْعَتَيْنِ لِلهِ تَعَالَى", latin: "Ushalli sunnatat-taraawiihi rak'ataini lillaahi ta'aalaa", translation: "Aku niat sholat sunnah Tarawih dua rakaat karena Allah ta'ala." },
            makmum: { title: "Niat Sholat Tarawih (Makmum)", arabic: "أُصَلِّي سُنَّةَ التَّرَاوِيْحِ رَكْعَتَيْنِ مَأْمُوْمًا لِلهِ تَعَالَى", latin: "Ushalli sunnatat-taraawiihi rak'ataini ma'muuman lillaahi ta'aalaa", translation: "Aku niat sholat sunnah Tarawih dua rakaat sebagai makmum karena Allah ta'ala." },
        },
        guides: ["Waktu: setelah sholat Isya hingga sebelum Subuh.", "Dikerjakan dua rakaat sekali salam; jumlah rakaat (8 atau 20) mengikuti pendapat yang kamu ikuti.", "Tutup dengan sholat Witir."],
        source: "HR. Bukhari no. 37"
    },
    'breaking_fast_dua': {
        id: 'breaking_fast_dua',
        intro: "Berbuka secukupnya, segera saat Maghrib, dan awali dengan doa.",
        fadhilah: ["Makan dan minumlah, tetapi jangan berlebihan (QS. Al-A'raf: 31)", "Manusia tetap dalam kebaikan selama menyegerakan berbuka (HR. Bukhari no. 1957)", "Tubuh tetap ringan untuk sholat Maghrib dan Tarawih"],
        readings: [
            { title: "Doa Berbuka Puasa", arabic: "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ", latin: "Dzahabazh-zhama'u wabtallatil-'uruuqu wa tsabatal-ajru in syaa Allah", translation: "Telah hilang rasa haus, urat-urat telah basah, dan pahala telah tetap, insya Allah.", note: "HR. Abu Dawud no. 2357 (hasan)" },
        ],
        guides: ["Segerakan berbuka begitu masuk waktu Maghrib.", "Awali dengan kurma atau air putih.", "Makan secukupnya; sisakan tenaga untuk ibadah malam."],
        source: "QS. Al-A'raf: 31"
    },
    'pre_dawn_meal': {
        id: 'pre_dawn_meal',
        intro: "Sahur bukan sekadar makan, tetapi sunnah yang membawa keberkahan.",
        fadhilah: ["Bersahurlah, karena pada sahur ada keberkahan (HR. Bukhari no. 1923)", "Sahur membedakan puasa kita dengan puasa Ahli Kitab (HR. Muslim no. 1096)", "Memberi tenaga untuk berpuasa seharian"],
        guides: ["Akhirkan sahur mendekati waktu Subuh.", "Pilih makanan berserat dan berprotein, dan cukupkan minum air.", "Jika tidak lapar, tetap sahur walau hanya dengan seteguk air."],
        source: "HR. Bukhari no. 1923"
    },
    'syaban_quran': {
        id: 'syaban_quran',
        intro: "Para salaf menyambut Ramadhan dengan memperbanyak tilawah sejak Sya'ban.",
        fadhilah: ["Sya'ban disebut bulan para pembaca Al-Quran (atsar Salamah bin Kuhail, dalam Lathaif Al-Ma'arif karya Ibnu Rajab)", "Nabi Muhammad SAW memperbanyak ibadah di bulan Sya'ban (HR. Bukhari no. 1969)", "Membangun kebiasaan tilawah sebelum target khatam di Ramadhan"],
        guides: ["Tentukan target harian, misalnya 4 halaman setiap selesai sholat fardhu.", "Catat bacaanmu di menu Al-Quran Nawaetu.", "Baca dengan tadabbur, bukan hanya mengejar jumlah halaman."],
        source: "Atsar Salamah bin Kuhail (Lathaif Al-Ma'arif, Ibnu Rajab)"
    },
    'mid_syaban_night': {
        id: 'mid_syaban_night',
        intro: "Malam pertengahan Sya'ban adalah kesempatan membersihkan hati dari syirik dan permusuhan.",
        fadhilah: ["Allah mengampuni seluruh makhluk-Nya pada malam Nisfu Sya'ban kecuali orang musyrik dan orang yang bermusuhan (HR. Ibnu Majah no. 1390; sanadnya dha'if, dihasankan Al-Albani karena jalur lain)", "Dorongan untuk berdamai dengan sesama sebelum Ramadhan"],
        guides: ["Perbanyak doa, istighfar, dan tilawah secara pribadi.", "Damaikan hubungan yang renggang, karena orang yang bermusuhan dikecualikan dalam hadits ini.", "An-Nawawi menilai sholat khusus 100 rakaat di malam ini tidak berdasar; cukup isi dengan ibadah yang biasa kamu lakukan."],
        source: "HR. Ibnu Majah no. 1390"
    }
};
