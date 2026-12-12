import {
    getLanguageOptions,
    InstallForm,
    InstallProgress,
    LanguageSelect,
    SetupStep1Button,
    SetupStep2Button,
    SetupSteps,
} from 'joomla/cms/installation';
import JIcon from 'libraries/shared/components/Icon';
import JText from 'libraries/shared/components/Text';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from 'libraries/shared/shadcn/ui/card';
import FormField from 'libraries/src/Form/FormField';
import { Activity } from 'react';

export default async ({ searchParams }: PageProps<'/installation/setup'>) => {
    const { step = SetupSteps.Step1 } = await searchParams;
    const languageOptions = await getLanguageOptions();

    return (
        <InstallForm>
            <Activity mode={step === SetupSteps.Step1 ? 'visible' : 'hidden'}>
                <div className="space-y-6">
                    <LanguageSelect options={languageOptions} />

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
                            <SetupStep1Button />
                        </CardFooter>
                    </Card>
                </div>
            </Activity>

            <Activity mode={step === SetupSteps.User ? 'visible' : 'hidden'}>
                <Card>
                    <CardHeader>
                        <CardTitle>
                            <JIcon icon="lock" className="me-1" />
                            <JText text="INSTL_LOGIN_DATA" />
                        </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-6">
                        <FormField name="admin_user" />
                        <FormField name="admin_username" />
                        <FormField name="admin_password" />
                        <FormField name="admin_email" />
                    </CardContent>

                    <CardFooter>
                        <SetupStep2Button />
                    </CardFooter>
                </Card>
            </Activity>

            <Activity mode={step === SetupSteps.Install ? 'visible' : 'hidden'}>
                <Card>
                    <CardHeader>
                        <CardTitle>
                            <JIcon icon="cogs" className="me-1" />
                            <JText text="INSTL_PROGRESS" />
                        </CardTitle>
                    </CardHeader>

                    <CardContent>
                        <InstallProgress />
                    </CardContent>
                </Card>
            </Activity>
        </InstallForm>
    );
};
