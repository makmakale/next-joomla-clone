'use server';

import * as orm from 'drizzle-orm';
import type { GetInstalledLanguages, InstalledLanguage, LanguageListFn } from '@/libraries/src/Helper/LanguageHelper';
import { JPATH_ADMINISTRATOR, JPATH_BASE } from '@/libraries/vendor/constants';

import { db, extensionsTable } from '@/libraries/vendor/joomla/database';

export const createLanguageList: LanguageListFn = async (
    actualLanguage,
    basePath = JPATH_BASE,
    caching = false,
    installed = false,
) => {
    const list = [];
    const clientId = basePath === JPATH_ADMINISTRATOR ? 1 : 0;
    const languages = installed ? await getInstalledLanguages({ clientId }) : await getKnownLanguages(basePath);

    for (const language of languages) {
        const { metadata } = language;
        list.push({ value: language.element, label: metadata['nativeName'] ?? metadata['name'] });
    }

    return list;
};

export async function getInstalledLanguages({
    clientId,
    processMetaData = false,
    processManifest = false,
    pivot = 'element',
    orderField = null,
    orderDirection = null,
}: GetInstalledLanguages): Promise<InstalledLanguage[]> {
    const installedLanguages = await db
        .select({
            element: extensionsTable.element,
            name: extensionsTable.name,
            clientId: extensionsTable.clientId,
            extensionId: extensionsTable.extensionId,
        })
        .from(extensionsTable)
        .where(
            orm.and(
                orm.eq(extensionsTable.type, 'language'),
                orm.eq(extensionsTable.state, 0),
                orm.eq(extensionsTable.enabled, true),
                orm.eq(extensionsTable.clientId, clientId),
            ),
        );

    const languages: InstalledLanguage[] = [];

    for (const lang of installedLanguages) {
        const metafile = (
            await import(`joomla/cms/administrator/language/${lang.element}/langmetadata.json`).catch(
                () => import(`joomla/cms/administrator/language/${lang.element}/${lang.element}.json`),
            )
        )?.default;

        languages.push({
            ...lang,
            metadata: metafile.metadata,
        });
    }

    return languages;
}

export async function getKnownLanguages(basePath = JPATH_BASE) {
    return [];
}

function getLanguagePath(clientName: string, element: string): string {
    return '';
}
