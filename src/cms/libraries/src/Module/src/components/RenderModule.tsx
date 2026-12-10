'use client';

import type { ModuleByName } from 'joomla/cms/administrator/components/com_login/api';

import { useApplication } from '@/libraries/src/Application';
import AdministratorModulesStore from '@/libraries/src/Module/store/AdministratorModulesStore';

import get from 'lodash/get';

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
    const store = name === 'administrator' ? AdministratorModulesStore : new Map();

    const RenderComponent = store.get(module.module);

    if (RenderComponent) return <RenderComponent module={module} />;

    return null;
};
