'use client';

import type { ModulesByClient } from '@/libraries/src/Module/src/actions/serverActions';

let modules: ModulesByClient = [];
let listeners: (() => void)[] = [];

const ModulesStore = {
    hydrate(initial: ModulesByClient) {
        modules = initial;
        emitChange();
    },
    getSnapshot() {
        return modules;
    },
    subscribe(listener: () => void) {
        listeners = [...listeners, listener];

        return () => {
            listeners = listeners.filter(l => l !== listener);
        };
    },
};

// set the signal that store is updated
function emitChange() {
    for (const listener of listeners) {
        listener();
    }
}

export default ModulesStore;
