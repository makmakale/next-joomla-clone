import { useForm } from 'react-hook-form';

import { LoginSchema } from '@/cms/administrator/modules/mod_login';

import { useModuleDispatcher } from '@/libraries/src/Dispatch/useModuleDispatcher';
import { useLanguageContext } from '@/libraries/src/Language';

import { useLoginHelper } from './useLoginHelper';
import { zodResolver } from '@hookform/resolvers/zod';

export const useDispatcher = () => {
    const loginHelper = useLoginHelper();
    const parent = useModuleDispatcher();
    const { locale } = useLanguageContext();

    const data = parent.getLayoutData();

    const form = useForm({
        defaultValues: {
            username: '',
            password: '',
            lang: locale,
            option: 'com_login',
            task: 'login',
            returnUrl: loginHelper.getReturnUriString(),
        },
        resolver: zodResolver(LoginSchema),
    });

    return {
        ...data,
        langs: loginHelper.getLanguages(),
        extraButtons: null, // AuthenticationHelper::getLoginButtons('form-login')
        form,
        onSubmit: () => {},
    };
};
