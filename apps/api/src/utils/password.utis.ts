import bcrypt from 'bcrypt';

const SALT_ROUNDS = 10;

export const hashPassword = async (passwordText: string): Promise<string> => {
    const salt = await bcrypt.genSalt(SALT_ROUNDS);
    const passwordHash = await bcrypt.hash(passwordText, salt);
    return passwordHash;
};

export const comparePassword = async (passwordText: string, savedHash: string): Promise<boolean> => {
    const esteValida = await bcrypt.compare(passwordText, savedHash);
    return esteValida;
};