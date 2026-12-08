import * as bcrypt from 'bcrypt-ts';

const salt = bcrypt.genSaltSync(10);

export const hashPassword = (password: string) => {
    return bcrypt.hashSync(password, salt);
};

export const verifyPassword = (password: string, hashedPassword: string) => {
    return bcrypt.compareSync(password, hashedPassword);
};
