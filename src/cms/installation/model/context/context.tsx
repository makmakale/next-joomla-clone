'use client';

import { useInstallationContextValue } from 'joomla/cms/installation';
import type { PropsWithChildren } from 'react';
import { createContext, use } from 'react';

const InstallationContext = createContext<ReturnType<typeof useInstallationContextValue> | null>(null);

export const useInstallationContext = () => {
    const context = use(InstallationContext);
    if (!context) throw new Error('useInstallation should be used within <InstallationProvider>');

    return context;
};

export function InstallationProvider({ children }: PropsWithChildren) {
    const value = useInstallationContextValue();

    return <InstallationContext.Provider value={value}>{children}</InstallationContext.Provider>;
}
