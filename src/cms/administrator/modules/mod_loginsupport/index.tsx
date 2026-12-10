import type { ModModuleType } from 'librariessrc/Module';
import ModLoginSupportProvider from './services/provider';
import Layout from './tmpl/default';

export default ({ module }: { module: ModModuleType }) => (
    <ModLoginSupportProvider module={module}>
        <Layout />
    </ModLoginSupportProvider>
);
