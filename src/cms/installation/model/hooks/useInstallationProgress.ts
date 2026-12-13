'use client';

import type { Progress as ProgressPrimitive } from '@base-ui/react/progress';
import type { InstallationStep, SetupSchema } from 'joomla/cms/installation';
import { getInstallSteps } from 'joomla/cms/installation';
import { useRouter } from 'next/navigation';

import { useCallback, useState } from 'react';

const INSTALL_STEPS: InstallationStep[] = getInstallSteps();

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const useInstallationProgress = () => {
    const [progress, setProgress] = useState(0);
    const [installResults, setInstallResults] = useState<{ success: boolean; message?: string }[]>([]);
    const router = useRouter();

    const startInstallation = useCallback(async (data: SetupSchema) => {
        const queue = getInstallSteps(data);

        for (const action of queue) {
            if (process.env.NODE_ENV !== 'production') {
                await delay(500);
            }
            const result = await action.run();
            setInstallResults(prev => [...prev, { ...result, message: result.message ?? action.label }]);
            setProgress(s => s + 1);
        }

        router.push('/installation/remove');
    }, []);

    return {
        startInstallation,
        progressBar: {
            value: progress,
            min: 0,
            max: INSTALL_STEPS.length,
        } satisfies ProgressPrimitive.Root.Props,
        installResults,
    };
};
