import type { Locale, LocaleMetadata } from '@/libraries/src/Language';

export interface ApplicationProps {
    clientId: number;
    name: string;
    locale: {
        language: Locale;
        metadata: LocaleMetadata | undefined;
    };
    initialQuery?: Record<string, unknown>;
    session?: unknown | null;
}
