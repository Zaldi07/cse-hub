import { CheckCircle2 } from 'lucide-react';
import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export type StatusVariant = 'approved' | 'pending' | 'rejected' | 'neutral';

type StatusBadgeProps = {
    variant?: StatusVariant;
    children: ReactNode;
    showDot?: boolean;
    showCheck?: boolean;
    className?: string;
};

const variantClasses: Record<Exclude<StatusVariant, 'rejected'>, string> = {
    approved:
        'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
    pending:
        'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400',
    neutral: 'border-border bg-secondary text-secondary-foreground',
};

export function StatusBadge({
    variant = 'neutral',
    children,
    showDot = false,
    showCheck = false,
    className,
}: StatusBadgeProps) {
    if (variant === 'rejected') {
        return (
            <Badge
                variant="destructive"
                className={cn(
                    'rounded-full px-2.5 py-0.5 text-[11px]',
                    className,
                )}
            >
                {children}
            </Badge>
        );
    }

    return (
        <Badge
            variant="outline"
            className={cn(
                'rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                variantClasses[variant],
                className,
            )}
        >
            {showDot && (
                <span
                    className={cn(
                        'size-1.5 rounded-full',
                        variant === 'approved' &&
                            'bg-emerald-600 dark:bg-emerald-400',
                        variant === 'pending' &&
                            'bg-amber-600 dark:bg-amber-400',
                        variant === 'neutral' && 'bg-muted-foreground',
                    )}
                    aria-hidden="true"
                />
            )}
            {showCheck && variant === 'approved' && (
                <CheckCircle2 className="size-3" aria-hidden="true" />
            )}
            {children}
        </Badge>
    );
}
