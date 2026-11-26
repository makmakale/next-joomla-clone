import { useForm } from 'react-hook-form';

import type { LoginAttributes } from '@/cms/administrator/components/com_login';
import type { ModLoginData } from '@/cms/administrator/modules/mod_login';
import { LoginSchema } from '@/cms/administrator/modules/mod_login';

import { useApplication } from '@/libraries/src/Application';
import { useModuleDispatcher } from '@/libraries/src/Dispatch/useModuleDispatcher';
import { useLanguageContext } from '@/libraries/src/Language';

import { useLoginHelper } from './useLoginHelper';
import { zodResolver } from '@hookform/resolvers/zod';

export const useDispatcher = () => {
    const loginHelper = useLoginHelper();
    const parent = useModuleDispatcher();
    const { locale } = useLanguageContext();
    const { login } = useApplication();

    const data = parent.getLayoutData();

    const form = useForm({
        defaultValues: {
            username: '',
            password: '',
            lang: locale,
            // option: 'com_login',
            // task: 'login',
            returnUrl: loginHelper.getReturnUriString(),
            clientId: 1,
        },
        resolver: zodResolver(LoginSchema),
    });

    const onSubmit = async (data: ModLoginData) => {
        const options = {
            group: 'Public Backend', // The minimum group
            autoregister: false, // Make sure users are not auto-registered
            action: 'core.login.admin',
        } satisfies LoginAttributes;

        await login(data, options);
    };

    return {
        ...data,
        langs: loginHelper.getLanguages(),
        extraButtons: null, // AuthenticationHelper::getLoginButtons('form-login')
        form,
        onSubmit,
    };
};
