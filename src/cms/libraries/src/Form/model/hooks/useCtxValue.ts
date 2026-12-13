import type { JFormProviderProps } from 'libraries/src/Form';
import { useCallback } from 'react';
import type { FieldValues } from 'react-hook-form';

export const useCtxValue = <TFieldValues extends FieldValues = FieldValues>({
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
