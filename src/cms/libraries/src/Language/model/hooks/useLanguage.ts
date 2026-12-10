'use client';

import { useApplication } from '@/libraries/src/Application';
import { createTranslator, type LanguageProviderProps, loadMessages, type Translations } from '@/libraries/src/Language';
import { useCallback, useLayoutEffect, useMemo, useState } from 'react';

export const useLanguageContextValue = (props: LanguageProviderProps) => {
    const { language, metadata, initialTranslations } = props;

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

    const [translations, setTranslations] = useState<Translations>(initialTranslations);
    // const { mutate: load, isPending } = useMutation({
    //     mutationFn: (namespace: string | string[]) => loadMessages(namespace),
    //     onSuccess: messages => setTranslations(prev => ({ ...prev, ...messages })),
    // });
    const load = useCallback((namespace: string | string[]) => {
        loadMessages(namespace).then(messages => setTranslations(prev => ({ ...prev, ...messages })));
    }, []);

    const Text = useMemo(() => createTranslator(translations), [translations]);

    return {
        language,
        metadata,
        changeLang,
        isRtl: () => !!metadata?.rtl,
        Text,
        load,
    };
};
