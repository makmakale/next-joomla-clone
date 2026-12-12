'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import type { SetupSchema } from 'joomla/cms/installation';
import { setupSchema, SetupSteps, setupValidationSteps, useInstallationProgress } from 'joomla/cms/installation';
import { useQueryString } from 'libraries/shared/hooks/useQueryString';
import { useLanguage } from 'libraries/src/Language';
import { useSearchParams } from 'next/navigation';

import { useForm } from 'react-hook-form';

export const useSetupModel = () => {
    const searchParams = useSearchParams();
    const currentStep = searchParams.get('step') || SetupSteps.Step1;

    const { language } = useLanguage();
    const pushQueryString = useQueryString();

    // TODO: clear form values before push
    const setupForm = useForm<SetupSchema>({
        defaultValues: {
            language,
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

    const { startInstallation, progressBar } = useInstallationProgress();

    const onSubmit = async (data: SetupSchema) => {
        const parsed = setupSchema.safeParse(data);

        if (parsed.success) {
            pushQueryString('step', SetupSteps.Install);
            await startInstallation(data);
        }
    };

    return {
        currentStep,
        form: setupForm,
        onSubmit,
        goToStep,
        progressBar,
    };
};
