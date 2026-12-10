'use client';

import { useLanguage } from '@/libraries/src/Language';

interface JTextProps {
    text: string;
    params?: Record<string, unknown>;
    fallback?: string;
}

const JText = ({ text, params, fallback }: JTextProps) => {
    const { Text } = useLanguage();

    return Text(text, params, fallback);
};

export default JText;
