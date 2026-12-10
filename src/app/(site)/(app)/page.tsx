import { getSiteTemplate, TemplateProvider } from '@/libraries/src/Template';

export default async () => {
    // Template
    const template = await getSiteTemplate();

    return <TemplateProvider template={template} />;
};
