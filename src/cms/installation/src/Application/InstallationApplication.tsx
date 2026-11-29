import {
    InstallProvider,
    InstallationView,
    SetupSteps,
    getInstalledLangsAdministrator,
    getInstalledLangsFrontend,
    getLanguageOptions,
} from '@/cms/installation';
import InstallWizard from '@/cms/installation/template';

import { Application } from '@/libraries/src/Application';
import { Language, getLanguageMetadata, getLocale, loadMessages } from '@/libraries/src/Language';
import { ThemeProvider } from '@/libraries/vendor/wrappers';

export async function InstallationApplication({ searchParams }: PageProps<'/installation'>) {
    const query = await searchParams;
    const view = query.view ?? InstallationView.Setup;
    const step = query.step ?? SetupSteps.Step1;

    // Language
    const locale = await getLocale('installation');
    const localeMetadata = await getLanguageMetadata('installation', locale);
    const messages = await loadMessages(undefined, locale);

    // language options
    const languageOptions = await getLanguageOptions();

    // Installed languages
    const siteLanguages = await getInstalledLangsFrontend();
    const adminLanguages = await getInstalledLangsAdministrator();
    const installedLanguages = {
        administrator: adminLanguages,
        frontend: siteLanguages,
    };

    return (
        <Application clientId={2} name="installation" initialQuery={{ view, step }}>
            <ThemeProvider storageKey="web.theme.installation" defaultTheme="light">
                <Language storageKey="web.locale.installation" locale={locale} metadata={localeMetadata} messages={messages}>
                    <InstallProvider languageOptions={languageOptions} installedLanguages={installedLanguages}>
                        <InstallWizard />
                    </InstallProvider>
                </Language>
            </ThemeProvider>
        </Application>
    );
}
