import { useCallback, useState } from 'react';

import { useSearchParams } from 'next/navigation';

import get from 'lodash/get';

export const useRegistry = (initialQuery?: Record<string, unknown>) => {
    const searchParams = useSearchParams();

    const [input, changeInput] = useState<Record<string, unknown>>({
        ...Object.fromEntries(searchParams.entries()),
        ...initialQuery,
    });

    const setInput = useCallback((queryData: Record<string, unknown>) => {
        changeInput(queryData);
    }, []);

    const setInputValue = useCallback((key: string, val: unknown) => {
        changeInput(prev => ({ ...prev, [key]: val }));
    }, []);

    return {
        getInput: () => ({
            get: (name: string, defaultValue?: unknown) => get(input, name, defaultValue),
            getInt: (name: string) => Number(get(input, name)),
        }),
        setInput,
        setInputValue,
    };
};

export type GetInputType = ReturnType<ReturnType<typeof useRegistry>['getInput']>;
