'use client';

import { type LanguageProviderProps, useLanguageContextValue } from '@/libraries/src/Language';
import type { PropsWithChildren } from 'react';
import { createContext, use } from 'react';

const LanguageContext = createContext<ReturnType<typeof useLanguageContextValue> | null>(null);

export const useLanguage = () => {
    const context = use(LanguageContext);
    if (!context) throw new Error('LanguageProvider not found');

    return context;
};

export function LanguageProvider({ children, ...props }: PropsWithChildren<LanguageProviderProps>) {
    const value = useLanguageContextValue(props);

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
