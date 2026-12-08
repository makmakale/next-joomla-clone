import { redirect } from 'next/navigation';

import { isInstalled } from '@/libraries/services/configuration';
import { Application } from '@/libraries/src/Application';
import { getLanguageMetadata, getLocale, loadMessages } from '@/libraries/src/Language';
import { ThemeProvider } from '@/libraries/vendor/wrappers';

export default async function Layout({ children }: LayoutProps<'/installation'>) {
    if (process.env.NODE_ENV === 'production') {
        if (await isInstalled()) redirect('/');
    }

    // Language
    const locale = await getLocale('installation');
    const metadata = await getLanguageMetadata('installation', locale);
    const messages = await loadMessages(undefined, locale);

    return (
        <Application clientId={2} name="installation" locale={{ language: locale, metadata, messages }}>
            <ThemeProvider defaultTheme="light">{children}</ThemeProvider>
        </Application>
    );
}
