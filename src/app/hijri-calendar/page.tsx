import { pageMetadata } from "@/lib/seo";
import HijriCalendarPageContent from "@/components/HijriCalendarPageContent";
import { FaqSection } from "@/components/seo/FaqSection";

const HIJRI_FAQ = [
    {
        q: "Hari puasa sunnah apa saja yang ditandai di kalender?",
        a: "Kalender menandai puasa Senin dan Kamis, Ayyamul Bidh (tanggal 13, 14, dan 15 setiap bulan Hijriah), puasa bulan Muharram termasuk Tasu'a dan Asyura (9 dan 10 Muharram), enam hari di bulan Syawal, dan puasa Arafah (9 Zulhijah).",
    },
    {
        q: "Kapan dilarang berpuasa?",
        a: "Kalender menandai hari yang dilarang berpuasa, yaitu Idul Fitri (1 Syawal), Idul Adha (10 Zulhijah), dan hari Tasyrik (11, 12, dan 13 Zulhijah).",
    },
    {
        q: "Kenapa tanggal Hijriah bisa berbeda satu hari?",
        a: "Awal bulan Hijriah ditentukan dengan melihat hilal (rukyat) atau perhitungan (hisab), sehingga tanggal bisa berbeda satu hari antarnegara maupun antarlembaga. Di pengaturan Nawaetu, tanggal Hijriah bisa disesuaikan maju atau mundur agar sama dengan ketetapan yang kamu ikuti.",
    },
];

export const metadata = pageMetadata(
    "Kalender Hijriah dan Hari Puasa Sunnah",
    "Lihat tanggal Hijriah, hari puasa sunnah, dan jadwal Ramadhan di kalender Nawaetu.",
    "/hijri-calendar",
);

export default async function HijriCalendarPage({
    searchParams,
}: {
    searchParams: Promise<{ view?: string }>;
}) {
    const { view } = await searchParams;
    return (
        <HijriCalendarPageContent initialView={view === "ramadan" ? "ramadan" : "month"}>
            <article className="mt-8 space-y-5 leading-relaxed">
                <h2 className="text-lg font-semibold text-[rgb(var(--color-text-strong))]">
                    Kalender Hijriah online dengan hari puasa sunnah
                </h2>
                <p>
                    Kalender Hijriah Nawaetu menampilkan tanggal Hijriah berdampingan dengan tanggal Masehi, lengkap dengan penanda hari puasa sunnah, hari yang dilarang berpuasa, bulan Ramadhan, dan peristiwa penting dalam Sirah. Pilih satu tanggal untuk melihat keterangan hari tersebut.
                </p>
                <FaqSection title="Pertanyaan seputar kalender Hijriah" items={HIJRI_FAQ} />
            </article>
        </HijriCalendarPageContent>
    );
}
