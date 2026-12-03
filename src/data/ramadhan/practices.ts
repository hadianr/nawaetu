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

import { EvidenceData, RamadhanPracticeData, SunnahFood } from './types';
import {
    RAMADHAN_FASTING_INTENTION, TARAWEH_INTENTION, QURAN_RECITATION_INTENTION, ITIKAF_INTENTION, LAILATUL_QADR_PRAYER as LAILATUL_QADR_INTENTION
} from './intentions';

// DALIL DATA
// ─────────────────────────────────────────────────────────────

export const FASTING_EVIDENCE: EvidenceData = {
    id: 'dalil_fasting',
    shortRef: 'QS. Al-Baqarah: 183',
    shortRef_en: 'Quran 2:183',
    arabic: 'يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ كُتِبَ عَلَيْكُمُ ٱلصِّيَامُ كَمَا كُتِبَ عَلَى ٱلَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ',
    latin: 'Yā ayyuhal ladzīna āmanū kutiba \'alaikumush shiyāmu kamā kutiba \'alal ladzīna min qablikum la\'allakum tattaqūn.',
    translation: 'Wahai orang-orang yang beriman! Diwajibkan atas kamu berpuasa sebagaimana diwajibkan atas orang sebelum kamu agar kamu bertakwa.',
    translation_en: 'O you who have believed, fasting is prescribed for you as a it was prescribed for those before you that you may become righteous.',
    source: 'Al-Quran Surat Al-Baqarah Ayat 183',
    source_en: 'Quran, Surah Al-Baqarah, Verse 183',
};

export const FASTING_SCHEDULE_EVIDENCE: EvidenceData = {
    id: 'dalil_fasting_schedule',
    shortRef: 'QS. Al-Baqarah: 187',
    shortRef_en: 'Quran 2:187',
    arabic: 'وَكُلُوا۟ وَٱشْرَبُوا۟ حَتَّىٰ يَتَبَيَّنَ لَكُمُ ٱلْخَيْطُ ٱلْأَبْيَضُ مِنَ ٱلْخَيْطِ ٱلْأَسْوَدِ مِنَ ٱلْفَجْرِ',
    latin: 'Wa kulū wasyrabū hattā yatabayyana lakumul khaithul abyadhu minal khaithil aswadi minal fajr.',
    translation: 'Dan makan minumlah hingga terang bagimu benang putih dari benang hitam, yaitu fajar.',
    translation_en: 'And eat and drink until the white thread of dawn appears to you distinct from the black thread.',
    source: 'Al-Quran Surat Al-Baqarah Ayat 187 — dasar waktu imsak dan buka puasa',
    source_en: 'Quran, Surah Al-Baqarah, Verse 187 — the basis for imsak and breaking fast times',
};

export const TARAWEH_EVIDENCE: EvidenceData = {
    id: 'dalil_tarawih',
    shortRef: 'HR. Bukhari 2008',
    arabic: 'مَنْ قَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ',
    latin: 'Man qāma Ramadhāna īmānan wahtisāban ghufira lahū mā taqaddama min dzanbih.',
    translation: 'Barangsiapa yang mendirikan sholat malam di bulan Ramadhan dengan penuh keimanan dan mengharap pahala, maka diampuni dosa-dosanya yang telah lalu.',
    source: 'HR. Bukhari No. 2008, Muslim No. 759 — dari Abu Hurairah radhiyallahu \'anhu',
};

export const QURAN_RECITATION_EVIDENCE: EvidenceData = {
    id: 'dalil_quran_recitation',
    shortRef: 'HR. Muslim 804',
    arabic: 'اقْرَؤُوا الْقُرْآنَ فَإِنَّهُ يَأْتِي يَوْمَ الْقِيَامَةِ شَفِيعًا لِأَصْحَابِهِ',
    latin: 'Iqra\'ul qur\'āna fa\'innahū ya\'tī yaumal qiyāmati syafī\'an li\'ashhābih.',
    translation: 'Bacalah Al-Quran, karena sesungguhnya ia akan datang pada hari kiamat sebagai pemberi syafaat bagi para pembacanya.',
    source: 'HR. Muslim No. 804 — dari Abu Umamah Al-Bahili radhiyallahu \'anhu',
};

