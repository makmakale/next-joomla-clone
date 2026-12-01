'use client';

import { install } from '@/cms/installation';

import { useMutation } from '@tanstack/react-query';

export const useInstallationLanguage = () => {
    const { isPending, mutate } = useMutation({
        mutationFn: (ids: number[]) => install(ids),
    });

    return {
        installLanguages: mutate,
    };
};
