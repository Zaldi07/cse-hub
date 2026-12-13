import { ArrowRight } from 'lucide-react';
import {
    motion,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from 'motion/react';
import { useRef } from 'react';

export function HeroSection() {
    const sectionRef = useRef<HTMLElement | null>(null);
    const prefersReducedMotion = useReducedMotion() ?? false;

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start start', 'end start'],
    });
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 160,
        damping: 30,
        mass: 0.2,
    });

    const imageY = useTransform(smoothProgress, [0, 1], ['0%', '12%']);
    const imageScale = useTransform(smoothProgress, [0, 1], [1, 1.08]);
    const contentY = useTransform(smoothProgress, [0, 1], [0, -72]);
    const contentOpacity = useTransform(smoothProgress, [0, 0.85], [1, 0.2]);

    return (
        <section
            id="beranda"
            ref={sectionRef}
            className="relative isolate flex min-h-svh scroll-mt-0 items-end overflow-hidden bg-primary"
        >
            <motion.img
                src="/images/landing/hero-students.jpg"
                alt="Mahasiswa Program Studi Pendidikan Ilmu Komputer FPMIPA UPI berkolaborasi dengan laptop"
                style={
                    prefersReducedMotion
                        ? undefined
                        : { y: imageY, scale: imageScale }
                }
                className="pointer-events-none absolute inset-x-0 -top-[18%] -z-20 h-[136%] w-full object-cover object-center will-change-transform"
            />
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10"
                style={{
                    background:
                        'linear-gradient(180deg, color-mix(in oklch, var(--chart-5) 55%, transparent) 0%, color-mix(in oklch, var(--primary) 16%, transparent) 18%, color-mix(in oklch, var(--primary) 26%, transparent) 42%, color-mix(in oklch, var(--primary) 72%, transparent) 68%, color-mix(in oklch, var(--chart-3) 90%, transparent) 86%, var(--chart-5) 100%)',
                }}
            />

            <motion.div
                style={
                    prefersReducedMotion
                        ? undefined
                        : { y: contentY, opacity: contentOpacity }
                }
                className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 pt-36 pb-12 will-change-transform lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:pb-16"
            >
                <motion.h1
                    initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 20 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: prefersReducedMotion ? 0 : 0.7,
                        delay: prefersReducedMotion ? 0 : 0.06,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="max-w-3xl text-3xl font-normal tracking-[-0.03em] text-white sm:text-5xl lg:text-[54px] lg:leading-[1.12]"
                >
                    Karya &amp; Portofolio
                    <br />
                    Pendidikan Ilmu Komputer UPI
                </motion.h1>

                <motion.div
                    initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 20 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: prefersReducedMotion ? 0 : 0.7,
                        delay: prefersReducedMotion ? 0 : 0.18,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex flex-wrap items-center gap-3 pb-1"
                >
                    <a
                        href="#karya"
                        className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[13px] font-semibold text-zinc-950 shadow-xs transition-colors hover:bg-white/90"
                    >
                        Lihat Karya
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                    </a>
                    <a
                        href="#dampak"
                        className="inline-flex items-center rounded-full border border-white/30 bg-white/15 px-6 py-3 text-[13px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/25"
                    >
                        Dampak Karya
                    </a>
                </motion.div>
            </motion.div>
        </section>
    );
}
