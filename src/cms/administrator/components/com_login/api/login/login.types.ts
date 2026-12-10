import type { loadAsync } from 'joomla/cms/administrator/components/com_login/api';

export type LoginAttributes = {
    group: string;
    autoregister: boolean;
    action: string;
    entry_url?: string;
};

export type ModulesByName = Awaited<ReturnType<typeof loadAsync>>;
export type ModuleByName = ModulesByName[number];