export const LAILATUL_QADR_EVIDENCE: EvidenceData = {
    id: 'dalil_lailatul_qadr',
    shortRef: 'QS. Al-Qadr: 1-3',
    shortRef_en: 'Quran 97:1-3',
    arabic: 'إِنَّآ أَنزَلْنَٰهُ فِى لَيْلَةِ ٱلْقَدْرِ ۝ وَمَآ أَدْرَىٰكَ مَا لَيْلَةُ ٱلْقَدْرِ ۝ لَيْلَةُ ٱلْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ',
    latin: 'Innā anzalnāhu fī lailatil qadr. Wa mā adrāka mā lailatul qadr. Lailatul qadri khairum min alfi syahr.',
    translation: 'Sesungguhnya Kami telah menurunkannya (Al-Quran) pada malam qadar. Dan tahukah kamu apakah malam kemuliaan itu? Malam kemuliaan itu lebih baik dari seribu bulan.',
    translation_en: 'Indeed, We sent it down during the Night of Decree. And what can make you know what is the Night of Decree? The Night of Decree is better than a thousand months.',
    source: 'Al-Quran Surat Al-Qadr Ayat 1-3',
    source_en: 'Quran, Surah Al-Qadr, Verses 1-3',
};

export const RAMADHAN_CHARITY_EVIDENCE: EvidenceData = {
    id: 'dalil_ramadan_charity',
    shortRef: 'HR. Tirmidzi 663',
    arabic: 'أَفْضَلُ الصَّدَقَةِ صَدَقَةٌ فِي رَمَضَانَ',
    latin: 'Afdhalush shadaqati shadaqatun fī Ramadhān.',
    translation: 'Sedekah yang paling utama adalah sedekah di bulan Ramadhan.',
    source: 'HR. Tirmidzi No. 663 — dari Anas bin Malik radhiyallahu \'anhu',
};

export const SUHOOR_EVIDENCE: EvidenceData = {
    id: 'dalil_suhoor',
    shortRef: 'HR. Bukhari 1923',
    arabic: 'تَسَحَّرُوا فَإِنَّ فِي السَّحُورِ بَرَكَةً',
    latin: 'Tasahharū fa\'inna fis sahūri barakah.',
    translation: 'Bersahurlah kalian, karena sesungguhnya pada sahur itu terdapat keberkahan.',
    translation_en: 'Eat suhoor, for in suhoor there is blessing.',
    source: 'HR. Bukhari No. 1923, Muslim No. 1095 — dari Anas bin Malik radhiyallahu \'anhu',
    source_en: 'Reported by Bukhari No. 1923, Muslim No. 1095 — narrated by Anas bin Malik RA'
};

export const IFTAR_EVIDENCE: EvidenceData = {
    id: 'dalil_iftar',
    shortRef: 'HR. Bukhari 1904',
    arabic: 'لِلصَّائِمِ فَرْحَتَانِ يَفْرَحُهُمَا: إِذَا أَفْطَرَ فَرِحَ بِفِطْرِهِ، وَإِذَا لَقِيَ رَبَّهُ فَرِحَ بِصَوْمِهِ',
    latin: 'Lish shā\'imi farhatāni yafrahhumā: idzā aftara fariha bifithrih, wa idzā laqiya rabbahū fariha bishaumih.',
    translation: 'Orang yang berpuasa memiliki dua kegembiraan: ketika berbuka ia gembira dengan bukanya, dan ketika bertemu Tuhannya ia gembira dengan puasanya.',
    translation_en: 'The fasting person has two joys: when he breaks his fast he is joyful with his breaking of the fast, and when he meets his Lord he is joyful with his fasting.',
    source: 'HR. Bukhari No. 1904, Muslim No. 1151 — dari Abu Hurairah radhiyallahu \'anhu',
    source_en: 'Reported by Bukhari No. 1904, Muslim No. 1151 — narrated by Abu Hurairah RA'
};


