'use server';

import { db, updatesTable } from '@/libraries/vendor/joomla/database';

export async function getUpdates() {
    return db.select().from(updatesTable);
}
