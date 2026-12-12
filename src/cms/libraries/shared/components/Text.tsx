'use client';

import { useTranslations } from 'next-intl';

interface JTextProps {
    text: Parameters<ReturnType<typeof useTranslations>>[0];
    params?: Parameters<ReturnType<typeof useTranslations>>[1];
    formats?: Parameters<ReturnType<typeof useTranslations>>[2];
    asHtml?: boolean;
}

const JText = ({ text, params, formats, asHtml }: JTextProps) => {
    const Text = useTranslations();

    if (asHtml) {
        return <div dangerouslySetInnerHTML={{ __html: Text.raw(text) }} />;
    }

    return Text(text, params, formats);
};

export default JText;
