'use client';

import { useLanguage } from '@/libraries/src/Language';
import { useLayoutEffect } from 'react';

export const LoadTranslations = ({ namespace }: { namespace: string | string[] }) => {
    const { load } = useLanguage();

    useLayoutEffect(() => {
        load(namespace);
    }, [namespace]);

    return null;
};
