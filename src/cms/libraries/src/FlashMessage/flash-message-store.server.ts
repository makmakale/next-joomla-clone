'use server';

import type { FlashMessage } from '@/libraries/src/FlashMessage';
import { FLASH_COOKIES_KEY } from '@/libraries/src/FlashMessage';
import { cookies } from 'next/headers';

export const getFlashMessages = async (): Promise<FlashMessage[]> => {
    const cookieStore = await cookies();
    const raw = cookieStore.get(FLASH_COOKIES_KEY)?.value;

    return raw ? JSON.parse(raw) : [];
};

export const enqueueMessage = async (msg: string, type = 'info') => {
    const cookieStore = await cookies();

    if (!msg?.trim()) return;

    const messages = await getFlashMessages();
    const message = { id: crypto.randomUUID(), type: type.toLowerCase(), message: msg }; // TODO clean params

    if (messages.some(m => m.type === message.type && m.message === message.message)) return;

    cookieStore.set(FLASH_COOKIES_KEY, JSON.stringify([...messages, message]), {
        path: '/',
        maxAge: 60,
        httpOnly: false,
    });
};

export const removeMessage = async (id: string): Promise<void> => {
    const messages = await getFlashMessages();
    const cookieStore = await cookies();

    const clearedMessages = messages.filter(m => m.id !== id);

    if (clearedMessages.length === 0) {
        cookieStore.set(FLASH_COOKIES_KEY, '', {
            path: '/',
            maxAge: 0,
        });

        return;
    }

    cookieStore.set(FLASH_COOKIES_KEY, JSON.stringify(clearedMessages), {
        path: '/',
        maxAge: 60,
        httpOnly: false,
    });
};
