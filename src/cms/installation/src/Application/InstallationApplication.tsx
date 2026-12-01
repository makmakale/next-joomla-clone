import {
    InstallProvider,
    InstallationView,
    SetupSteps,
    type UpdateLanguageType,
    getInstalledLangsAdministrator,
    getInstalledLangsFrontend,
    getItems,
    getLanguageOptions,
} from '@/cms/installation';
import InstallWizard from '@/cms/installation/template';

import { Application } from '@/libraries/src/Application';
import { getLanguageMetadata, getLocale, loadMessages } from '@/libraries/src/Language';
import { ThemeProvider } from '@/libraries/vendor/wrappers';

export async function InstallationApplication({ searchParams }: PageProps<'/installation'>) {
    const query = await searchParams;
    const view = query.view ?? InstallationView.Setup;
    const step = query.step ?? SetupSteps.Step1;

    // Language
    const locale = await getLocale('installation');
    const localeMetadata = await getLanguageMetadata('installation', locale);
    const messages = await loadMessages(undefined, locale);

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
        <Application
            clientId={2}
            name="installation"
            locale={locale}
            metadata={localeMetadata}
            messages={messages}
            initialQuery={{ view, step }}
        >
            <ThemeProvider defaultTheme="light">
                <InstallProvider
                    languageOptions={languageOptions}
                    installedLanguages={installedLanguages}
                    additionalLanguages={additionalLanguages as UpdateLanguageType[]}
                >
                    <InstallWizard />
                </InstallProvider>
            </ThemeProvider>
        </Application>
    );
}
