'use client';

import { Card, CardContent } from '@/libraries/shared/shadcn/ui/card';
import { useJoomlaTranslations } from '@/libraries/src/Language';

const Cassiopeia = () => {
    const Text = useJoomlaTranslations('tpl_cassiopeia');

    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center bg-gradient-to-r from-indigo-400 to-cyan-400 p-6">
            <Card>
                <CardContent className="flex flex-1 items-center justify-center">
                    <h1 className="font-sans text-4xl">{Text('CASSIOPEIA')}</h1>
                </CardContent>
            </Card>
        </div>
    );
};

export default Cassiopeia;
