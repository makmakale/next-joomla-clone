'use client';

import { useModuleDispatcher } from '@/libraries/src/Dispatch/ModuleDispatcher';
import { useLoginHelper } from '../Helper/LoginHelper';

export const useDispatcher = () => {
    const parent = useModuleDispatcher();
    const data = parent.getLayoutData();
    const loginHelper = useLoginHelper();

    return {
        ...data,
        langs: loginHelper.getLanguages(),
        extraButtons: null,
        ...loginHelper.form,
    };
};
