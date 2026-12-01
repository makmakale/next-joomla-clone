'use client';

import { useApplication } from '@/libraries/src/Application';

export const useFactory = () => {
    const { locale, metadata } = useApplication();

    const getLanguage = () => {
        const isRtl = () => !!metadata?.rtl;

        return {
            locale,
            isRtl,
        };
    };

    return {
        getLanguage,
    };
};
