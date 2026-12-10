'use client';

import { FLASH_COOKIES_KEY, FlashMessageStore } from 'librariessrc/FlashMessage';
import type { FlashMessage } from 'librariessrc/FlashMessage';
import { useEffect } from 'react';

export function FlashMessageProvider({ initialMessages }: { initialMessages: FlashMessage[] }) {
    useEffect(() => {
        FlashMessageStore.hydrate(initialMessages);

        if (initialMessages.length) document.cookie = `${FLASH_COOKIES_KEY}=;path=/;max-age=0`;
    }, [initialMessages]);

    return null;
}
