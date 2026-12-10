'use server';

import { getClientName } from '@/libraries/services/application';
import type { Locale, LocaleMetadata, Translations } from '@/libraries/src/Language';
import { createTranslator } from '@/libraries/src/Language';
import { revalidatePath } from 'next/cache';
import { cookies, headers } from 'next/headers';

import { promises as fs } from 'node:fs';
import path from 'node:path';

export async function getLocaleFromHeaders() {
    const acceptLanguage = (await headers()).get('Accept-Language') ?? '';
    const tags = acceptLanguage.match(/[a-zA-Z]{2,3}-[a-zA-Z]{2,4}?/g) ?? [];

    return tags[0] ?? 'en-GB';
}

export const getLocale = async (storageKey: string): Promise<string> => {
    return (await cookies()).get(storageKey)?.value ?? (await getLocaleFromHeaders());
};

export const setLocaleAsync = async (clientName: string, value: string): Promise<void> => {
    (await cookies()).set(`web.locale.${clientName}`, value);
    revalidatePath(clientName === 'site' ? '/' : `/${clientName}`);
};

const getLanguagePath = (client: string) =>
    path.join(process.cwd(), 'src/cms', client === 'site' ? 'language' : `${client}/language`);
const getFileContent = async (basePath: string, locale: string, fileName: string) => {
    try {
        const filePathDefault = path.join(basePath, locale, `${fileName}.json`);
        const contentDefault = await fs.readFile(filePathDefault, 'utf-8');

        return JSON.parse(contentDefault) as Translations;
    } catch {
        try {
            const filePathDefault = path.join(basePath, 'en-GB', `${fileName}.json`);
            const contentDefault = await fs.readFile(filePathDefault, 'utf-8');

            return JSON.parse(contentDefault) as Translations;
        } catch {
            return {};
        }
    }
};

export async function loadDefaultMessages(lang?: Locale): Promise<Translations> {
    const client = await getClientName();
    const locale = lang ?? (await getLocale(client));

    const basePath = getLanguagePath(client);

    return getFileContent(basePath, locale, 'joomla');
}

export async function loadMessages(namespace: string | string[], lang?: Locale): Promise<Translations> {
    const client = await getClientName();
    const locale = lang ?? (await getLocale(client));

    const basePath = getLanguagePath(client);

    // namespace
    const namespaceArr = Array.isArray(namespace) ? namespace : [namespace];
    let result = {};
    for (const name of namespaceArr) {
        const messages = await getFileContent(basePath, locale, name);
        result = { ...result, ...messages };
    }

    return result;
}

export async function getTranslations(namespace?: string) {
    const defaultMessages = await loadDefaultMessages();
    const messages = namespace ? { ...defaultMessages, ...(await loadMessages(namespace)) } : defaultMessages;

    return createTranslator(messages);
}

export async function getLanguageMetadata(clientName: string, locale: string): Promise<LocaleMetadata | undefined> {
    try {
        const res = await import(
            `joomla/${clientName === 'site' ? 'language' : `${clientName}/language`}/${locale}/langmetadata.json`
        );

        return res?.default?.metadata;
    } catch {
        try {
            const res = await import(
                `joomla/${clientName === 'site' ? 'language' : `${clientName}/language`}/en-GB/langmetadata.json`
            );

            return res?.default?.metadata;
        } catch {
            return undefined;
        }
    }
}
