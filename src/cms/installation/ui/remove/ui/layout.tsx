'use client';

import JIcon from '@/libraries/shared/components/Icon';
import JText from '@/libraries/shared/components/Text';
import { Button } from '@/libraries/shared/shadcn/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/libraries/shared/shadcn/ui/card';
import { useApplication } from '@/libraries/src/Application';
import { cn } from 'cn';
import { InstallationView, type InstallationViewProps, RemoveSteps, useInstallationContext } from 'joomla/cms/installation';
import { InstallLanguages } from 'joomla/cms/installation/ui/remove/ui/installLanguages';
import Recommended from 'joomla/cms/installation/ui/remove/ui/recommended';

import { DefaultLanguages } from './defaultLanguages';

export const RemoveView = ({ view }: InstallationViewProps) => {
    const {
        removeModel: { currentStep, goToStep },
    } = useInstallationContext();

    const { language } = useApplication();
    const direction = language.isRtl() ? 'left' : 'right';

    if (view !== InstallationView.Remove) {
        return null;
    }

    return (
        <div className="space-y-6">
            <Card className={cn({ hidden: currentStep !== RemoveSteps.Congrat })}>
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
                        <Button onClick={() => goToStep('installLanguages')}>
                            <JText text="INSTL_COMPLETE_ADD_EXTRA_LANGUAGE" />
                            <JIcon icon={`chevron-${direction}`} className="me-1" />
                        </Button>

                        <DefaultLanguages />
                    </div>
                </CardContent>
            </Card>

            <InstallLanguages />

            <Recommended />
        </div>
    );
};
