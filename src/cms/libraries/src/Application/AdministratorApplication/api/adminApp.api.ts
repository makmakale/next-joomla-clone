import type { CredentialOptions, Credentials } from '@/libraries/src/Authentication';
import { AUTH_STATUS } from '@/libraries/src/Authentication/constants/statuses';
import { setLocaleAsync } from '@/libraries/src/Language';
import { appLoginAsync, checkUserRequiresReset } from '../../api';

export async function adminAppLoginAsync(credentials: Credentials, options?: CredentialOptions) {
    options = {
        group: 'Public Backend',
        autoregister: false,
        action: 'core.login.admin',
        ...options,
    };

    const result = await appLoginAsync(credentials, options);

    if (options?.['lang']) {
        await setLocaleAsync('administrator', options!['lang']);
    }

    if (result.status === AUTH_STATUS.STATUS_SUCCESS) {
        await checkUserRequiresReset('com_users', 'user', 'edit', [
            { option: 'com_users', task: 'user.edit' },
            { option: 'com_users', task: 'user.save' },
            { option: 'com_users', task: 'user.apply' },
            { option: 'com_users', view: 'captivate' },
            { option: 'com_login', task: 'logout' },
            { option: 'com_users', view: 'methods' },
            { option: 'com_users', view: 'method' },
            { option: 'com_users', task: 'method.add' },
            { option: 'com_users', task: 'method.save' },
        ]);
    }

    return result;
}
