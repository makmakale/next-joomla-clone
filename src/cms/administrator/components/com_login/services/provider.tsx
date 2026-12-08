'use client';

import type { PropsWithChildren } from 'react';
import { createContext, useContext } from 'react';
import { useDispatcher } from '../src/Dispatcher/Dispatcher';

const ComLoginContext = createContext<ReturnType<typeof useDispatcher> | null>(null);

export const useComLogin = () => {
    const context = useContext(ComLoginContext);
    if (!context) throw new Error('useComLogin should be used within <ComLoginProvider>');

    return context;
};

export default function ComLoginProvider({ children }: PropsWithChildren) {
    const value = useDispatcher();

    return <ComLoginContext.Provider value={value}>{children}</ComLoginContext.Provider>;
}
