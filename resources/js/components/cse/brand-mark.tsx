import type { SVGAttributes } from 'react';
import { cn } from '@/lib/utils';

type BrandMarkProps = SVGAttributes<SVGSVGElement>;

export function BrandMark({ className, ...props }: BrandMarkProps) {
    return (
        <svg
            viewBox="0 0 22 22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className={cn('size-5 shrink-0', className)}
            {...props}
        >
            <rect x="0" y="0" width="9" height="9" rx="2" fill="currentColor" />
            <rect
                x="13"
                y="0"
                width="9"
                height="9"
                rx="2"
                fill="currentColor"
            />
            <rect
                x="0"
                y="13"
                width="9"
                height="9"
                rx="2"
                fill="currentColor"
            />
            <rect
                x="13.9"
                y="13.9"
                width="7.2"
                height="7.2"
                rx="1.8"
                stroke="currentColor"
                strokeWidth="1.8"
            />
        </svg>
    );
}

type CseBrandProps = {
    className?: string;
    inverted?: boolean;
};

export function CseBrand({ className, inverted = false }: CseBrandProps) {
    return (
        <span
            className={cn(
                'inline-flex aspect-[4/1] h-7 shrink-0 items-center justify-center overflow-hidden select-none',
                className,
            )}
        >
            <img
                src="/logo.png"
                alt="CSE.hub"
                className={cn(
                    'w-[152%] max-w-none shrink-0 object-contain transition-[filter] duration-300',
                    inverted
                        ? 'brightness-0 invert'
                        : 'dark:brightness-0 dark:invert',
                )}
            />
        </span>
    );
}
