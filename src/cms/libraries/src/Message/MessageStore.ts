'use client';

import { enqueueMessage, removeMessage } from '@/libraries/src/Message/MessageStore.server';

export type FlashMessage = { id: string; type: string; message: string };

let messages: FlashMessage[] = [];
let listeners: (() => void)[] = [];

const MessageStore = {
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
        removeMessage(id).then(emitChange);
    },
};

// set the signal that store is updated
function emitChange() {
    for (const listener of listeners) {
        listener();
    }
}

export default MessageStore;
