'use client';

import { Button } from '@/libraries/shared/shadcn/ui/button';
import { Field, FieldGroup, FieldLabel, FieldLegend, FieldSet } from '@/libraries/shared/shadcn/ui/field';
import HTMLHelper from '@/libraries/src/HTML/HTMLHelper';
import { useJoomlaTranslations } from '@/libraries/src/Language';
import { useModLogin } from 'joomla/cms/administrator/modules/mod_login/services/provider';
import Form from 'next/form';
import Link from 'next/link';
import { Activity } from 'react';

export default () => {
    const { langs, state, dispatchAction } = useModLogin();
    const Text = useJoomlaTranslations('mod_login');

    return (
        <>
            <Form action={dispatchAction}>
                <div>
                    <pre>{JSON.stringify(state.errors, null, 2)}</pre>
                </div>
                <FieldSet>
                    <FieldLegend className="hidden">{Text('MOD_LOGIN')}</FieldLegend>

                    <FieldGroup>
                        <Field>
                            <FieldLabel htmlFor="mod-login-username">{Text('JGLOBAL_USERNAME')}</FieldLabel>
                            <HTMLHelper.Input
                                id="mod-login-username"
                                name="username"
                                autoComplete="username"
                                defaultValue={state?.values?.username as string}
                                autoFocus
                                required
                            />
                        </Field>
                    </FieldGroup>
                    <FieldGroup>
                        <Field>
                            <FieldLabel htmlFor="mod-login-password">{Text('JGLOBAL_PASSWORD')}</FieldLabel>
                            <HTMLHelper.Password
                                id="mod-login-password"
                                name="password"
                                autoComplete="current-password"
                                defaultValue={state?.values?.password as string}
                                required
                            />
                        </Field>
                    </FieldGroup>

                    <Activity mode={langs.length > 1 ? 'visible' : 'hidden'}>
                        <div className="mt-4">
                            <FieldGroup>
                                <Field>
                                    <FieldLabel htmlFor="mod-login-lang">{Text('MOD_LOGIN_LANGUAGE')}</FieldLabel>
                                    <HTMLHelper.Select
                                        name="lang"
                                        id="mod-login-lang"
                                        items={langs}
                                        defaultValue={state?.values?.lang as string}
                                    />
                                </Field>
                            </FieldGroup>
                        </div>
                    </Activity>

                    <Button variant="outline" type="submit" className="mt-4 h-10">
                        {Text('JLOGIN')}
                    </Button>

                    <input type="hidden" name="option" value="com_login" />
                    <input type="hidden" name="task" value="login" />
                    <input type="hidden" name="returnUrl" defaultValue={state?.values?.returnUrl} />
                </FieldSet>
            </Form>

            <div className="mt-4 text-center">
                <Link href="#" target="_blank" rel="noopener nofollow">
                    {Text('MOD_LOGIN_CREDENTIALS')}
                </Link>
            </div>
        </>
    );
};
