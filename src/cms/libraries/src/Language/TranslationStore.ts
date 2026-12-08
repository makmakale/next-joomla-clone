'use client';

import { loadMessages } from '@/libraries/src/Language/src/actions/serverActions';

export type Translations = Record<string, string>;

let translations: Translations = {};
let listeners: (() => void)[] = [];

const TranslationStore = {
    hydrate(initialMessages: Translations) {
        translations = initialMessages;
        emitChange();
    },
    getSnapshot() {
        return translations;
    },
    subscribe(listener: () => void) {
        listeners = [...listeners, listener];

        return () => {
            listeners = listeners.filter(l => l !== listener);
        };
    },
    load(namespace: string | string[]) {
        console.log('LOAD_TRANSLATION: ', namespace);
        loadMessages(namespace).then(value => {
            translations = { ...translations, ...value };
            emitChange();
        });
    },
};

// set the signal that store is updated
function emitChange() {
    for (const listener of listeners) {
        listener();
    }
}

export default TranslationStore;
