'use client';

import ModulesStore from '@/libraries/src/Module/ModulesStore';
import { useSyncExternalStore } from 'react';

export const useModuleHelper = () => {
    const modules = useSyncExternalStore(ModulesStore.subscribe, ModulesStore.getSnapshot, ModulesStore.getSnapshot);

    function getModules(position: string) {
        position = position.toLowerCase();

        return modules.filter(m => m.position === position);
    }

    return {
        getModules,
    };
};
