'use server';

import JConfig from 'joomla/configuration';
import type { Session } from '@/libraries/vendor/joomla/database';
import { jwtVerify, SignJWT } from 'jose';
import { cookies } from 'next/headers';

const secretKey = JConfig.sessionSecret;
const encodedKey = new TextEncoder().encode(secretKey);

export async function encrypt(payload: Session) {
    return new SignJWT(payload)
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime(payload.time)
        .sign(encodedKey);
}

export async function decrypt(session: string | undefined = '') {
    try {
        const { payload } = await jwtVerify(session, encodedKey, {
            algorithms: ['HS256'],
        });

        return payload;
    } catch (error) {
        console.log('Failed to verify session');

        return null;
    }
}

export const getAdminSession = async () => {
    const cookie = (await cookies()).get('web.session.administrator')?.value;

    return await decrypt(cookie);
};

export const getSiteSession = async () => {
    const cookie = (await cookies()).get('web.session.site')?.value;

    return await decrypt(cookie);
};
