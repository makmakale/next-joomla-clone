'use server';

import type { LocaleMetadata } from 'libraries/src/Language';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';

import { promises as fs } from 'node:fs';
import path from 'node:path';

export const setLocaleAsync = async (clientName: string, value: string): Promise<void> => {
    (await cookies()).set(`web.locale.${clientName}`, value);
    revalidatePath(clientName === 'site' ? '/' : `/${clientName}`);
};

const getLanguagePath = (client: string) =>
    path.join(process.cwd(), 'src/cms', client === 'site' ? 'language' : `${client}/language`);
const getFileContent = async (basePath: string, locale: string, fileName: string) => {
    try {
        const filePath = path.join(basePath, locale, `${fileName}.json`);
        const content = await fs.readFile(filePath, 'utf-8');

        return JSON.parse(content);
    } catch {
        try {
            const filePath = path.join(basePath, 'en-GB', `${fileName}.json`);
            const content = await fs.readFile(filePath, 'utf-8');

            return JSON.parse(content);
        } catch {
            return {};
        }
    }
};

export async function getLanguageMetadata(clientName: string, locale: string): Promise<LocaleMetadata | undefined> {
    const basePath = getLanguagePath(clientName);

    const res = await getFileContent(basePath, locale, 'langmetadata');

    return res.metadata;
}
