import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { NextRequest } from 'next/server';

const fetchWithTimeout = vi.hoisted(() => vi.fn());

vi.mock('@/db', () => ({
    checkConnection: async () => ({ success: true }),
    db: {
        select: () => ({ from: () => ({ where: async () => [{ count: 0 }] }) }),
        insert: () => ({ values: async () => undefined }),
    },
}));
vi.mock('@/db/schema', () => ({ userFeedback: {} }));
vi.mock('drizzle-orm', () => ({ and: vi.fn(), eq: vi.fn(), gte: vi.fn(), sql: vi.fn(() => ({})) }));
vi.mock('@/lib/auth', () => ({ getServerSession: async () => ({ user: { id: 'u1', name: 'Tester', email: 'tester@example.com' } }) }));
vi.mock('@/lib/logger', () => ({ logger: { error: vi.fn(), warn: vi.fn(), info: vi.fn() } }));
vi.mock('@/lib/utils/fetch', () => ({ fetchWithTimeout }));

import { POST } from './route';

function feedbackRequest(message: string) {
    const body = new FormData();
    body.append('type', 'bug');
    body.append('message', message);
    body.append('deviceInfo', JSON.stringify({ appVersion: '1.17.0' }));
    body.append('screenshots', new File(['png'], 'shot.png', { type: 'image/png' }));
    return new Request('https://nawaetu.com/api/feedback', { method: 'POST', body }) as unknown as NextRequest;
}

describe('POST /api/feedback Telegram delivery', () => {
    beforeEach(() => {
        fetchWithTimeout.mockReset();
        fetchWithTimeout.mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
        vi.stubEnv('TELEGRAM_BOT_TOKEN', 'test-token');
        vi.stubEnv('TELEGRAM_FEEDBACK_CHAT_ID', 'test-chat');
    });

    it('sends a long report as text first and keeps the photo caption under Telegram\'s limit', async () => {
        const res = await POST(feedbackRequest('Halaman dzikir terpotong di layar kecil. '.repeat(40)));
        expect(res.status).toBe(200);

        expect(fetchWithTimeout).toHaveBeenCalledTimes(2);
        const [textUrl, textInit] = fetchWithTimeout.mock.calls[0];
        expect(textUrl).toContain('/sendMessage');
        expect(JSON.parse(textInit.body).text.length).toBeGreaterThan(1024);

        const [photoUrl, photoInit] = fetchWithTimeout.mock.calls[1];
        expect(photoUrl).toContain('/sendPhoto');
        const caption = (photoInit.body as FormData).get('caption') as string;
        expect(caption.length).toBeLessThanOrEqual(1024);
    });

    it('keeps a short report in the single photo caption without an extra text message', async () => {
        const res = await POST(feedbackRequest('Mohon tambah fitur.'));
        expect(res.status).toBe(200);

        expect(fetchWithTimeout).toHaveBeenCalledTimes(1);
        const [photoUrl, photoInit] = fetchWithTimeout.mock.calls[0];
        expect(photoUrl).toContain('/sendPhoto');
        expect((photoInit.body as FormData).get('caption') as string).toContain('Mohon tambah fitur.');
    });
});
