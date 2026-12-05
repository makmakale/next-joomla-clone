import { getAdminSession } from '@/libraries/src/Session';
import { getAdminTemplate, TemplateProvider } from '@/libraries/src/Template';
import { redirect } from 'next/navigation';

export default async ({ children }: LayoutProps<'/administrator/login'>) => {
    const session = await getAdminSession();

    if (session) {
        // TODO: log out instead of redirect
        return redirect('/administrator');
    }

    const template = await getAdminTemplate();

    return <TemplateProvider template={{ ...template, template: `${template.template}/login` }}>{children}</TemplateProvider>;
};
