import type { Update } from 'libraries/vendor/joomla/database';

export enum SetupSteps {
    Step1 = 'installStep1',
    User = 'installStep2',
    Install = 'installStep3',
}

export type SetupStepName = (typeof SetupSteps)[keyof typeof SetupSteps];

export enum RemoveSteps {
    Congrat = 'installCongrat',
    Languages = 'installLanguages',
}

export type RemoveStepName = (typeof RemoveSteps)[keyof typeof RemoveSteps];

export type InstallLanguageMetadata = {
    language: string;
    name: string;
    published: boolean;
};

export type InstallLanguagesProps = {
    additionalLanguages: UpdateLanguageType[];
};

export type DefaultLanguagesProps = {
    installedLanguages: {
        frontend: InstallLanguageMetadata[];
        administrator: InstallLanguageMetadata[];
    };
};

export type UpdateLanguageType = {
    [K in 'updateId' | 'name' | 'element' | 'version']: NonNullable<Update[K]>;
};

export type InstallationStep = {
    id: string;
    label: string;
    run: () => Promise<{
        success: boolean;
        message?: string;
    }>;
};
