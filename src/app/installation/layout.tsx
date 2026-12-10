import { isInstalled } from 'librariesservices/configuration';
import { Application } from 'librariessrc/Application';
import { FlashMessageProvider, getFlashMessages } from 'librariessrc/FlashMessage';
import { getLanguageMetadata, LanguageProvider } from 'librariessrc/Language';
import { ThemeProvider } from 'librariesvendor/wrappers';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getMessages } from 'next-intl/server';
import { redirect } from 'next/navigation';

export default async function Layout({ children }: LayoutProps<'/installation'>) {
    if (process.env.NODE_ENV === 'production') {
        if (await isInstalled()) redirect('/');
    }

    // Language
    const locale = await getLocale();
    const metadata = await getLanguageMetadata('installation', locale);

    const messages = await getMessages();

    return (
        <NextIntlClientProvider messages={messages}>
            <Application clientId={2} name="installation">
                <ThemeProvider defaultTheme="light">
                    <LanguageProvider language={locale} metadata={metadata}>
                        <FlashMessageProvider initialMessages={await getFlashMessages()} />
                        {children}
                    </LanguageProvider>
                </ThemeProvider>
            </Application>
        </NextIntlClientProvider>
    );
}
