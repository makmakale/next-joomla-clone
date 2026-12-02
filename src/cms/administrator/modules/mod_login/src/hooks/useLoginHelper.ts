'use client';

import { useApplication } from '@/libraries/src/Application';
import { createLanguageList } from '@/libraries/src/Helper/LanguageHelper';

import { useQuery } from '@tanstack/react-query';

export const useLoginHelper = () => {
    const { search } = useApplication();

    const queryParams = search.getInput();

    const { data: installedLanguages } = useQuery({
        queryKey: ['create_language_list', 'administrator.language.installed'],
        queryFn: () => createLanguageList(null, 'administrator', false, true),
    });

    const getReturnUriString = () => {
        // TODO
        return queryParams.get('returnUrl') ?? '';
    };

    return {
        getLanguages: () => installedLanguages ?? [],
        getReturnUriString,
    };
};
