'use client';

import { cn } from 'cn';
import { JFormProvider, type JFormProviderProps } from 'libraries/src/Form/model/context';
import type { FieldValues } from 'react-hook-form';

type JFormProps<TFieldValues extends FieldValues = FieldValues> = React.ComponentProps<'form'> &
    JFormProviderProps<TFieldValues>;

export const JForm = <TFieldValues extends FieldValues = FieldValues>({
    id,
    form,
    fields,
    className,
    ...formProps
}: JFormProps<TFieldValues>) => {
    return (
        <JFormProvider form={form} fields={fields}>
            <form id={id ?? 'adminForm'} {...formProps} className={cn('space-y-6', className)} />
        </JFormProvider>
    );
};
