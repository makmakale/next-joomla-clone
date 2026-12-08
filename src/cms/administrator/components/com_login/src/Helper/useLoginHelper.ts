'use client';

import { useQuery } from '@tanstack/react-query';
import { loadAsync } from '../../api';

export const useLoginHelper = () => {
    const { data: modules = [] } = useQuery({
        queryKey: ['get_login_modules'],
        queryFn: () => loadAsync('mod_login'),
    });

    function getLoginModule(name: string = 'mod_login', title?: string) {
        let result = null;

        for (const $module of modules) {
            if (!title || $module.title === title) {
                result = $module;
                break;
            }
        }

        if (result === null && name.startsWith('mod_')) {
            result = {
                id: 0,
                title: '',
                module: name,
                position: '',
                showTitle: false,
                params: {},
                content: '',
            };
        }

        return result;
    }

    return {
        getLoginModule,
    };
};
