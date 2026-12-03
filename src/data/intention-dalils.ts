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

export interface IntentionDalil {
    id: string;
    textId: string;
    textEn: string;
    arabic?: string;
    sourceId: string;
    sourceEn: string;
}

export const intentionDalils: IntentionDalil[] = [
    {
        id: "niat-core",
        arabic: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ",
        textId: "Amal itu tergantung niatnya.",
        textEn: "Actions are but by intentions.",
        sourceId: "HR. Bukhari no. 1 & Muslim no. 1907",
        sourceEn: "Sahih Bukhari no. 1 & Sahih Muslim no. 1907"
    },
    {
        id: "ikhlas-focus",
        arabic: "وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى",
        textId: "Seseorang hanya mendapatkan sesuai yang ia niatkan.",
        textEn: "A person only gets what they intended.",
        sourceId: "HR. Bukhari no. 1 & Muslim no. 1907",
        sourceEn: "Sahih Bukhari no. 1 & Sahih Muslim no. 1907"
    },
    {
        id: "ibn-mubarak",
        textId: "Banyak amal kecil jadi besar karena niat.",
        textEn: "Many small deeds become great because of intention.",
        sourceId: "Ibn Al-Mubarak",
        sourceEn: "Ibn Al-Mubarak"
    },
    {
        id: "yahya",
        textId: "Pelajarilah niat, ia lebih penting dari amal itu sendiri.",
        textEn: "Learn true intention, for it is more important than the action.",
        sourceId: "Yahya bin Abi Katsir",
        sourceEn: "Yahya b. Abi Kathir"
    },
    {
        id: "umar",
        textId: "Tidak ada amal bagi yang tidak berniat.",
        textEn: "There is no deed for one without an intention.",
        sourceId: "Umar bin Khattab",
        sourceEn: "Umar ibn Al-Khattab"
    },
    {
        id: "heart-matters",
        arabic: "وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ",
        textId: "Allah melihat ke dalam hatimu, bukan rupamu.",
        textEn: "Allah looks at your hearts, not your appearances.",
        sourceId: "HR. Muslim no. 2564",
        sourceEn: "Sahih Muslim no. 2564"
    },
    {
        id: "istiqomah",
        arabic: "أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ تَعَالَى أَدْوَمُهَا وَإِنْ قَلَّ",
        textId: "Amal terbaik adalah yang konsisten, walau sedikit.",
        textEn: "The most beloved deeds to Allah are the consistent ones, even if small.",
        sourceId: "HR. Bukhari no. 6464 & Muslim no. 783",
        sourceEn: "Sahih Bukhari no. 6464 & Sahih Muslim no. 783"
    },
    {
        id: "hasan",
        textId: "Waktumu adalah dirimu. Satu hari berlalu, sebagian dirimu pun pergi.",
        textEn: "You are your days. When a day passes, a part of you is gone.",
        sourceId: "Hasan Al-Basri",
        sourceEn: "Hasan Al-Basri"
    }
];

export function getRandomDalil(): IntentionDalil {
    const randomIndex = Math.floor(Math.random() * intentionDalils.length);
    return intentionDalils[randomIndex];
}