// SUNNAH FOODS (SAHUR & BUKA)
// ─────────────────────────────────────────────────────────────


export const DATES_IFTAR_EVIDENCE: EvidenceData = {
    id: 'dalil_dates_iftar',
    shortRef: 'HR. Abu Dawud 2356',
    shortRef_en: 'Abu Dawud 2356',
    arabic: 'كَانَ رَسُولُ اللَّهِ صلى الله عليه وسلم يُفْطِرُ عَلَى رُطَبَاتٍ قَبْلَ أَنْ يُصَلِّيَ',
    latin: 'Kāna Rasūlullāh shallallāhu \'alaihi wasallam yufthiru \'alā ruthabātin qabla an yushalliya.',
    translation: 'Rasulullah SAW biasanya berbuka puasa dengan kurma basah (ruthab) sebelum menunaikan shalat.',
    translation_en: 'The Messenger of Allah SAW used to break his fast with fresh dates before praying.',
    source: 'HR. Abu Dawud No. 2356 — Hadits Hasan, dari Anas bin Malik RA',
    source_en: 'Reported by Abu Dawud No. 2356 — Hasan Hadith, narrated by Anas bin Malik RA'
};

export const WATER_IFTAR_EVIDENCE: EvidenceData = {
    id: 'dalil_water_iftar',
    shortRef: 'HR. Abu Dawud 2356',
    shortRef_en: 'Abu Dawud 2356',
    arabic: 'فَإِنْ لَمْ تَكُنْ رُطَبَاتٌ فَعَلَى تَمَرَاتٍ فَإِنْ لَمْ تَكُنْ حَسَا حَسَوَاتٍ مِنْ مَاءٍ',
    latin: 'Fa in lam takun ruthabātun fa\'alā tamāratin, fa in lam takun hasā hasawātin min mā\'.',
    translation: 'Jika tidak ada kurma basah, beliau berbuka dengan kurma kering. Jika tidak ada kurma kering, beliau berbuka dengan beberapa teguk air.',
    translation_en: 'If there were no fresh dates, he would break his fast with dry dates; and if there were no dry dates, he would take a few sips of water.',
    source: 'HR. Abu Dawud No. 2356 — Hadits Hasan, pelengkap hadits kurma',
    source_en: 'Reported by Abu Dawud No. 2356 — Hasan Hadith, supplement to dates hadith'
};

export const DATES_SUHOOR_EVIDENCE: EvidenceData = {
    id: 'dalil_dates_sahur',
    shortRef: 'HR. Abu Dawud 2345',
    shortRef_en: 'Abu Dawud 2345',
    arabic: 'نِعْمَ سَحُورُ الْمُؤْمِنِ التَّمْرُ',
    latin: 'Ni\'ma sahūrul mu\'minit tamru.',
    translation: 'Sebaik-baik hidangan sahur seorang mukmin adalah kurma.',
    translation_en: 'How excellent are dates for the believer\'s suhoor.',
    source: 'HR. Abu Dawud No. 2345 — Hadits Shahih, dari Abu Hurairah RA',
    source_en: 'Reported by Abu Dawud No. 2345 — Sahih Hadith, narrated by Abu Hurairah RA'
};

export const MILK_HONEY_EVIDENCE: EvidenceData = {
    id: 'dalil_milk_honey',
    shortRef: 'HR. Bukhari 5680',
    shortRef_en: 'Bukhari 5680',
    arabic: 'الشِّفَاءُ فِي ثَلَاثَةٍ: شَرْبَةِ عَسَلٍ...',
    latin: 'Asy-syifā\'u fī tsalātsatin: syarbati \'asalin...',
    translation: 'Kesembuhan itu ada pada tiga hal: meminum madu...',
    translation_en: 'Healing is in three things: a gulp of honey...',
    source: 'HR. Bukhari No. 5680 — dari Ibnu Abbas RA',
    source_en: 'Reported by Bukhari No. 5680 — narrated by Ibn Abbas RA'
};

