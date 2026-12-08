import type { ModModuleType } from '@/libraries/src/Module';
import type { PropsWithChildren } from 'react';
import { createContext, useContext } from 'react';
import { useDispatcher } from '../src/Dispatcher/Dispatcher';

const ModLoginContext = createContext<ReturnType<typeof useDispatcher> | null>(null);

export const useModLogin = () => {
    const context = useContext(ModLoginContext);
    if (!context) throw new Error('useModLogin should be used within <ModLoginProvider>');

    return context;
};

export default function ModLoginProvider({ children, module }: PropsWithChildren<{ module: ModModuleType }>) {
    const value = useDispatcher(module);

    return <ModLoginContext.Provider value={value}>{children}</ModLoginContext.Provider>;
}
