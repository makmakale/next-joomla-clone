'use client';

import type { PropsWithChildren } from 'react';
import { createContext, use } from 'react';

import { useDispatcher } from '../src/hooks/useDispatcher';

const ModLoginContext = createContext<ReturnType<typeof useDispatcher> | null>(null);

export const useModLoginContext = () => {
    const context = use(ModLoginContext);
    if (!context) throw new Error('useModLogin should be used within <ModLoginProvider>');

    return context;
};

export default function ModLoginProvider({ children }: PropsWithChildren) {
    const value = useDispatcher();

    return <ModLoginContext.Provider value={value}>{children}</ModLoginContext.Provider>;
}
