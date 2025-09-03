

export type UserRole = 'manager' | 'coordinator';

export interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    password: string;
    role: UserRole;
}
