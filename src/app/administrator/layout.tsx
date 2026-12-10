import { isInstalled } from '@/libraries/services/configuration';
import { Application } from '@/libraries/src/Application';
import { FlashMessageProvider, getFlashMessages } from '@/libraries/src/FlashMessage';
import { getLanguageMetadata, LanguageProvider } from '@/libraries/src/Language';
import { getModuleList } from '@/libraries/src/Module';
import { ModulesProvider } from '@/libraries/src/Module/ModulesProvider';
import { getAdminSession } from '@/libraries/src/Session';
import { ThemeProvider } from '@/libraries/vendor/wrappers';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getMessages } from 'next-intl/server';
import { redirect } from 'next/navigation';

export default async function Layout({ children }: LayoutProps<'/administrator'>) {
    if (!(await isInstalled())) redirect('/installation');

    // Language
    const locale = await getLocale();
    const metadata = await getLanguageMetadata('administrator', locale);

    // Session
    const session = await getAdminSession();

    const messages = await getMessages();

    return (
        <NextIntlClientProvider messages={messages}>
            <Application clientId={1} name="administrator" session={session}>
                <ThemeProvider defaultTheme="dark">
                    <LanguageProvider language={locale} metadata={metadata}>
                        <FlashMessageProvider initialMessages={await getFlashMessages()} />
                        <ModulesProvider initialModules={await getModuleList(1)} />
                        {children}
                    </LanguageProvider>
                </ThemeProvider>
            </Application>
        </NextIntlClientProvider>
    );
}
