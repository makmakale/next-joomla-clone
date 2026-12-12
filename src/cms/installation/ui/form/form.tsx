'use client';

import { setupFields, useInstallationContext } from 'joomla/cms/installation';
import JForm from 'libraries/src/Form/Form';
import type { PropsWithChildren } from 'react';

export const InstallForm = ({ children }: PropsWithChildren) => {
    const {
        setupModel: { form, onSubmit },
    } = useInstallationContext();

    return (
        <JForm fields={setupFields} form={form} onSubmit={form.handleSubmit(onSubmit)}>
            {children}
        </JForm>
    );
};
