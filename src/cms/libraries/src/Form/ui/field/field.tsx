'use client';

import { fields, type FormFieldTypes, useJForm } from 'libraries/src/Form';
import type { ComponentProps, ComponentType } from 'react';
import { useMemo } from 'react';

import type { Controller } from 'react-hook-form';

type ControllerProps = ComponentProps<typeof Controller>;

interface FormFieldProps {
    name: ControllerProps['name'];
    params?: object;
}

export const FormField = ({ name, params }: FormFieldProps) => {
    const { getFieldConfig } = useJForm();

    const fieldConfig = useMemo(() => getFieldConfig(name), [name]);

    if (!fieldConfig) {
        return `Config for ${name} not found `;
    }

    const RenderField = fields[fieldConfig.type as FormFieldTypes] as ComponentType;

    if (!RenderField) {
        return `Component for ${fieldConfig.type} not found `;
    }

    return <RenderField {...fieldConfig} {...params} />;
};
