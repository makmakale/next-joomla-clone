'use client';

import { useCallback } from 'react';
import type { ComponentProps, PropsWithChildren } from 'react';
import { createContext, use } from 'react';

import { cn } from 'cn';
import { FormProvider, useFormState } from 'react-hook-form';
import type { FieldValues, useForm } from 'react-hook-form';

const useCtxValue = (fields: Record<string, unknown>[]) => {
    const { errors } = useFormState();

    const getFieldConfig = useCallback(
        (fieldName: string) => {
            return fields.find(f => f.name === fieldName);
        },
        [fields],
    );

    const getFieldError = useCallback(
        (fieldName: string) => {
            return errors[fieldName]?.message ? String(errors[fieldName]?.message) : '';
        },
        [errors],
    );

    return { getFieldConfig, getFieldError };
};

const JFormContext = createContext<ReturnType<typeof useCtxValue> | null>(null);

export const useJFormContext = () => {
    const context = use(JFormContext);
    if (!context) throw new Error('useJForm should be used within <JFormProvider>');

    return context;
};

function JFormProvider({ fields, children }: PropsWithChildren<{ fields: Record<string, unknown>[] }>) {
    const value = useCtxValue(fields);

    return <JFormContext.Provider value={value}>{children}</JFormContext.Provider>;
}

interface JFormProps<TFieldValues extends FieldValues = FieldValues> extends ComponentProps<'form'> {
    form: ReturnType<typeof useForm<TFieldValues>>;
    fields: Record<string, unknown>[];
}

const JForm = <TFieldValues extends FieldValues = FieldValues>({
    id,
    form,
    fields,
    className,
    ...formProps
}: JFormProps<TFieldValues>) => {
    return (
        <FormProvider {...form}>
            <JFormProvider fields={fields}>
                <form id={id ?? 'adminForm'} {...formProps} className={cn('space-y-6', className)} />
            </JFormProvider>
        </FormProvider>
    );
};

export default JForm;
