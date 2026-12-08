'use client';

import type { ComponentProps } from 'react';

import { ThemeProvider as NextThemesProvider } from 'next-themes';

import { useApplication } from '@/libraries/src/Application';

type ThemeProviderProps = ComponentProps<typeof NextThemesProvider>;

export const ThemeProvider = (props: ThemeProviderProps) => {
    const { themeStorageKey } = useApplication();

    return (
        <NextThemesProvider storageKey={themeStorageKey} attribute="class" enableSystem disableTransitionOnChange {...props} />
    );
};
