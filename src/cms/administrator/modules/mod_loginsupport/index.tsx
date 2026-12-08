import type { ModModuleType } from '@/libraries/src/Module';
import ModLoginSupportProvider from './services/provider';
import Layout from './tmpl/default';

export default ({ module }: { module: ModModuleType }) => (
    <ModLoginSupportProvider module={module}>
        <Layout />
    </ModLoginSupportProvider>
);
