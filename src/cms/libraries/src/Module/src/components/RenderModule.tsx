'use client';

import type { ModuleByName } from '@/cms/administrator/components/com_login';

import { useApplication } from '@/libraries/src/Application';

import get from 'lodash/get';

import dynamic from 'next/dynamic';
import { Fragment } from 'react';

export const RenderModule = <T extends ModuleByName | null | undefined>({
    module,
    attribs = {},
}: {
    module: T;
    attribs?: object;
}) => {
    const { name } = useApplication();

    if (!module) return null;

    // Return early if only the content is required
    if (get(attribs, 'contentOnly')) {
        return module.content;
    }

    const RenderComponent = dynamic(() => renderRawLayout(name, module.module), { ssr: false });

    if (RenderComponent) return <RenderComponent />;

    return (
        <div>
            <pre>{JSON.stringify(module, null, 2)}</pre>
        </div>
    );
};

async function renderRawLayout(clientName: string, modName: string) {
    switch (clientName) {
        case 'administrator': {
            try {
                const mod = await import(`@/cms/administrator/modules/${modName}`);

                return mod?.default;
            } catch {
                throw new Error(`Module "/administrator/modules/${modName}" not found`);
            }
        }
        case 'site': {
            try {
                const Provider = (
                    await import(`@/cms/modules/${modName}/services/provider.tsx`).catch(() => ({
                        default: Fragment,
                    }))
                ).default;
                const layoutRes = await import(`@/cms/modules/${modName}/tmpl/default.tsx`);

                const Layout = layoutRes?.default;

                return () => (
                    <Provider>
                        <Layout />
                    </Provider>
                );
            } catch {
                throw new Error(`Module "/modules/${modName}/tmpl/default.tsx" not found`);
            }
        }

        default:
            return () => null;
    }
}
