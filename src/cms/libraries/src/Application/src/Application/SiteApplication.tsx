'use server';

import { SiteProvider } from '@/libraries/src/Application/src/Provider/SiteProvider';
import { Language, getLanguageMetadata, getLocale, loadMessages } from '@/libraries/src/Language';
import { SessionProvider, getSiteSession } from '@/libraries/src/Session';
import { TemplateProvider, getSiteTemplate } from '@/libraries/src/Template';
import { ThemeProvider } from '@/libraries/vendor/wrappers';

import { Application } from '../../provider/Application';

export async function SiteApplication({ searchParams }: PageProps<'/'>) {
    const query = await searchParams;
    const option = (query.option as string) ?? '';
    const view = query.view ?? option.replace('com_', '');
    const layout = query.layout ?? 'default';

    // Language
    const locale = await getLocale('site');
    const metadata = await getLanguageMetadata('site', locale);
    const messages = await loadMessages(undefined, locale);

    // Session
    const session = await getSiteSession();

    // Template
    const template = await getSiteTemplate();

    return (
        <Application clientId={0} name="site" initialQuery={{ option, view, layout }}>
            <ThemeProvider storageKey="web.theme.site" defaultTheme="light">
                <Language storageKey="web.locale.site" locale={locale} messages={messages} metadata={metadata}>
                    <SiteProvider>
                        <SessionProvider session={session}>
                            <TemplateProvider template={template} />
                        </SessionProvider>
                    </SiteProvider>
                </Language>
            </ThemeProvider>
        </Application>
    );
}
