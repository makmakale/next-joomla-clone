'use client';

import type { FlashMessage } from '@/libraries/src/Message/MessageStore';
import MessageStore from '@/libraries/src/Message/MessageStore';
import { useEffect } from 'react';

export function MessageProvider({ initialMessages }: { initialMessages: FlashMessage[] }) {
    useEffect(() => {
        MessageStore.hydrate(initialMessages);
    }, [initialMessages]);

    return null;
}
