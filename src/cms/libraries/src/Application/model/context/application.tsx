'use client';

import { type PropsWithChildren, createContext, use } from 'react';

import { useCtxValue } from '@/libraries/src/Application/model/hooks';
import type { ApplicationProps } from '@/libraries/src/Application/types';

const ApplicationContext = createContext<ReturnType<typeof useCtxValue> | null>(null);

export const useApplication = () => {
    const context = use(ApplicationContext);
    if (!context) throw new Error('useApplication should be used within <Application>');

    return context;
};

export function Application({ children, ...props }: PropsWithChildren<ApplicationProps>) {
    const value = useCtxValue(props);

    return <ApplicationContext.Provider value={value}>{children}</ApplicationContext.Provider>;
}
