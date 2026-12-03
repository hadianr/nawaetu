/**
 * Nawaetu - Islamic Habit Tracker
 * Copyright (C) 2026 Hadian Rahmat
 *
 * Hadiths that worship missions cite as their dalil, so each mission can link to its source.
 * Arabic, Indonesian and English text is copied unchanged from HadeethEnc.com (see hadeethEncId);
 * its policy allows reuse if the text is unaltered, credited and kept up to date. Titles,
 * explanations and search terms are Nawaetu's own. Hadith numbers were checked against sunnah.com.
 */

import type { HadithItem } from "./types";

export const WORSHIP_PRACTICE_HADITHS: HadithItem[] = [
    {
        id: "hadith_isya_subuh_berjamaah",
        collection: "Bukhari",
        hadithNumber: "657 / 651",
        narrator: "Abu Hurairah RA",
        authenticity: "Muttafaq 'Alaih",
        category: "spiritualCategoryWorship",
        title: "Isya dan Subuh: Berat Tapi Berharga",
        titleEn: "Isha and Fajr: Heavy but Worth It",
        arabic: "عن أبي هريرة رضي الله عنه قال: قال رسول الله صلى الله عليه وسلم: «‌إِنَّ ‌أَثْقَلَ صَلَاةٍ عَلَى الْمُنَافِقِينَ صَلَاةُ الْعِشَاءِ وَصَلَاةُ الْفَجْرِ، وَلَوْ يَعْلَمُونَ مَا فِيهِمَا لَأَتَوْهُمَا وَلَوْ حَبْوًا، وَلَقَدْ هَمَمْتُ أَنْ آمُرَ بِالصَّلَاةِ فَتُقَامَ، ثُمَّ آمُرَ رَجُلًا فَيُصَلِّيَ بِالنَّاسِ، ثُمَّ أَنْطَلِقَ مَعِي بِرِجَالٍ مَعَهُمْ حُزَمٌ مِنْ حَطَبٍ إِلَى قَوْمٍ لَا يَشْهَدُونَ الصَّلَاةَ، فَأُحَرِّقَ عَلَيْهِمْ بُيُوتَهُمْ بِالنَّارِ».",
        translation: "Abu Hurairah -raḍiyallāhu 'anhu- meriwayatkan, Rasulullah ﷺ bersabda, \"Salat yang paling berat bagi orang-orang munafik adalah salat Isya dan salat Subuh. Andaikata mereka mengetahui keutamaan yang terkandung dalam keduanya, pasti mereka menghadirinya meskipun dengan cara merangkak. Sungguh aku sangat ingin menyuruh seseorang mengumandangkan ikamah, kemudian aku menyuruh seseorang untuk mengimami salat orang-orang, kemudian aku berangkat bersama dengan beberapa orang yang membawa kayu bakar menuju orang-orang yang tidak menghadiri salat, lalu membakar rumah-rumah mereka dengan api.\"",
        translationEn: "Abu Hurayrah (may Allah be pleased with him) reported: The Messenger of Allah (may Allah's peace and blessings be upon him) said: \"The most burdensome prayers for the hypocrites are the ‘Ishā’ and Fajr prayers. If they were to know the virtue of them, they would come to them, even if they had to crawl. I have almost intended to order for the prayer to be established, and appoint a man to lead the people in prayer, and then I would go along with some men having bundles of firewood, to the people who are not attending the prayer and burn their houses upon them with fire.\"",
        explanation: "Isya dan Subuh memang paling berat, apalagi setelah seharian capek atau pas kasur lagi enak-enaknya. Kata Nabi Muhammad SAW, kalau orang tahu pahalanya, mereka bakal datang ke masjid walau harus merangkak. Coba mulai dari satu waktu dulu yang paling mungkin kamu kejar berjamaah.",
        explanationEn: "Isha and Fajr are the hardest prayers, especially after a long day or when your bed feels perfect. Prophet Muhammad SAW said that if people knew their reward, they would come even if they had to crawl. Start with whichever of the two you can most realistically pray in congregation.",
        searchTerms: ["sholat isya", "sholat subuh", "isya berjamaah", "subuh berjamaah", "sholat jamaah", "masjid", "males subuh", "susah bangun", "munafik", "isha prayer", "fajr prayer", "congregation", "praying at the mosque"],
        topics: ["worship"],
        hadeethEncId: 3366
    },
    {
        id: "hadith_rawatib_sepuluh_rakaat",
        collection: "Bukhari",
        hadithNumber: "1180 / 729",
        narrator: "Abdullah bin Umar RA",
        authenticity: "Muttafaq 'Alaih",
        category: "spiritualCategoryWorship",
        title: "Sepuluh Rakaat yang Dijaga Nabi",
        titleEn: "The Ten Rak'ahs the Prophet Kept",
        arabic: "عَنِ ابْنِ عُمَرَ رَضِيَ اللَّهُ عَنْهُمَا قَالَ: حَفِظْتُ مِنَ النَّبِيِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ عَشْرَ رَكَعَاتٍ: رَكْعَتَيْنِ قَبْلَ الظُّهْرِ، وَرَكْعَتَيْنِ بَعْدَهَا، وَرَكْعَتَيْنِ بَعْدَ المَغْرِبِ فِي بَيْتِهِ، وَرَكْعَتَيْنِ بَعْدَ العِشَاءِ فِي بَيْتِهِ، وَرَكْعَتَيْنِ قَبْلَ صَلاَةِ الصُّبْحِ، وَكَانَتْ سَاعَةً لاَ يُدْخَلُ عَلَى النَّبِيِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ فِيهَا، حَدَّثَتْنِي حَفْصَةُ أَنَّهُ كَانَ إِذَا أَذَّنَ المُؤَذِّنُ وَطَلَعَ الفَجْرُ صَلَّى رَكْعَتَيْنِ، وَفِي لَفْظٍ: أَنَّ النَّبِيَّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ كَانَ يُصَلِّي بَعْدَ الْجُمُعَةِ رَكْعَتَيْنِ.",
        translation: "Ibnu Umar -raḍiyallāhu 'anhuma- berkata, \"Aku menghafal dari Nabi ﷺ sepuluh rakaat: 2 rakaat sebelum Zuhur dan 2 rakaat setelahnya, 2 rakaat setelah Magrib di rumahnya, 2 rakaat setelah Isya di rumahnya, dan 2 rakaat sebelum Subuh. Waktu-waktu tersebut adalah waktu Nabi ﷺ tidak ditemui. Aku diceritakan oleh Ḥafṣah bahwa apabila muazin telah mengumandangkan azan dan fajar telah terbit, beliau mengerjakan salat dua rakaat.\" Dalam redaksi lainnya: \"Nabi ﷺ mengerjakan salat dua rakaat setelah salat Jumat.\"",
        translationEn: "Ibn ‘Umar (may Allah be pleased with him and his father) reported: I memorized from the Prophet (may Allah's peace and blessings be upon him) ten Rak‘ahs (units of prayer): two Rak‘ahs before Zhuhr and two Rak‘ahs after it, two Rak‘ahs after Maghrib at his home, two Rak‘ahs after ‘Ishā’ at his home, and two Rak‘ahs before the Fajr prayer, an hour when none was allowed to enter upon the Prophet (may Allah's peace and blessings be upon him). Hafsah told me that after the muezzin would make Adhān (call to prayer) and after the break of dawn, the Prophet (may Allah's peace and blessings be upon him) used to offer two Rak‘ahs. Another wording reads: The Prophet (may Allah's peace and blessings be upon him) used to offer two Rak‘ahs after the Friday prayer.",
        explanation: "Ibnu Umar hafal sepuluh rakaat sunnah yang rutin dikerjakan Nabi Muhammad SAW: sebelum dan sesudah Zuhur, sesudah Magrib, sesudah Isya, dan sebelum Subuh. Cuma dua rakaat tiap kali, tapi kalau dijaga, sholat fardhumu punya 'pagar' di depan dan belakangnya. Yang sesudah Magrib dan Isya bahkan beliau kerjakan di rumah.",
        explanationEn: "Ibn Umar memorised the ten sunnah rak'ahs Prophet Muhammad SAW kept: before and after Dhuhr, after Maghrib, after Isha, and before Fajr. Just two rak'ahs each time, but kept up, they put a fence around your obligatory prayers. He even prayed the ones after Maghrib and Isha at home.",
        searchTerms: ["rawatib", "sunnah rawatib", "qabliyah", "ba'diyah", "ba'diyah isya", "ba'diyah maghrib", "ba'diyah zuhur", "qabliyah subuh", "sholat sunnah", "sholat di rumah", "sunnah prayers", "rawatib prayers", "two rakaat after isha"],
        topics: ["worship"],
        hadeethEncId: 3062
    },
    {
        id: "hadith_satu_huruf_sepuluh_kebaikan",
        collection: "Tirmidzi",
        hadithNumber: 2910,
        narrator: "Abdullah bin Mas'ud RA",
        authenticity: "Hasan",
        category: "spiritualCategoryWorship",
        title: "Satu Huruf, Sepuluh Kebaikan",
        titleEn: "One Letter, Ten Good Deeds",
        arabic: "عن عبد الله بن مسعود رضي الله عنه قال: قال رسول الله صلى الله عليه وسلم: «مَنْ قَرَأَ حَرْفًا مِنْ كِتَابِ اللهِ فَلَهُ بِهِ حَسَنَةٌ، وَالْحَسَنَةُ بِعَشْرِ أَمْثَالِهَا، لَا أَقُولُ {الم} حَرْفٌ، وَلَكِنْ {أَلِفٌ} حَرْفٌ، وَ{لَامٌ} حَرْفٌ، وَ{مِيمٌ} حَرْفٌ».",
        translation: "Abdullah bin Mas'ūd -raḍiyallāhu 'anhu- meriwayatkan, Rasulullah ﷺ bersabda, “Siapa yang membaca satu huruf dari Kitabullah (Al-Qur`an) maka baginya satu pahala kebaikan, dan satu pahala kebaikan akan dilipatgandakan menjadi sepuluh kali lipat. Aku tidak mengatakan bahwa 'alif lām mīm' itu satu huruf, akan tetapi, alif satu huruf, lām satu huruf, dan mīm satu huruf.”",
        translationEn: "‘Abdullāh ibn Mas‘ūd (may Allah be pleased with him) reported: The Messenger of Allah (may Allah’s peace and blessings be upon him) said: \"Whoever recites a letter from the Book of Allah will be credited with a good deed for it, and a good deed is multiplied tenfold. I am not saying that 'Alif-Lām-Mīm' is one letter, but Alif is a letter, Lām is a letter, and Mīm is a letter.\"",
        explanation: "Setiap huruf Al-Quran yang kamu baca dihitung satu kebaikan, lalu dilipatkan sepuluh. Alif Lam Mim saja sudah tiga huruf. Jadi jangan tunggu bisa baca satu juz; lima menit di sela scroll HP pun sudah ada nilainya.",
        explanationEn: "Every letter of the Quran you recite counts as a good deed, multiplied tenfold. Alif Lam Mim alone is three letters. So don't wait until you can manage a whole juz; five minutes between scrolling sessions already counts.",
        searchTerms: ["baca quran", "membaca al-quran", "tilawah", "pahala baca quran", "satu huruf", "sepuluh kebaikan", "alif lam mim", "ngaji", "tadarus", "khatam", "quran reading reward", "recite quran", "ten good deeds"],
        topics: ["worship"],
        hadeethEncId: 6275
    },
    {
        id: "hadith_kahfi_sepuluh_ayat_dajjal",
        collection: "Muslim",
        hadithNumber: 809,
        narrator: "Abu Darda RA",
        authenticity: "Sahih",
        category: "spiritualCategoryWorship",
        title: "Sepuluh Ayat Al-Kahfi, Benteng dari Dajjal",
        titleEn: "Ten Verses of Al-Kahf Against the Antichrist",
        arabic: "عن أبي الدرداء رضي الله عنه أن النبي صلى الله عليه وسلم قال: «مَنْ حَفِظَ عَشْرَ آيَاتٍ مِنْ أَوَّلِ سُورَةِ الكَهْفِ، عُصِمَ مِنَ الدَّجَّالِ». وفي رواية: «مِنْ آخِرِ سُورَةِ الكَهْف».",
        translation: "Abu Ad-Dardā` -raḍiyallāhu 'anhu- meriwayatkan bahwa Nabi ﷺ bersabda, \"Siapa yang menghafal sepuluh ayat dari awal Surah Al-Kahfi, niscaya ia dilindungi dari Dajal.\" Dalam riwayat lain: \" ... dari akhir Surah Al-Kahfi.\"",
        translationEn: "Abu Ad-Dardā’ (may Allah be pleased with him) reported that the Prophet (may Allah's peace and blessings be upon him) said: \"Whoever memorizes the first ten verses of Surat al-Kahf will be protected from the Antichrist.\" Another version reads: \"the last ten verses of Surat al-Kahf.\"",
        explanation: "Nabi Muhammad SAW bilang, siapa yang hafal sepuluh ayat awal Surah Al-Kahfi dilindungi dari fitnah Dajjal. Kalau baca satu surah tiap Jumat masih berat, mulai dari menghafal sepuluh ayat pertamanya dulu, sedikit demi sedikit.",
        explanationEn: "Prophet Muhammad SAW said whoever memorises the first ten verses of Surat al-Kahf will be protected from the Antichrist. If reading the whole surah every Friday feels heavy, start by memorising its first ten verses, a little at a time.",
        searchTerms: ["al-kahfi", "surah al kahfi", "al kahf", "baca al kahfi", "jumat", "malam jumat", "dajjal", "fitnah dajjal", "hafalan", "sepuluh ayat", "surah kahf", "friday", "antichrist", "memorize quran"],
        topics: ["worship"],
        hadeethEncId: 6265
    },
    {
        id: "hadith_idul_adha_sholat_dulu",
        collection: "Bukhari",
        hadithNumber: "985 / 1960",
        narrator: "Jundub bin Abdillah RA",
        authenticity: "Muttafaq 'Alaih",
        category: "spiritualCategoryWorship",
        title: "Idul Adha: Sholat Dulu, Baru Kurban",
        titleEn: "Eid al-Adha: Pray First, Then Sacrifice",
        arabic: "عن جُنْدُب بن عَبْدِ الله البجَليِّ رضي الله عنه قال: «صلى النبي صلى الله عليه وسلم يوم النَّحر، ثم خطب، ثم ذبح، وقال: من ذبح قبل أن يُصَلِّيَ فَلْيَذْبَحْ أُخرى مكانها، ومن لم يذبح فَلْيَذْبَحْ باسم الله».",
        translation: "Dari Jundub bin Abdillah Al-Bajali -raḍiyallāhu 'anhu- menuturkan, \"Nabi -ṣallallāhu 'alaihi wa sallam- salat pada hari Naḥr (Idul Adha) kemudian berkhotbah, kemudian menyembelih dan beliau bersabda, \"Siapa yang menyembelih sebelum salat hendaknya ia menyembelih (kurban) lain untuk menggantikannya, dan siapa yang belum menyembelih hendaknya ia menyembelih dengan menyebut nama Allah.\"",
        translationEn: "Jundub ibn ‘Abdullāh al-Bajali (may Allah be pleased with him) reported that the Messenger (may Allah's peace and blessings be upon him) prayed on the Day of Nahr, then delivered a sermon, then slaughtered (an animal) and said: \"Whoever slaughtered before praying should slaughter another animal instead, and whoever has not yet slaughtered should slaughter while mentioning Allah's name.\"",
        explanation: "Urutan hari raya kurban itu jelas: sholat Id, khutbah, baru menyembelih. Nabi Muhammad SAW bahkan menyuruh yang terlanjur menyembelih sebelum sholat untuk menggantinya. Jadi pagi itu, prioritaskan berangkat sholat dulu sebelum sibuk urusan hewan kurban.",
        explanationEn: "The order of Eid al-Adha is clear: Eid prayer, sermon, then the sacrifice. Prophet Muhammad SAW even told those who slaughtered before the prayer to sacrifice another animal. So on that morning, get to the prayer first before getting busy with the animals.",
        searchTerms: ["idul adha", "sholat idul adha", "sholat id", "hari raya kurban", "kurban", "qurban", "menyembelih", "hewan kurban", "lebaran haji", "eid al-adha", "eid prayer", "sacrifice", "udhiyah"],
        topics: ["worship"],
        hadeethEncId: 5400
    },
    {
        id: "hadith_idul_fitri_sholat_sebelum_khutbah",
        collection: "Bukhari",
        hadithNumber: "978 / 885",
        narrator: "Jabir bin Abdillah RA",
        authenticity: "Muttafaq 'Alaih",
        category: "spiritualCategoryWorship",
        title: "Sholat Id Dulu, Baru Khutbah",
        titleEn: "Eid Prayer First, Then the Sermon",
        arabic: "عن جابر بن عبد الله رضي الله عنهما قال: شهدتُ مع رسول الله صلى الله عليه وسلم الصلاة يوم العيد، فبدأ بالصلاة قبل الخُطبة، بغير أذان ولا إقامة، ثم قام مُتَوَكِّئاً على بلال، فأمر بتقوى الله، وحث على طاعته، وَوَعَظَ الناس وذَكَّرَهُم، ثم مَضَى حتى أتى النساء، فَوَعَظَهُن وذَكَّرَهُن، فقال: «تَصَدَّقْنَ، فإن أكثركُنَّ حَطَبُ جهنم»، فقامت امرأة من سِطَةِ النساء سَفْعَاءُ الْخَدَّيْنِ، فقالت: لم؟ يا رسول الله قال: «لأَنَّكُنَّ تُكْثِرْنَ الشَّكَاةَ، وَتَكْفُرْنَ الْعَشِيرَ»، قال: فجعلن يتصدقن من حُلِيِّهِنَّ، يُلْقِينَ في ثوب بلال من أَقْرِطَتِهِنَّ وَخَوَاتِمِهِنَّ.",
        translation: "Dari Jābir bin Abdullah -raḍiyallāhu 'anhumā- ia berkata, “Aku menghadiri salat hari raya bersama Rasulullah -ṣallallāhu 'alaihi wa sallam-, maka beliau memulai dengan salat sebelum khotbah tanpa azan dan ikamah. Kemudian beliau berdiri bertelekan kepada Bilal dan memerintahkan untuk bertakwa kepada Allah dan memotivasi untuk taat kepada-Nya, beliau menasihati manusia dan mengingatkan mereka. Setelah itu beliau berjalan menuju para wanita lalu menasihati dan mengingatkan mereka, beliau bersabda, “Hendaknya kalian bersedekah, sesungguhnya kalian adalah mayoritas kayu bakar neraka Jahannam.” Maka di antara para wanita berdirilah seorang wanita yang kedua pipinya berwarna kehitaman, ia berkata; “Kenapa wahai Rasulullah?” Maka Nabi bersabda, “Karena kalian sering mengeluh dan banyak mengingkari kebaikan suami.\" Maka para wanitapun menyedekahkan perhiasan mereka, mereka melemparkannya ke baju Bilal, berupa anting-anting dan cincin-cincin mereka.",
        translationEn: "Jābir ibn ‘Abdullāh (may Allah be pleased with him) reported: I prayed with the Messenger of Allah (may Allah’s peace and blessings be upon him) on the day of Eid. He commenced with the prayer before the sermon, and did so without Adhān or Iqāmah. He then stood up leaning on Bilāl, and he commanded people to fear Allah and obey Him, and he preached to the people and reminded them. He then walked until he reached the women, and he preached to them, admonished them, and then said to them: \"Give charity, for the majority of you will be the firewood of Hell.\" A woman in the center of the crowd, with dark spots on her cheeks, said: \"Why is that so, O Messenger of Allah?\" He said: \"It is because you often complain and show ingratitude to your spouses.\" Thus, they began to donate their jewelry, like earrings and rings, throwing them in Bilāl's garment (that he had spread out).",
        explanation: "Di hari raya, Nabi Muhammad SAW memulai dengan sholat dua rakaat tanpa azan dan ikamah, baru setelah itu khutbah. Isi khutbahnya pun bukan cuma ucapan selamat, tapi ajakan takwa dan sedekah. Jadi sebelum sibuk foto keluarga dan open house, datang sholat Id tepat waktu dan dengarkan khutbahnya sampai selesai.",
        explanationEn: "On Eid, Prophet Muhammad SAW began with a two-rak'ah prayer, without adhan or iqamah, and only then gave the sermon. His sermon was not just greetings but a call to piety and charity. So before the family photos and open house, get to the Eid prayer on time and stay for the sermon.",
        searchTerms: ["idul fitri", "sholat idul fitri", "sholat id", "lebaran", "hari raya", "khutbah id", "tanpa azan", "sedekah", "1 syawal", "eid al-fitr", "eid prayer", "eid sermon", "charity"],
        topics: ["worship"],
        hadeethEncId: 10620
    },
    {
        id: "hadith_quran_pemberi_syafaat",
        collection: "Muslim",
        hadithNumber: 804,
        narrator: "Abu Umamah RA",
        authenticity: "Sahih",
        category: "spiritualCategoryWorship",
        title: "Al-Quran Datang Membelamu",
        titleEn: "The Quran Will Speak Up for You",
        arabic: "عن أبي أمامة رضي الله عنه قال: سمعتُ رسولَ اللهِ صلى الله عليه وسلم يقولُ: «اقْرَؤُوا القرْآنَ؛ فَإنَّهُ يَأتِي يَوْمَ القِيَامَةِ شَفِيعًا لأَصْحَابِهِ».",
        translation: "Dari Abu Umāmah -raḍiyallāhu 'anhu- dia berkata, Aku mendengar Rasulullah -ṣallallāhu 'alaihi wa sallam- bersabda, \"Bacalah Al-Qur`ān, karena dia akan datang pada hari kiamat memberikan syafaat kepada para pembacanya.\"",
        translationEn: "Abu Umāmah (may Allah be pleased with him) reported: I heard the Messenger of Allah (may Allah’s peace and blessings be upon him) say: \"Read the Qur’an, as it will come as an intercessor for its companions on the Day of Resurrection.\"",
        explanation: "Al-Quran yang rutin kamu baca nanti datang di hari kiamat sebagai pemberi syafaat. Nggak harus banyak sekali duduk; satu halaman sehari yang konsisten bikin kamu jadi 'teman' Al-Quran, bukan cuma pembaca musiman tiap Ramadhan.",
        explanationEn: "The Quran you keep reading will come on the Day of Resurrection to intercede for you. You don't need long sessions; one page a day, kept up, makes you a companion of the Quran rather than a once-a-year Ramadan reader.",
        searchTerms: ["baca quran", "tadarus", "tilawah", "khatam", "target khatam", "syafaat", "syafaat al-quran", "hari kiamat", "sahabat quran", "konsisten ngaji", "quran intercession", "day of judgment", "recite quran daily"],
        topics: ["worship"],
        hadeethEncId: 5383
    }
];
