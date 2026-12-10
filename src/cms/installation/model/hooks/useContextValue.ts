'use client';

import { type InstallationApplicationProps, useRemoveModel, useSetupModel } from 'joomla/cms/installation';

import { useLanguageModel } from './useLanguageModel';

export const useInstallationContextValue = (props: InstallationApplicationProps) => {
    const setupModel = useSetupModel();
    const removeModel = useRemoveModel();

    const languageModel = useLanguageModel();

    return { ...props, setupModel, removeModel, languageModel };
};
