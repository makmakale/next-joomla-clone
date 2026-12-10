'use server';

import type { AuthenticateResponse, CredentialOptions, Credentials } from '@/libraries/src/Authentication';
import { AUTH_STATUS } from '@/libraries/src/Authentication/constants/statuses';
import { getTranslations } from '@/libraries/src/Language';
import { createSessionRecord } from '@/libraries/src/Session/MetadataManager';
import * as UserHelper from '@/libraries/src/User/UserHelper';
import { db, type User, usersTable } from '@/libraries/vendor/joomla/database';
import { eq } from 'drizzle-orm';

export async function authenticate(credentials: Credentials, options?: CredentialOptions): Promise<AuthenticateResponse> {
    const t = await getTranslations();
    const { username, password } = credentials;

    if (password === '') {
        return {
            status: AUTH_STATUS.STATUS_FAILURE,
            error_message: t('JGLOBAL_AUTH_EMPTY_PASS_NOT_ALLOWED'),
        };
    }

    try {
        const [user] = await db
            .select({
                id: usersTable.id,
                username: usersTable.username,
                password: usersTable.password,
                email: usersTable.email,
                name: usersTable.name,
            })
            .from(usersTable)
            .where(eq(usersTable.username, username))
            .limit(1);

        const match = UserHelper.verifyPassword(password, user.password);
        if (match) {
            await authorise(user, options);

            return {
                status: AUTH_STATUS.STATUS_SUCCESS,
                error_message: '',
            };
        } else {
            // Invalid password
            return {
                status: AUTH_STATUS.STATUS_FAILURE,
                error_message: t('JGLOBAL_AUTH_INVALID_PASS'),
            };
        }
    } catch (err: unknown) {
        console.error(err);

        // Invalid user
        return {
            status: AUTH_STATUS.STATUS_FAILURE,
            error_message: t('JGLOBAL_AUTH_NO_USER'),
        };
    }
}

export async function authorise(user: Pick<User, 'id' | 'username'>, options?: CredentialOptions) {
    await createSessionRecord(user);
}
