'use server';

import { authenticate, type CredentialOptions, type Credentials } from '@/libraries/src/Authentication';
import { headers } from 'next/headers';

export const getClientId = async () => {
    const pathname = (await headers()).get('x-pathname') ?? '';

    return pathname.includes('/administrator') ? 1 : 0;
};

export async function appLoginAsync(credentials: Credentials, options?: CredentialOptions) {
    const response = await authenticate(credentials, options);

    return response;
}

/**
 * Check if the user is required to reset their password.
 *
 * If the user is required to reset their password will be redirected to the page that manage the password reset.
 *
 * @param option  The option that manage the password reset
 * @param view    The view that manage the password reset
 * @param layout  The layout of the view that manage the password reset
 * @param urls    Multi-dimensional array of permitted urls. Ex: [{}'option':'com_users', 'view':'profile'},...]
 *
 * @return  void
 */
export async function checkUserRequiresReset(
    option: string,
    view: string,
    layout: string,
    urls: { option: string; view?: string; task?: string }[] = [],
): Promise<void> {
    return;
}
