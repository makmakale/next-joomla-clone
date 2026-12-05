import { getAdminSession } from '@/libraries/src/Session';
import { getAdminTemplate, TemplateProvider } from '@/libraries/src/Template';
import { redirect } from 'next/navigation';

const Layout = async ({ children }: LayoutProps<'/administrator'>) => {
    const session = await getAdminSession();

    if (!session) {
        return redirect('/administrator/login');
    }

    const template = await getAdminTemplate();

    return <TemplateProvider template={template}>{children}</TemplateProvider>;
};

export default Layout;
