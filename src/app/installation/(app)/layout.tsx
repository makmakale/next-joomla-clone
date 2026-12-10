import {
    getInstalledLangsAdministrator,
    getInstalledLangsFrontend,
    getItems,
    getLanguageOptions,
    InstallationProvider,
    InstallTemplate,
    type UpdateLanguageType,
} from 'joomla/cms/installation';

import { getTranslations } from '@/libraries/src/Language';
import JConfig from 'joomla/configuration';
import type { Metadata } from 'next';

export const generateMetadata = async (): Promise<Metadata> => {
    const t = await getTranslations();

    return {
        title: t('INSTL_PAGE_TITLE'),
    };
};

export default async function Layout({ children }: LayoutProps<'/installation'>) {
    // Language options
    const languageOptions = await getLanguageOptions();

    // Additional Languages
    const additionalLanguages = await getItems();

    // Installed languages
    const siteLanguages = await getInstalledLangsFrontend();
    const adminLanguages = await getInstalledLangsAdministrator();
    const installedLanguages = {
        administrator: adminLanguages,
        frontend: siteLanguages,
    };

    return (
        <InstallationProvider
            languageOptions={languageOptions}
            installedLanguages={installedLanguages}
            additionalLanguages={additionalLanguages as UpdateLanguageType[]}
            config={JConfig}
        >
            <InstallTemplate>{children}</InstallTemplate>
        </InstallationProvider>
    );
}
