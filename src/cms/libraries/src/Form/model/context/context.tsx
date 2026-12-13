'use client';

import type { PropsWithChildren } from 'react';
import { createContext, use, useCallback } from 'react';
import { type FieldValues, FormProvider, type UseFormReturn } from 'react-hook-form';

export type JFormProviderProps<TFieldValues extends FieldValues = FieldValues> = {
    form: UseFormReturn<TFieldValues>;
    fields: Record<string, unknown>[];
};

export const useJFormContextValue = <TFieldValues extends FieldValues = FieldValues>({
    form,
    fields,
}: JFormProviderProps<TFieldValues>) => {
    const getFieldConfig = useCallback(
        (fieldName: string) => {
            return fields.find(f => f.name === fieldName);
        },
        [fields],
    );

    return {
        getFieldConfig,
    };
};

const JFormContext = createContext<ReturnType<typeof useJFormContextValue> | null>(null);

export const useJForm = () => {
    const context = use(JFormContext);
    if (!context) throw new Error('JFormProvider not found');

    return context;
};

export const JFormProvider = <TFieldValues extends FieldValues = FieldValues>({
    children,
    ...props
}: PropsWithChildren<JFormProviderProps<TFieldValues>>) => {
    const value = useJFormContextValue(props);

    return (
        <FormProvider {...props.form}>
            <JFormContext.Provider value={value}>{children}</JFormContext.Provider>
        </FormProvider>
    );
};
