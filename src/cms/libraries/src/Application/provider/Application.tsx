'use client';

import type { PropsWithChildren } from 'react';
import { createContext, use } from 'react';

import type { Credentials, LoginAttributes } from '@/cms/administrator/components/com_login';
import { login } from '@/cms/administrator/components/com_login';

import { getConfiguration } from '@/libraries/services/configuration';
import { useRegistry } from '@/libraries/src/HTML/Registry';
import type { Locale, LocaleMetadata, Messages } from '@/libraries/src/Language';
import { Language } from '@/libraries/src/Language';
import { getModuleList } from '@/libraries/src/Module';
import { TanstackQuery } from '@/libraries/vendor/wrappers';

import { useQuery } from '@tanstack/react-query';

interface ApplicationProps {
    clientId: number;
    name: string;
    locale: Locale;
    metadata: LocaleMetadata | undefined;
    messages: Messages;
    initialQuery?: Record<string, unknown>;
    session?: unknown | null;
}

const useContextValue = ({ initialQuery, ...props }: ApplicationProps) => {
    const localeStorageKey = `web.locale.${props.name}`;
    const themeStorageKey = `web.theme.${props.name}`;
    const sessionStorageKey = `web.session.${props.name}`;

    const { data: config } = useQuery({
        queryKey: ['get_config'],
        queryFn: getConfiguration,
    });

    const registry = useRegistry(initialQuery);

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
        ...props,
        localeStorageKey,
        themeStorageKey,
        sessionStorageKey,
        config: config!,
        ...registry,
        modules,
        login: _login,
    };
};

const ApplicationContext = createContext<ReturnType<typeof useContextValue> | null>(null);

export const useApplication = () => {
    const context = use(ApplicationContext);
    if (!context) throw new Error('useApplication should be used within <Application>');

    return context;
};

export function Application({ children, ...props }: PropsWithChildren<ApplicationProps>) {
    const value = useContextValue(props);

    return (
        <TanstackQuery>
            <ApplicationContext.Provider value={value}>
                <Language>{children}</Language>
            </ApplicationContext.Provider>
        </TanstackQuery>
    );
}
