'use client';

import { RenderModule } from '@/libraries/src/Module';
import { useComLogin } from '../services/provider';

export default function ComLoginLayout() {
    const { loginModule, modules } = useComLogin();

    return (
        <>
            <RenderModule module={loginModule} />

            {modules.map(mod => mod.module !== 'mod_login' && <RenderModule key={mod.id} module={mod} />)}
        </>
    );
}
