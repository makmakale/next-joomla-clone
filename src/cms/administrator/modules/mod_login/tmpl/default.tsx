'use client';

import Link from 'next/link';

import { Controller } from 'react-hook-form';

import { useModLoginContext } from '@/cms/administrator/modules/mod_login/services/provider';

import { Button } from '@/libraries/shared/shadcn/ui/button';
import { Field, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet } from '@/libraries/shared/shadcn/ui/field';
import HTMLHelper from '@/libraries/src/HTML/HTMLHelper';
import { useTranslations } from '@/libraries/src/Language';

export default () => {
    const { form, onSubmit, langs } = useModLoginContext();
    const t = useTranslations();

    return (
        <>
            <form onSubmit={form.handleSubmit(onSubmit)}>
                <FieldSet>
                    <FieldLegend className="hidden">{t('MOD_LOGIN')}</FieldLegend>
                    <FieldGroup>
                        <Controller
                            name="username"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel htmlFor="mod-login-username">{t('JGLOBAL_USERNAME')}</FieldLabel>
                                    <HTMLHelper.Input
                                        {...field}
                                        id="mod-login-username"
                                        autoComplete="username"
                                        autoFocus
                                        required
                                        invalid={fieldState.invalid}
                                    />
                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />
                    </FieldGroup>
                    <FieldGroup>
                        <Controller
                            name="password"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel htmlFor="mod-login-password">{t('JGLOBAL_PASSWORD')}</FieldLabel>
                                    <HTMLHelper.Password
                                        {...field}
                                        id="mod-login-password"
                                        required
                                        autoComplete="current-password"
                                        invalid={fieldState.invalid}
                                    />
                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />
                    </FieldGroup>
                    <div className="mt-4">
                        {langs.length > 0 && (
                            <FieldGroup>
                                <Controller
                                    name="lang"
                                    control={form.control}
                                    render={({ field, fieldState }) => (
                                        <Field>
                                            <FieldLabel htmlFor="lang">{t('MOD_LOGIN_LANGUAGE')}</FieldLabel>
                                            <HTMLHelper.Select items={langs} {...field} invalid={fieldState.invalid} />
                                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                        </Field>
                                    )}
                                />
                            </FieldGroup>
                        )}
                    </div>
                    <FieldGroup>
                        <Button variant="outline" type="submit" className="mt-4 h-10">
                            {t('JLOGIN')}
                        </Button>
                    </FieldGroup>
                </FieldSet>
            </form>

            <div className="mt-4 text-center">
                <Link href="#" target="_blank" rel="noopener nofollow">
                    {t('MOD_LOGIN_CREDENTIALS')}
                </Link>
            </div>
        </>
    );
};
