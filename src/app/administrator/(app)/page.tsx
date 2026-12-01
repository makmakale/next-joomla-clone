import type { Metadata } from 'next';

import { AdministratorApplication } from '@/libraries/src/Application';
import { getTranslations } from '@/libraries/src/Language';

export const generateMetadata = async (): Promise<Metadata> => {
    const t = await getTranslations();

    return {
        title: t('JADMINISTRATOR'),
    };
};

export default (props: PageProps<'/administrator'>) => <AdministratorApplication {...props} />;
