'use client';

import { useMutation } from '@tanstack/react-query';
import { install } from 'joomla/cms/installation';

export const useLanguageModel = () => {
    const { isPending, mutate } = useMutation({
        mutationFn: (ids: number[]) => install(ids),
    });

    return {
        installLanguages: mutate,
    };
};
