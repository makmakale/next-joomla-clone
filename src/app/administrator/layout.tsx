import { redirect } from 'next/navigation';

import { isInstalled } from '@/libraries/services/configuration';

export default async function Layout({ children }: LayoutProps<'/administrator'>) {
    if (!(await isInstalled())) redirect('/installation');

    return children;
}
