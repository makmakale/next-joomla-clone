import { InstallationView, RemoveView, SetupView } from '@/cms/installation';

export const INSTALL_VIEWS = {
    [InstallationView.Setup]: SetupView,
    [InstallationView.Remove]: RemoveView,
} as const;

export type InstallView = keyof typeof INSTALL_VIEWS;