export const WATER_SUHOOR_EVIDENCE: EvidenceData = {
    id: 'dalil_water_sahur',
    shortRef: 'HR. Ahmad 11086',
    shortRef_en: 'Ahmad 11086',
    arabic: 'السَّحُورُ أَكْلُهُ بَرَكَةٌ فَلا تَدَعُوهُ وَلَوْ أَنْ يَجْرَعَ أَحَدُكُمْ جُرْعَةً مِنْ مَاءٍ',
    latin: 'As-sahūru akluhu barakatun falā tada\'ūhu walau an yajra\'a ahadukum jur\'atan min mā\'.',
    translation: 'Makan sahur itu berkah, maka janganlah kalian meninggalkannya walau hanya dengan seteguk air.',
    translation_en: 'Eating suhoor is a blessing, so do not abandon it even if you take only a sip of water.',
    source: 'HR. Ahmad No. 11086 — Hadits Shahih (Syu\'aib Al-Arna\'uth)',
    source_en: 'Reported by Ahmad No. 11086 — Sahih Hadith (Shu\'ayb al-Arna\'ut)'
};

export const SUNNAH_FOODS_IFTAR: SunnahFood[] = [
    {
        id: 'iftar_ruthab',
        name: 'Kurma Basah (Ruthab)',
        name_en: 'Fresh Dates (Ruthab)',
        iconKey: 'sparkles',
        description: 'Sunnah utama Nabi Muhammad SAW. Sangat cepat mengembalikan kadar gula darah yang turun setelah berpuasa.',
        description_en: 'The primary Sunnah. Rapidly restores blood sugar levels after fasting.',
        dalil: DATES_IFTAR_EVIDENCE
    },
    {
        id: 'iftar_tamr',
        name: 'Kurma Kering (Tamr)',
        name_en: 'Dried Dates (Tamr)',
        iconKey: 'star',
        description: 'Alternatif utama jika tidak ada Ruthab. Disunnahkan memakannya dalam jumlah ganjil (1, 3, atau 5).',
        description_en: 'Primary alternative to fresh dates. Recommended to eat an odd number (1, 3, or 5).',
        dalil: DATES_IFTAR_EVIDENCE
    },
    {
        id: 'iftar_water',
        name: 'Air Putih',
        name_en: 'Plain Water',
        iconKey: 'droplets',
        description: 'Pelepas dahaga yang paling murni dan sehat jika tidak menemukan kurma sama sekali.',
        description_en: 'The purest thirst quencher if dates are completely unavailable.',
        dalil: WATER_IFTAR_EVIDENCE
    },
    {
        id: 'iftar_milk',
        name: 'Susu',
        name_en: 'Milk',
        iconKey: 'droplets',
        description: 'Minuman yang mengenyangkan sekaligus menghilangkan dahaga, sering dikonsumsi Nabi Muhammad SAW.',
        description_en: 'A filling drink that quenches thirst, often consumed by Prophet Muhammad SAW.',
        dalil: MILK_HONEY_EVIDENCE
    }
];

export const SUNNAH_FOODS_SUHOOR: SunnahFood[] = [
    {
        id: 'sahur_tamr',
        name: 'Kurma (Tamr)',
        name_en: 'Dates',
        iconKey: 'star',
        description: 'Sebaik-baik makanan sahur. Memberikan serat dan energi lambat (slow-release) agar kenyang lebih lama.',
        description_en: 'The best suhoor food. Provides fiber and slow-release energy to stay full longer.',
        dalil: DATES_SUHOOR_EVIDENCE
    },
    {
        id: 'sahur_water',
        name: 'Air Putih',
        name_en: 'Water',
        iconKey: 'droplets',
        description: 'Penting untuk hidrasi. Nabi Muhammad SAW tetap sahur meskipun hanya dengan seteguk air untuk mengejar berkah.',
        description_en: 'Essential for hydration. Prophet Muhammad SAW kept suhoor even with only a sip of water for the sake of blessing.',
        dalil: WATER_SUHOOR_EVIDENCE
    },
    {
        id: 'sahur_honey',
        name: 'Madu murni',
        name_en: 'Pure Honey',
        iconKey: 'heart-handshake',
        description: 'Sumber penyembuh dan energi instan. Baik dicampur dengan air hangat saat sahur.',
        description_en: 'A source of healing and instant energy. Great when mixed with warm water for suhoor.',
        dalil: MILK_HONEY_EVIDENCE
    },
    {
        id: 'sahur_milk',
        name: 'Susu',
        name_en: 'Milk',
        iconKey: 'droplets',
        description: 'Memberikan rasa kenyang lebih lama dan kalsium yang baik untuk energi saat berpuasa.',
        description_en: 'Provides long-lasting satiety and calcium for energy during fasting.',
        dalil: MILK_HONEY_EVIDENCE
    }
];


