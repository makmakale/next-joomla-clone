'use client';

import { enqueueMessage } from '@/libraries/src/FlashMessage';

export type FlashMessage = { id: string; type: string; message: string };

let messages: FlashMessage[] = [];
let listeners: (() => void)[] = [];

export const FlashMessageStore = {
    hydrate(initial: FlashMessage[]) {
        messages = initial;
        emitChange();
    },
    getSnapshot() {
        return messages;
    },
    subscribe(listener: () => void) {
        listeners = [...listeners, listener];

        return () => {
            listeners = listeners.filter(l => l !== listener);
        };
    },
    enqueueMessage(msg: string, type = 'info') {
        enqueueMessage(msg, type).then(emitChange);
    },
    removeMessage(id: string) {
        messages = messages.filter(message => message.id !== id);
        emitChange();
    },
};

// set the signal that store is updated
function emitChange() {
    for (const listener of listeners) {
        listener();
    }
}
