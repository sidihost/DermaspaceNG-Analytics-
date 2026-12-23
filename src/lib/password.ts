
import bcrypt from 'bcryptjs';
export function hashPassword(password: string): string { return bcrypt.hashSync(password, 10); }
export function checkPassword(password: string, hash: string): boolean { return bcrypt.compareSync(password, hash); }
