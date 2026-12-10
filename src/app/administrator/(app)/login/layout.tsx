import { getAdminSession } from 'librariessrc/Session';
import { getAdminTemplate, TemplateProvider } from 'librariessrc/Template';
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
