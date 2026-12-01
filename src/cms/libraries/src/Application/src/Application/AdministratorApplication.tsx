'use server';

import { AdministratorProvider } from '@/libraries/src/Application';
import { getLanguageMetadata, getLocale, loadMessages } from '@/libraries/src/Language';
import { getAdminSession } from '@/libraries/src/Session';
import { TemplateProvider, getAdminTemplate } from '@/libraries/src/Template';
import { ThemeProvider } from '@/libraries/vendor/wrappers';

import { Application } from '../../provider/Application';

export async function AdministratorApplication({ searchParams }: PageProps<'/administrator'>) {
    const query = await searchParams;
    const option = (query.option as string) ?? 'com_cpanel';
    const view = query.view ?? option.replace('com_', '');
    const layout = query.layout ?? 'default';

    // Language
    const locale = await getLocale('administrator');
    const metadata = await getLanguageMetadata('administrator', locale);
    const messages = await loadMessages(['tpl_atum', 'tpl_atum.sys'], locale);

    // Session
    const session = await getAdminSession();

    // Template
    const template = await getAdminTemplate();

    return (
        <Application
            clientId={1}
            name="administrator"
            locale={locale}
            messages={messages}
            metadata={metadata}
            session={session}
            initialQuery={{ option, view, layout }}
        >
            <ThemeProvider defaultTheme="dark">
                <AdministratorProvider>
                    <TemplateProvider template={template} />
                </AdministratorProvider>
            </ThemeProvider>
        </Application>
    );
}
