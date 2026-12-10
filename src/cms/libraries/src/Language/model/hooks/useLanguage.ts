'use client';

import { useApplication } from 'librariessrc/Application';
import { type LanguageProviderProps } from 'librariessrc/Language';
import { useCallback, useLayoutEffect } from 'react';

export const useLanguageContextValue = (props: LanguageProviderProps) => {
    const { language, metadata } = props;

    useLayoutEffect(() => {
        if (!language) return;

        if (!document.documentElement.lang) {
            document.documentElement.lang = language.toLowerCase();
        }
    }, [language]);

    const { name } = useApplication();
    const changeLang = useCallback(
        (lang: string) => {
            document.documentElement.lang = lang.toLowerCase();
            document.cookie = `web.locale.${name}=${lang}`;
        },
        [name],
    );

    return {
        language,
        metadata,
        changeLang,
        isRtl: () => !!metadata?.rtl,
    };
};
