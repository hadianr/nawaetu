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

export const DAILY_MISSION_CONTENTS: Record<string, MissionContent> = {
    'fajr_prayer': {
        id: 'fajr_prayer',
        intro: 'Sholat Subuh berjamaah disaksikan oleh para malaikat dan lebih baik dari dunia seisinya.',
        fadhilah: [
            'Pahala sholat semalam suntuk (berjamaah)',
            'Berada dalam jaminan/perlindungan Allah',
            'Disaksikan oleh Malaikat siang dan malam',
            'Pahala 27 derajat lebih tinggi (berjamaah)'
        ],
        niat: {
            munfarid: {
                title: "Niat Sholat Subuh (Sendiri)",
                arabic: "أُصَلِّى فَرْضَ الصُّبْح رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لله تَعَالَى",
                latin: "Ushalli fardhas-subhi rak'ataini mustaqbilal qiblati adaa'an lillaahi ta'aalaa",
                translation: "Aku niat melakukan shalat fardu subuh 2 rakaat, sambil menghadap qiblat, saat ini, karena Allah ta'ala."
            },
            makmum: {
                title: "Niat Sholat Subuh (Makmum)",
                arabic: "أُصَلِّى فَرْضَ الصُّبْح رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً مَأْمُوْمًا لله تَعَالَى",
                latin: "Ushalli fardhas-subhi rak'ataini mustaqbilal qiblati adaa'an ma'muuman lillaahi ta'aalaa",
                translation: "Aku niat melakukan shalat fardu subuh 2 rakaat, sambil menghadap qiblat, sebagai makmum, karena Allah ta'ala."
            }
        },
        readings: [
            {
                title: "Doa Qunut",
                arabic: "اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ، وَبَارِكْ لِي فِيمَا أَعْطَيْتَ، وَقِنِي شَرَّ مَا قَضَيْتَ، فَإِنَّكَ تَقْضِي وَلَا يُقْضَى عَلَيْكَ، وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ، وَلَا يَعِزُّ مَنْ عَادَيْتَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ، فَلَكَ الْحَمْدُ عَلَى مَا قَضَيْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ، وَصَلَّى اللهُ عَلَى سَيِّدِنَا مُحَمَّدٍ النَّبِيِّ الْأُمِّيِّ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلَّمَ",
                latin: "Allahummahdinii fiiman hadait, wa 'aafinii fiiman 'aafait, wa tawallanii fiiman tawallait, wa baarik lii fiima a'thait, wa qinii syarra maa qadhait. Fa innaka taqdhii wa laa yuqdhaa 'alaik, wa innahu laa yadzillu man waalaiit, wa laa ya'izzu man 'aadait, tabaarakta rabbanaa wa ta'aalait. Falakal hamdu 'alaa maa qadhait, astaghfiruka wa atuubu ilaik. Wa shallallaahu 'alaa sayyidinaa muhammadin nabiyyil ummiyyi wa 'alaa aalihi wa shahbihi wa sallam.",
                translation: "Ya Allah, berilah aku petunjuk sebagaimana orang yang Engkau beri petunjuk, berilah kesehatan sebagaimana orang yang Engkau beri kesehatan, peliharalah aku sebagaimana orang yang Engkau pelihara, berakahilah apa yang Engkau berikan, lindungilah aku dari keburukan takdir-Mu. Sesungguhnya Engkau yang menetapkan dan tidak ada yang menetapkan atas-Mu. Tidak akan hina orang yang Engkau lindungi dan tidak akan mulia orang yang Engkau musuhi. Maha Suci Engkau Wahai Tuhan kami dan Maha Tinggi Engkau. Segala puji bagi-Mu atas ketetapan-Mu. Aku memohon ampun dan bertaubat kepada-Mu. Dan semoga sholawat serta salam tercurah kepada Nabi Muhammad, keluarga dan sahabatnya.",
                note: "Sunnah Muakkad (Syafi'i)"
            }
        ],
        guides: [
            'Niat & Berdiri Tegak: Hadapkan dada ke kiblat, pancarkan niat sholat Subuh 2 rakaat di dalam hati.',
            'Takbiratul Ihram: Angkat kedua tangan sejajar telinga/bahu sambil mengucap "Allahu Akbar".',
            'Membaca Al-Fatihah & Surah: Baca doa Iftitah, Surah Al-Fatihah (wajib), lalu surah pilihan.',
            'Ruku & I\'tidal: Ruku dengan tuma\'ninah lalu bangkit membaca "Sami\'allahu liman hamidah".',
            'Sujud & Qunut: Sujud dua kali. Pada rakaat ke-2 setelah ruku, disunnahkan membaca Doa Qunut.',
            'Tashahhud Akhir & Salam: Duduk tasyahud akhir, baca sholawat lalu menoleh ke kanan dan kiri.'
        ],
        source: 'HR. Muslim no. 656 & 657, Bukhari no. 645; Doa Qunut: HR. Abu Dawud no. 1425 & Tirmidzi no. 464'
    },

    'dhuhr_prayer': {
        id: 'dhuhr_prayer',
        intro: 'Saat matahari tergelincir, pintu langit dibuka. Waktu utama untuk memohon ampunan.',
        fadhilah: [
            'Waktu dibukanya pintu-pintu langit',
            'Pahala 27 derajat berjamaah',
            'Dijauhkan dari api neraka'
        ],
        niat: {
            munfarid: {
                title: "Niat Sholat Dzuhur (Sendiri)",
                arabic: "أُصَلِّى فَرْضَ الظُّهْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لله تَعَالَى",
                latin: "Ushalli fardhadh-dhuhri arba'a raka'aatim mustaqbilal qiblati adaa'an lillaahi ta'aalaa",
                translation: "Aku niat melakukan shalat fardu dzuhur 4 rakaat, sambil menghadap qiblat, saat ini, karena Allah ta'ala."
            },
            makmum: {
                title: "Niat Sholat Dzuhur (Makmum)",
                arabic: "أُصَلِّى فَرْضَ الظُّهْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً مَأْمُوْمًا لله تَعَالَى",
                latin: "Ushalli fardhadh-dhuhri arba'a raka'aatim mustaqbilal qiblati adaa'an ma'muuman lillaahi ta'aalaa",
                translation: "Aku niat melakukan shalat fardu dzuhur 4 rakaat, sambil menghadap qiblat, sebagai makmum, karena Allah ta'ala."
            }
        },
        guides: [
            'Niat & Berdiri: Niat sholat Dzuhur 4 rakaat (Sendiri/Makmum di masjid).',
            'Takbiratul Ihram & Iftitah: Angkat tangan, takbir, lalu baca Al-Fatihah & surah.',
            'Rakaat 1 & 2: Kerjakan Ruku, I\'tidal, dan 2x Sujud dengan tuma\'ninah.',
            'Tashahhud Awal: Duduk tasyahud awal pada rakaat ke-2.',
            'Rakaat 3 & 4: Bangkit dan baca Al-Fatihah di rakaat 3 & 4.',
            'Tashahhud Akhir & Salam: Duduk tasyahud akhir, baca sholawat dan tutup dengan salam.'
        ],
        source: 'HR. Tirmidzi no. 478 & 428, Bukhari no. 645'
    },

    'asr_prayer': {
        id: 'asr_prayer',
        intro: 'Sholat Wustha yang harus dijaga dengan berjamaah.',
        fadhilah: ['Masuk surga (Bardain)', 'Pahala dilipatgandakan'],
        niat: {
            munfarid: {
                title: "Niat Sholat Ashar (Sendiri)",
                arabic: "أُصَلِّى فَرْضَ الْعَصْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لله تَعَالَى",
                latin: "Ushalli fardhal-'ashri arba'a raka'aatim mustaqbilal qiblati adaa'an lillaahi ta'aalaa",
                translation: "Aku niat melakukan shalat fardu ashar 4 rakaat, sambil menghadap qiblat, saat ini, karena Allah ta'ala."
            },
            makmum: {
                title: "Niat Sholat Ashar (Makmum)",
                arabic: "أُصَلِّى فَرْضَ الْعَصْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً مَأْمُوْمًا لله تَعَالَى",
                latin: "Ushalli fardhal-'ashri arba'a raka'aatim mustaqbilal qiblati adaa'an ma'muuman lillaahi ta'aalaa",
                translation: "Aku niat melakukan shalat fardu ashar 4 rakaat, sambil menghadap qiblat, sebagai makmum, karena Allah ta'ala."
            }
        },
        guides: [
            'Niat & Berdiri: Pancarkan niat sholat Ashar 4 rakaat sebelum takbir.',
            'Takbiratul Ihram: Angkat kedua tangan dan ucapkan "Allahu Akbar".',
            'Rakaat 1 & 2: Baca Al-Fatihah, ruku, i\'tidal, sujud dua kali.',
            'Tashahhud Awal: Duduk tasyahud awal pada rakaat ke-2.',
            'Rakaat 3 & 4: Selesaikan dua rakaat terakhir (baca Al-Fatihah sirr/pelan).',
            'Tashahhud Akhir & Salam: Tasyahud akhir, membaca sholawat, dan salam.'
        ],
        source: 'HR. Bukhari No. 574 & Muslim No. 635 (Bardain); HR. Muslim No. 830 (pahala dua kali)'
    },

    'maghrib_prayer': {
        id: 'maghrib_prayer',
        intro: 'Waktu singkat yang utama untuk diisi dengan berjamaah di masjid.',
        fadhilah: ['Waktu mustajab doa antara adzan iqamah', 'Menghapus dosa seharian'],
        niat: {
            munfarid: {
                title: "Niat Sholat Maghrib (Sendiri)",
                arabic: "أُصَلِّى فَرْضَ الْمَغْرِبِ ثَلَاثَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لله تَعَالَى",
                latin: "Ushalli fardhal-maghribi thalaatha raka'aatim mustaqbilal qiblati adaa'an lillaahi ta'aalaa",
                translation: "Aku niat melakukan shalat fardu maghrib 3 rakaat, sambil menghadap qiblat, saat ini, karena Allah ta'ala."
            },
            makmum: {
                title: "Niat Sholat Maghrib (Makmum)",
                arabic: "أُصَلِّى فَرْضَ الْمَغْرِبِ ثَلَاثَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً مَأْمُوْمًا لله تَعَالَى",
                latin: "Ushalli fardhal-maghribi thalaatha raka'aatim mustaqbilal qiblati adaa'an ma'muuman lillaahi ta'aalaa",
                translation: "Aku niat melakukan shalat fardu maghrib 3 rakaat, sambil menghadap qiblat, sebagai makmum, karena Allah ta'ala."
            }
        },
        guides: [
            'Niat & Berdiri: Pancarkan niat sholat Maghrib 3 rakaat sebelum takbir.',
            'Takbiratul Ihram & Iftitah: Takbiratul ihram, baca Iftitah, Al-Fatihah & surah (jahar/keras di 2 rakaat awal).',
            'Rakaat 1 & 2: Kerjakan Ruku, I\'tidal, Sujud 2 kali dengan tuma\'ninah.',
            'Tashahhud Awal: Duduk tasyahud awal pada rakaat ke-2.',
            'Rakaat 3: Bangkit berdiri untuk rakaat ke-3, membaca Al-Fatihah secara sirr (pelan).',
            'Tashahhud Akhir & Salam: Duduk tasyahud akhir, membaca sholawat Nabi, dan mengucap salam.'
        ],
        source: 'HR. Abu Dawud no. 521 & Tirmidzi no. 212'
    },

    'isha_prayer': {
        id: 'isha_prayer',
        intro: 'Sholat terberat bagi munafik, namun cahaya sempurna di hari kiamat.',
        fadhilah: ['Pahala sholat setengah malam', 'Cahaya sempurna di Kiamat'],
        niat: {
            munfarid: {
                title: "Niat Sholat Isya (Sendiri)",
                arabic: "أُصَلِّى فَرْضَ الْعِشَاءِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لله تَعَالَى",
                latin: "Ushalli fardhal-'isyaa'i arba'a raka'aatim mustaqbilal qiblati adaa'an lillaahi ta'aalaa",
                translation: "Aku niat melakukan shalat fardu isya 4 rakaat, sambil menghadap qiblat, saat ini, karena Allah ta'ala."
            },
            makmum: {
                title: "Niat Sholat Isya (Makmum)",
                arabic: "أُصَلِّى فَرْضَ الْعِشَاءِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً مَأْمُوْمًا لله تَعَالَى",
                latin: "Ushalli fardhal-'isyaa'i arba'a raka'aatim mustaqbilal qiblati adaa'an ma'muuman lillaahi ta'aalaa",
                translation: "Aku niat melakukan shalat fardu isya 4 rakaat, sambil menghadap qiblat, sebagai makmum, karena Allah ta'ala."
            }
        },
        guides: [
            'Niat & Berdiri: Niat sholat Isya 4 rakaat (Sendiri/Makmum di masjid).',
            'Takbiratul Ihram: Angkat tangan, takbir, lalu baca Al-Fatihah & surah (jahar di 2 rakaat awal).',
            'Rakaat 1 & 2: Selesaikan Ruku, I\'tidal, Sujud dua kali.',
            'Tashahhud Awal: Duduk tasyahud awal pada rakaat ke-2.',
            'Rakaat 3 & 4: Bangkit dan baca Al-Fatihah di rakaat 3 & 4 secara sirr (pelan).',
            'Tashahhud Akhir & Salam: Duduk tasyahud akhir, baca sholawat dan tutup dengan salam.'
        ],
        source: 'HR. Muslim no. 656; HR. Abu Dawud no. 561 & Tirmidzi no. 223'
    },


    'doa_pagi': {
        id: 'doa_pagi',
        intro: 'Dzikir pagi adalah pembuka pintu rezeki dan pelindung diri hingga sore hari.',
        fadhilah: [
            'Dilindungi Allah dari segala marabahaya hingga sore',
            'Mendapatkan ketenangan hati',
            'Dicukupkan segala kebutuhan dunia dan akhirat',
            'Menghapus dosa-dosa kecil'
        ],
        source: 'Al-Ma\'tsurat (Hasan Al-Banna), Himpunan Doa dari Rasulullah SAW',
        readings: [
            {
                title: "Ayat Kursi",
                arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
                latin: "Allāhu lā ilāha illā huwal-ḥayyul-qayyūm, lā ta'khużuhụ sinatuw wa lā naụm. Lahụ mā fis-samāwāti wa mā fil-arḍ. Man żallażī yasyfa'u 'indahū illā bi`iżnih. Ya'lamu mā baina aidīhim wa mā khalfahum. Wa lā yuḥīṭụna bisyai`im min 'ilmihī illā bimā syā`. Wasi'a kursiyyuhus-samāwāti wal-arḍ. Wa lā ya`ụduhụ ḥifẓuhumā. Wa huwal-'aliyyul-'aẓīm.",
                translation: "Allah, tidak ada tuhan selain Dia. Yang Maha Hidup, Yang terus menerus mengurus (makhluk-Nya), tidak mengantuk dan tidak tidur. Milik-Nya apa yang ada di langit dan apa yang ada di bumi. Tidak ada yang dapat memberi syafaat di sisi-Nya tanpa izin-Nya. Dia mengetahui apa yang di hadapan mereka dan apa yang di belakang mereka, dan mereka tidak mengetahui sesuatu apa pun tentang ilmu-Nya melainkan apa yang Dia kehendaki. Kursi-Nya meliputi langit dan bumi. Dan Dia tidak merasa berat memelihara keduanya, dan Dia Maha Tinggi, Maha Besar.",
                note: "Dibaca 1x"
            },
            {
                title: "Surah Al-Ikhlas, Al-Falaq, An-Naas",
                arabic: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ . قُلْ هُوَ اللَّهُ أَحَدٌ ...",
                latin: "Qul huwallāhu aḥad...",
                translation: "Katakanlah: Dialah Allah, Yang Maha Esa...",
                note: "Masing-masing dibaca 3x"
            },
            {
                title: "Sayyidul Istighfar",
                arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
                latin: "Allahumma anta rabbī lā ilāha illā anta khalaqtanī wa anā 'abduka wa anā 'alā 'ahdika wa wa'dika mastaṭa'tu a'ūżubika min syarri mā ṣana'tu abū'u laka bini'matika 'alayya wa abū'u laka biżanbī fagfir lī fa innahū lā yagfiruż-żunūba illā anta",
                translation: "Ya Allah, Engkau adalah Tuhanku, tidak ada Tuhan yang berhak disembah selain Engkau. Engkau telah menciptakanku dan aku adalah hamba-Mu. Aku menetapi perjanjian-Mu dan janji-Mu sesuai dengan kemampuanku. Aku berlindung kepada-Mu dari keburukan perbuatanku, aku mengakui nikmat-Mu kepadaku dan aku mengakui dosaku kepada-Mu, maka ampunilah aku. Sebab tidak ada yang dapat mengampuni dosa selain Engkau.",
                note: "Dibaca 1x"
            }
        ]
    },

    'doa_sore': {
        id: 'doa_sore',
        intro: 'Dzikir sore menutup aktifitas harian dengan perlindungan dan rasa syukur.',
        fadhilah: [
            'Dilindungi dari gangguan setan di malam hari',
            'Menutup hari dengan pahala',
            'Menenangkan jiwa setelah seharian beraktivitas'
        ],
        source: 'Al-Ma\'tsurat',
        readings: [
            {
                title: "Ayat Kursi",
                arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
                latin: "Allāhu lā ilāha illā huwal-ḥayyul-qayyūm, lā ta'khużuhụ sinatuw wa lā naụm. Lahụ mā fis-samāwāti wa mā fil-arḍ. Man żallażī yasyfa'u 'indahū illā bi`iżnih. Ya'lamu mā baina aidīhim wa mā khalfahum. Wa lā yuḥīṭụna bisyai`im min 'ilmihī illā bimā syā`. Wasi'a kursiyyuhus-samāwāti wal-arḍ. Wa lā ya`ụduhụ ḥifẓuhumā. Wa huwal-'aliyyul-'aẓīm.",
                translation: "Allah, tidak ada tuhan selain Dia. Yang Maha Hidup, Yang terus menerus mengurus (makhluk-Nya), tidak mengantuk dan tidak tidur. Milik-Nya apa yang ada di langit dan apa yang ada di bumi. Tidak ada yang dapat memberi syafaat di sisi-Nya tanpa izin-Nya. Dia mengetahui apa yang di hadapan mereka dan apa yang di belakang mereka, dan mereka tidak mengetahui sesuatu apa pun tentang ilmu-Nya melainkan apa yang Dia kehendaki. Kursi-Nya meliputi langit dan bumi. Dan Dia tidak merasa berat memelihara keduanya, dan Dia Maha Tinggi, Maha Besar.",
                note: "Dibaca 1x"
            },
            {
                title: "Doa Perlindungan",
                arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
                latin: "A'uudzu bikalimaatillaahit-taammaati min syarri maa khalaq",
                translation: "Aku berlindung dengan kalimat-kalimat Allah yang sempurna dari kejahatan makhluk yang diciptakan-Nya.",
                note: "Dibaca 3x"
            }
        ]
    },

    'tasbih_99': {
        id: 'tasbih_99',
        intro: 'Tasbih 99x adalah dzikir ba\'da sholat yang terdiri dari: 33x Subhanallah, 33x Alhamdulillah, dan 33x Allahu Akbar. Amalan ini ringan di lisan namun berat dalam timbangan pahala.',
        fadhilah: [
            'Diampuni dosanya walau sebanyak buih di lautan (jika ditutup Lailahaillallah...)',
            'Tanaman surga bagi yang membacanya',
            'Menenangkan hati dan pikiran'
        ],
        source: 'HR. Muslim no. 597; HR. Tirmidzi no. 3462 (tanaman surga; dihasankan Al-Albani, dha\'if menurut Darussalam)',
        readings: [
            {
                title: "Subhanallah (Tasbih)",
                arabic: "سُبْحَانَ اللَّهِ",
                latin: "Subhanallah",
                translation: "Maha Suci Allah",
                note: "33x"
            },
            {
                title: "Alhamdulillah (Tahmid)",
                arabic: "الْحَمْدُ لِلَّهِ",
                latin: "Alhamdulillah",
                translation: "Segala Puji Bagi Allah",
                note: "33x"
            },
            {
                title: "Allahu Akbar (Takbir)",
                arabic: "اللَّهُ أَكْبَرُ",
                latin: "Allahu Akbar",
                translation: "Allah Maha Besar",
                note: "33x"
            }
        ]
    },

    'salawat_100x': {
        id: 'salawat_100x',
        intro: 'Membaca shalawat kepada Nabi Muhammad SAW.',
        fadhilah: [
            'Barangsiapa bershalawat kepadaku 1x, Allah akan bershalawat kepadanya 10x',
            'Mendapat syafaat di hari kiamat',
            'Dikabulkannya doa-doa'
        ],
        source: 'HR. Muslim no. 408; HR. Tirmidzi no. 484; HR. Tirmidzi no. 2457 (dihasankan Al-Albani, dha\'if menurut Darussalam)',
        readings: [
            {
                title: "Shalawat Nabi",
                arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ",
                latin: "Allahumma sholli 'ala Muhammad wa 'ala aali Muhammad",
                translation: "Ya Allah, berilah shalawat kepada Muhammad dan keluarga Muhammad",
                note: "100x"
            }
        ]
    },

    'friday_prayer': {
        id: 'friday_prayer',
        intro: 'Kewajiban mingguan bagi laki-laki muslim.',
        fadhilah: [
            'Menghapus dosa antara dua Jumat',
            'Langkah kaki ke masjid bernilai puasa dan sholat setahun (jika datang awal)',
            'Hari raya pekanan umat Islam'
        ],
        guides: [
            'Mandi sunnah Jumat',
            'Memakai wewangian dan pakaian terbaik',
            'Berangkat lebih awal ke masjid',
            'Sholat Tahiyatul Masjid',
            'Mendengarkan khutbah dengan seksama (dilarang berbicara)',
            'Sholat 2 rakaat berjamaah'
        ],
        source: 'HR. Bukhari No. 883 & Muslim No. 233 (dosa antara dua Jumat); HR. Abu Dawud No. 345 & Tirmidzi No. 496 (pahala setiap langkah); HR. Ibnu Majah No. 1098 (hari raya pekanan)'
    },

    'dhuha_prayer': {
        id: 'dhuha_prayer',
        intro: 'Sedekah bagi setiap persendian tubuh (360 sendi) di pagi hari.',
        fadhilah: [
            'Dicukupkan rezekinya pada hari itu',
            'Pengganti sedekah bagi seluruh persendian',
            'Wajah bercahaya dan hati tenang'
        ],
        guides: [
            'Waktu: Mulai saat matahari setinggi tombak (sekitar 15 menit setelah terbit) hingga 15 menit sebelum dzuhur.',
            'Jumlah Rakaat: Minimal 2 rakaat, bisa 4, 8, hingga 12 rakaat.',
            'Niat: "Ushalli sunnatad-dhuhaa rak\'ataini lillaahi ta\'aalaa."'
        ],
        source: 'HR. Muslim no. 720, Tirmidzi no. 475'
    },

    'sholat_subuh_jamaah': {
        id: 'sholat_subuh_jamaah',
        intro: 'Sholat Subuh berjamaah memiliki pahala setara dengan sholat semalam suntuk.',
        fadhilah: [
            'Mendapatkan cahaya yang sempurna di hari kiamat',
            'Berada di bawah naungan perlindungan Allah seharian',
            'Mendapatkan pahala 27 derajat lebih tinggi',
            'Disaksikan oleh para malaikat siang dan malam'
        ],
        source: 'HR. Muslim no. 656 & 657, Tirmidzi no. 223, Bukhari no. 645'
    },

    'sholat_dzuhur_jamaah': {
        id: 'sholat_dzuhur_jamaah',
        intro: 'Mengerjakan sholat fardhu berjamaah di masjid bagi laki-laki adalah Sunnah Muakkad.',
        fadhilah: [
            'Mendapatkan pahala 27 derajat',
            'Langkah kaki ke masjid menghapus dosa dan menaikkan derajat',
            'Menumbuhkan rasa persaudaraan sesama muslim',
            'Mendapatkan doa dari para malaikat selama di masjid'
        ],
        source: 'HR. Bukhari no. 645 & Muslim no. 650'
    },

    'sholat_ashar_jamaah': {
        id: 'sholat_ashar_jamaah',
        intro: 'Ashar adalah "Sholat Wustha", menjaga sholat ini sangat ditekankan.',
        fadhilah: [
            'Tidak akan masuk neraka orang yang sholat sebelum terbit dan terbenam matahari',
            'Pahala 27 derajat berjamaah',
            'Mencegah terhapusnya amal (bagi yang meninggalkan ashar)'
        ],
        source: 'HR. Muslim no. 634 & 627; Bukhari no. 645 & 553'
    },

    'sholat_maghrib_jamaah': {
        id: 'sholat_maghrib_jamaah',
        intro: 'Bersegera ke masjid untuk maghrib berjamaah adalah keutamaan.',
        fadhilah: [
            'Pahala 27 derajat berjamaah',
            'Menjaga fitrah kebaikan dalam diri'
        ],
        source: 'HR. Bukhari no. 645 & Muslim no. 650'
    },

    'sholat_isya_jamaah': {
        id: 'sholat_isya_jamaah',
        intro: 'Sholat Isya berjamaah pahalanya setara dengan sholat setengah malam.',
        fadhilah: [
            'Pahala 27 derajat berjamaah',
            'Pembeda dengan orang munafik (karena beratnya isya & subuh)'
        ],
        source: 'HR. Muslim no. 656; Bukhari no. 657'
    },

    'quran_10_ayat': {
        id: 'quran_10_ayat',
        intro: 'Membaca Al-Quran adalah perdagangan yang tidak akan pernah merugi. 10 Ayat sehari adalah langkah awal membangun kebiasaan.',
        fadhilah: [
            'Satu huruf diganjar 10 kebaikan',
            'Syafaat (penolong) di hari kiamat bagi pembacanya',
            'Menurunkan ketenangan (Sakinah) dan rahmat',
            'Sebaik-baik manusia adalah yang belajar Al-Quran dan mengajarkannya'
        ],
        guides: [
            'Berwudhu sebelum membaca',
            'Menghadap Kiblat',
            'Mulai dengan Ta\'awudz (A\'udzu billahi minasy syaithanir rajim) dan Basmalah',
            'Baca dengan Tartil (perlahan dan jelas)'
        ],
        source: 'HR. Tirmidzi no. 2910, Bukhari no. 5027, Muslim no. 804 & 2699'
    },

    'read_surah_al_mulk': {
        id: 'read_surah_al_mulk',
        intro: 'Surah Al-Mulk (Kerajaan) terdiri dari 30 ayat. Rasulullah SAW senantiasa membacanya sebelum tidur sebagai benteng dari siksa kubur.',
        fadhilah: [
            'Melindungi pembacanya dari azab dan nikmat kubur',
            'Memberikan syafaat hingga pembacanya diampuni dosanya',
            'Amalan sunnah yang dirutinkan Nabi Muhammad SAW sebelum beristirahat malam'
        ],
        guides: [
            'Disunnahkan dibaca setiap malam menjelang tidur',
            'Dibaca dengan tartil dan meresapi keagungan ciptaan Allah',
            'Dapat dibaca dari mushaf Quran maupun hafalan'
        ],
        source: 'HR. Tirmidzi no. 2891 & HR. Abu Dawud no. 1400'
    },

    'read_surah_al_waqiah': {
        id: 'read_surah_al_waqiah',
        intro: 'Surah Al-Waqi\'ah (Hari Kiamat) menggambarkan dahsyatnya hari kiamat dan tiga golongan manusia beserta balasannya. Surah ini termasuk yang membuat Nabi Muhammad SAW beruban.',
        fadhilah: [
            'Mengingatkan tentang huru-hara hari kiamat dan balasan ahli surga',
            'Termasuk surah yang membuat Nabi Muhammad SAW beruban karena beratnya peringatan di dalamnya',
            'Mendatangkan ketenangan hati'
        ],
        guides: [
            'Waktu utama dibaca pada malam hari (setelah Maghrib atau Isya)',
            'Memperhatikan tajwid dan peresapan makna',
            'Diiringi dengan usaha ikhtiar yang halal dan bersedekah'
        ],
        source: 'HR. Tirmidzi no. 3297'
    },

    'read_surah_ar_rahman': {
        id: 'read_surah_ar_rahman',
        intro: 'Surah Ar-Rahman (Yang Maha Pengasih) menegaskan kelimpahan kasih sayang dan nikmat Allah. Nabi Muhammad SAW pernah membacakannya kepada para sahabat dari awal hingga akhir.',
        fadhilah: [
            'Jin menyambut setiap ayat "Fabi-ayyi ala-i Rabbikuma tukadzdziban" dengan pujian kepada Allah (HR. Tirmidzi no. 3291)',
            'Menggugah rasa syukur atas segala nikmat yang sering terabaikan',
            'Membersihkan hati dari kekufuran dan kesombongan'
        ],
        guides: [
            'Dapat dibaca kapan saja, khususnya saat pagi atau sore hari',
            'Resapi setiap pengulangan ayat nikmat "Fabi-ayyi ala-i Rabbikuma tukadzdziban"',
            'Jadikan sebagai sarana tadabbur dan penenang jiwa'
        ],
        source: 'HR. Tirmidzi no. 3291'
    },

    'read_surah_al_kahf': {
        id: 'read_surah_al_kahf',
        intro: 'Membaca Surah Al-Kahf pada malam Jumat atau hari Jumat menyinarkan cahaya petunjuk dan benteng keselamatan dari fitnah Dajjal.',
        fadhilah: [
            'Dipancarkan cahaya di antara dua Jumat',
            'Pelindung utama dari fitnah besar akhir zaman (fitnah Dajjal)'
        ],
        guides: [
            'Waktu baca dimulai sejak Kamis malam (Maghrib) hingga Jumat sebelum Maghrib',
            'Dapat dibaca bertahap bila tidak selesai sekaligus',
            'Dianjurkan pula menghafal 10 ayat pertama atau 10 ayat terakhir'
        ],
        source: 'HR. Al-Hakim no. 3392 & Al-Baihaqi no. 6209 (cahaya; shahih menurut Al-Albani, sebagian ulama menilai yang lebih kuat mauquf pada Abu Sa\'id); HR. Muslim no. 809 (Dajjal)'
    },

    'read_surah_yasin': {
        id: 'read_surah_yasin',
        intro: 'Surah Yasin mengajak merenungkan risalah para rasul, hari kebangkitan, dan tanda-tanda kekuasaan Allah. Setiap huruf Al-Quran yang dibaca bernilai kebaikan.',
        fadhilah: [
            'Satu huruf Al-Quran yang dibaca diganjar 10 kebaikan (HR. Tirmidzi no. 2910)',
            'Mengingatkan tentang hari kebangkitan dan tanda-tanda kekuasaan Allah'
        ],
        guides: [
            'Dianjurkan dibaca di pagi hari setelah Subuh atau malam hari',
            'Dibaca secara khusyuk dan perlahan',
            'Tutup dengan berdoa memohon kebaikan dunia dan akhirat'
        ],
        source: 'HR. Tirmidzi no. 2910'
    },

    'sunnah_fasting': {
        id: 'sunnah_fasting',
        intro: 'Puasa Senin dan Kamis adalah kebiasaan Rasulullah SAW, di mana amal perbuatan manusia dilaporkan kepada Allah.',
        fadhilah: [
            'Pintu Surga khusus (Ar-Rayyan) bagi orang yang berpuasa',
            'Bau mulut orang puasa lebih harum di sisi Allah dari minyak kasturi',
            'Dijauhkan wajahnya dari api neraka sejauh 70 tahun perjalanan',
            'Doa orang berpuasa tidak akan ditolak hingga berbuka'
        ],
        niat: {
            munfarid: {
                title: "Niat Puasa Senin",
                arabic: "نَوَيْتُ صَوْمَ يَوْمِ الِاثْنَيْنِ لِلّٰهِ تَعَالَى",
                latin: "Nawaitu sauma yaumil itsnaini lillāhi ta'ālā",
                translation: "Saya niat puasa hari Senin karena Allah Ta'āla."
            },
            makmum: {
                title: "Niat Puasa Kamis",
                arabic: "نَوَيْتُ صَوْمَ يَوْمِ الْخَمِيسِ لِلّٰهِ تَعَالَى",
                latin: "Nawaitu sauma yaumil khamīsi lillāhi ta'ālā",
                translation: "Saya niat puasa hari Kamis karena Allah Ta'āla."
            }
        },
        source: 'HR. Bukhari no. 1896, 1904, 2840 & Muslim no. 1152, 1151, 1153; HR. Tirmidzi no. 747; HR. Tirmidzi no. 3598 (dihasankan Darussalam, dha\'if menurut Al-Albani)'
    },

    'set_khatam_target': {
        id: 'set_khatam_target',
        intro: 'Tadarus dan tilawah Al-Quran secara konsisten harian menuju khatam.',
        fadhilah: [
            'Satu huruf diganjar 10 kebaikan di sisi Allah',
            'Memberikan mahkota kehormatan bagi kedua orang tua di akhirat',
            'Hati menjadi tenang dan tenteram'
        ],
        guides: [
            'Niatkan ikhlas karena Allah',
            'Luangkan waktu khusus setiap habis sholat fardhu (misal 2 halaman)',
            'Gunakan fitur penanda/tracker untuk mencatat halaman terakhir'
        ],
        source: 'HR. Tirmidzi no. 2910; HR. Abu Dawud no. 1453 (mahkota orang tua; dha\'if menurut Al-Albani)'
    },

    'qadha_puasa_tracker': { // Alias to qadha_puasa logic
        id: 'qadha_puasa_tracker',
        intro: 'Hutang kepada Allah (puasa wajib) lebih berhak untuk ditunaikan. Gunakan tracker ini untuk mencatat progress pelunasan.',
        fadhilah: [
            'Gugurnya kewajiban/dosa meninggalkan puasa',
            'Disiplin dalam menunaikan hutang ibadah',
            'Ketenangan hati menyambut Ramadhan baru'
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

    'udzur_murottal': {
        id: 'udzur_murottal',
        intro: 'Nabi Muhammad SAW membaca Al-Quran sambil bersandar di pangkuan Aisyah RA yang sedang haid. Haid tidak menjauhkanmu dari Al-Quran.',
        fadhilah: [
            'Hati tetap hidup dengan Al-Quran selama udzur',
            'Mendengarkan Al-Quran dengan saksama mendatangkan rahmat (QS. Al-A\'raf: 204)',
            'Menjaga hafalan dan kedekatan dengan kalam Allah'
        ],
        guides: [
            'Buka halaman Quran dan putar audio murottal',
            'Simak sambil membaca terjemahan atau tafsirnya',
            'Soal membaca langsung dan menyentuh mushaf saat haid, ulama berbeda pendapat'
        ],
        source: 'HR. Bukhari no. 297, Muslim no. 301'
    },

    'udzur_learn': {
        id: 'udzur_learn',
        intro: 'Para sahabiyah bertanya langsung tentang haid kepada Nabi Muhammad SAW dan Aisyah RA. Memahami hukumnya membuat ibadahmu tenang dan yakin.',
        fadhilah: [
            'Tahu mana yang gugur dan mana yang wajib diqadha',
            'Bisa membedakan haid dan istihadah',
            'Menuntut ilmu adalah jalan menuju surga (HR. Muslim no. 2699)'
        ],
        guides: [
            'Buka topik Muslimah & Haid di halaman Hadits',
            'Baca satu hadits beserta penjelasannya',
            'Catat hal yang ingin kamu tanyakan kepada ustadzah'
        ],
        source: 'HR. Bukhari no. 321, Muslim no. 335'
    },

    'menstruation_dhikr': {
        id: 'menstruation_dhikr',
        intro: 'Wanita yang sedang haid (udzur syar\'i) tidak boleh sholat/puasa, namun tetap bisa panen pahala dengan dzikir dan doa.',
        fadhilah: [
            'Tetap terhubung dengan Allah meski sedang berhalangan',
            'Mengisi waktu luang dengan pahala',
            'Menjaga hati agar tidak "kering" dari mengingat Allah'
        ],
        readings: [
            {
                title: "Istighfar",
                arabic: "أَسْتَغْفِرُ ٱللَّهَ",
                latin: "Astaghfirullah",
                translation: "Aku memohon ampun kepada Allah",
                note: "Perbanyak sebanyak-banyaknya"
            },
            {
                title: "Shalawat",
                arabic: "اللهم صل على محمد",
                latin: "Allahumma sholli 'ala Muhammad",
                translation: "Ya Allah sampaikanlah shalawat kepada Nabi Muhammad",
                note: "Perbanyak shalawat"
            }
        ],
        guides: [
            'Mendengarkan Murottal Al-Quran (tanpa menyentuh mushaf)',
            'Membaca buku-buku agama/sirah',
            'Berdoa di waktu mustajab',
            'Sedekah dan memberi makan orang lain'
        ],
        source: 'Ijma Ulama'
    },
    'daily_intention': {
        id: 'daily_intention',
        intro: "Setiap amal bergantung pada niatnya. Luruskan niat sebelum memulai hari.",
        fadhilah: ["Amal dinilai sesuai niatnya (HR. Bukhari no. 1)", "Bekerja, belajar, dan mengurus keluarga bisa bernilai ibadah dengan niat yang benar", "Niat yang lurus menjaga amal dari riya'"],
        guides: ["Tulis satu niat kebaikan untuk hari ini di Jurnal Niat.", "Buat spesifik: apa yang akan dilakukan, untuk siapa, dan kapan.", "Malam hari, cek lagi apakah niat itu sudah dijalankan."],
        source: "HR. Bukhari no. 1"
    },
    'doa_pemimpin_negeri': {
        id: 'doa_pemimpin_negeri',
        intro: "Pemimpin terbaik adalah yang saling mendoakan kebaikan dengan rakyatnya.",
        fadhilah: ["Saling mendoakan antara pemimpin dan rakyat adalah ciri pemimpin terbaik (HR. Muslim no. 1855)", "Doa untuk kebaikan bersama ikut menjaga keamanan dan keberkahan negeri", "Melatih hati tetap menginginkan kebaikan, termasuk saat tidak setuju"],
        guides: ["Doakan dengan bahasa sendiri: petunjuk, keadilan, dan amanah bagi para pemimpin.", "Doakan keamanan dan rezeki negeri, seperti doa Nabi Ibrahim AS dalam QS. Al-Baqarah: 126.", "Waktu yang baik: setelah sholat fardhu, saat sujud, atau di sepertiga malam terakhir."],
        source: "HR. Muslim no. 1855"
    },
    'daily_reflection': {
        id: 'daily_reflection',
        intro: "Muhasabah adalah menghitung diri sebelum dihitung: apa yang sudah disiapkan untuk hari esok.",
        fadhilah: ["Menjalankan perintah Allah untuk memperhatikan bekal hari esok (QS. Al-Hasyr: 18)", "Menyadari kekurangan sebelum terlambat", "Membuka jalan taubat dan perbaikan untuk esok hari"],
        guides: ["Luangkan 3–5 menit sebelum tidur.", "Tanyakan: sholat mana yang terjaga hari ini, dan apa yang perlu diperbaiki?", "Tutup dengan istighfar dan satu niat untuk besok."],
        source: "QS. Al-Hasyr: 18"
    },
    'makeup_fasting_tracker': {
        id: 'makeup_fasting_tracker',
        intro: "Puasa Ramadhan yang terlewat karena uzur wajib diganti di hari lain.",
        fadhilah: ["Menunaikan kewajiban yang Allah tetapkan dalam QS. Al-Baqarah: 184", "Utang kepada Allah lebih berhak untuk ditunaikan (HR. Bukhari no. 1953)", "Lebih tenang menyambut Ramadhan tanpa utang puasa"],
        guides: ["Hitung jumlah hari yang perlu diganti.", "Pasang niat qadha sejak malam, sebelum Subuh.", "Boleh dicicil dan tidak harus berturut-turut. Usahakan selesai sebelum Ramadhan berikutnya; Aisyah RA mengqadha sampai bulan Sya'ban (HR. Bukhari no. 1950)."],
        source: "QS. Al-Baqarah: 184"
    }
};
