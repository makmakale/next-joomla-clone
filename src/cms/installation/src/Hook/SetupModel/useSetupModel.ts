'use client';

import { useForm } from 'react-hook-form';

import { InstallationView, RemoveSteps, SetupSteps, useInstallationProgress } from '@/cms/installation';
import type { SetupSchema } from '@/cms/installation/forms';
import { formSteps, setupSchema } from '@/cms/installation/forms';

import { useApplication } from '@/libraries/src/Application';

import { zodResolver } from '@hookform/resolvers/zod';

export const useSetupModel = () => {
    const { search } = useApplication();
    const { language } = useApplication();

    const input = search.getInput();
    const step = input.get('step');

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

    const goToStep = async (currStep: string, nextStep: string) => {
        const currentFields = formSteps[currStep as keyof typeof formSteps]?.fields;
        if (currentFields) {
            const isValid = await setupForm.trigger(currentFields);
            if (isValid) {
                search.setInputValue('step', nextStep);
            }
        }
    };

    const { startInstallation, progressBar, installResults } = useInstallationProgress();

    const onSubmit = async (data: SetupSchema) => {
        search.setInputValue('step', SetupSteps.Install);
        await startInstallation(data);
        // TODO: if !hasErrors
        search.setInput({
            view: InstallationView.Remove,
            step: RemoveSteps.Congrat,
        });
    };

    return {
        step,
        setupForm,
        onSubmit,
        goToStep,
        progressBar,
        installResults,
    };
};
