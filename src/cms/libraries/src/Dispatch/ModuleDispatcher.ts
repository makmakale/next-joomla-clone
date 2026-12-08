import type { ModModuleType } from '@/libraries/src/Module';

export const useModuleDispatcher = (module: ModModuleType) => {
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
