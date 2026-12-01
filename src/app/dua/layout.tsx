import { pageMetadata } from "@/lib/seo";
import { FaqSection } from "@/components/seo/FaqSection";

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

export const metadata = pageMetadata(
  "Kumpulan Doa Harian dengan Terjemahan",
  "Temukan doa harian dengan teks Arab, transliterasi, terjemahan, dan referensi sumber dalam bahasa Indonesia dan Inggris.",
  "/dua",
);

export default function DuaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <aside className="bg-[rgb(var(--color-background))] px-4 font-sans leading-relaxed text-[rgb(var(--color-text))] sm:px-6">
        <FaqSection title="Pertanyaan seputar doa harian" items={DUA_FAQ} className="mx-auto max-w-3xl pb-nav" />
      </aside>
    </>
  );
}
