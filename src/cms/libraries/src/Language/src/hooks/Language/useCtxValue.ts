'use client';

import { useCallback, useLayoutEffect } from 'react';

import { useApplication } from '@/libraries/src/Application';
import { setLocaleAsync } from '@/libraries/src/Language';

export const useCtxValue = () => {
    const { locale, localeStorageKey, messages, metadata } = useApplication();

    useLayoutEffect(() => {
        if (!locale) return;

        if (!document.documentElement.lang) {
            document.documentElement.lang = locale.toLowerCase();
        }
    }, [locale]);

    const changeLang = useCallback(
        (lang: string) => {
            document.documentElement.lang = lang.toLowerCase();
            setLocaleAsync(localeStorageKey, lang);
        },
        [localeStorageKey],
    );

    return { locale, changeLang, messages, metadata };
};
