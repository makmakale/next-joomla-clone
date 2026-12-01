'use client';

import { useMemo } from 'react';

import { useApplication } from '@/libraries/src/Application';
import { createTranslator } from '@/libraries/src/Language';

export function useTranslations() {
    const {
        language: { messages },
    } = useApplication();

    return useMemo(() => createTranslator(messages), [messages]);
}
