import { PasswordField, SelectField, TextField } from 'libraries/src/Form/ui/field/fields';

export const fields = {
    text: TextField,
    password: PasswordField,
    select: SelectField,
    email: TextField,
} as const;

export type FormFieldTypes = keyof typeof fields;
