import { getRequestConfig } from 'next-intl/server';
import { cookies, headers } from 'next/headers';

export default getRequestConfig(async () => {
    const cookieStore = await cookies();
    const clientName = (await headers()).get('x-client-name') || 'site';
    const locale = cookieStore.get(`web.locale.${clientName}`)?.value || 'en-GB';
    const messagesFolder = clientName === 'site' ? 'language' : `${clientName}/language`;

    return {
        locale,
        messages: (await import(`../../../../${messagesFolder}/${locale}/index.ts`)).default,
    };
});
