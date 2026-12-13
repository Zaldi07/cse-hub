import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type SectionHeadingProps = {
    title: ReactNode;
    subtitle?: string;
    align?: 'left' | 'center';
    className?: string;
    subtitleClassName?: string;
};

export function SectionHeading({
    title,
    subtitle,
    align = 'left',
    className,
    subtitleClassName,
}: SectionHeadingProps) {
    const isCenter = align === 'center';

    return (
        <div
            className={cn(
                'flex flex-col gap-2.5',
                isCenter && 'items-center text-center',
                className,
            )}
        >
            <span
                aria-hidden="true"
                className={cn(
                    'h-1 w-8 rounded-full bg-primary',
                    isCenter && 'mx-auto',
                )}
            />
            <h2 className="text-3xl leading-[1.15] font-semibold tracking-[-0.03em] text-foreground sm:text-[36px]">
                {title}
            </h2>
            {subtitle ? (
                <p
                    className={cn(
                        'max-w-xl text-sm leading-relaxed text-muted-foreground',
                        subtitleClassName,
                    )}
                >
                    {subtitle}
                </p>
            ) : null}
        </div>
    );
}
