'use client';

import { useModuleDispatcher } from '@/libraries/src/Dispatch/ModuleDispatcher';
import { useTranslations } from '@/libraries/src/Language';
import type { ModModuleType } from '@/libraries/src/Module';
import get from 'lodash/get';
import set from 'lodash/set';

export const useDispatcher = (module: ModModuleType) => {
    const parent = useModuleDispatcher(module);
    const t = useTranslations();
    const data = parent.getLayoutData();

    if (get(data, 'params.automatic_title')) {
        set(data, 'title', t('MOD_LOGINSUPPORT_TITLE'));
    }

    return {
        ...data,
    };
};
