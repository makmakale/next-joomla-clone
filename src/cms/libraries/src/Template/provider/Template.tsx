'use client';

import { useApplication } from '@/libraries/src/Application';
import type { Template } from '@/libraries/src/Template/src/types';
import type { PropsWithChildren } from 'react';
import { createContext, use } from 'react';

import { templatesCache } from '../src/constants/store';
import { useCtxValue } from '../src/hooks/useCtxValue';

const TemplateContext = createContext<ReturnType<typeof useCtxValue> | null>(null);

export const useTemplateContext = () => {
    const context = use(TemplateContext);
    if (!context) throw new Error('useTemplate should be used within <TemplateProvider>');

    return context;
};

export function TemplateProvider({ template, children }: PropsWithChildren<{ template: Template | undefined }>) {
    const value = useCtxValue(template);
    const { clientId } = useApplication();

    const RenderTemplate = template ? templatesCache.get(clientId)?.get(template.template) : undefined;

    if (!RenderTemplate) return null;

    return (
        <TemplateContext.Provider value={value}>
            <RenderTemplate>{children}</RenderTemplate>
        </TemplateContext.Provider>
    );
}
