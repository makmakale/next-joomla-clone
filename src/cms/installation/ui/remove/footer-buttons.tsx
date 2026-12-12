'use client';

import { useInstallationContext } from 'joomla/cms/installation';
import JIcon from 'libraries/shared/components/Icon';
import JText from 'libraries/shared/components/Text';
import { Button } from 'libraries/shared/shadcn/ui/button';
import { useLanguage } from 'libraries/src/Language';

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
