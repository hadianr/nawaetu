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


import DuaClient from "./DuaClient";
import { AnswerIndex } from "@/components/answer/AnswerIndex";
import { FaqSection } from "@/components/seo/FaqSection";
import { DUA_PAGES } from "@/data/answer-pages";

const DUA_FAQ = [
  {
    q: "Dari mana sumber doa harian di Nawaetu?",
    a: "Setiap doa mencantumkan rujukannya, baik ayat Al-Qur'an maupun hadits, misalnya dari Shahih Bukhari, Shahih Muslim, Sunan Abu Dawud, Sunan Tirmidzi, dan Musnad Ahmad.",
  },
  {
    q: "Doa apa saja yang tersedia?",
    a: "Tersedia doa dan dzikir pagi, doa dan dzikir petang, dzikir sesudah sholat, doa kegiatan sehari-hari seperti makan, tidur, masuk masjid, dan naik kendaraan, serta doa dalam bergaul dengan sesama.",
  },
  {
    q: "Apakah setiap doa dilengkapi latin dan terjemahan?",
    a: "Ya. Setiap doa ditulis dalam teks Arab, transliterasi latin, dan terjemahan bahasa Indonesia maupun bahasa Inggris.",
  },
];

export default function DuaPage() {
  return (
    <>
      <DuaClient />
      <aside className="space-y-6 bg-[rgb(var(--color-background))] px-4 pb-nav font-sans leading-relaxed text-[rgb(var(--color-text))] sm:px-6">
        <div className="mx-auto max-w-3xl space-y-6">
          <AnswerIndex title="Semua doa harian" links={DUA_PAGES.map(({ slug, item }) => ({ title: item.title, href: `/dua/${slug}` }))} />
          <FaqSection title="Pertanyaan seputar doa harian" items={DUA_FAQ} />
        </div>
      </aside>
    </>
  );
}
