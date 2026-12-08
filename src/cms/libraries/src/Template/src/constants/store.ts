import type { ComponentType, PropsWithChildren } from 'react';

import dynamic from 'next/dynamic';

export const templatesCache = new Map([
    [
        0,
        new Map<string, ComponentType<PropsWithChildren>>([
            ['cassiopeia', dynamic(() => import('@/cms/templates/cassiopeia'))],
        ]),
    ],
    [
        1,
        new Map<string, ComponentType<PropsWithChildren>>([
            ['atum', dynamic(() => import('@/cms/administrator/templates/atum'))],
            ['atum/login', dynamic(() => import('@/cms/administrator/templates/atum/login'))],
        ]),
    ],
]);
