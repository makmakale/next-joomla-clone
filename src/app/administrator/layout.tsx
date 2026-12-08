import { isInstalled } from '@/libraries/services/configuration';
import { Application } from '@/libraries/src/Application';
import { getLanguageMetadata, getLocale, loadDefaultMessages } from '@/libraries/src/Language';
import { TranslationProvider } from '@/libraries/src/Language/TranslationProvider';
import { MessageProvider } from '@/libraries/src/Message/MessageProvider';
import { getFlashMessages } from '@/libraries/src/Message/MessageStore.server';
import { getModuleList } from '@/libraries/src/Module';
import { ModulesProvider } from '@/libraries/src/Module/ModulesProvider';
import { getAdminSession } from '@/libraries/src/Session';
import { ThemeProvider } from '@/libraries/vendor/wrappers';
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
        <Application clientId={1} name="administrator" locale={{ language: locale, metadata }} session={session}>
            <ThemeProvider defaultTheme="dark">
                <TranslationProvider initialMessages={translations} />
                <MessageProvider initialMessages={await getFlashMessages()} />
                <ModulesProvider initialModules={await getModuleList(1)} />
                {children}
            </ThemeProvider>
        </Application>
    );
}
