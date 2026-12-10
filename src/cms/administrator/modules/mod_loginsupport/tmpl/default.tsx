'use client';

import { Button } from '@/libraries/shared/shadcn/ui/button';
import { Card, CardHeader, CardTitle } from '@/libraries/shared/shadcn/ui/card';
import HTMLHelper from '@/libraries/src/HTML/HTMLHelper';
import { useJoomlaTranslations } from '@/libraries/src/Language';
import { useModLoginSupport } from '../services/provider';

export default () => {
    const { params } = useModLoginSupport();
    const Text = useJoomlaTranslations('mod_loginsupport');

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-center">{Text('MOD_LOGINSUPPORT_HEADLINE')}</CardTitle>
            </CardHeader>
            <ul className="text-center">
                <li>
                    <Button
                        variant="link"
                        nativeButton={false}
                        render={
                            <HTMLHelper.Link
                                href={params.get('forum_url') ?? ''}
                                target="_blank"
                                rel="nofollow noopener"
                                title={Text('JBROWSERTARGET_NEW_TITLE', { link: Text('MOD_LOGINSUPPORT_FORUM') })}
                            >
                                {Text('MOD_LOGINSUPPORT_FORUM')}
                            </HTMLHelper.Link>
                        }
                    />
                </li>
                <li>
                    <Button
                        variant="link"
                        nativeButton={false}
                        render={
                            <HTMLHelper.Link
                                href={params.get('documentation_url') ?? ''}
                                target="_blank"
                                rel="nofollow noopener"
                                title={Text('JBROWSERTARGET_NEW_TITLE', { link: Text('MOD_LOGINSUPPORT_DOCUMENTATION') })}
                            >
                                {Text('MOD_LOGINSUPPORT_DOCUMENTATION')}
                            </HTMLHelper.Link>
                        }
                    />
                </li>
                <li>
                    <Button
                        variant="link"
                        nativeButton={false}
                        render={
                            <HTMLHelper.Link
                                href={params.get('news_url') ?? ''}
                                target="_blank"
                                rel="nofollow noopener"
                                title={Text('JBROWSERTARGET_NEW_TITLE', { link: Text('MOD_LOGINSUPPORT_NEWS') })}
                            >
                                {Text('MOD_LOGINSUPPORT_NEWS')}
                            </HTMLHelper.Link>
                        }
                    />
                </li>
            </ul>
        </Card>
    );
};
