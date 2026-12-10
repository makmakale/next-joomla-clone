'use client';

import { useQuery } from '@tanstack/react-query';
import { getConfiguration } from '@/libraries/services/configuration';
import type { ApplicationProps } from '@/libraries/src/Application/types';
import { useRegistry } from '@/libraries/src/HTML/Registry';
import { getModuleList } from '@/libraries/src/Module';

export const useCtxValue = ({ initialQuery, ...props }: ApplicationProps) => {
    const themeStorageKey = `web.theme.${props.name}`;
    const sessionStorageKey = `web.session.${props.name}`;

    const { data: config } = useQuery({
        queryKey: ['get_config'],
        queryFn: getConfiguration,
    });

    const search = useRegistry(initialQuery);

    const { data: modules = [] } = useQuery({
        queryKey: ['get_client_modules', props.clientId],
        queryFn: () => getModuleList(props.clientId),
    });

    return {
        themeStorageKey,
        sessionStorageKey,
        ...props,
        search,
        config: config!,
        modules,
    };
};
