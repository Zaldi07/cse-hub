import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import {
    BadgeCheck,
    Download,
    ExternalLink,
    Github,
    MessageSquare,
    Trash2,
} from 'lucide-react';
import type { FormEvent } from 'react';
import { StatusBadge } from '@/components/cse/status-badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { login } from '@/routes';
import profile from '@/routes/profile';
import reviewsRoutes from '@/routes/reviews';
import worksRoutes from '@/routes/works';
import type { ReviewItem, SkillItem, WorkItem } from '@/types';

type WorkDetail = WorkItem & {
    user: NonNullable<WorkItem['user']> & {
        skills?: SkillItem[];
    };
    reviews: ReviewItem[];
};

type WorkShowProps = {
    work: WorkDetail;
    canDownload: boolean;
    canReview: boolean;
};

export default function WorkShow({
    work,
    canDownload,
    canReview,
}: WorkShowProps) {
    const { auth } = usePage().props;

    const reviewForm = useForm({
        rating: '5',
        comment: '',
    });

    const submitReview = (event: FormEvent): void => {
        event.preventDefault();
        reviewForm.post(reviewsRoutes.store.url(work.slug), {
            onSuccess: () => reviewForm.reset('comment'),
        });
    };

    return (
        <>
            <Head title={`${work.title} | CSE.hub`} />

            <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-12">
                <div className="mb-6 flex items-center gap-2 text-xs text-muted-foreground">
                    <Link
                        href={worksRoutes.index()}
                        className="transition-colors hover:text-foreground"
                    >
                        Katalog Karya
                    </Link>
                    <span>›</span>
                    <span className="truncate font-medium text-foreground">
                        {work.title}
                    </span>
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <div className="space-y-6 lg:col-span-8">
                        <div className="overflow-hidden rounded-2xl border border-border bg-muted">
                            <img
                                src={
                                    work.thumbnail_path ??
                                    '/images/tumbnail/algovist.png'
                                }
                                alt={work.title}
                                className="aspect-16/10 w-full object-cover"
                            />
                        </div>

                        <Tabs defaultValue="deskripsi">
                            <TabsList>
                                <TabsTrigger value="deskripsi">
                                    Deskripsi
                                </TabsTrigger>
                                <TabsTrigger value="ulasan">
                                    Ulasan ({work.reviews.length})
                                </TabsTrigger>
                            </TabsList>

                            <TabsContent value="deskripsi" className="mt-4">
                                <Card>
                                    <CardContent className="space-y-4 pt-6">
                                        {work.summary ? (
                                            <p className="text-sm font-medium text-foreground">
                                                {work.summary}
                                            </p>
                                        ) : null}
                                        <div className="text-sm leading-relaxed whitespace-pre-line text-muted-foreground">
                                            {work.description}
                                        </div>
                                        {work.curation_note ? (
                                            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-800 dark:text-emerald-300">
                                                <strong>
                                                    Catatan Kurasi Dosen:
                                                </strong>{' '}
                                                {work.curation_note}
                                            </div>
                                        ) : null}
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent
                                value="ulasan"
                                className="mt-4 space-y-5"
                            >
                                {canReview ? (
                                    <Card>
                                        <CardContent className="pt-6">
                                            <form
                                                onSubmit={submitReview}
                                                className="space-y-3"
                                            >
                                                <div className="flex items-center justify-between gap-3">
                                                    <Label htmlFor="review_comment">
                                                        Tulis Ulasan &amp;
                                                        Masukan
                                                    </Label>
                                                    <Select
                                                        value={
                                                            reviewForm.data
                                                                .rating
                                                        }
                                                        onValueChange={(val) =>
                                                            reviewForm.setData(
                                                                'rating',
                                                                val,
                                                            )
                                                        }
                                                    >
                                                        <SelectTrigger className="w-32">
                                                            <SelectValue />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            <SelectItem value="5">
                                                                5 Bintang
                                                            </SelectItem>
                                                            <SelectItem value="4">
                                                                4 Bintang
                                                            </SelectItem>
                                                            <SelectItem value="3">
                                                                3 Bintang
                                                            </SelectItem>
                                                            <SelectItem value="2">
                                                                2 Bintang
                                                            </SelectItem>
                                                            <SelectItem value="1">
                                                                1 Bintang
                                                            </SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </div>
                                                <Textarea
                                                    id="review_comment"
                                                    rows={3}
                                                    required
                                                    value={
                                                        reviewForm.data.comment
                                                    }
                                                    onChange={(e) =>
                                                        reviewForm.setData(
                                                            'comment',
                                                            e.target.value,
                                                        )
                                                    }
                                                    placeholder="Bagikan pengalaman pemanfaatan media ini di kelas atau masukan akademik..."
                                                />
                                                <div className="flex justify-end">
                                                    <Button
                                                        type="submit"
                                                        size="sm"
                                                        disabled={
                                                            reviewForm.processing
                                                        }
                                                    >
                                                        Kirim Ulasan
                                                    </Button>
                                                </div>
                                            </form>
                                        </CardContent>
                                    </Card>
                                ) : (
                                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-4">
                                        <p className="text-xs text-muted-foreground">
                                            Masuk terlebih dahulu untuk menulis
                                            ulasan pemanfaatan karya.
                                        </p>
                                        <Button asChild size="sm">
                                            <Link href={login()}>Masuk</Link>
                                        </Button>
                                    </div>
                                )}

                                <div className="space-y-3">
                                    {work.reviews.length === 0 ? (
                                        <div className="rounded-xl border border-dashed border-border p-8 text-center text-xs text-muted-foreground">
                                            <MessageSquare className="mx-auto mb-2 size-5 opacity-60" />
                                            Belum ada ulasan untuk karya ini.
                                        </div>
                                    ) : (
                                        work.reviews.map((review) => (
                                            <Card key={review.id}>
                                                <CardContent className="flex items-start justify-between gap-3 pt-5">
                                                    <div className="space-y-1.5">
                                                        <div className="flex flex-wrap items-center gap-2">
                                                            <span className="text-sm font-semibold text-foreground">
                                                                {
                                                                    review.user
                                                                        ?.name
                                                                }
                                                            </span>
                                                            {review.is_academic ? (
                                                                <Badge
                                                                    variant="secondary"
                                                                    className="text-[10px]"
                                                                >
                                                                    Ulasan Dosen
                                                                </Badge>
                                                            ) : null}
                                                            <span className="font-mono text-xs text-amber-600 dark:text-amber-400">
                                                                ★{' '}
                                                                {review.rating}
                                                                /5
                                                            </span>
                                                        </div>
                                                        <p className="text-xs leading-relaxed text-muted-foreground">
                                                            {review.comment}
                                                        </p>
                                                    </div>

                                                    {auth.user &&
                                                    (auth.user.id ===
                                                        review.user?.id ||
                                                        auth.user.role ===
                                                            'admin') ? (
                                                        <Button
                                                            type="button"
                                                            variant="ghost"
                                                            size="icon"
                                                            className="size-7 text-destructive hover:text-destructive"
                                                            onClick={() =>
                                                                router.delete(
                                                                    reviewsRoutes.destroy.url(
                                                                        review.id,
                                                                    ),
                                                                )
                                                            }
                                                        >
                                                            <Trash2 className="size-3.5" />
                                                        </Button>
                                                    ) : null}
                                                </CardContent>
                                            </Card>
                                        ))
                                    )}
                                </div>
                            </TabsContent>
                        </Tabs>
                    </div>

                    <aside className="self-start lg:sticky lg:top-20 lg:col-span-4">
                        <Card>
                            <CardContent className="space-y-5 pt-6">
                                <div className="flex flex-wrap items-center gap-2">
                                    {work.category ? (
                                        <Badge variant="secondary">
                                            {work.category.name}
                                        </Badge>
                                    ) : null}
                                    {work.status !== 'approved' ? (
                                        <StatusBadge
                                            variant={
                                                work.status === 'rejected'
                                                    ? 'rejected'
                                                    : 'pending'
                                            }
                                        >
                                            {work.status === 'rejected'
                                                ? 'Perlu Revisi'
                                                : 'Menunggu Persetujuan'}
                                        </StatusBadge>
                                    ) : work.is_thesis ? (
                                        <StatusBadge
                                            variant="approved"
                                            showCheck
                                        >
                                            Media Skripsi Disetujui
                                        </StatusBadge>
                                    ) : (
                                        <StatusBadge
                                            variant="approved"
                                            showCheck
                                        >
                                            Disetujui Pembimbing
                                        </StatusBadge>
                                    )}
                                </div>

                                <h1 className="text-xl font-semibold tracking-tight text-foreground">
                                    {work.title}
                                </h1>

                                <div className="grid grid-cols-3 gap-2 border-y border-border/70 py-3 text-center">
                                    <div>
                                        <span className="block font-mono text-base font-semibold tabular-nums">
                                            {work.downloads_count}
                                        </span>
                                        <span className="text-[11px] text-muted-foreground">
                                            Unduhan
                                        </span>
                                    </div>
                                    <div>
                                        <span className="block font-mono text-base font-semibold tabular-nums">
                                            {work.reviews.length}
                                        </span>
                                        <span className="text-[11px] text-muted-foreground">
                                            Ulasan
                                        </span>
                                    </div>
                                    <div>
                                        <span className="block font-mono text-base font-semibold tabular-nums">
                                            {work.github_stars}
                                        </span>
                                        <span className="text-[11px] text-muted-foreground">
                                            Stars
                                        </span>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    {canDownload ? (
                                        <Button asChild className="w-full">
                                            <a
                                                href={worksRoutes.download.url(
                                                    work.slug,
                                                )}
                                            >
                                                <Download className="mr-2 size-4" />
                                                Unduh Media Pembelajaran
                                            </a>
                                        </Button>
                                    ) : (
                                        <Button asChild className="w-full">
                                            <Link href={login()}>
                                                <Download className="mr-2 size-4" />
                                                Masuk untuk Mengunduh
                                            </Link>
                                        </Button>
                                    )}

                                    <div className="grid grid-cols-2 gap-2">
                                        {work.demo_url ? (
                                            <Button
                                                asChild
                                                variant="outline"
                                                size="sm"
                                            >
                                                <a
                                                    href={work.demo_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    <ExternalLink className="mr-1.5 size-3.5" />
                                                    Demo
                                                </a>
                                            </Button>
                                        ) : null}
                                        {work.repo_url ? (
                                            <Button
                                                asChild
                                                variant="outline"
                                                size="sm"
                                            >
                                                <a
                                                    href={work.repo_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    <Github className="mr-1.5 size-3.5" />
                                                    GitHub
                                                </a>
                                            </Button>
                                        ) : null}
                                    </div>
                                </div>

                                <div className="border-t border-border/70 pt-4">
                                    <p className="mb-2.5 text-xs font-semibold text-muted-foreground uppercase">
                                        Pembuat Karya
                                    </p>
                                    <Link
                                        href={profile.show.url(
                                            work.user.username ??
                                                String(work.user.id),
                                        )}
                                        className="flex items-center gap-3 rounded-lg border border-border p-3 transition-colors hover:bg-muted/50"
                                    >
                                        <Avatar className="size-10 rounded-lg">
                                            <AvatarImage
                                                src={
                                                    work.user.avatar ??
                                                    undefined
                                                }
                                                alt={work.user.name}
                                            />
                                            <AvatarFallback className="rounded-lg text-xs">
                                                {work.user.name
                                                    .slice(0, 2)
                                                    .toUpperCase()}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="min-w-0 flex-1">
                                            <div className="flex items-center gap-1">
                                                <span className="truncate text-sm font-semibold text-foreground">
                                                    {work.user.name}
                                                </span>
                                                {work.user.is_verified ? (
                                                    <BadgeCheck className="size-3.5 shrink-0 text-primary" />
                                                ) : null}
                                            </div>
                                            <p className="truncate font-mono text-[11px] text-muted-foreground">
                                                {work.user.nim
                                                    ? `NIM ${work.user.nim}`
                                                    : 'Pilkom UPI'}
                                            </p>
                                        </div>
                                    </Link>

                                    {work.supervisor ? (
                                        <div className="mt-3 rounded-lg bg-muted/50 px-3 py-2 text-xs">
                                            <span className="text-muted-foreground">
                                                Dosen Pembimbing:{' '}
                                            </span>
                                            <span className="font-medium text-foreground">
                                                {work.supervisor.name}
                                            </span>
                                        </div>
                                    ) : null}
                                </div>
                            </CardContent>
                        </Card>
                    </aside>
                </div>
            </section>
        </>
    );
}
