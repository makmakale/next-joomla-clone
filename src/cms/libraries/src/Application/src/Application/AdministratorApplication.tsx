'use server';

import { AdministratorProvider } from '@/libraries/src/Application/src/Provider/AdministratorProvider';
import { Language, getLanguageMetadata, getLocale, loadMessages } from '@/libraries/src/Language';
import { SessionProvider, getAdminSession } from '@/libraries/src/Session';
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
        <Application clientId={1} name="administrator" initialQuery={{ option, view, layout }}>
            <ThemeProvider storageKey="web.theme.administrator" defaultTheme="dark">
                <Language storageKey="web.locale.administrator" locale={locale} messages={messages} metadata={metadata}>
                    <AdministratorProvider>
                        <SessionProvider session={session}>
                            <TemplateProvider template={template} />
                        </SessionProvider>
                    </AdministratorProvider>
                </Language>
            </ThemeProvider>
        </Application>
    );
}