// TIGA PERIODE RAMADHAN (10 hari pertama, kedua, ketiga)
// ─────────────────────────────────────────────────────────────

// Tentang rahmat di bulan Ramadhan.
// Hadits "awalnya rahmat, pertengahannya ampunan, akhirnya pembebasan dari neraka" sengaja tidak dipakai: munkar (Abu Hatim, Al-Albani).
export const FIRST_10_DAYS_MERCY_EVIDENCE: EvidenceData = {
    id: 'dalil_10_days_mercy',
    shortRef: 'HR. Muslim 1079',
    arabic: 'إِذَا كَانَ رَمَضَانُ فُتِّحَتْ أَبْوَابُ الرَّحْمَةِ وَغُلِّقَتْ أَبْوَابُ جَهَنَّمَ وَسُلْسِلَتِ الشَّيَاطِينُ',
    latin: 'Idzā kāna Ramadhānu futtihat abwābur rahmati wa ghulliqat abwābu jahannama wa sulsilatis syayāthīn.',
    translation: 'Apabila datang bulan Ramadhan, pintu-pintu rahmat dibuka, pintu-pintu Jahannam ditutup, dan setan-setan dibelenggu.',
    translation_en: 'When Ramadhan comes, the gates of mercy are opened, the gates of Hell are locked, and the devils are chained.',
    source: 'HR. Muslim No. 1079 (lihat juga Bukhari No. 1899) — dari Abu Hurairah RA',
    source_en: 'Reported by Muslim No. 1079 (see also Bukhari No. 1899) — narrated by Abu Hurairah RA'
};

// Tentang ampunan di bulan Ramadhan (berlaku sepanjang bulan, bukan khusus pertengahan)
export const MIDDLE_10_DAYS_FORGIVENESS_EVIDENCE: EvidenceData = {
    id: 'dalil_10_days_forgiveness',
    shortRef: 'HR. Bukhari 38',
    arabic: 'مَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ',
    latin: 'Man shāma Ramadhāna īmānan wahtisāban ghufira lahū mā taqaddama min dzanbih.',
    translation: 'Barangsiapa yang berpuasa di bulan Ramadhan dengan penuh keimanan dan mengharap pahala, maka diampuni dosa-dosanya yang telah lalu.',
    translation_en: 'Whoever fasts during Ramadhan out of sincere faith and hoping to attain Allah\'s rewards, then all his past sins will be forgiven.',
    source: 'HR. Bukhari No. 38, Muslim No. 760, Ibnu Majah No. 1641 — dari Abu Hurairah RA tentang keutamaan puasa Ramadhan',
    source_en: 'Reported by Bukhari No. 38, Muslim No. 760, Ibn Majah No. 1641 — narrated by Abu Hurairah RA'
};

