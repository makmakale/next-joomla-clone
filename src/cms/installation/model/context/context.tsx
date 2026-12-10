'use client';

import type { InstallationApplicationProps } from '@/installation';
import { useInstallationContextValue } from '@/installation';
import type { PropsWithChildren } from 'react';
import { createContext, use } from 'react';

const InstallationContext = createContext<ReturnType<typeof useInstallationContextValue> | null>(null);

export const useInstallationContext = () => {
    const context = use(InstallationContext);
    if (!context) throw new Error('useInstallation should be used within <InstallationProvider>');

    return context;
};

export function InstallationProvider({ children, ...props }: PropsWithChildren<InstallationApplicationProps>) {
    const value = useInstallationContextValue(props);

    return <InstallationContext.Provider value={value}>{children}</InstallationContext.Provider>;
}
