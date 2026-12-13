import { usePage } from '@inertiajs/react';
import { useEffect, useRef } from 'react';
import { toast } from 'sonner';

export function FlashToaster() {
    const { flash } = usePage().props;
    const lastToastKeyRef = useRef<string | null>(null);

    useEffect(() => {
        const message = flash?.toast?.message;
        if (!message) {
            return;
        }

        const type = flash?.toast?.type ?? 'success';
        const key = `${type}:${message}`;
        if (lastToastKeyRef.current === key) {
            return;
        }

        lastToastKeyRef.current = key;

        if (type === 'error') {
            toast.error(message);
        } else {
            toast.success(message);
        }

        const timer = window.setTimeout(() => {
            lastToastKeyRef.current = null;
        }, 1200);

        return () => {
            window.clearTimeout(timer);
        };
    }, [flash]);

    return null;
}
