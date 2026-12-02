'use client';

import { install } from '@/cms/installation';

import { useMutation } from '@tanstack/react-query';

export const useLanguageModel = () => {
    const { isPending, mutate } = useMutation({
        mutationFn: (ids: number[]) => install(ids),
    });

    return {
        installLanguages: mutate,
    };
};
