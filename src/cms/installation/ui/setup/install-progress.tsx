'use client';

import { useInstallationContext } from 'joomla/cms/installation';
import JText from 'librariesshared/components/Text';
import { Progress, ProgressLabel, ProgressValue } from 'librariesshared/shadcn/ui/progress';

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
