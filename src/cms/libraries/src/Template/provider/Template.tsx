'use client';

import type { PropsWithChildren } from 'react';
import { createContext, use } from 'react';

import { useApplication } from '@/libraries/src/Application';

import { templatesCache } from '../src/constants/store';
import { useCtxValue } from '../src/hooks/useCtxValue';
import type { Template } from '../src/types';

const TemplateContext = createContext<ReturnType<typeof useCtxValue> | null>(null);

export const useTemplateContext = () => {
    const context = use(TemplateContext);
    if (!context) throw new Error('useTemplate should be used within <TemplateProvider>');

    return context;
};

export function TemplateProvider({ template, children }: PropsWithChildren<{ template: Template | undefined }>) {
    const value = useCtxValue(template);
    const { clientId, session } = useApplication();

    const tmplName = clientId === 0 ? template?.template : `${template?.template}${!session ? '/login' : undefined}`;
    const RenderTemplate = tmplName ? templatesCache.get(clientId)?.get(tmplName) : undefined;

    if (!RenderTemplate) return null;

    return (
        <TemplateContext.Provider value={value}>
            <RenderTemplate>{children}</RenderTemplate>
        </TemplateContext.Provider>
    );
}
