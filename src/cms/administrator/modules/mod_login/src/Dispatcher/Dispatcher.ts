'use client';

import { useModuleDispatcher } from '@/libraries/src/Dispatch/ModuleDispatcher';
import type { ModModuleType } from '@/libraries/src/Module';
import { useLoginHelper } from '../Helper/LoginHelper';

export const useDispatcher = (module: ModModuleType) => {
    const parent = useModuleDispatcher(module);
    const data = parent.getLayoutData();
    const loginHelper = useLoginHelper();

    return {
        ...data,
        langs: loginHelper.getLanguages(),
        extraButtons: null,
        ...loginHelper.form,
    };
};
