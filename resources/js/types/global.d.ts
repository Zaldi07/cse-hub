import type { Auth } from '@/types/auth';

export type AppNotification = {
    id: string;
    data: {
        work_id?: number;
        work_slug?: string;
        status?: 'approved' | 'rejected';
        title?: string;
        message?: string;
        note?: string | null;
        url?: string;
    };
    read_at: string | null;
    created_at_human: string;
};

declare module 'react' {
    interface InputHTMLAttributes<T> {
        passwordrules?: string;
    }
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            auth: Auth;
            notifications?: {
                unreadCount: number;
                items: AppNotification[];
            } | null;
            flash?: {
                toast?: {
                    type?: 'success' | 'error';
                    message: string;
                } | null;
            };
            sidebarOpen: boolean;
            [key: string]: unknown;
        };
    }
}
