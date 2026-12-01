'use client';

import { useInstallationLanguage, useRemoveModel, useSetupModel } from '@/cms/installation';
import type { InstallApplicationProps } from '@/cms/installation';

export const useCtxValue = (props: InstallApplicationProps) => {
    const setupModel = useSetupModel(props.config);
    const removeModel = useRemoveModel();
    const languageModel = useInstallationLanguage();

    return { ...props, languageModel, setupModel, removeModel };
};
