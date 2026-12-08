'use client';

import type { Locale, LocaleMetadata } from '@/libraries/src/Language';
import { setLocaleAsync } from '@/libraries/src/Language';
import { useCallback, useLayoutEffect } from 'react';

export const useLanguage = (props: { language: Locale; metadata: LocaleMetadata | undefined; storageKey: string }) => {
    const { language, metadata, storageKey } = props;

    useLayoutEffect(() => {
        if (!language) return;

        if (!document.documentElement.lang) {
            document.documentElement.lang = language.toLowerCase();
        }
    }, [language]);

    const changeLang = useCallback(
        (lang: string) => {
            document.documentElement.lang = lang.toLowerCase();
            setLocaleAsync(storageKey, lang);
        },
        [storageKey],
    );

    return {
        ...props,
        changeLang,
        isRtl: () => !!metadata?.rtl,
    };
};
