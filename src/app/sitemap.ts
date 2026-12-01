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

import { RAMADHAN_PAGE_ENABLED } from "@/lib/features";
import { MetadataRoute } from 'next'
import { SIRAH_CHAPTERS, SIRAH_SECTIONS } from '@/data/sirah'
import { HISTORY_CHAPTERS } from '@/data/history/chapters'
import { getConcisePageRefs } from '@/data/sirah/concise'
import { DUA_PAGES, HADITH_PAGES } from '@/data/answer-pages'

// ISR: Sitemap is static \u2014 revalidate once per day so bots don't trigger
// re-generation on every crawl
export const revalidate = 86400;

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://nawaetu.com'

    // Public static pages — bot-accessible
    const staticPages: MetadataRoute.Sitemap = [
        {
            url: `${baseUrl}/`,
            changeFrequency: 'daily',
            priority: 1,
        },
        {
            url: `${baseUrl}/quran`,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/qibla`,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/mentor-ai`,
            changeFrequency: 'daily',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/about`,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/dhikr`,
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        { url: `${baseUrl}/hadith`, changeFrequency: 'weekly', priority: 0.7 },
        { url: `${baseUrl}/dua`, changeFrequency: 'weekly', priority: 0.7 },
        { url: `${baseUrl}/hijri-calendar`, changeFrequency: 'monthly', priority: 0.7 },
        ...(RAMADHAN_PAGE_ENABLED ? [{ url: `${baseUrl}/ramadhan`, changeFrequency: 'monthly' as const, priority: 0.7 }] : []),
        { url: `${baseUrl}/sirah`, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${baseUrl}/sirah/history`, changeFrequency: 'monthly', priority: 0.7 },
        { url: `${baseUrl}/sirah/full`, changeFrequency: 'monthly', priority: 0.7 },
        { url: `${baseUrl}/sirah/concise`, changeFrequency: 'monthly', priority: 0.7 },
        { url: `${baseUrl}/en/about`, changeFrequency: 'monthly', priority: 0.7 },
        { url: `${baseUrl}/en/sirah/concise`, changeFrequency: 'monthly', priority: 0.7 },
        { url: `${baseUrl}/en/sirah/history`, changeFrequency: 'monthly', priority: 0.6 },
        { url: `${baseUrl}/rewards`, changeFrequency: 'monthly', priority: 0.5 },
    ]

    // Generate all 114 Surah pages dynamically
    // These are now statically pre-built via generateStaticParams; bot crawls serve from cache
    const surahPages: MetadataRoute.Sitemap = Array.from({ length: 114 }, (_, i) => ({
        url: `${baseUrl}/quran/${i + 1}`,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }))

    const sirahPages: MetadataRoute.Sitemap = [
        ...SIRAH_CHAPTERS.map((chapter) => ({
            url: `${baseUrl}/sirah/${chapter.slug}`,
            changeFrequency: 'monthly' as const,
            priority: 0.6,
        })),
        ...SIRAH_SECTIONS.map((section) => ({
            url: `${baseUrl}/sirah/${section.chapterSlug}/${section.id}`,
            changeFrequency: 'monthly' as const,
            priority: 0.5,
        })),
        ...HISTORY_CHAPTERS.map((chapter) => ({
            url: `${baseUrl}/sirah/history/${chapter.slug}`,
            changeFrequency: 'monthly' as const,
            priority: 0.6,
        })),
        ...getConcisePageRefs('id').map((ref) => ({
            url: `${baseUrl}/sirah/concise/${ref.section.id}/${ref.number}`,
            changeFrequency: 'monthly' as const,
            priority: 0.6,
        })),
        ...getConcisePageRefs('en').map((ref) => ({
            url: `${baseUrl}/en/sirah/concise/${ref.section.id}/${ref.number}`,
            changeFrequency: 'monthly' as const,
            priority: 0.5,
        })),
        ...HISTORY_CHAPTERS.map((chapter) => ({
            url: `${baseUrl}/en/sirah/history/${chapter.slug}`,
            changeFrequency: 'monthly' as const,
            priority: 0.5,
        })),
    ]

    // One page per dua and hadith, so each can be found and quoted on its own.
    const answerPages: MetadataRoute.Sitemap = [
        ...DUA_PAGES.map(({ slug }) => ({ url: `${baseUrl}/dua/${slug}`, changeFrequency: 'monthly' as const, priority: 0.6 })),
        ...HADITH_PAGES.map(({ slug }) => ({ url: `${baseUrl}/hadith/${slug}`, changeFrequency: 'monthly' as const, priority: 0.5 })),
    ]

    // Personal progress and settings remain excluded from search discovery.
    return [...staticPages, ...surahPages, ...sirahPages, ...answerPages]
}
