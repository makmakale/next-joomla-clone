'use client';

import { useCallback, useLayoutEffect } from 'react';

import type { Locale, LocaleMetadata, Messages } from '@/libraries/src/Language';
import { setLocaleAsync } from '@/libraries/src/Language';

export const useLanguage = (props: {
    language: Locale;
    metadata: LocaleMetadata | undefined;
    storageKey: string;
    messages: Messages;
}) => {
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
