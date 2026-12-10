export type Locale = string;

export type Translations = Record<string, string>;

export type LocaleMetadata = {
    name: string;
    nativeName?: string;
    tag: Locale;
    rtl: number;
};

export interface LanguageProviderProps {
    language: Locale;
    metadata: LocaleMetadata | undefined;
    initialTranslations: Translations;
}