// Tentang pembebasan dari neraka di bulan Ramadhan (setiap malam, bukan khusus akhir)
export const LAST_10_DAYS_FREEDOM_EVIDENCE: EvidenceData = {
    id: 'dalil_10_days_freedom',
    shortRef: 'HR. Tirmidzi 682',
    arabic: 'يَا بَاغِيَ الْخَيْرِ أَقْبِلْ وَيَا بَاغِيَ الشَّرِّ أَقْصِرْ وَلِلَّهِ عُتَقَاءُ مِنَ النَّارِ وَذَلِكَ كُلَّ لَيْلَةٍ',
    latin: 'Yā bāghiyal khairi aqbil, wa yā bāghiyasy syarri aqshir, wa lillāhi \'utaqā\'u minan nār, wa dzālika kulla lailah.',
    translation: 'Wahai pencari kebaikan, kemarilah! Wahai pencari keburukan, berhentilah! Allah memiliki hamba-hamba yang dibebaskan dari neraka, dan itu terjadi setiap malam (di bulan Ramadhan).',
    translation_en: 'O seeker of good, come forward! O seeker of evil, stop! Allah has those whom He frees from the Fire, and that is every night (of Ramadhan).',
    source: 'HR. Tirmidzi No. 682 (Hasan) — dari Abu Hurairah RA tentang pembebasan dari neraka setiap malam Ramadhan',
    source_en: 'Reported by Tirmidzi No. 682 (Hasan) — narrated by Abu Hurairah RA, on freedom from the Fire every night of Ramadhan'
};


// LAILATUL QADR — 10 malam terakhir dengan penekanan pada malam ganjil
// ─────────────────────────────────────────────────────────────

// Semua 10 malam terakhir Ramadhan
export const LAST_TEN_NIGHTS = [21, 22, 23, 24, 25, 26, 27, 28, 29, 30] as const;

// Malam-malam ganjil (lebih kuat peluangnya untuk Lailatul Qadr)
export const ODD_NIGHTS = [21, 23, 25, 27, 29] as const;

// Backward compatibility
export const LAILATUL_QADR_NIGHTS = ODD_NIGHTS;

// Dalil tentang 10 malam terakhir
export const LAST_10_NIGHTS_EVIDENCE: EvidenceData = {
    id: 'dalil_last_10_nights',
    shortRef: 'HR. Bukhari No. 2020',
    shortRef_en: 'HR. Bukhari No. 2020',
    arabic: 'تَحَرَّوْا لَيْلَةَ الْقَدْرِ فِي الْعَشْرِ الأَوَاخِرِ مِنْ رَمَضَانَ',
    latin: 'Taharrau lailatal qadri fil \'asyril awākhiri min Ramadhān.',
    translation: 'Carilah Lailatul Qadr pada sepuluh malam terakhir bulan Ramadhan.',
    translation_en: 'Seek Lailatul Qadr in the last ten nights of Ramadhan.',
    source: 'HR. Bukhari No. 2020, Muslim No. 1169 — sabda Rasulullah SAW',
    source_en: 'HR. Bukhari No. 2020, Muslim No. 1169 — words of Prophet Muhammad SAW',
};

// Dalil tentang keutamaan malam ganjil
export const ODD_NIGHTS_EVIDENCE: EvidenceData = {
    id: 'dalil_odd_nights',
    shortRef: 'HR. Bukhari No. 2017',
    shortRef_en: 'HR. Bukhari No. 2017',
    arabic: 'تَحَرَّوْا لَيْلَةَ الْقَدْرِ فِي الْوِتْرِ مِنَ الْعَشْرِ الأَوَاخِرِ مِنْ رَمَضَانَ',
    latin: 'Taharrau lailatal qadri fil witri minal \'asyril awākhiri min Ramadhān.',
    translation: 'Carilah Lailatul Qadr pada malam-malam ganjil dari sepuluh malam terakhir bulan Ramadhan.',
    translation_en: 'Seek Lailatul Qadr in the odd nights of the last ten nights of Ramadhan.',
    source: 'HR. Bukhari No. 2017 — dari Aisyah RA tentang pencarian Lailatul Qadr',
    source_en: 'HR. Bukhari No. 2017 — from Aisha RA about seeking Lailatul Qadr',
};

