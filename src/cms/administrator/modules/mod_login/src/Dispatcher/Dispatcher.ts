'use client';

import { useModuleDispatcher } from 'librariessrc/Dispatch/ModuleDispatcher';
import type { ModModuleType } from 'librariessrc/Module';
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
