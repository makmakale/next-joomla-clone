'use client';

import ModulesStore from '@/libraries/src/Module/ModulesStore';
import type { ModulesByClient } from '@/libraries/src/Module/src/actions/serverActions';
import { useEffect } from 'react';

export function ModulesProvider({ initialModules }: { initialModules: ModulesByClient }) {
    useEffect(() => {
        ModulesStore.hydrate(initialModules);
    }, [initialModules]);

    return null;
}
