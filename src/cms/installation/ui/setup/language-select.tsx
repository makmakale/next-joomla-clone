'use client';

import JIcon from 'librariesshared/components/Icon';
import JText from 'librariesshared/components/Text';
import { Button } from 'librariesshared/shadcn/ui/button';
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from 'librariesshared/shadcn/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTrigger } from 'librariesshared/shadcn/ui/dialog';
import { FieldGroup, FieldLegend } from 'librariesshared/shadcn/ui/field';
import FormField from 'librariessrc/Form/FormField';
import { useLanguage } from 'librariessrc/Language';
import { useInstallationContext } from 'joomla/cms/installation';
import { useState } from 'react';

export const LanguageSelect = ({options}:{options: { value: string; label: string }[]}) => {
    const { metadata, changeLang } = useLanguage();
    const [open, setOpen] = useState(false);

    const onChange = (lang: string) => {
        changeLang(lang);
        setOpen(false);
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    <JIcon icon="globe" className="me-1" />
                    <JText text="INSTL_SELECTED_INSTALL_LANGUAGE" />
                </CardTitle>

                {metadata ? (
                    <CardDescription>
                        <div className="font-bold">
                            {metadata?.name} | {metadata?.nativeName}
                        </div>
                    </CardDescription>
                ) : null}

                <CardAction>
                    <Dialog open={open} onOpenChange={setOpen}>
                        <DialogTrigger
                            render={
                                <Button size="sm">
                                    <JIcon icon="repeat" />
                                    <JText text="INSTL_CHANGE_INSTALL_LANG_SHORT" />
                                </Button>
                            }
                        />
                        <DialogContent>
                            <DialogHeader>
                                <FieldLegend>
                                    <JIcon icon="language" className="me-1" />
                                    <JText text="INSTL_SELECT_INSTALL_LANG" />
                                </FieldLegend>
                                <FieldGroup>
                                    <FormField name="language" params={{ items: options, onChange }} />
                                </FieldGroup>
                            </DialogHeader>
                        </DialogContent>
                    </Dialog>
                </CardAction>
            </CardHeader>
        </Card>
    );
};
