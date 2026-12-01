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

/** Server-rendered links to every item page under a list, collapsed so the list stays the focus. */
export function AnswerIndex({ title, links }: { title: string; links: { title: string; href: string }[] }) {
    return (
        <details className="group space-y-2">
            <summary className="flex min-h-11 cursor-pointer items-center text-base font-semibold text-[rgb(var(--color-text-strong))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--color-primary))]">
                {title} ({links.length})
            </summary>
            <ul className="grid gap-x-4 sm:grid-cols-2">
                {links.map((link) => (
                    <li key={link.href}>
                        <Link href={link.href} className="inline-flex min-h-11 items-center text-sm text-[rgb(var(--color-primary-strong))] underline-offset-4 hover:underline">
                            {link.title}
                        </Link>
                    </li>
                ))}
            </ul>
        </details>
    );
}
