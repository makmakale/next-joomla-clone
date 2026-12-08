'use server';

import { type ComLoginData, type ComLoginFormState, ComLoginSchema } from '@/cms/administrator/components/com_login/api';
import { adminAppLoginAsync } from '@/cms/libraries/src/Application/AdministratorApplication';
import { db, extensionsTable, modulesTable } from '@/libraries/services/database';
import { enqueueMessage } from '@/libraries/src/Message/MessageStore.server';
import * as orm from 'drizzle-orm';
import { redirect } from 'next/navigation';
import { z } from 'zod';

export async function loadAsync(moduleName: string) {
    const loader = async () =>
        await db
            .select({
                id: modulesTable.id,
                title: modulesTable.title,
                module: modulesTable.module,
                position: modulesTable.position,
                showTitle: modulesTable.showTitle,
                params: modulesTable.params,
                content: modulesTable.content,
            })
            .from(modulesTable)
            .leftJoin(
                extensionsTable,
                orm.and(
                    orm.eq(extensionsTable.element, modulesTable.module),
                    orm.eq(extensionsTable.clientId, modulesTable.clientId),
                ),
            )
            .where(
                orm.and(
                    orm.eq(modulesTable.module, moduleName),
                    orm.eq(modulesTable.clientId, 1),
                    orm.eq(extensionsTable.enabled, true),
                ),
            )
            .orderBy(modulesTable.position, modulesTable.ordering);

    // TODO
    try {
        return loader();
    } catch {
        return [];
    }
}

export async function login(prevState: ComLoginFormState, formData: FormData): Promise<ComLoginFormState> {
    const rawData = Object.fromEntries(formData.entries()) as ComLoginData;
    const parsed = ComLoginSchema.safeParse(rawData);

    if (!parsed.success) {
        return {
            success: false,
            errors: z.flattenError(parsed.error).fieldErrors,
            values: rawData,
        };
    }

    const { username, password, lang, returnUrl } = rawData;
    const res = await adminAppLoginAsync(
        {
            username,
            password,
        },
        { action: 'core.login.admin', lang },
    );

    if (res.status === 1) {
        redirect(atob(returnUrl));
    } else {
        await enqueueMessage(res.error_message, 'error');

        return {
            success: false,
            values: rawData,
        };
    }
}
