'use client';

import { useCtxValue } from 'libraries/src/Form';
import type { PropsWithChildren } from 'react';
import { createContext, use } from 'react';
import { type FieldValues, FormProvider, type UseFormReturn } from 'react-hook-form';

export type JFormProviderProps<TFieldValues extends FieldValues = FieldValues> = {
    form: UseFormReturn<TFieldValues>;
    fields: Record<string, unknown>[];
};

const JFormContext = createContext<ReturnType<typeof useCtxValue> | null>(null);

export const useJForm = () => {
    const context = use(JFormContext);
    if (!context) throw new Error('JFormProvider not found');

    return context;
};

export const JFormProvider = <TFieldValues extends FieldValues = FieldValues>({
    children,
    ...props
}: PropsWithChildren<JFormProviderProps<TFieldValues>>) => {
    const value = useCtxValue(props);

    return (
        <FormProvider {...props.form}>
            <JFormContext.Provider value={value}>{children}</JFormContext.Provider>
        </FormProvider>
    );
};
