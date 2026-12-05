import { z } from 'zod';

export const ComLoginSchema = z.object({
    username: z.string().min(3, 'Введите username'),
    password: z.string().min(1, 'JGLOBAL_AUTH_EMPTY_PASS_NOT_ALLOWED').min(12, 'Пароль минимум 12 символов'),
    lang: z.string().optional(),
    returnUrl: z.string(),
});

export type ComLoginData = z.infer<typeof ComLoginSchema>;

export type ComLoginFormState = {
    success?: boolean;
    values?: ComLoginData;
    errors?: {
        username?: string[];
        password?: string[];
        lang?: string[];
        returnUrl?: string[];
    };
    message?: string;
};
