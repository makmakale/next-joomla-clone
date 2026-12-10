'use client';

import {
    type Formats,
    type Messages,
    type NamespaceKeys,
    type NestedKeyOf,
    type TranslationValues,
    useTranslations,
} from 'next-intl';

type IntlNamespace = NamespaceKeys<Messages, NestedKeyOf<Messages>>;

type TranslatorArgs = [values?: TranslationValues, formats?: Formats];

export function useJoomlaTranslations(namespace?: IntlNamespace) {
    const tDefault = useTranslations();
    const tNamespace = useTranslations(namespace);

    const translators = namespace ? [tNamespace, tDefault] : [tDefault];

    return (key: string, ...args: TranslatorArgs): string => {
        for (const translator of translators) {
            if (translator.has(key as never)) {
                return translator(key as never, ...(args as []));
            }
        }

        if (process.env.NODE_ENV !== 'production') {
            console.warn(`[useJoomlaTranslations] Missing translation for key "${key}"`);
        }

        return key;
    };
}
