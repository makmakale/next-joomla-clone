'use client';

import { Alert, AlertAction, AlertTitle } from '@/libraries/shared/shadcn/ui/alert';
import { Button } from '@/libraries/shared/shadcn/ui/button';
import MessageStore from '@/libraries/src/Message/MessageStore';

import { AlertTriangleIcon, InfoIcon } from 'lucide-react';
import { useSyncExternalStore } from 'react';

export interface JIncludeMessageType {
    type: 'message';
}

export function JIncludeMessage() {
    const messages = useSyncExternalStore(MessageStore.subscribe, MessageStore.getSnapshot, MessageStore.getSnapshot);

    if (!messages.length) return null;

    return (
        <>
            {messages.map(message => (
                <Alert key={message.id} variant="default">
                    {message.type === 'info' && <InfoIcon />}
                    {message.type === 'warning' && <AlertTriangleIcon />}
                    {message.type === 'error' && <AlertTriangleIcon />}

                    <AlertTitle>{message.message}</AlertTitle>

                    <AlertAction>
                        <Button variant="ghost" size="icon" onClick={() => MessageStore.removeMessage(message.id)}>
                            <i className="fa-solid fa-xmark" />
                        </Button>
                    </AlertAction>
                </Alert>
            ))}
        </>
    );
}
