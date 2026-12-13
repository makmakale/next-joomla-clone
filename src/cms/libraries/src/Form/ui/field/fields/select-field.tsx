'use client';

import { Field, FieldContent, FieldError, FieldLabel } from 'libraries/shared/shadcn/ui/field';
import type { Select } from 'libraries/shared/shadcn/ui/select';
import type { SelectFieldProps } from 'libraries/src/Form';
import HTMLHelper from 'libraries/src/HTML/HTMLHelper';
import { useTranslations } from 'next-intl';
import type { ComponentProps } from 'react';

import { Controller, useFormContext } from 'react-hook-form';

export const SelectField = (props: SelectFieldProps) => {
    const { name, label, items, className, labelClassName, onChange } = props;

    const { control } = useFormContext();
    const Text = useTranslations();

    return (
        <Controller
            name={name}
            control={control}
            render={({ field, fieldState }) => {
                const handleChange: ComponentProps<typeof Select>['onValueChange'] = val => {
                    field.onChange(val);
                    onChange?.(val);
                };

                return (
                    <Field data-invalid={fieldState.invalid}>
                        <FieldContent>
                            {!!label && (
                                <FieldLabel htmlFor={name} className={labelClassName}>
                                    {Text(label)}
                                </FieldLabel>
                            )}
                            {!!fieldState.error && <FieldError>{Text(fieldState.error as unknown as string)}</FieldError>}
                        </FieldContent>

                        <HTMLHelper.Select
                            name={name}
                            defaultValue={field.value}
                            invalid={fieldState.invalid}
                            items={items}
                            onChange={handleChange}
                            className={className}
                        />
                    </Field>
                );
            }}
        />
    );
};
