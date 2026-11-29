import { redirect } from 'next/navigation';

import { isInstalled } from '@/libraries/services/configuration';

export default async function Layout({ children }: LayoutProps<'/'>) {
    if (!(await isInstalled())) redirect('/installation');

    return children;
}
