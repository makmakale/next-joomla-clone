import type { LocaleMetadata } from '@/libraries/src/Language';

export type LanguageListFn = (
    actualLanguage: string | null,
    basePath?: string,
    caching?: boolean,
    installed?: boolean,
) => Promise<Record<'value' | 'label', string>[]>;

export type GetInstalledLanguages = {
    clientId: number;
    processMetaData?: boolean;
    processManifest?: boolean;
    pivot?: string;
    orderField?: string | null;
    orderDirection?: string | null;
};

export type InstalledLanguage = {
    element: string;
    name: string;
    clientId: number;
    extensionId: number;
    metadata: LocaleMetadata;
};
