'use client';

import { SetupSteps, useInstallationContext } from 'joomla/cms/installation';
import JIcon from 'librariesshared/components/Icon';
import JText from 'librariesshared/components/Text';
import { Button } from 'librariesshared/shadcn/ui/button';
import { useLanguage } from 'librariessrc/Language';

export const SetupStep1Button = () => {
    const { isRtl } = useLanguage();
    const direction = isRtl() ? 'left' : 'right';
    const {
        setupModel: { goToStep },
    } = useInstallationContext();

    return (
        <Button size="lg" className="w-full" onClick={() => goToStep(SetupSteps.User)}>
            <JText text="INSTL_SETUP_LOGIN_DATA" />
            <JIcon icon={`chevron-${direction}`} />
        </Button>
    );
};

export const SetupStep2Button = () => {
    const { isRtl } = useLanguage();
    const direction = isRtl() ? 'left' : 'right';

    return (
        <Button type="submit" size="lg" className="w-full">
                        <JText text="INSTL_INSTALL_JOOMLA" />
                        <JIcon icon={`chevron-${direction}`} />
                    </Button>
    );
};
