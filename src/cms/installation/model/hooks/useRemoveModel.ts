'use client';

import { useQueryString } from '@/libraries/shared/hooks/useQueryString';
import { RemoveSteps } from 'joomla/cms/installation';
import { useSearchParams } from 'next/navigation';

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
