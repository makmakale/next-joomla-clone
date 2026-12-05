'use client';

import { type ComLoginFormState, login } from '@/cms/administrator/components/com_login/api';
import { useApplication } from '@/libraries/src/Application';
import { createLanguageList } from '@/libraries/src/Helper/LanguageHelper';
import { useQuery } from '@tanstack/react-query';
import { usePathname, useSearchParams } from 'next/navigation';
import { useActionState } from 'react';

export const useLoginHelper = () => {
    const searchParams = useSearchParams();
    const {
        language: { language },
    } = useApplication();
    const pathname = usePathname();

    const [state, dispatchAction, isPending] = useActionState<ComLoginFormState, FormData>(login, {
        values: {
            username: '',
            password: '',
            lang: language,
            returnUrl: getReturnUriString(),
        },
    });

    // TODO: move to page
    const { data: installedLanguages } = useQuery({
        queryKey: ['create_language_list', 'administrator.language.installed'],
        queryFn: () => createLanguageList(null, 'administrator', false, true),
    });

    function getReturnUriString() {
        const queryString = searchParams.toString();
        const returnUrl = `${pathname}${queryString ? `?${queryString}` : ''}`;
        if (pathname !== '/administrator/login') {
            return btoa(returnUrl);
        }

        return btoa('/administrator');
    }

    return {
        getLanguages: () => installedLanguages ?? [],
        extraButtons: null, // AuthenticationHelper::getLoginButtons('form-login')
        form: {
            state,
            dispatchAction,
            isPending,
        },
    };
};
