'use client';

import { useInstallationContext } from 'joomla/cms/installation';
import JIcon from 'librariesshared/components/Icon';
import JText from 'librariesshared/components/Text';
import { Button } from 'librariesshared/shadcn/ui/button';
import { useLanguage } from 'librariessrc/Language';

export const RemoveStep1Button = () => {
    const { isRtl } = useLanguage();
    const direction = isRtl() ? 'left' : 'right';
    const {
        removeModel: { goToStep },
    } = useInstallationContext();

    return (
        <Button onClick={() => goToStep('installLanguages')}>
            <JText text="INSTL_COMPLETE_ADD_EXTRA_LANGUAGE" />
            <JIcon icon={`chevron-${direction}`} className="me-1" />
        </Button>
    );
};
