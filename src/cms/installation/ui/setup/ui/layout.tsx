'use client';

import JIcon from '@/libraries/shared/components/Icon';
import JText from '@/libraries/shared/components/Text';
import { Button } from '@/libraries/shared/shadcn/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/libraries/shared/shadcn/ui/card';
import { Progress, ProgressLabel, ProgressValue } from '@/libraries/shared/shadcn/ui/progress';
import { useApplication } from '@/libraries/src/Application';
import JForm from '@/libraries/src/Form/Form';
import FormField from '@/libraries/src/Form/FormField';
import { cn } from 'cn';
import {
    InstallationView,
    type InstallationViewProps,
    setupFields,
    SetupSteps,
    useInstallationContext,
} from 'joomla/cms/installation';

import { LanguageSelect } from './languageSelect';

export const SetupView = ({ view }: InstallationViewProps) => {
    const {
        setupModel: { form, onSubmit, currentStep, goToStep, progressBar, installResults },
    } = useInstallationContext();
    const { language } = useApplication();

    const direction = language.isRtl() ? 'left' : 'right';

    if (view !== InstallationView.Setup) {
        return null;
    }

    return (
        <JForm fields={setupFields} form={form} onSubmit={form.handleSubmit(onSubmit)}>
            <div className={cn('space-y-6', { hidden: currentStep !== SetupSteps.Step1 })}>
                <LanguageSelect />

                <Card>
                    <CardHeader>
                        <CardTitle>
                            <JIcon icon="cog" className="me-1" />
                            <JText text="INSTL_SETUP_SITE_NAME" />
                        </CardTitle>
                    </CardHeader>

                    <CardContent>
                        <FormField name="site_name" />
                    </CardContent>

                    <CardFooter>
                        <Button size="lg" className="w-full" onClick={() => goToStep(SetupSteps.User)}>
                            <JText text="INSTL_SETUP_LOGIN_DATA" />
                            <JIcon icon={`chevron-${direction}`} />
                        </Button>
                    </CardFooter>
                </Card>
            </div>

            <Card className={cn({ hidden: currentStep !== SetupSteps.User })}>
                <CardHeader>
                    <CardTitle>
                        <JIcon icon="lock" className="me-1" />
                        <JText text="INSTL_LOGIN_DATA" />
                    </CardTitle>
                </CardHeader>

                <CardContent>
                    <FormField name="admin_user" />
                    <FormField name="admin_username" />
                    <FormField name="admin_password" />
                    <FormField name="admin_email" />
                </CardContent>

                <CardFooter>
                    <Button type="submit" size="lg" className="w-full">
                        <JText text="INSTL_INSTALL_JOOMLA" />
                        <JIcon icon={`chevron-${direction}`} />
                    </Button>
                </CardFooter>
            </Card>

            <Card className={cn({ hidden: currentStep !== SetupSteps.Install })}>
                <CardHeader>
                    <CardTitle>
                        <JIcon icon="cogs" className="me-1" />
                        <JText text="INSTL_PROGRESS" />
                    </CardTitle>
                </CardHeader>

                <CardContent>
                    <Progress {...progressBar} className="w-full">
                        <ProgressLabel>
                            <JText text="INSTL_IN_PROGRESS" />
                        </ProgressLabel>
                        <ProgressValue />
                    </Progress>

                    <div>
                        <pre>{JSON.stringify(installResults, null, 2)}</pre>
                    </div>
                </CardContent>
            </Card>
        </JForm>
    );
};
