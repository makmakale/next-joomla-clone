import type { ModModuleType } from '@/libraries/src/Module';
import ModLoginProvider from './services/provider';
import Layout from './tmpl/default';

export default ({ module }: { module: ModModuleType }) => (
    <ModLoginProvider module={module}>
        <Layout />
    </ModLoginProvider>
);
