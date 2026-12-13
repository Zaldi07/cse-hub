import {
    motion,
    useInView,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from 'motion/react';
import { useRef } from 'react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

type ScrollRevealProps = {
    children: ReactNode;
    className?: string;
    delay?: number;
    y?: number;
    duration?: number;
    amount?: number;
    once?: boolean;
};

export function ScrollReveal({
    children,
    className,
    delay = 0,
    y = 20,
    duration = 0.65,
    amount = 0.1,
    once = false,
}: ScrollRevealProps) {
    const prefersReducedMotion = useReducedMotion() ?? false;

    return (
        <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once, amount }}
            transition={{
                duration: prefersReducedMotion ? 0 : duration,
                delay: prefersReducedMotion ? 0 : delay,
                ease: EASE_OUT_EXPO,
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

type MaskedLineRevealProps = {
    children: ReactNode;
    className?: string;
    delay?: number;
    duration?: number;
    once?: boolean;
};

export function MaskedLineReveal({
    children,
    className,
    delay = 0,
    duration = 0.7,
    once = false,
}: MaskedLineRevealProps) {
    const containerRef = useRef<HTMLSpanElement | null>(null);
    const isInView = useInView(containerRef, { once, amount: 0.1 });
    const prefersReducedMotion = useReducedMotion() ?? false;

    return (
        <span ref={containerRef} className="block overflow-hidden pb-0.5">
            <motion.span
                initial={
                    prefersReducedMotion ? false : { y: '100%', opacity: 0 }
                }
                animate={
                    prefersReducedMotion || isInView
                        ? { y: '0%', opacity: 1 }
                        : { y: '100%', opacity: 0 }
                }
                transition={{
                    duration: prefersReducedMotion ? 0 : duration,
                    delay: prefersReducedMotion ? 0 : delay,
                    ease: EASE_OUT_EXPO,
                }}
                className={cn('block', className)}
            >
                {children}
            </motion.span>
        </span>
    );
}

type ParallaxImageProps = {
    src: string;
    alt: string;
    className?: string;
    imgClassName?: string;
    offsetPercent?: number;
};

export function ParallaxImage({
    src,
    alt,
    className,
    imgClassName,
    offsetPercent = 7,
}: ParallaxImageProps) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const prefersReducedMotion = useReducedMotion() ?? false;

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start'],
    });
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 120,
        damping: 24,
        mass: 0.25,
    });
    const y = useTransform(
        smoothProgress,
        [0, 1],
        [`-${offsetPercent}%`, `${offsetPercent}%`],
    );

    return (
        <div ref={containerRef} className={cn('overflow-hidden', className)}>
            <motion.img
                src={src}
                alt={alt}
                style={prefersReducedMotion ? undefined : { y }}
                className={cn('size-full scale-110 object-cover', imgClassName)}
            />
        </div>
    );
}
