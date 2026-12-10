'use server';

import { hashPassword } from '@/libraries/src/User/UserHelper';

import { db, usersTable } from '@/libraries/vendor/joomla/database';
import type { SetupSchema } from 'joomla/cms/installation/lib';

import isEmpty from 'lodash/isEmpty';

export const setSuperAdminUser = async (data?: SetupSchema) => {
    if (isEmpty(data)) return { success: false, message: 'No data to install' };

    try {
        const hashedPassword = hashPassword(data.admin_password);

        await db
            .insert(usersTable)
            .values({
                name: data.admin_user,
                username: data.admin_username,
                email: data.admin_email,
                password: hashedPassword,
                registerDate: new Date(),
            })
            .onConflictDoNothing();

        return { success: true };
    } catch (error) {
        return { success: false, message: error instanceof Error ? error.message : String(error) };
    }
};
