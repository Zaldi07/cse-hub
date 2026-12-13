import { animate, motion, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export type AnimatedStatItem = {
    start?: number;
    end: number;
    prefix?: string;
    suffix?: string;
    decimalPlaces?: number;
    label: string;
    description?: string;
    image?: string;
    imageAlt?: string;
    customDuration?: number;
    customDelay?: number;
};

type StatVariant = 'editorial' | 'photo-card' | 'overlay';

type AnimatedStatsProps = {
    stats: readonly AnimatedStatItem[];
    variant?: StatVariant;
    className?: string;
    numberDuration?: number;
    numberStaggerDelay?: number;
    triggerOnce?: boolean;
};

type WordToken = {
    key: string;
    value: string;
    isWhitespace: boolean;
    wordIndex: number;
};

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

function tokenizeWords(text: string): WordToken[] {
    const parts = text.split(/(\s+)/u).filter((part) => part !== '');
    let wordIndex = 0;

    return parts.map((value, index) => {
        const isWhitespace = /^\s+$/u.test(value);
        const token: WordToken = {
            key: `${index}-${value}`,
            value,
            isWhitespace,
            wordIndex: isWhitespace ? -1 : wordIndex,
        };

        if (!isWhitespace) {
            wordIndex += 1;
        }

        return token;
    });
}

type AnimatedStatCardProps = {
    stat: AnimatedStatItem;
    index: number;
    variant: StatVariant;
    numberDuration: number;
    numberStaggerDelay: number;
    triggerOnce: boolean;
};

function AnimatedStatCard({
    stat,
    index,
    variant,
    numberDuration,
    numberStaggerDelay,
    triggerOnce,
}: AnimatedStatCardProps) {
    const cardRef = useRef<HTMLElement | null>(null);
    const inView = useInView(cardRef, { once: triggerOnce, amount: 0.35 });
    const prefersReducedMotion = useReducedMotion() ?? false;

    const start = stat.start ?? 0;
    const end = stat.end;
    const decimals = stat.decimalPlaces ?? 0;
    const prefix = stat.prefix ?? '';
    const suffix = stat.suffix ?? '';

    const [displayValue, setDisplayValue] = useState<number>(start);
    const [isComplete, setIsComplete] = useState<boolean>(false);

    useEffect(() => {
        if (!inView) {
            if (!triggerOnce) {
                const frameId = window.requestAnimationFrame(() => {
                    setDisplayValue(start);
                    setIsComplete(false);
                });

                return () => {
                    window.cancelAnimationFrame(frameId);
                };
            }

            return;
        }

        if (prefersReducedMotion) {
            const frameId = window.requestAnimationFrame(() => {
                setDisplayValue(end);
                setIsComplete(true);
            });

            return () => {
                window.cancelAnimationFrame(frameId);
            };
        }

        const duration =
            stat.customDuration !== undefined && stat.customDuration > 0
                ? stat.customDuration
                : numberDuration;
        const delay = (stat.customDelay ?? 0) + index * numberStaggerDelay;

        const controls = animate(start, end, {
            duration,
            delay,
            ease: EASE_OUT_EXPO,
            onUpdate: (latest) => {
                setDisplayValue(decimals === 0 ? Math.round(latest) : latest);
            },
            onComplete: () => {
                setDisplayValue(end);
                setIsComplete(true);
            },
        });

        return () => {
            controls.stop();
        };
    }, [
        inView,
        prefersReducedMotion,
        start,
        end,
        decimals,
        index,
        numberDuration,
        numberStaggerDelay,
        stat.customDuration,
        stat.customDelay,
        triggerOnce,
    ]);

    const formatter = useMemo(
        () =>
            new Intl.NumberFormat('id-ID', {
                minimumFractionDigits: decimals,
                maximumFractionDigits: decimals,
            }),
        [decimals],
    );

    const formattedDisplay = formatter.format(
        decimals === 0 ? Math.round(displayValue) : displayValue,
    );
    const formattedFinal = formatter.format(end);

    const description = stat.description ?? '';

    const tokens = useMemo(() => tokenizeWords(description), [description]);

    const revealAffix = prefersReducedMotion || isComplete;
    const revealContent = prefersReducedMotion || isComplete;

    if (variant === 'overlay') {
        return (
            <article
                ref={cardRef}
                className="flex flex-col"
                aria-label={`${stat.label}: ${prefix}${formattedFinal}${suffix}`}
            >
                <div aria-hidden="true" className="flex flex-col">
                    <div className="inline-flex items-baseline text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-[44px] lg:leading-none">
                        {prefix ? (
                            <motion.span
                                initial={false}
                                animate={
                                    revealAffix
                                        ? { opacity: 1, y: 0 }
                                        : { opacity: 0, y: '0.45em' }
                                }
                                transition={{
                                    duration: 0.45,
                                    delay: 0.02,
                                    ease: EASE_OUT_EXPO,
                                }}
                                className="mr-0.5 inline-block text-white/90 tabular-nums"
                            >
                                {prefix}
                            </motion.span>
                        ) : null}

                        <span className="inline-block tabular-nums">
                            {formattedDisplay}
                        </span>

                        {suffix ? (
                            <motion.span
                                initial={false}
                                animate={
                                    revealAffix
                                        ? { opacity: 1, y: 0 }
                                        : { opacity: 0, y: '0.45em' }
                                }
                                transition={{
                                    duration: 0.45,
                                    delay: 0.02,
                                    ease: EASE_OUT_EXPO,
                                }}
                                className="ml-0.5 inline-block text-white/90 tabular-nums"
                            >
                                {suffix}
                            </motion.span>
                        ) : null}
                    </div>

                    <motion.span
                        initial={false}
                        animate={
                            revealContent
                                ? { opacity: 1, y: 0 }
                                : { opacity: 0, y: 8 }
                        }
                        transition={{
                            duration: 0.45,
                            delay: 0.04,
                            ease: EASE_OUT_EXPO,
                        }}
                        className="mt-1.5 text-xs font-medium text-white/80 sm:text-sm"
                    >
                        {stat.label}
                    </motion.span>
                </div>
            </article>
        );
    }

    if (variant === 'photo-card') {
        return (
            <motion.article
                ref={cardRef}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                    duration: prefersReducedMotion ? 0 : 0.6,
                    delay: prefersReducedMotion ? 0 : index * 0.08,
                    ease: EASE_OUT_EXPO,
                }}
                aria-label={`${stat.label}: ${prefix}${formattedFinal}${suffix}${description ? `. ${description}` : ''}`}
                className="group relative h-60 w-full overflow-hidden rounded-2xl border border-border bg-zinc-950 sm:h-64"
            >
                {stat.image ? (
                    <img
                        src={stat.image}
                        alt={stat.imageAlt ?? stat.label}
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                ) : null}

                <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/15"
                />

                <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 flex flex-col p-5 sm:p-6"
                >
                    <div className="inline-flex items-baseline text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:leading-none">
                        {prefix ? (
                            <motion.span
                                initial={false}
                                animate={
                                    revealAffix
                                        ? { opacity: 1, y: 0 }
                                        : { opacity: 0, y: '0.45em' }
                                }
                                transition={{
                                    duration: 0.45,
                                    delay: 0.02,
                                    ease: EASE_OUT_EXPO,
                                }}
                                className="mr-0.5 inline-block text-white/90 tabular-nums"
                            >
                                {prefix}
                            </motion.span>
                        ) : null}

                        <span className="inline-block tabular-nums">
                            {formattedDisplay}
                        </span>

                        {suffix ? (
                            <motion.span
                                initial={false}
                                animate={
                                    revealAffix
                                        ? { opacity: 1, y: 0 }
                                        : { opacity: 0, y: '0.45em' }
                                }
                                transition={{
                                    duration: 0.45,
                                    delay: 0.02,
                                    ease: EASE_OUT_EXPO,
                                }}
                                className="ml-0.5 inline-block text-white/95 tabular-nums"
                            >
                                {suffix}
                            </motion.span>
                        ) : null}
                    </div>

                    <motion.h3
                        initial={false}
                        animate={
                            revealContent
                                ? { opacity: 1, y: 0 }
                                : { opacity: 0, y: 8 }
                        }
                        transition={{
                            duration: 0.45,
                            delay: 0.04,
                            ease: EASE_OUT_EXPO,
                        }}
                        className="mt-2.5 text-base font-semibold tracking-tight text-white"
                    >
                        {stat.label}
                    </motion.h3>

                    <p className="mt-1 text-[13px] leading-snug text-white/80">
                        {prefersReducedMotion
                            ? description
                            : tokens.map((token) =>
                                  token.isWhitespace ? (
                                      <span
                                          key={token.key}
                                          className="whitespace-pre-wrap"
                                      >
                                          {token.value}
                                      </span>
                                  ) : (
                                      <motion.span
                                          key={token.key}
                                          initial={false}
                                          animate={
                                              revealContent
                                                  ? { opacity: 1, y: 0 }
                                                  : {
                                                        opacity: 0,
                                                        y: '0.5em',
                                                    }
                                          }
                                          transition={{
                                              duration: 0.45,
                                              delay:
                                                  0.08 +
                                                  token.wordIndex * 0.025,
                                              ease: EASE_OUT_EXPO,
                                          }}
                                          className="inline-block"
                                      >
                                          {token.value}
                                      </motion.span>
                                  ),
                              )}
                    </p>
                </div>
            </motion.article>
        );
    }

    return (
        <article
            ref={cardRef}
            className="flex flex-col"
            aria-label={`${stat.label}: ${prefix}${formattedFinal}${suffix}. ${stat.description}`}
        >
            <div aria-hidden="true" className="flex flex-col">
                <div className="inline-flex items-baseline text-4xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[52px] lg:leading-none">
                    {prefix ? (
                        <motion.span
                            initial={false}
                            animate={
                                revealAffix
                                    ? { opacity: 1, y: 0 }
                                    : { opacity: 0, y: '0.45em' }
                            }
                            transition={{
                                duration: 0.45,
                                delay: 0.02,
                                ease: EASE_OUT_EXPO,
                            }}
                            className="mr-0.5 inline-block text-muted-foreground tabular-nums"
                        >
                            {prefix}
                        </motion.span>
                    ) : null}

                    <span className="inline-block tabular-nums">
                        {formattedDisplay}
                    </span>

                    {suffix ? (
                        <motion.span
                            initial={false}
                            animate={
                                revealAffix
                                    ? { opacity: 1, y: 0 }
                                    : { opacity: 0, y: '0.45em' }
                            }
                            transition={{
                                duration: 0.45,
                                delay: 0.02,
                                ease: EASE_OUT_EXPO,
                            }}
                            className="ml-0.5 inline-block text-muted-foreground tabular-nums"
                        >
                            {suffix}
                        </motion.span>
                    ) : null}
                </div>

                <motion.h3
                    initial={false}
                    animate={
                        revealContent
                            ? { opacity: 1, y: 0 }
                            : { opacity: 0, y: 8 }
                    }
                    transition={{
                        duration: 0.45,
                        delay: 0.04,
                        ease: EASE_OUT_EXPO,
                    }}
                    className="mt-4 text-sm font-semibold text-foreground"
                >
                    {stat.label}
                </motion.h3>

                <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                    {prefersReducedMotion
                        ? description
                        : tokens.map((token) =>
                              token.isWhitespace ? (
                                  <span
                                      key={token.key}
                                      className="whitespace-pre-wrap"
                                  >
                                      {token.value}
                                  </span>
                              ) : (
                                  <motion.span
                                      key={token.key}
                                      initial={false}
                                      animate={
                                          revealContent
                                              ? { opacity: 1, y: 0 }
                                              : { opacity: 0, y: '0.5em' }
                                      }
                                      transition={{
                                          duration: 0.45,
                                          delay: 0.08 + token.wordIndex * 0.025,
                                          ease: EASE_OUT_EXPO,
                                      }}
                                      className="inline-block"
                                  >
                                      {token.value}
                                  </motion.span>
                              ),
                          )}
                </p>
            </div>
        </article>
    );
}

const variantContainerClasses: Record<StatVariant, string> = {
    editorial: 'grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4 lg:gap-x-12',
    'photo-card': 'grid grid-cols-1 gap-5 md:grid-cols-3',
    overlay: 'flex flex-wrap items-end gap-8 sm:gap-12',
};

export function AnimatedStats({
    stats,
    variant = 'editorial',
    className,
    numberDuration = 1.25,
    numberStaggerDelay = 0.08,
    triggerOnce = true,
}: AnimatedStatsProps) {
    return (
        <div className={cn(variantContainerClasses[variant], className)}>
            {stats.map((stat, index) => (
                <AnimatedStatCard
                    key={stat.label}
                    stat={stat}
                    index={index}
                    variant={variant}
                    numberDuration={numberDuration}
                    numberStaggerDelay={numberStaggerDelay}
                    triggerOnce={triggerOnce}
                />
            ))}
        </div>
    );
}
