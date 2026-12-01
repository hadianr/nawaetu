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


import Link from "next/link";
import QiblaClient from "./QiblaClient";
import { FaqSection } from "@/components/seo/FaqSection";

const QIBLA_FAQ = [
    {
        q: "Ke mana arah kiblat dari Indonesia?",
        a: "Dari Indonesia, kiblat mengarah ke barat laut, sekitar 292 sampai 295 derajat dari arah utara. Dari Jakarta sekitar 295 derajat, dari Surabaya sekitar 294 derajat, dan dari Medan serta Makassar sekitar 293 derajat. Kompas Nawaetu menghitung angka pastinya dari lokasimu.",
    },
    {
        q: "Bagaimana kompas kiblat Nawaetu menghitung arah?",
        a: "Nawaetu memakai koordinat lokasimu dan koordinat Ka'bah untuk menghitung arah lingkaran besar (jalur terpendek di permukaan bumi), lalu memadukannya dengan sensor kompas di perangkat.",
    },
    {
        q: "Kenapa arah kompas kiblat tidak akurat?",
        a: "Sensor kompas mudah terganggu benda logam, magnet, dan perangkat elektronik di dekatnya. Jauhkan ponsel dari benda tersebut, letakkan mendatar, lalu gerakkan membentuk angka delapan untuk mengkalibrasi sensor.",
    },
    {
        q: "Apakah bisa mengecek arah kiblat tanpa kompas?",
        a: "Bisa, saat matahari tepat di atas Ka'bah (rashdul kiblat), yaitu setiap 27 atau 28 Mei sekitar pukul 16.18 WIB dan 15 atau 16 Juli sekitar pukul 16.27 WIB. Pada waktu itu, garis dari ujung bayangan benda tegak menuju benda tersebut adalah arah kiblat.",
    },
];

export default function QiblaPage() {
    return (
        <main className="min-h-screen w-full bg-[rgb(var(--color-background))] font-sans text-[rgb(var(--color-text))]">
            <QiblaClient />

            <article className="mx-auto w-full max-w-3xl space-y-5 px-5 py-10 pb-28 leading-relaxed sm:px-8">
                <h1 className="text-2xl font-bold text-[rgb(var(--color-text-strong))] sm:text-3xl">
                    Arah kiblat online dengan kompas digital
                </h1>
                <p>
                    Kompas kiblat Nawaetu menunjukkan arah Ka&apos;bah dari lokasimu langsung di browser, tanpa memasang aplikasi. Izinkan akses lokasi agar arah dan jarak ke Ka&apos;bah bisa dihitung, lalu izinkan sensor orientasi agar jarum kompas mengikuti arah ponselmu.
                </p>

                <section className="space-y-2">
                    <h2 className="text-lg font-semibold text-[rgb(var(--color-text-strong))]">
                        Cara menentukan arah kiblat
                    </h2>
                    <ol className="list-inside list-decimal space-y-1">
                        <li>Buka halaman ini di ponsel dan izinkan akses lokasi.</li>
                        <li>Izinkan sensor orientasi perangkat jika diminta.</li>
                        <li>Pegang ponsel mendatar, lalu putar badan sampai penunjuk mengarah ke Ka&apos;bah.</li>
                    </ol>
                </section>

                <FaqSection title="Pertanyaan seputar arah kiblat" items={QIBLA_FAQ} />

                <p>
                    Setelah menemukan kiblat, lihat juga <Link href="/dua" className="underline underline-offset-4">doa harian beserta sumbernya</Link> dan <Link href="/dhikr" className="underline underline-offset-4">tasbih online</Link> untuk dzikir sesudah sholat.
                </p>
            </article>
        </main>
    );
}
