import dynamic from 'next/dynamic';
import type { ComponentType, PropsWithChildren } from 'react';

export const templatesCache = new Map([
    [
        0,
        new Map<string, ComponentType<PropsWithChildren>>([
            ['cassiopeia', dynamic(() => import('joomla/cms/templates/cassiopeia'))],
        ]),
    ],
    [
        1,
        new Map<string, ComponentType<PropsWithChildren>>([
            ['atum', dynamic(() => import('joomla/cms/administrator/templates/atum'))],
            ['atum/login', dynamic(() => import('joomla/cms/administrator/templates/atum/login'))],
        ]),
    ],
]);
