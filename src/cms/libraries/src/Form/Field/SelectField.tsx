import { Field, FieldContent, FieldError, FieldLabel } from 'librariesshared/shadcn/ui/field';
import type { Select } from 'librariesshared/shadcn/ui/select';
import { useJFormContext } from 'librariessrc/Form/Form';
import type { SelectFieldProps } from 'librariessrc/Form/FormField.types';
import HTMLHelper from 'librariessrc/HTML/HTMLHelper';
import { useTranslations } from 'next-intl';
import type { ComponentProps } from 'react';

import { Controller, useFormContext } from 'react-hook-form';

const SelectField = (props: SelectFieldProps) => {
    const { name, label, items, className, labelClassName, onChange } = props;

    const { control } = useFormContext();
    const Text = useTranslations();

    const { getFieldError } = useJFormContext();
    const errorMsg = getFieldError(name);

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
                            {!!errorMsg && <FieldError>{Text(errorMsg)}</FieldError>}
                        </FieldContent>

                        <HTMLHelper.Select
                            name={name}
                            value={field.value}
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

export default SelectField;
