'use client';

import type { PropsWithChildren } from 'react';
import { createContext, use } from 'react';

const useCtxValue = () => {
    return {};
};

const AdministratorContext = createContext<ReturnType<typeof useCtxValue> | null>(null);

export const useAdministratorContext = () => {
    const context = use(AdministratorContext);
    if (!context) throw new Error('useAdministrator should be used within <AdministratorProvider>');

    return context;
};

export function AdministratorProvider({ children }: PropsWithChildren) {
    const value = useCtxValue();

    return <AdministratorContext.Provider value={value}>{children}</AdministratorContext.Provider>;
}
