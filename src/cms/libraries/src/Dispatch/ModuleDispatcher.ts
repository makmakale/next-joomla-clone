import TranslationStore from '@/libraries/src/Language/TranslationStore';
import type { ModModuleType } from '@/libraries/src/Module';
import { useLayoutEffect } from 'react';

export const useModuleDispatcher = (module: ModModuleType) => {
    useLayoutEffect(() => {
        if (!module) return;

        TranslationStore.load([module.module, `${module.module}.sys`]);
    }, [module]);

    const getLayoutData = () => {
        return {
            ...module,
            params: new Map(Object.entries(module?.params ?? {})),
        };
    };

    return {
        getLayoutData,
    };
};
