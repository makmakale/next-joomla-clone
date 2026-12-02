'use client';

import { useSearchParams } from 'next/navigation';

import { RemoveSteps } from '@/cms/installation';

import { useQueryString } from '@/libraries/shared/hooks/useQueryString';

export const useRemoveModel = () => {
    const searchParams = useSearchParams();
    const currentStep = searchParams.get('step') ?? RemoveSteps.Congrat;

    const pushQueryString = useQueryString();

    const goToStep = (nextStep: string) => {
        pushQueryString('step', nextStep);
    };

    return {
        currentStep,
        goToStep,
    };
};
