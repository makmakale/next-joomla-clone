import { Field, FieldContent, FieldError, FieldLabel } from 'librariesshared/shadcn/ui/field';
import { Input } from 'librariesshared/shadcn/ui/input';
import { useJFormContext } from 'librariessrc/Form/Form';
import type { TextFieldProps } from 'librariessrc/Form/FormField.types';
import { useTranslations } from 'next-intl';
import { Controller, useFormContext } from 'react-hook-form';

const TextField = ({ name, label, className, required, ...props }: TextFieldProps) => {
    const { control } = useFormContext();
    const Text = useTranslations();

    const { getFieldError } = useJFormContext();
    const errorMsg = getFieldError(name);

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
                        {!!errorMsg && <FieldError>{Text(errorMsg)}</FieldError>}
                    </FieldContent>
                    <Input {...field} id={name} {...props} aria-invalid={fieldState.invalid} className={className} />
                </Field>
            )}
        />
    );
};

export default TextField;
