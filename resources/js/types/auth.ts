export type UserRole = 'umum' | 'mahasiswa' | 'dosen' | 'admin';

export type User = {
    id: number;
    name: string;
    username: string | null;
    role: UserRole;
    nim?: string | null;
    nip?: string | null;
    angkatan?: number | null;
    headline?: string | null;
    bio?: string | null;
    email: string;
    avatar?: string;
    location?: string | null;
    github_url?: string | null;
    linkedin_url?: string | null;
    website_url?: string | null;
    is_verified?: boolean;
    email_verified_at: string | null;
    two_factor_enabled?: boolean;
    created_at: string;
    updated_at: string;
    [key: string]: unknown;
};

export type Auth = {
    user: User;
};

export type Passkey = {
    id: number;
    name: string;
    authenticator: string | null;
    created_at_diff: string;
    last_used_at_diff: string | null;
};

export type TwoFactorSetupData = {
    svg: string;
    url: string;
};

export type TwoFactorSecretKey = {
    secretKey: string;
};
