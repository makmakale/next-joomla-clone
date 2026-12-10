'use client';

import { useModuleDispatcher } from 'librariessrc/Dispatch/ModuleDispatcher';
import type { ModModuleType } from 'librariessrc/Module';
import get from 'lodash/get';
import set from 'lodash/set';
import { useTranslations } from 'next-intl';

export const useDispatcher = (module: ModModuleType) => {
    const parent = useModuleDispatcher(module);
    const Text = useTranslations();
    const data = parent.getLayoutData();

    if (get(data, 'params.automatic_title')) {
        set(data, 'title', Text('MOD_LOGINSUPPORT_TITLE'));
    }

    return {
        ...data,
    };
};
