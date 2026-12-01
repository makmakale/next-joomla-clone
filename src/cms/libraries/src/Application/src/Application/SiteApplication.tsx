'use server';

import { SiteProvider } from '@/libraries/src/Application';
import { getLanguageMetadata, getLocale, loadMessages } from '@/libraries/src/Language';
import { getSiteSession } from '@/libraries/src/Session';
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
        <Application
            clientId={0}
            name="site"
            locale={locale}
            messages={messages}
            metadata={metadata}
            session={session}
            initialQuery={{ option, view, layout }}
        >
            <ThemeProvider defaultTheme="light">
                <SiteProvider>
                    <TemplateProvider template={template} />
                </SiteProvider>
            </ThemeProvider>
        </Application>
    );
}
