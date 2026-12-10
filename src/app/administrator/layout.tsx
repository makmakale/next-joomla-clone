import { ModulesProvider } from '@/libraries/src/Module/ModulesProvider';
import { getAdminSession } from '@/libraries/src/Session';
import { ThemeProvider } from '@/libraries/vendor/wrappers';
import { isInstalled } from '@/libraries/services/configuration';
import { Application } from '@/libraries/src/Application';
import { FlashMessageProvider, getFlashMessages } from '@/libraries/src/FlashMessage';
import { getLanguageMetadata, getLocale, LanguageProvider, loadDefaultMessages } from '@/libraries/src/Language';
import { getModuleList } from '@/libraries/src/Module';
import { redirect } from 'next/navigation';

export default async function Layout({ children }: LayoutProps<'/administrator'>) {
    if (!(await isInstalled())) redirect('/installation');

    // Language
    const locale = await getLocale('administrator');
    const metadata = await getLanguageMetadata('administrator', locale);
    const translations = await loadDefaultMessages(locale);

    // Session
    const session = await getAdminSession();

    return (
        <Application clientId={1} name="administrator" session={session}>
            <ThemeProvider defaultTheme="dark">
                <LanguageProvider language={locale} metadata={metadata} initialTranslations={translations}>
                    <FlashMessageProvider initialMessages={await getFlashMessages()} />
                    <ModulesProvider initialModules={await getModuleList(1)} />
                    {children}
                </LanguageProvider>
            </ThemeProvider>
        </Application>
    );
}
