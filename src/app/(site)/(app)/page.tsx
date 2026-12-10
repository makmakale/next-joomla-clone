import { getSiteTemplate, TemplateProvider } from '@/libraries/src/Template';
import type { Metadata, ResolvingMetadata } from 'next';
import { getTranslations } from 'next-intl/server';

export async function generateMetadata({ params, searchParams }: PageProps<'/'>, parent: ResolvingMetadata): Promise<Metadata> {
    const t = await getTranslations();

    return {
        title: t('JSITE'),
    };
}

export default async () => {
    // Template
    const template = await getSiteTemplate();

    return <TemplateProvider template={template} />;
};
