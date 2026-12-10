'use client';

import { useRemoveModel, useSetupModel } from 'joomla/cms/installation';

import { useLanguageModel } from './useLanguageModel';

export const useInstallationContextValue = () => {
    const setupModel = useSetupModel();
    const removeModel = useRemoveModel();

    const languageModel = useLanguageModel();

    return { setupModel, removeModel, languageModel };
};
