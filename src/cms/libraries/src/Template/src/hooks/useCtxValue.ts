'use client';

import { usePathname } from 'next/navigation';

import { useApplication } from '@/libraries/src/Application';
import type { Template } from '@/libraries/src/Template/src/types';

import get from 'lodash/get';

export const useCtxValue = (template: Template | undefined) => {
    const { session } = useApplication();
    const pathname = usePathname();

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
