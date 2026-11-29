import type { Metadata, ResolvingMetadata } from 'next';

import { SiteApplication } from '@/libraries/src/Application';
import { getTranslations } from '@/libraries/src/Language';

export async function generateMetadata(props: PageProps<'/'>, parent: ResolvingMetadata): Promise<Metadata> {
    const t = await getTranslations();

    return {
        title: t('JTEST_MESSAGE'),
    };
}

export default (props: PageProps<'/'>) => <SiteApplication {...props} />;
