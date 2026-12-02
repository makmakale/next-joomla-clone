'use client';

import type { Credentials, LoginAttributes } from '@/cms/administrator/components/com_login';
import { login } from '@/cms/administrator/components/com_login';

import { getConfiguration } from '@/libraries/services/configuration';
import type { ApplicationProps } from '@/libraries/src/Application/types';
import { useRegistry } from '@/libraries/src/HTML/Registry';
import { useLanguage } from '@/libraries/src/Language';
import { getModuleList } from '@/libraries/src/Module';

import { useQuery } from '@tanstack/react-query';

export const useCtxValue = ({ initialQuery, locale, ...props }: ApplicationProps) => {
    const themeStorageKey = `web.theme.${props.name}`;
    const sessionStorageKey = `web.session.${props.name}`;

    const { data: config } = useQuery({
        queryKey: ['get_config'],
        queryFn: getConfiguration,
    });

    const search = useRegistry(initialQuery);
    const language = useLanguage({
        storageKey: `web.locale.${props.name}`,
        ...locale,
    });

    const { data: modules = [] } = useQuery({
        queryKey: ['get_client_modules', props.clientId],
        queryFn: () => getModuleList(props.clientId),
    });

    const _login = async (credentials: Credentials, options: LoginAttributes) => {
        try {
            await login(credentials, options);

            return {
                success: true,
            };
        } catch {
            return {
                success: false,
            };
        }
    };

    return {
        themeStorageKey,
        sessionStorageKey,
        ...props,
        language,
        search,
        config: config!,
        modules,
        login: _login,
    };
};
