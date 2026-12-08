'use client';

import { createTranslator } from '@/libraries/src/Language';
import TranslationStore from '@/libraries/src/Language/TranslationStore';
import { useMemo, useSyncExternalStore } from 'react';

export function useTranslations() {
    const translations = useSyncExternalStore(
        TranslationStore.subscribe,
        TranslationStore.getSnapshot,
        TranslationStore.getSnapshot,
    );

    return useMemo(() => createTranslator(translations), [translations]);
}
