import {
    DefaultLanguages,
    getInstalledLangsAdministrator,
    getInstalledLangsFrontend,
    getItems,
    InstallLanguages,
    Recommended,
    RemoveStep1Button,
    RemoveSteps,
    type UpdateLanguageType,
} from 'joomla/cms/installation';
import JIcon from 'libraries/shared/components/Icon';
import JText from 'libraries/shared/components/Text';
import { Card, CardContent, CardHeader, CardTitle } from 'libraries/shared/shadcn/ui/card';
import { Activity } from 'react';

export default async ({ searchParams }: PageProps<'/installation/remove'>) => {
    const { step = RemoveSteps.Congrat } = await searchParams;

    // Additional Languages
    const additionalLanguages = await getItems();

    // Installed languages
    const siteLanguages = await getInstalledLangsFrontend();
    const adminLanguages = await getInstalledLangsAdministrator();
    const installedLanguages = {
        administrator: adminLanguages,
        frontend: siteLanguages,
    };

    return (
        <div className="space-y-6">
            <Activity mode={step === RemoveSteps.Congrat ? 'visible' : 'hidden'}>
                <Card>
                    <CardHeader>
                        <CardTitle>
                            <JIcon icon="trophy" className="me-1" />
                            <JText text="INSTL_COMPLETE_CONGRAT" />
                        </CardTitle>
                    </CardHeader>

                    <CardContent>
                        <h2 className="mt-6 mb-4 text-[calc(1.275rem+0.3vw)] font-semibold">
                            <JText text="INSTL_COMPLETE_TITLE" />
                        </h2>

                        <div className="flex flex-col gap-4">
                            <RemoveStep1Button />

                            <DefaultLanguages installedLanguages={installedLanguages} />
                        </div>
                    </CardContent>
                </Card>
            </Activity>

            <Activity mode={step === RemoveSteps.Languages ? 'visible' : 'hidden'}>
                <InstallLanguages additionalLanguages={additionalLanguages as UpdateLanguageType[]} />
            </Activity>

            <Recommended />
        </div>
    );
};
