import { isInstalled } from '@/libraries/services/configuration';
import { Application } from '@/libraries/src/Application';
import { FlashMessageProvider, getFlashMessages } from '@/libraries/src/FlashMessage';
import { getLanguageMetadata, LanguageProvider } from '@/libraries/src/Language';
import { ThemeProvider } from '@/libraries/vendor/wrappers';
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
