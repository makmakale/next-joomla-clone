'use server';

import { db, updatesTable } from 'librariesvendor/joomla/database';

export async function getUpdates() {
    return db.select().from(updatesTable);
}
