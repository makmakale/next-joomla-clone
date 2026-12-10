import { isInstalled } from '@/libraries/services/configuration';
import { Application } from '@/libraries/src/Application';
import { FlashMessageProvider, getFlashMessages } from '@/libraries/src/FlashMessage';
import { getLanguageMetadata, getLocale, LanguageProvider, loadDefaultMessages } from '@/libraries/src/Language';
import { ThemeProvider } from '@/libraries/vendor/wrappers';
import { redirect } from 'next/navigation';

export default async function Layout({ children }: LayoutProps<'/installation'>) {
    if (process.env.NODE_ENV === 'production') {
        if (await isInstalled()) redirect('/');
    }

    // Language
    const locale = await getLocale('installation');
    const metadata = await getLanguageMetadata('installation', locale);
    const translations = await loadDefaultMessages();

    return (
        <Application clientId={2} name="installation">
            <ThemeProvider defaultTheme="light">
                <LanguageProvider language={locale} metadata={metadata} initialTranslations={translations}>
                    <FlashMessageProvider initialMessages={await getFlashMessages()} />
                    {children}
                </LanguageProvider>
            </ThemeProvider>
        </Application>
    );
}
