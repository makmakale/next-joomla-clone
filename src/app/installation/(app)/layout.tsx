import { InstallationProvider, InstallTemplate } from 'joomla/cms/installation';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

export const generateMetadata = async (): Promise<Metadata> => {
    const t = await getTranslations();

    return {
        title: t('INSTL_PAGE_TITLE'),
    };
};

export default async function Layout({ children }: LayoutProps<'/installation'>) {
    return (
        <InstallationProvider>
            <InstallTemplate>{children}</InstallTemplate>
        </InstallationProvider>
    );
}
