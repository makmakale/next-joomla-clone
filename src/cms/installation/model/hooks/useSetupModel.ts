'use client';

import { useSearchParams } from 'next/navigation';

import { useForm } from 'react-hook-form';

import type { SetupSchema } from '@/cms/installation';
import { SetupSteps, setupSchema, setupValidationSteps, useInstallationProgress } from '@/cms/installation';

import { useQueryString } from '@/libraries/shared/hooks/useQueryString';
import { useApplication } from '@/libraries/src/Application';

import { zodResolver } from '@hookform/resolvers/zod';

export const useSetupModel = () => {
    const searchParams = useSearchParams();
    const currentStep = searchParams.get('step') || SetupSteps.Step1;

    const { language } = useApplication();
    const pushQueryString = useQueryString();

    // TODO: clear form values before push
    const setupForm = useForm<SetupSchema>({
        defaultValues: {
            language: language.language,
            site_name: 'Joomla Clone',
            admin_user: 'admin',
            admin_username: 'admin',
            admin_password: 'administrator_password',
            admin_email: 'test@test.test',
        },
        resolver: zodResolver(setupSchema),
    });

    const goToStep = async (nextStep: string) => {
        const currentFields = setupValidationSteps[currentStep as keyof typeof setupValidationSteps]?.fields;

        if (currentFields) {
            const isValid = await setupForm.trigger(currentFields);
            if (isValid) {
                pushQueryString('step', nextStep);
            }
        }
    };

    const { startInstallation, progressBar, installResults } = useInstallationProgress();

    const onSubmit = async (data: SetupSchema) => {
        pushQueryString('step', SetupSteps.Install);
        await startInstallation(data);
    };

    return {
        currentStep,
        form: setupForm,
        onSubmit,
        goToStep,
        progressBar,
        installResults,
    };
};
