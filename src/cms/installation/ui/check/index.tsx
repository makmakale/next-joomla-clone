import { redirect } from 'next/navigation';

import JConfig from '@/configuration';

const CheckView = async () => {
    const { dbHost, dbUser, dbPass, dbName } = JConfig;

    const isValid = [dbHost, dbUser, dbPass, dbName].every(Boolean);

    if (!isValid) return <div>Not valid .env for Database</div>;

    return redirect('/installation/setup');
};

export default CheckView;
