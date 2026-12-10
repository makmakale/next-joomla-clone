'use client';

import { useApplication } from '@/libraries/src/Application';
import { useLanguage } from '@/libraries/src/Language';
import type { Template } from '@/libraries/src/Template/src/types';

import get from 'lodash/get';
import { usePathname } from 'next/navigation';
import { useLayoutEffect } from 'react';

export const useCtxValue = (template: Template | undefined) => {
    const { session } = useApplication();
    const { load } = useLanguage();
    const pathname = usePathname();

    useLayoutEffect(() => {
        if (!template) return;
        const langFileName = template.template.replace('/login', ''); // TODO

        load([`tpl_${langFileName}`, `tpl_${langFileName}.sys`]);
    }, [template]);

    return {
        hiddenMenu: !session,
        cpanel: pathname === '/administrator',
        params: {
            get<Value = unknown>(name: string, defaultValue?: Value) {
                return get(template?.params, name, defaultValue);
            },
        },
    };
};
