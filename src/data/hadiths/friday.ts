/**
 * Nawaetu - Islamic Habit Tracker
 * Copyright (C) 2026 Hadian Rahmat
 *
 * Friday hadith for the Friday Daily Reflection. Entries with a hadeethEncId copy their Arabic,
 * Indonesian and English text unchanged from HadeethEnc.com; the others are Nawaetu's own translation
 * of the sunnah.com text. Titles, explanations and search terms are Nawaetu's own. Hadith numbers were
 * checked against sunnah.com.
 */

import type { HadithItem } from "./types";

/** About the day itself: shown to everyone on Friday. */
export const FRIDAY_HADITHS: HadithItem[] = [
    {
        id: "hadith_jumat_hari_terbaik",
        collection: "Muslim",
        hadithNumber: "854",
        narrator: "Abu Hurairah RA",
        authenticity: "Sahih",
        category: "spiritualCategoryWorship",
        title: "Jumat, Hari Terbaik dalam Sepekan",
        titleEn: "Friday, the Best Day of the Week",
        arabic: "عَنْ أَبِي هُرَيْرَةَ رضي الله عنه أَنَّ النَّبِيَّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ قَالَ: «خَيْرُ يَوْمٍ طَلَعَتْ عَلَيْهِ الشَّمْسُ يَوْمُ الْجُمُعَةِ، فِيهِ خُلِقَ آدَمُ، وَفِيهِ أُدْخِلَ الْجَنَّةَ، وَفِيهِ أُخْرِجَ مِنْهَا، وَلَا تَقُومُ السَّاعَةُ إِلَّا فِي يَوْمِ الْجُمُعَةِ».",
        translation: "Abu Hurairah -raḍiyallāhu 'anhu- meriwayatkan bahwa Nabi ﷺ bersabda, \"Sebaik-baik hari padanya matahari terbit adalah hari Jumat. Pada hari itu Adam diciptakan, pada hari itu ia dimasukkan ke dalam surga, dan pada hari itu ia dikeluarkan darinya. Di samping itu, hari Kiamat tidak akan terjadi kecuali pada hari Jumat.\"",
        translationEn: "Abu Hurayrah (may Allah be pleased with him) reported that the Prophet (may Allah's peace and blessings be upon him) said: \"The best day upon which the sun has risen is Friday; on it Adam was created, on it he was admitted to Paradise, on it he was expelled therefrom, and the Hour will not take place except on Friday.\"",
        explanation: "Jumat bukan sekadar akhir pekan kerja. Nabi Muhammad SAW menyebutnya hari terbaik: hari Nabi Adam diciptakan dan hari Kiamat kelak terjadi. Isi hari ini dengan satu amal kecil yang biasanya terlewat, misalnya shalawat atau doa di sore hari.",
        explanationEn: "Friday is more than the end of the work week. Prophet Muhammad SAW called it the best day: the day Adam was created and the day the Hour will come. Fill today with one small deed you usually skip, such as sending blessings on the Prophet or making dua in the late afternoon.",
        searchTerms: ["hari jumat", "keutamaan jumat", "hari terbaik", "nabi adam", "kiamat", "friday", "best day"],
        topics: ["worship"],
        hadeethEncId: 3711
    },
    {
        id: "hadith_jumat_penghapus_dosa",
        collection: "Muslim",
        hadithNumber: "233",
        narrator: "Abu Hurairah RA",
        authenticity: "Sahih",
        category: "spiritualCategoryWorship",
        title: "Dari Jumat ke Jumat, Dosa Dihapus",
        titleEn: "Friday to Friday Wipes Away Sins",
        arabic: "عن أبي هريرة رضي الله عنه أن رسول الله صلى الله عليه وسلم كان يقول: «الصَّلَوَاتُ الْخَمْسُ، وَالْجُمُعَةُ إِلَى الْجُمُعَةِ، وَرَمَضَانُ إِلَى رَمَضَانَ، مُكَفِّرَاتٌ مَا بَيْنَهُنَّ إِذَا اجْتَنَبَ الْكَبَائِرَ».",
        translation: "Abu Hurairah -raḍiyallāhu 'anhu- meriwayatkan bahwa Rasulullah ﷺ bersabda, \"Salat lima waktu, (salat) Jumat ke Jumat berikutnya, dan (puasa) Ramadan ke Ramadan berikutnya adalah penghapus dosa di antara keduanya jika dosa besar dijauhi.\"",
        translationEn: "Abu Hurayrah (may Allah be pleased with him) reported: The Messenger of Allah (may Allah’s peace and blessings be upon him) said: \"The five (daily) prayers, Friday prayer to the next Friday prayer, and Ramadan to the next Ramadan are expiation of the sins committed between them, so long as major sins are avoided.\"",
        explanation: "Sholat lima waktu, Jumat ke Jumat, dan Ramadhan ke Ramadhan menghapus dosa-dosa kecil di antaranya, selama dosa besar dijauhi. Jumat jadi titik untuk mulai lagi: tutup pekan dengan istighfar dan buka pekan baru dengan niat yang lebih lurus.",
        explanationEn: "The five prayers, Friday to Friday, and Ramadan to Ramadan wipe out the minor sins between them, as long as major sins are avoided. Let Friday be a reset point: close the week with istighfar and open the next with a clearer intention.",
        searchTerms: ["penghapus dosa", "jumat ke jumat", "sholat lima waktu", "ramadhan", "dosa besar", "expiation", "friday"],
        topics: ["worship"],
        hadeethEncId: 3591
    },
    {
        id: "hadith_jumat_pasar_surga",
        collection: "Muslim",
        hadithNumber: "2833",
        narrator: "Anas bin Malik RA",
        authenticity: "Sahih",
        category: "spiritualCategoryWorship",
        title: "Pasar Surga Setiap Jumat",
        titleEn: "The Market of Paradise Every Friday",
        arabic: "عَنْ أَنَسِ بْنِ مَالِكٍ رَضيَ اللهُ عنهُ أَنَّ رَسُولَ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ قَالَ: «إِنَّ فِي الْجَنَّةِ لَسُوقًا، يَأْتُونَهَا كُلَّ جُمُعَةٍ، فَتَهُبُّ رِيحُ الشَّمَالِ فَتَحْثُو فِي وُجُوهِهِمْ وَثِيَابِهِمْ، فَيَزْدَادُونَ حُسْنًا وَجَمَالًا، فَيَرْجِعُونَ إِلَى أَهْلِيهِمْ وَقَدِ ازْدَادُوا حُسْنًا وَجَمَالًا، فَيَقُولُ لَهُمْ أَهْلُوهُمْ: وَاللهِ لَقَدِ ازْدَدْتُمْ بَعْدَنَا حُسْنًا وَجَمَالًا، فَيَقُولُونَ: وَأَنْتُمْ وَاللهِ لَقَدِ ازْدَدْتُمْ بَعْدَنَا حُسْنًا وَجَمَالًا».",
        translation: "Anas bin Mālik -raḍiyallāhu 'anhu- meriwayatkan bahwa Rasulullah ﷺ bersabda, \"Sesungguhnya di surga itu terdapat pasar yang mereka (ahli surga) kunjungi setiap Jumat. Lalu angin utara berhembus dan mengenai wajah dan pakaian mereka, maka mereka bertambah tampan dan indah. Kemudian mereka pulang ke keluarga mereka, sementara mereka telah bertambah tampan dan indah. Lantas keluarga mereka berkata, 'Demi Allah! Kalian telah bertambah tampan dan indah setelah meninggalkan kami.' Mereka berkata, 'Demi Allah! Bahkan kalian juga telah bertambah cantik dan jelita sepeninggal kami.'\"",
        translationEn: "Anas ibn Mālik (may Allah be pleased with him) reported that the Messenger of Allah (may Allah's peace and blessings be upon him) said: \"Verily, in Paradise there is a market to which they will come every Friday. The north wind will blow, scattering its breeze on their faces and clothes, increasing them in charm and beauty. Then they return to their families, having increased in charm and beauty; their families will say to them: By Allah, you have increased in charm and beauty after us. They will then say: And you, by Allah, have increased in charm and beauty after us.\"",
        explanation: "Bahkan di surga, Jumat tetap jadi hari istimewa: penghuninya datang ke sebuah pasar lalu pulang dengan wajah yang makin indah. Jumat di dunia adalah latihan untuk Jumat di sana, jadi sambut hari ini dengan hati yang lebih bersih.",
        explanationEn: "Even in Paradise, Friday stays special: its people visit a market and return more beautiful than before. Friday in this world is practice for Friday there, so welcome today with a cleaner heart.",
        searchTerms: ["pasar surga", "surga", "jannah", "hari jumat", "friday", "paradise market"],
        topics: ["worship"],
        hadeethEncId: 8353
    },
    {
        id: "hadith_jumat_puasa_sendiri",
        collection: "Bukhari",
        hadithNumber: "1985 / 1144",
        narrator: "Abu Hurairah RA",
        authenticity: "Muttafaq 'Alaih",
        category: "spiritualCategoryWorship",
        title: "Puasa Jumat Jangan Sendirian",
        titleEn: "Don't Single Out Friday for Fasting",
        arabic: "عن أبي هريرة رضي الله عنه قال: سمعت رسول الله صلى الله عليه وسلم يقول: «لا يَصُومَنَّ أحدكم يوم الجمعة، إلا أن يصومَ يومًا قبله أو بعده».",
        translation: "Dari Abu Hurairah -raḍiyallāhu 'anhu-, ia berkata, Aku mendengar Rasulullah -ṣallallāhu 'alaihi wa sallam- bersabda, “Janganlah sekali-kali salah seorang dari kalian berpuasa pada hari Jumat kecuali ‎dia berpuasa sehari sebelumnya atau sesudahnya.”‎",
        translationEn: "Abu Hurayrah (may Allah be pleased with him) reported: I heard the Messenger of Allah (may Allah's peace and blessings be upon him) say: \"None of you should fast on Friday, unless he fasts a day before it or a day after it.\"",
        explanation: "Mau puasa sunnah di hari Jumat? Nabi Muhammad SAW melarang mengkhususkan Jumat saja; gandengkan dengan puasa Kamis atau Sabtu. Ini berlaku untuk puasa sunnah, bukan qadha atau puasa yang memang jatuh di hari Jumat.",
        explanationEn: "Planning a voluntary fast on Friday? Prophet Muhammad SAW forbade singling out Friday alone; pair it with Thursday or Saturday. This is about voluntary fasting, not making up missed fasts or a fast that happens to fall on Friday.",
        searchTerms: ["puasa jumat", "puasa sunnah", "puasa kamis", "puasa sabtu", "fasting friday", "voluntary fast"],
        topics: ["worship"],
        hadeethEncId: 4449
    },
    {
        id: "hadith_jumat_subuh_sajdah_insan",
        collection: "Bukhari",
        hadithNumber: "891 / 880",
        narrator: "Abu Hurairah RA",
        authenticity: "Muttafaq 'Alaih",
        category: "spiritualCategoryWorship",
        title: "Surah Subuh di Hari Jumat",
        titleEn: "The Fajr Surahs of Friday",
        arabic: "عن أبي هُرَيْرة رضي الله عنه قال: «كان النبي صلى الله عليه وسلم يَقْرأ فِي صلاة الفجر يَومَ الجُمُعَةِ: الم تَنْزِيلُ السَّجْدَةَ وهَلْ أتى على الإنسَان».",
        translation: "Dari Abu Hurairah -raḍiyallāhu 'anhu- berkata, \"Rasulullah -ṣallallāhu 'alaihi wa sallam- biasa membaca surah As-Sajdah dan Al-Insān ketika salat Subuh pada hari Jumat.\"",
        translationEn: "Abu Hurayrah (may Allah be pleased with him) reported: The Prophet (may Allah's peace and blessings be upon him) used to recite two Sūrahs to read in the Fajr prayer on Friday: Sūrat As-Sajdah and Sūrat al-Insān.",
        explanation: "Nabi Muhammad SAW biasa membaca As-Sajdah dan Al-Insan saat Subuh hari Jumat. Keduanya mengingatkan penciptaan manusia dan hari akhir, yang memang terjadi di hari Jumat. Kalau belum hafal, coba baca atau dengarkan keduanya pagi ini.",
        explanationEn: "Prophet Muhammad SAW used to recite As-Sajdah and Al-Insan in Fajr on Friday. Both recall the creation of mankind and the Last Day, which belong to Friday. If you have not memorised them, read or listen to them this morning.",
        searchTerms: ["subuh jumat", "as-sajdah", "al-insan", "surat sajdah", "sholat subuh", "fajr friday", "sunnah jumat"],
        topics: ["worship"],
        hadeethEncId: 5320
    },
    {
        id: "hadith_jumat_waktu_mustajab",
        collection: "Abu Dawud",
        hadithNumber: "1048",
        narrator: "Jabir bin Abdullah RA",
        authenticity: "Sahih",
        category: "spiritualCategoryWorship",
        title: "Waktu Mustajab Jumat Sore",
        titleEn: "The Answered Hour of Friday Afternoon",
        arabic: "يَوْمُ الْجُمُعَةِ ثِنْتَا عَشْرَةَ سَاعَةً، لَا يُوجَدُ مُسْلِمٌ يَسْأَلُ اللَّهَ عَزَّ وَجَلَّ شَيْئًا إِلَّا آتَاهُ اللَّهُ عَزَّ وَجَلَّ، فَالْتَمِسُوهَا آخِرَ سَاعَةٍ بَعْدَ الْعَصْرِ",
        translation: "Hari Jumat itu dua belas jam. Tidaklah seorang muslim meminta sesuatu kepada Allah 'Azza wa Jalla di dalamnya melainkan Allah memberikannya. Carilah waktu itu di akhir waktu setelah Ashar.",
        translationEn: "Friday is twelve hours. There is no Muslim who asks Allah, the Mighty and Majestic, for anything in it but Allah gives it to him. So seek it in the last hour after Asr.",
        explanation: "Ada satu waktu di hari Jumat ketika doa seorang muslim pasti dikabulkan; hadits ini menyarankan mencarinya di akhir waktu setelah Ashar. Siapkan daftar doamu dan luangkan beberapa menit menjelang Maghrib, di rumah atau di mana saja. Asal hadits waktu ini ada di Bukhari 935 dan Muslim 852. Catatan derajat: dishahihkan Al-Albani.",
        explanationEn: "There is an hour on Friday when a Muslim's dua is surely answered; this hadith advises seeking it in the last hour after Asr. Prepare your list of duas and set aside a few minutes before Maghrib, at home or anywhere. The hour itself is reported in Bukhari 935 and Muslim 852. Grading note: graded sahih by al-Albani.",
        searchTerms: ["waktu mustajab", "doa jumat", "setelah ashar", "jumat sore", "doa dikabulkan", "answered hour", "friday dua"],
        topics: ["worship"]
    },
    {
        id: "hadith_jumat_perbanyak_shalawat",
        collection: "Abu Dawud",
        hadithNumber: "1047",
        narrator: "Aus bin Aus RA",
        authenticity: "Sahih",
        category: "spiritualCategoryWorship",
        title: "Perbanyak Shalawat di Hari Jumat",
        titleEn: "Send Abundant Blessings on Friday",
        arabic: "إِنَّ مِنْ أَفْضَلِ أَيَّامِكُمْ يَوْمَ الْجُمُعَةِ، فِيهِ خُلِقَ آدَمُ، وَفِيهِ قُبِضَ، وَفِيهِ النَّفْخَةُ، وَفِيهِ الصَّعْقَةُ، فَأَكْثِرُوا عَلَيَّ مِنَ الصَّلَاةِ فِيهِ، فَإِنَّ صَلَاتَكُمْ مَعْرُوضَةٌ عَلَيَّ",
        translation: "Sesungguhnya di antara hari kalian yang paling utama adalah hari Jumat. Pada hari itu Adam diciptakan dan diwafatkan, pada hari itu sangkakala ditiup, dan pada hari itu terjadi kematian seluruh makhluk. Maka perbanyaklah shalawat kepadaku pada hari itu, karena shalawat kalian diperlihatkan kepadaku.",
        translationEn: "Among the best of your days is Friday: on it Adam was created and on it he died, on it the trumpet will be blown and on it all will swoon. So send abundant blessings upon me on that day, for your blessings are presented to me.",
        explanation: "Jumat adalah hari untuk memperbanyak shalawat kepada Nabi Muhammad SAW, dan shalawat kita disampaikan kepada beliau. Coba pasang target kecil, misalnya 100 shalawat sepanjang hari ini; bisa sambil di jalan atau mengerjakan pekerjaan rumah. Catatan derajat: dishahihkan Al-Albani.",
        explanationEn: "Friday is the day to send abundant blessings on Prophet Muhammad SAW, and our blessings are conveyed to him. Set a small goal, such as 100 blessings through the day; you can say them on the road or while doing chores. Grading note: graded sahih by al-Albani.",
        searchTerms: ["shalawat", "sholawat jumat", "salawat", "bershalawat", "friday blessings", "salawat on the prophet"],
        topics: ["worship"]
    }
];

