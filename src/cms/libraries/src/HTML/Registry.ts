import { useCallback, useState } from 'react';

import { useSearchParams } from 'next/navigation';

import type { AppInputType } from '@/libraries/src/Application';

import get from 'lodash/get';

export const useRegistry = (initialQuery?: Record<string, unknown>) => {
    const searchParams = useSearchParams();

    const [input, changeInput] = useState<AppInputType>({
        ...initialQuery,
        layout: 'default',
        ...Object.fromEntries(searchParams.entries()),
    });

    const setInputValue = useCallback((key: string, val: unknown) => {
        changeInput(prev => ({ ...prev, [key]: val }));
    }, []);

    return {
        getInput: () => ({
            get: (name: string, defaultValue?: unknown) => get(input, name, defaultValue),
            getInt: (name: string) => Number(get(input, name)),
        }),
        setInputValue,
    };
};
