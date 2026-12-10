import 'dotenv/config';
import type { Config } from 'drizzle-kit';
import { defineConfig } from 'drizzle-kit';

import JConfig from './src/configuration';

export default defineConfig({
    schema: './src/cms/libraries/vendor/joomla/database/schema/index.ts',
    out: './src/cms/libraries/vendor/joomla/database/migrations',
    dialect: 'postgresql',
    dbCredentials: {
        host: JConfig.dbHost,
        port: JConfig.dbPort,
        user: JConfig.dbUser,
        password: JConfig.dbPass,
        database: JConfig.dbName,
        ssl: JConfig.dbSsl,
    },
    verbose: true,
    strict: true,
}) satisfies Config;
