import type { ModModuleType } from '@/libraries/src/Module';
import type { PropsWithChildren } from 'react';
import { createContext, useContext } from 'react';
import { useDispatcher } from '../src/Dispatcher/Dispatcher';

const ModLoginSupportContext = createContext<ReturnType<typeof useDispatcher> | null>(null);

export const useModLoginSupport = () => {
    const context = useContext(ModLoginSupportContext);
    if (!context) throw new Error('useModLoginSupport should be used within <ModLoginSupportProvider>');

    return context;
};

export default function ModLoginSupportProvider({ children, module }: PropsWithChildren<{ module: ModModuleType }>) {
    const value = useDispatcher(module);

    return <ModLoginSupportContext.Provider value={value}>{children}</ModLoginSupportContext.Provider>;
}
