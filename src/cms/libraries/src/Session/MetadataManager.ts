'use server';

import { getConfiguration } from '@/libraries/services/configuration';
import { getClientId } from '@/libraries/src/Application';
import { encrypt } from '@/libraries/src/Session/src/actions/serverActions';
import { db, type NewSession, sessionTable, type User } from '@/libraries/vendor/joomla/database';
import get from 'lodash/get';
import { cookies } from 'next/headers';

export const createSessionRecord = async (user: Pick<User, 'id' | 'username'>) => {
    const cookieStore = await cookies();

    const clientId = await getClientId();

    const config = await getConfiguration();
    const sessionLifeTime = Number(get(config, 'sessionLifeTime')) || 15;
    const expiresAt = new Date(Date.now() + sessionLifeTime * 60 * 1000);

    const values: NewSession = {
        clientId,
        guest: false,
        time: expiresAt.getTime(),
        data: '',
        userid: user.id,
        username: user.username,
    };

    try {
        const [currentSession] = await db.insert(sessionTable).values(values).returning();

        const session = await encrypt(currentSession);

        cookieStore.set('web.session.administrator', session, {
            httpOnly: true,
            secure: true,
            expires: expiresAt,
            sameSite: 'lax',
            path: '/',
        });
    } catch (e) {
        cookieStore.delete('web.session.administrator');
        throw e;
    }
};
