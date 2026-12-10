'use client';

import ModulesStore from 'librariessrc/Module/ModulesStore';
import type { ModulesByClient } from 'librariessrc/Module/src/actions/serverActions';
import { useEffect } from 'react';

export function ModulesProvider({ initialModules }: { initialModules: ModulesByClient }) {
    useEffect(() => {
        ModulesStore.hydrate(initialModules);
    }, [initialModules]);

    return null;
}