/** About attending Jumu'ah, which is obligatory on men: shown to men on Friday. */
export const JUMUAH_HADITHS: HadithItem[] = [
    {
        id: "hadith_jumat_simak_khutbah",
        collection: "Muslim",
        hadithNumber: "857",
        narrator: "Abu Hurairah RA",
        authenticity: "Sahih",
        category: "spiritualCategoryWorship",
        title: "Wudu, Datang, Simak Khutbah",
        titleEn: "Wudu, Come Early, Listen to the Khutbah",
        arabic: "عَنْ أَبِي هُرَيْرَةَ رضي الله عنه قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: «مَنْ تَوَضَّأَ فَأَحْسَنَ الْوُضُوءَ ثُمَّ أَتَى الْجُمُعَةَ فَاسْتَمَعَ وَأَنْصَتَ غُفِرَ لَهُ مَا بَيْنَهُ وَبَيْنَ الْجُمُعَةِ وَزِيَادَةُ ثَلَاثَةِ أَيَّامٍ، وَمَنْ مَسَّ الْحَصَى فَقَدْ لَغَا».",
        translation: "Abu Hurairah -raḍiyallāhu 'anhu- meriwayatkan, Rasulullah ﷺ bersabda, \"Siapa yang berwudu lalu menyempurnakan wudunya kemudian datang ke tempat salat Jumat, lantas menyimak (khotbah) dengan saksama dan diam, maka akan diampuni (dosanya) antara Jumat itu dengan Jumat setelahnya dan ditambah tiga hari. Siapa yang memegang (memainkan) kerikil, maka ia telah berbuat sia-sia.\"",
        translationEn: "Abu Hurayrah (may Allah be pleased with him) reported: The Messenger of Allah (may Allah's peace and blessings be upon him) said: \"He who performs ablution properly and then comes to the Friday prayer and listens to it attentively and keeps silent, his sins between that Friday and the following Friday will be forgiven, with the addition of three more days; but he who touches a pebble has engaged in idle activity.\"",
        explanation: "Pahala Jumat bukan cuma untuk yang hadir, tapi untuk yang benar-benar menyimak. Simpan HP sebelum khutbah mulai; memainkan sesuatu saat khutbah saja sudah dianggap sia-sia, apalagi scroll layar.",
        explanationEn: "Friday's reward is not only for showing up but for truly listening. Put your phone away before the khutbah starts; if fiddling with pebbles makes it idle, scrolling a screen is no better.",
        searchTerms: ["khutbah jumat", "sholat jumat", "wudhu", "menyimak", "jangan main hp", "friday sermon", "jumuah"],
        topics: ["worship"],
        hadeethEncId: 5433
    },
    {
        id: "hadith_jumat_berangkat_awal",
        collection: "Bukhari",
        hadithNumber: "881 / 850",
        narrator: "Abu Hurairah RA",
        authenticity: "Muttafaq 'Alaih",
        category: "spiritualCategoryWorship",
        title: "Berangkat Jumat Lebih Awal",
        titleEn: "Go Early to Jumu'ah",
        arabic: "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللَّهُ عَنْهُ أَنَّ رَسُولَ اللَّهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ قَالَ: «مَنِ اغْتَسَلَ يَوْمَ الجُمُعَةِ غُسْلَ الجَنَابَةِ ثُمَّ رَاحَ، فَكَأَنَّمَا قَرَّبَ بَدَنَةً، وَمَنْ رَاحَ فِي السَّاعَةِ الثَّانِيَةِ، فَكَأَنَّمَا قَرَّبَ بَقَرَةً، وَمَنْ رَاحَ فِي السَّاعَةِ الثَّالِثَةِ، فَكَأَنَّمَا قَرَّبَ كَبْشًا أَقْرَنَ، وَمَنْ رَاحَ فِي السَّاعَةِ الرَّابِعَةِ، فَكَأَنَّمَا قَرَّبَ دَجَاجَةً، وَمَنْ رَاحَ فِي السَّاعَةِ الخَامِسَةِ، فَكَأَنَّمَا قَرَّبَ بَيْضَةً، فَإِذَا خَرَجَ الإِمَامُ حَضَرَتِ المَلاَئِكَةُ يَسْتَمِعُونَ الذِّكْرَ».",
        translation: "Abu Hurairah -raḍiyallāhu 'anhu- meriwayatkan, bahwa Rasulullah ﷺ bersabda, \"Siapa yang mandi di hari Jumat seperti mandi janabat, kemudian berangkat di awal waktu maka seolah-olah ia berkurban seekor unta. Siapa yang berangkat di waktu kedua seolah-olah ia berkurban seekor sapi. Siapa yang berangkat di waktu ketiga seolah-olah ia berkurban seekor kambing bertanduk. Siapa yang berangkat di waktu keempat seolah-olah ia berkurban seekor ayam. Siapa yang berangkat di waktu kelima seolah-olah ia berkurban sebutir telur. Lalu apabila imam telah keluar (naik mimbar), para malaikat turut hadir untuk mendengarkan khotbah.\"",
        translationEn: "Abu Hurayrah (may Allah be pleased with him) reported: The Messenger of Allah (may Allah's peace and blessings be upon him) said: \"Whoever takes a bath on Friday, like the bath taken from sexual impurity, and then goes (to the mosque) is like the one who offers a camel as a sacrifice; whoever goes at the second hour is like the one who offers a cow as a sacrifice; whoever goes at the third hour is like the one who offers a horned ram as a sacrifice; whoever goes at the fourth hour is like the one who offers a chicken as a sacrifice; and whoever goes at the fifth hour is like one who offers an egg as a sacrifice. When the Imām comes out, the angels come to listen to the Dhikr.\"",
        explanation: "Makin awal berangkat ke masjid, makin besar pahalanya: dari setara berkurban unta sampai sebutir telur. Coba hari ini selesaikan urusan sebelum jam sebelas dan tiba sebelum adzan.",
        explanationEn: "The earlier you go to the mosque, the greater the reward: from the equal of sacrificing a camel down to an egg. Today, try to wrap up work before eleven and arrive before the adhan.",
        searchTerms: ["sholat jumat", "datang awal", "berangkat awal", "berkurban unta", "masjid", "jumuah", "go early"],
        topics: ["worship"],
        hadeethEncId: 5393
    },
    {
        id: "hadith_jumat_diam_khutbah",
        collection: "Bukhari",
        hadithNumber: "934 / 851",
        narrator: "Abu Hurairah RA",
        authenticity: "Muttafaq 'Alaih",
        category: "spiritualCategoryWorship",
        title: "Diam Saat Khutbah",
        titleEn: "Silence During the Khutbah",
        arabic: "عن أبِي هُرَيرةَ رضي الله عنه أنَّ رسول الله صلى الله عليه وسلمَ قال: «إذا قُلْتَ لِصَاحِبِكَ: أَنْصِتْ، يومَ الجمعةِ، والْإِمامُ يَخْطُبُ، فَقَدْ لَغَوْتَ».",
        translation: "Abu Hurairah -raḍiyallāhu 'anhu- meriwayatkan bahwa Rasulullah ﷺ bersabda, \"Jika engkau berkata kepada temanmu di hari Jumat, 'Diamlah', sementara imam sedang berkhotbah, sungguh engkau telah berbuat lagwu (dosa).\"",
        translationEn: "Abu Hurayrah (may Allah be pleased with him) reported: The Messenger of Allah (may Allah's peace and blessings be upon him) said: \"If you say to your companion 'listen' on Friday while the Imām is delivering the sermon, you have thus engaged in idle talk.\"",
        explanation: "Bahkan menegur orang lain dengan kata \"diam\" saat khutbah sudah termasuk sia-sia. Khutbah adalah waktu mendengar, bukan mengobrol atau membalas chat.",
        explanationEn: "Even telling someone to \"be quiet\" during the khutbah counts as idle talk. The khutbah is a time to listen, not to chat or reply to messages.",
        searchTerms: ["khutbah jumat", "diam", "ngobrol saat khutbah", "lagha", "sholat jumat", "friday sermon", "silence"],
        topics: ["worship"],
        hadeethEncId: 3107
    },
    {
        id: "hadith_jumat_mandi_wangi",
        collection: "Bukhari",
        hadithNumber: "880 / 846",
        narrator: "Abu Sa'id Al-Khudri RA",
        authenticity: "Muttafaq 'Alaih",
        category: "spiritualCategoryWorship",
        title: "Mandi, Siwak, dan Wangi untuk Jumat",
        titleEn: "Bathe, Brush, and Wear Perfume for Jumu'ah",
        arabic: "عَنْ عَمْرِو بْنُ سُلَيْمٍ الأَنْصَارِيُّ قَالَ: أَشْهَدُ عَلَى أَبِي سَعِيدٍ قَالَ: أَشْهَدُ عَلَى رَسُولِ اللَّهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ قَالَ: «الغُسْلُ يَوْمَ الجُمُعَةِ وَاجِبٌ عَلَى كُلِّ مُحْتَلِمٍ، وَأَنْ يَسْتَنَّ، وَأَنْ يَمَسَّ طِيبًا إِنْ وَجَدَ».",
        translation: "'Amr bin Sulaim Al-Anṣāri meriwayatkan, ia  berkata, \"Aku bersaksi bahwa Abu Sa'īd bahwa berkata, 'Aku bersaksi bahwa Rasulullah ﷺ beliau bersabda', 'Mandi pada hari Jumat hukumnya wajib bagi setiap orang yang balig. Hendaknya dia bersiwak dan memakai wewangian jika ada.'\"",
        translationEn: "‘Amr ibn Sulaym al-Ansāri reported: I bear witness that Abu Sa‘īd said: I bear witness that the Messenger of Allah (may Allah's peace and blessings be upon him) said: \"Taking a bath on Friday is obligatory for every pubescent male Muslim, and cleaning the teeth with the tooth-stick and applying perfume if available.\"",
        explanation: "Jumat dimulai sebelum ke masjid: mandi, bersihkan gigi, dan pakai wewangian kalau ada. Datang dalam keadaan rapi dan wangi juga menghormati jamaah di sebelahmu.",
        explanationEn: "Friday starts before you leave for the mosque: bathe, clean your teeth, and wear perfume if you have it. Arriving clean and fragrant also honours the people praying beside you.",
        searchTerms: ["mandi jumat", "siwak", "sikat gigi", "parfum", "wangi", "sholat jumat", "ghusl friday"],
        topics: ["worship"],
        hadeethEncId: 10036
    }
];

