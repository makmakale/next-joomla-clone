'use client';

import { useInstallationContext } from 'joomla/cms/installation';
import JText from 'libraries/shared/components/Text';
import { Progress, ProgressLabel, ProgressValue } from 'libraries/shared/shadcn/ui/progress';

export const InstallProgress = () => {
    const {
        setupModel: { progressBar },
    } = useInstallationContext();

    return (
        <Progress {...progressBar} className="w-full">
            <ProgressLabel>
                <JText text="INSTL_IN_PROGRESS" />
            </ProgressLabel>
            <ProgressValue />
        </Progress>
    );
};
