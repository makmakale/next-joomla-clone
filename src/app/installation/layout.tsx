import { redirect } from 'next/navigation';

import { isInstalled } from '@/libraries/services/configuration';

export default async function Layout({ children }: LayoutProps<'/installation'>) {
    if (process.env.NODE_ENV === 'production') {
        if (await isInstalled()) redirect('/');
    }

    return children;
}
