import { Link } from '@inertiajs/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent, ReactNode } from 'react';
import { SectionHeading } from '@/components/cse/section-heading';
import { TalentCard } from '@/components/cse/talent-card';
import type { TalentProfile } from '@/components/cse/talent-card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type TalentCarouselProps = {
    profiles: TalentProfile[];
    directoryHref: string;
    heading?: ReactNode;
    ariaLabel?: string;
    description?: string;
};

function getVisibleCount(): number {
    if (typeof window === 'undefined') {
        return 4;
    }

    if (window.innerWidth < 640) {
        return 1;
    }

    if (window.innerWidth < 1024) {
        return 2;
    }

    return 4;
}

export function TalentCarousel({
    profiles,
    directoryHref,
    heading = (
        <>
            Talent <span className="text-primary">Hub</span>
        </>
    ),
    ariaLabel = 'Talent Hub',
    description = 'Direktori mahasiswa dan alumni berdasarkan karya, keahlian, dan prestasi.',
}: TalentCarouselProps) {
    const viewportRef = useRef<HTMLDivElement | null>(null);
    const pointerStartXRef = useRef<number | null>(null);
    const activePointerIdRef = useRef<number | null>(null);

    const [visibleCount, setVisibleCount] = useState<number>(getVisibleCount);
    const [currentIndex, setCurrentIndex] = useState<number>(0);
    const [dragOffsetPx, setDragOffsetPx] = useState<number>(0);
    const [isDragging, setIsDragging] = useState<boolean>(false);

    const maxIndex = Math.max(0, profiles.length - visibleCount);
    const clampedIndex = Math.min(currentIndex, maxIndex);

    useEffect(() => {
        const handleResize = (): void => {
            const nextVisible = getVisibleCount();
            setVisibleCount(nextVisible);
            setCurrentIndex((prev) =>
                Math.min(prev, Math.max(0, profiles.length - nextVisible)),
            );
        };

        handleResize();
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, [profiles.length]);

    const goTo = (nextIndex: number): void => {
        setCurrentIndex(Math.max(0, Math.min(nextIndex, maxIndex)));
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            goTo(clampedIndex - 1);
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            goTo(clampedIndex + 1);
        }
    };

    const handlePointerDown = (event: PointerEvent<HTMLDivElement>): void => {
        const target = event.target as HTMLElement | null;
        if (target?.closest('a, button')) {
            return;
        }

        pointerStartXRef.current = event.clientX;
        activePointerIdRef.current = event.pointerId;
        setIsDragging(true);
        event.currentTarget.setPointerCapture(event.pointerId);
    };

    const handlePointerMove = (event: PointerEvent<HTMLDivElement>): void => {
        if (
            !isDragging ||
            pointerStartXRef.current === null ||
            activePointerIdRef.current !== event.pointerId
        ) {
            return;
        }

        const delta = event.clientX - pointerStartXRef.current;
        const atStart = clampedIndex === 0 && delta > 0;
        const atEnd = clampedIndex >= maxIndex && delta < 0;

        setDragOffsetPx(atStart || atEnd ? delta * 0.25 : delta);
    };

    const finishDrag = (event: PointerEvent<HTMLDivElement>): void => {
        if (
            !isDragging ||
            pointerStartXRef.current === null ||
            activePointerIdRef.current !== event.pointerId
        ) {
            return;
        }

        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
        }

        if (dragOffsetPx < -48 && clampedIndex < maxIndex) {
            goTo(clampedIndex + 1);
        } else if (dragOffsetPx > 48 && clampedIndex > 0) {
            goTo(clampedIndex - 1);
        }

        pointerStartXRef.current = null;
        activePointerIdRef.current = null;
        setDragOffsetPx(0);
        setIsDragging(false);
    };

    const totalSteps = maxIndex + 1;

    return (
        <div
            tabIndex={0}
            onKeyDown={handleKeyDown}
            aria-roledescription="carousel"
            aria-label={ariaLabel}
            className="flex flex-col gap-7 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
        >
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <SectionHeading title={heading} subtitle={description} />

                <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            disabled={clampedIndex === 0}
                            onClick={() => goTo(clampedIndex - 1)}
                            aria-label="Profil mahasiswa sebelumnya"
                            className="rounded-full"
                        >
                            <ChevronLeft className="size-4" />
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            disabled={clampedIndex >= maxIndex}
                            onClick={() => goTo(clampedIndex + 1)}
                            aria-label="Profil mahasiswa berikutnya"
                            className="rounded-full"
                        >
                            <ChevronRight className="size-4" />
                        </Button>
                    </div>

                    <Button
                        asChild
                        className="rounded-full px-5 py-2.5 text-[13px] font-semibold"
                    >
                        <Link href={directoryHref}>
                            Lihat Semua Profil
                            <ArrowRight
                                className="size-3.5"
                                aria-hidden="true"
                            />
                        </Link>
                    </Button>
                </div>
            </div>

            <div
                ref={viewportRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={finishDrag}
                onPointerCancel={finishDrag}
                className={cn(
                    '-mx-2.5 overflow-hidden py-1',
                    isDragging ? 'cursor-grabbing' : 'cursor-grab',
                )}
            >
                <div
                    className={cn(
                        'flex will-change-transform select-none',
                        !isDragging &&
                            'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                    )}
                    style={{
                        transform: `translate3d(calc(-${clampedIndex} * (100% / ${visibleCount}) + ${dragOffsetPx}px), 0, 0)`,
                    }}
                >
                    {profiles.map((talent) => (
                        <div
                            key={talent.id}
                            className="shrink-0 px-2.5"
                            style={{ width: `${100 / visibleCount}%` }}
                        >
                            <TalentCard profile={talent} className="h-full" />
                        </div>
                    ))}
                </div>
            </div>

            {totalSteps > 1 && (
                <div
                    className="flex items-center justify-center gap-2"
                    role="tablist"
                    aria-label="Halaman daftar talenta"
                >
                    {Array.from({ length: totalSteps }).map((_, index) => {
                        const isActive = index === clampedIndex;

                        return (
                            <button
                                key={index}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                aria-label={`Halaman talenta ${index + 1}`}
                                onClick={() => goTo(index)}
                                className={cn(
                                    'h-1.5 rounded-full transition-all duration-300',
                                    isActive
                                        ? 'w-6 bg-foreground'
                                        : 'w-1.5 bg-border hover:bg-muted-foreground/60',
                                )}
                            />
                        );
                    })}
                </div>
            )}
        </div>
    );
}