// Dalil tentang I\'tikaf di 10 malam terakhir
export const ITIKAF_10_NIGHTS_EVIDENCE: EvidenceData = {
    id: 'dalil_itikaf_10_nights',
    shortRef: 'HR. Bukhari 2026',
    arabic: 'كَانَ رَسُولُ اللَّهِ صلى الله عليه وسلم يَعْتَكِفُ الْعَشْرَ الأَوَاخِرَ مِنْ رَمَضَانَ حَتَّى تَوَفَّاهُ اللَّهُ',
    latin: 'Kāna Rasūlullāh shallallāhu \'alaihi wasallam ya\'takiful \'asyral awākhira min Ramadhāna hattā tawaffāhullāh.',
    translation: 'Rasulullah SAW beri\'tikaf di sepuluh malam terakhir bulan Ramadhan hingga Allah mewafatkan beliau.',
    translation_en: 'The Messenger of Allah SAW used to practice I\'tikaf during the last ten nights of Ramadhan until he passed away.',
    source: 'HR. Bukhari No. 2026, Muslim No. 1172 — dari Aisyah RA tentang kebiasaan Nabi',
    source_en: 'Reported by Bukhari No. 2026, Muslim No. 1172 — narrated by Aisha RA'
};

// AMALAN RAMADHAN (enriched with niat & dalil)
// ─────────────────────────────────────────────────────────────

export const RAMADHAN_PRACTICES: RamadhanPracticeData[] = [
    {
        id: 'ramadan_fasting',
        title: 'Puasa Ramadhan',
        title_en: 'Ramadhan Fasting',
        description: 'Menahan makan, minum, dan hal yang membatalkan dari fajar hingga maghrib',
        description_en: 'Abstaining from food, drink, and things that invalidate fasting from dawn to dusk',
        iconKey: 'moon',
        intention: RAMADHAN_FASTING_INTENTION,
        dalil: FASTING_EVIDENCE,
        tips: [
            'Niatkan setiap malam sebelum tidur',
            'Sahur sebelum imsak untuk keberkahan',
            'Jaga lisan dan perbuatan agar puasa sempurna',
        ],
        tips_en: [
            'Set your intention every night before sleeping',
            'Have suhoor before imsak for blessing',
            'Guard your speech and actions for a perfect fast',
        ],
    },
    {
        id: 'tarawih_prayer',
        title: 'Sholat Taraweh',
        title_en: 'Tarawih Prayer',
        description: 'Sholat sunnah malam Ramadhan, 8 atau 20 rakaat',
        description_en: 'Sunnah night prayer during Ramadhan, 8 or 20 units (rak\'ahs)',
        iconKey: 'mosque',
        intention: TARAWEH_INTENTION,
        dalil: TARAWEH_EVIDENCE,
        tips: [
            'Bisa 8 rakaat (sunnah Nabi) atau 20 rakaat (sunnah Umar RA)',
            'Lebih utama berjamaah di masjid',
            'Tutup dengan witir 1 atau 3 rakaat',
        ],
        tips_en: [
            'Can be 8 rak\'ahs (Prophetic tradition) or 20 rak\'ahs (Umar RA tradition)',
            'Preferably performed in congregation at the mosque',
            'Complete with 1 or 3 rak\'ahs of Witr prayer',
        ],
    },
    {
        id: 'quran_recitation',
        title: 'Tadarus Al-Quran',
        title_en: 'Quran Recitation',
        description: 'Membaca dan mempelajari Al-Quran, target khatam 30 juz',
        description_en: 'Reciting and studying the Quran, aiming to finish all 30 parts (juz)',
        iconKey: 'book',
        intention: QURAN_RECITATION_INTENTION,
        dalil: QURAN_RECITATION_EVIDENCE,
        tips: [
            'Target 1 juz per hari = khatam dalam 30 hari',
            'Baca dengan tartil dan pahami maknanya',
            'Jibril AS mengkhatamkan Quran bersama Nabi Muhammad SAW setiap Ramadhan',
        ],
        tips_en: [
            'Target 1 juz per day = finish in 30 days',
            'Recite with measured tone (tartil) and understand the meaning',
            'Angel Gabriel completed the Quran with Prophet Muhammad SAW every Ramadhan',
        ],
    },
    {
        id: 'ramadan_charity',
        title: 'Perbanyak Sedekah',
        title_en: 'Abundant Charity',
        description: 'Sedekah di bulan Ramadhan pahalanya berlipat ganda',
        description_en: 'Giving charity in Ramadhan yields manifold rewards',
        iconKey: 'heart-handshake',
        dalil: RAMADHAN_CHARITY_EVIDENCE,
        tips: [
            'Niatkan setiap malam sebelum tidur',
            'Dapatkan ampunan dengan sedekah',
            'Dapatkan pahala melimpah',
        ],
        tips_en: [
            'Prophet Muhammad SAW was the most generous of people, especially in Ramadhan',
            'Can be as simple as providing iftar for others',
            'Morning charity (Sadaqah Subuh) is highly recommended',
        ],
    },
    {
        id: 'itikaf_practice',
        title: "I'tikaf di Masjid",
        title_en: "I'tikaf in the Mosque",
        description: "Berdiam diri di masjid untuk beribadah, terutama di 10 malam terakhir",
        description_en: "Staying in the mosque for worship, especially in the last 10 nights",
        iconKey: 'mosque',
        intention: ITIKAF_INTENTION,
        dalil: ITIKAF_10_NIGHTS_EVIDENCE,
        tips: [
            'Sholat sunnah yang dianjurkan saat I\'tikaf: Tahajjud, Hajat, Taubat, dan Tasbih',
            'Jauhi pembicaraan duniawi dan perbanyak dzikir',
            'Perbanyak tadarus Al-Quran dan muhasabah diri',
        ],
        tips_en: [
            'Recommended sunnah prayers: Tahajjud, prayer of Need (Hajat), Repentance (Tawbah), and Tasbih',
            'Avoid worldly talk and increase remembrance of Allah (dhikr)',
            'Increase Quran recitation and self-reflection',
        ],
    },
    {
        id: 'lailatul_qadr_seeking',
        title: 'Mencari Lailatul Qadar',
        title_en: 'Seeking Lailatul Qadar',
        description: 'Malam yang lebih baik dari 1000 bulan',
        description_en: 'A night better than 1000 months',
        iconKey: 'sparkles',
        intention: LAILATUL_QADR_INTENTION,
        dalil: ODD_NIGHTS_EVIDENCE,
        tips: [
            'Fokuskan pencarian pada malam genap dan ganjil, terutama malam 21, 23, 25, 27, 29',
            'Perbanyak doa: "Allahumma innaka \'afuwwun tuhibbul \'afwa fa\'fu \'anni"',
            'Hidupkan malam dengan sholat, doa, dan dzikir',
        ],
        tips_en: [
            'Focus the search on both even and odd nights, especially the 21st, 23rd, 25th, 27th, and 29th',
            'Increase the prayer: "Allahumma innaka \'afuwwun tuhibbul \'afwa fa\'fu \'anni"',
            'Enliven the night with prayers, supplications, and remembrance',
        ],
    },
];


