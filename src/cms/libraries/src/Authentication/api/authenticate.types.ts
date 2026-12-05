export type Credentials = {
    username: string;
    password: string;
};

export type CredentialOptions = {
    action?: string;
    lang?: string;
    group?: string;
    autoregister?: boolean;
    entry_url?: string;
};

export type AuthenticateResponse = {
    status: number;
    error_message: string;
};