/** Jumu'ah for women (not obligatory, the mosque still open to them): shown to women on Friday. */
export const WOMEN_FRIDAY_HADITHS: HadithItem[] = [
    {
        id: "hadith_jumat_wanita_tidak_wajib",
        collection: "Abu Dawud",
        hadithNumber: "1067",
        narrator: "Thariq bin Syihab RA",
        authenticity: "Sahih",
        category: "spiritualCategoryWorship",
        title: "Jumat Wajib, Kecuali Empat Golongan",
        titleEn: "Jumu'ah Is a Duty, Except for Four",
        arabic: "الْجُمُعَةُ حَقٌّ وَاجِبٌ عَلَى كُلِّ مُسْلِمٍ فِي جَمَاعَةٍ إِلَّا أَرْبَعَةً: عَبْدٌ مَمْلُوكٌ، أَوِ امْرَأَةٌ، أَوْ صَبِيٌّ، أَوْ مَرِيضٌ",
        translation: "Sholat Jumat secara berjamaah adalah kewajiban atas setiap muslim, kecuali empat golongan: budak, wanita, anak kecil, dan orang sakit.",
        translationEn: "Jumu'ah in congregation is a binding duty on every Muslim except four: a slave, a woman, a child, and a sick person.",
        explanation: "Sholat Jumat tidak diwajibkan atas wanita, jadi siang ini kamu cukup sholat Dzuhur empat rakaat seperti biasa. Kalau ikut sholat Jumat di masjid, sholatnya sah dan menggantikan Dzuhur. Keutamaan hari Jumat yang lain (doa setelah Ashar, shalawat, Al-Kahfi) tetap terbuka penuh untukmu. Catatan derajat: dishahihkan Al-Albani; Abu Dawud mencatat Thariq melihat Nabi Muhammad SAW tetapi tidak mendengar langsung darinya, dan riwayat sahabat seperti ini diterima para ulama.",
        explanationEn: "Jumu'ah is not obligatory on women, so this afternoon you simply pray the usual four rak'ahs of Dhuhr. If you attend Jumu'ah at the mosque, it is valid and takes the place of Dhuhr. The other virtues of Friday (dua after Asr, blessings on the Prophet, Al-Kahf) remain fully open to you. Grading note: graded sahih by al-Albani; Abu Dawud notes that Tariq saw Prophet Muhammad SAW but did not hear from him directly, and scholars accept such a Companion's report.",
        searchTerms: ["sholat jumat wanita", "wanita jumat", "dzuhur", "perempuan sholat jumat", "women jumuah", "friday women"],
        topics: ["women", "worship"]
    },
    {
        id: "hadith_jumat_wanita_ke_masjid",
        collection: "Abu Dawud",
        hadithNumber: "565",
        narrator: "Abu Hurairah RA",
        authenticity: "Hasan",
        category: "spiritualCategoryWorship",
        title: "Wanita Boleh ke Masjid",
        titleEn: "Women May Go to the Mosque",
        arabic: "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ أَنَّ رَسُولَ اللَّهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ قَالَ: «لَا تَمْنَعُوا إِمَاءَ اللَّهِ مَسَاجِدَ اللَّهِ، وَلَكِنْ لِيَخْرُجْنَ وَهُنَّ تَفِلَاتٌ».",
        translation: "Abu Hurairah -raḍiyallāhu 'anhu- meriwayatkan bahwa Rasulullah ﷺ bersabda, \"Janganlah kalian melarang hamba-hamba perempuan Allah (kaum wanita) untuk pergi ke masjid. Akan tetapi, hendaklah mereka keluar dalam keadaan tidak memakai wewangian.\"",
        translationEn: "Abu Hurayrah (may Allah be pleased with him) reported that the Messenger of Allah (ﷺ) said: \"Do not prevent the female servants of Allah from (going to) the mosques of Allah, but let them go out without perfume and unadorned.\"",
        explanation: "Wanita tidak boleh dilarang pergi ke masjid, termasuk untuk sholat Jumat atau mendengar kajian. Adabnya: keluar tanpa wewangian yang semerbak. Kalau hari ini sempat, datang ke masjid bisa jadi cara mengisi Jumatmu.",
        explanationEn: "Women must not be prevented from going to the mosque, including for Jumu'ah or a study circle. The etiquette is to go out without noticeable perfume. If you have time today, going to the mosque is one way to fill your Friday.",
        searchTerms: ["wanita ke masjid", "perempuan ke masjid", "muslimah masjid", "sholat di masjid", "tanpa parfum", "women mosque"],
        topics: ["women", "worship"],
        hadeethEncId: 65416
    }
];
