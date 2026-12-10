'use client';

import { useTranslations } from 'next-intl';

interface JTextProps {
    text: string;
    params?: Record<string, unknown>;
    fallback?: string;
}

const JText = ({ text, params, fallback }: JTextProps) => {
    const Text = useTranslations();

    return Text(text, params, fallback);
};

export default JText;
