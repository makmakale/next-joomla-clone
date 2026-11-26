export type Credentials = {
    username: string;
    password: string;
    returnUrl?: string;
};

export type LoginAttributes = {
    group: string;
    autoregister: boolean;
    action: string;
    entry_url?: string;
};
