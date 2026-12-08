import type { InstallView } from '@/cms/installation';
import { INSTALL_VIEWS } from '@/cms/installation';

const Page = async ({ params }: PageProps<'/installation/[view]'>) => {
    const { view } = await params;

    const RenderView = INSTALL_VIEWS[view as InstallView];

    return <RenderView view={view} />;
};

export default Page;
