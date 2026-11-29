'use client';

import type { PropsWithChildren } from 'react';
import { createContext, use } from 'react';

const useCtxValue = () => {
    return {};
};

const SiteContext = createContext<ReturnType<typeof useCtxValue> | null>(null);

export const useSiteContext = () => {
    const context = use(SiteContext);
    if (!context) throw new Error('useSite should be used within <SiteProvider>');

    return context;
};

export function SiteProvider({ children }: PropsWithChildren) {
    const value = useCtxValue();

    return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}
