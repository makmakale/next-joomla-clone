import { useLanguage } from '@/libraries/src/Language';
import type { ModModuleType } from '@/libraries/src/Module';
import { useLayoutEffect } from 'react';

export const useModuleDispatcher = (module: ModModuleType) => {
    const { load } = useLanguage();

    useLayoutEffect(() => {
        if (!module) return;

        load([module.module, `${module.module}.sys`]);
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
