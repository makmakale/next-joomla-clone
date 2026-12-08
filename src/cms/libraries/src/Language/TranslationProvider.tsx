'use client';

import TranslationStore, { type Translations } from '@/libraries/src/Language/TranslationStore';
import { useEffect } from 'react';

export function TranslationProvider({ initialMessages }: { initialMessages: Translations }) {
    useEffect(() => {
        TranslationStore.hydrate(initialMessages);
    }, [initialMessages]);

    return null;
}
