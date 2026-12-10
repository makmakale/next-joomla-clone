'use client';

import JText from '@/libraries/shared/components/Text';
import { Button } from '@/libraries/shared/shadcn/ui/button';
import { Card, CardContent } from '@/libraries/shared/shadcn/ui/card';

import { cn } from 'cn';
import { RemoveSteps, useInstallationContext } from 'joomla/cms/installation';
import Link from 'next/link';

const Recommended = () => {
    const {
        removeModel: { currentStep },
    } = useInstallationContext();

    return (
        <Card className={cn({ hidden: currentStep !== RemoveSteps.Congrat })}>
            <CardContent className="pt-6">
                <div className="flex flex-col gap-2">
                    <p>
                        <JText text="INSTL_PRECHECK_RECOMMENDED_SETTINGS_DESC" />
                    </p>

                    <Button
                        nativeButton={false}
                        render={
                            <Link href="/public" target="_blank">
                                <JText text="INSTL_COMPLETE_SITE_BTN" />
                            </Link>
                        }
                    />
                    <Button
                        nativeButton={false}
                        render={
                            <Link href="/administrator" target="_blank">
                                <JText text="INSTL_COMPLETE_ADMIN_BTN" />
                            </Link>
                        }
                    />
                </div>
            </CardContent>
        </Card>
    );
};

export default Recommended;
