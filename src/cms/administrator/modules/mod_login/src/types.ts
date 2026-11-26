import { z } from 'zod';

export const LoginSchema = z.object({
    username: z.string().min(3, 'Введите username'),
    password: z.string().min(12, 'Пароль минимум 12 символов'),
    lang: z.string(),
    // option: z.string(),
    // task: z.string(),
    returnUrl: z.string().nullable(),
    clientId: z.number().nonnegative(),
});

export type ModLoginData = z.infer<typeof LoginSchema>;
