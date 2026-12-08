import { Pool } from 'pg';

import * as schema from './schema';
import { drizzle } from 'drizzle-orm/node-postgres';

const globalDb = globalThis as typeof globalThis & { pgPool?: Pool };

const pool =
    globalDb.pgPool ??
    new Pool({
        host: process.env.DB_HOSTNAME!,
        port: Number(process.env.DB_PORT) || 5432,
        user: process.env.DB_USERNAME!,
        password: process.env.DB_PASSWORD!,
        database: process.env.DB_NAME!,
        ssl: process.env.NODE_ENV === 'production',
        connectionTimeoutMillis: 5000,
    });

if (process.env.NODE_ENV !== 'production') globalDb.pgPool = pool;

export const db = drizzle({ client: pool, schema });
