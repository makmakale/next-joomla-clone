'use client';

import { Field, FieldContent, FieldError, FieldLabel } from 'libraries/shared/shadcn/ui/field';
import { Input } from 'libraries/shared/shadcn/ui/input';
import type { TextFieldProps } from 'libraries/src/Form';
import { useTranslations } from 'next-intl';
import { Controller, useFormContext } from 'react-hook-form';

export const TextField = ({ name, label, className, required, ...props }: TextFieldProps) => {
    const { control } = useFormContext();
    const Text = useTranslations();

    return (
        <Controller
            name={name}
            control={control}
            rules={{
                required,
            }}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                    <FieldContent>
                        {!!label && <FieldLabel htmlFor={name}>{Text(label)}</FieldLabel>}
                        {!!fieldState.error && <FieldError>{Text(fieldState.error as unknown as string)}</FieldError>}
                    </FieldContent>
                    <Input {...field} id={name} {...props} aria-invalid={fieldState.invalid} className={className} />
                </Field>
            )}
        />
    );
};