// HELPER FUNCTIONS
// ─────────────────────────────────────────────────────────────

/**
 * Get the current Ramadhan day (1-30) from a Hijri date string
 */
export function getRamadhanDay(hijriDay: number): number {
    if (isNaN(hijriDay)) return 1;
    return Math.max(1, Math.min(30, hijriDay));
}

/**
 * Check if tonight is a potential Lailatul Qadr night (odd nights in last 10)
 */
export function isLailatulQadrNight(hijriDay: number): boolean {
    if (isNaN(hijriDay)) return false;
    return hijriDay >= 21 && hijriDay % 2 === 1;
}

/**
 * Get the next odd night (Lailatul Qadr candidate) from current Hijri day
 */
export function getNextLailatulQadrNight(hijriDay: number): number | null {
    if (isNaN(hijriDay)) return 21;
    for (const night of ODD_NIGHTS) {
        if (night > hijriDay) return night;
    }
    return null; // All odd nights have passed
}

/**
 * Get Ramadhan progress percentage (0-100)
 */
export function getRamadhanProgress(hijriDay: number): number {
    if (isNaN(hijriDay)) return 0;
    return Math.round((hijriDay / 30) * 100);
}

/**
 * Format Hijri date key for storage (e.g. "1447-09-01")
 */
export function formatHijriKey(year: number, day: number): string {
    return `${year}-09-${String(day).padStart(2, '0')}`;
}
