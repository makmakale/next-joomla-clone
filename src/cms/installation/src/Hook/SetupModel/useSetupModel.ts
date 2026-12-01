'use client';

import { useForm } from 'react-hook-form';

import { InstallationView, RemoveSteps, SetupSteps, useInstallationProgress } from '@/cms/installation';
import type { SetupSchema } from '@/cms/installation/forms';
import { formSteps, setupSchema } from '@/cms/installation/forms';

import { useApplication } from '@/libraries/src/Application';

import type JConfig from '@/configuration';
import { zodResolver } from '@hookform/resolvers/zod';

export const useSetupModel = (config: typeof JConfig) => {
    const { getInput, setInputValue } = useApplication();
    const { language } = useApplication();

    const input = getInput();
    const step = input.get('step');

    // TODO: clear form values before push
    const stepsForm = useForm<SetupSchema>({
        defaultValues: {
            language: language.language,
            site_name: 'Joomla Clone',
            admin_user: 'admin',
            admin_username: 'admin',
            admin_password: 'administrator_password',
            admin_email: 'test@test.test',
            db_type: 'pgsql',
            db_host: config.dbHost,
            db_user: config.dbUser,
            db_pass: config.dbPass,
            db_name: config.dbName,
        },
        resolver: zodResolver(setupSchema),
    });

    const goToStep = async (currStep: string, nextStep: string) => {
        const currentFields = formSteps[currStep as keyof typeof formSteps]?.fields;
        if (currentFields) {
            const isValid = await stepsForm.trigger(currentFields);
            if (isValid) {
                setInputValue('step', nextStep);
            }
        }
    };

    const { startInstallation, progressBar, installResults } = useInstallationProgress();

    const onSubmit = async (data: SetupSchema) => {
        setInputValue('step', SetupSteps.Install);
        await startInstallation(data);
        // TODO: if !hasErrors
        setInputValue('view', InstallationView.Remove);
        setInputValue('step', RemoveSteps.Congrat);
    };

    return {
        step,
        stepsForm,
        onSubmit,
        goToStep,
        progressBar,
        installResults,
    };
};
