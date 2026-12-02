import type { Locale, LocaleMetadata, Messages } from '@/libraries/src/Language';

export interface ApplicationProps {
    clientId: number;
    name: string;
    locale: {
        language: Locale;
        metadata: LocaleMetadata | undefined;
        messages: Messages;
    };
    initialQuery?: Record<string, unknown>;
    session?: unknown | null;
}
