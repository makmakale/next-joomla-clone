'use client';

import { useModuleHelper } from '@/libraries/src/Module';
import { useLoginHelper } from '../Helper/useLoginHelper';

export const useDispatcher = () => {
    const { getModules } = useModuleHelper();

    const loginHelper = useLoginHelper();

    const loginModule = loginHelper.getLoginModule('mod_login');
    const modules = getModules('login');

    return {
        loginModule,
        modules,
    };
};
