import { Head, Link, router, useForm } from '@inertiajs/react';
import {
    AlertCircle,
    Award,
    BadgeCheck,
    Briefcase,
    Download,
    ExternalLink,
    FileText,
    FolderGit2,
    Github,
    Globe,
    GraduationCap,
    Linkedin,
    MapPin,
    Pencil,
    Plus,
    RefreshCw,
    Star,
    Trash2,
    Users,
} from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { EmptyState } from '@/components/cse/empty-state';
import {
    formatMonthYear,
    OrganizationsTab,
    WorkExperiencesTab,
} from '@/components/cse/profile-experience-tabs';
import { StatusBadge } from '@/components/cse/status-badge';
import type { StatusVariant } from '@/components/cse/status-badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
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
import mahasiswa from '@/routes/mahasiswa';
import opportunities from '@/routes/opportunities';
import talent from '@/routes/talent';
import worksRoutes from '@/routes/works';
import type {
    AchievementItem,
    ApplicationItem,
    CategoryItem,
    OrganizationItem,
    SkillItem,
    SupervisorOption,
    User,
    WorkExperienceItem,
    WorkItem,
    WorkType,
} from '@/types';

type ProfileUser = User & {
    skills: SkillItem[];
};

type TalentShowProps = {
    profile: ProfileUser;
    works: WorkItem[];
    achievements: AchievementItem[];
    workExperiences: WorkExperienceItem[];
    organizations: OrganizationItem[];
    applications: ApplicationItem[];
    isOwner: boolean;
    categories: CategoryItem[];
    supervisors: SupervisorOption[];
    workTypes: { value: WorkType; label: string }[];
};

const curationVariantMap: Record<WorkItem['status'], StatusVariant> = {
    approved: 'approved',
    pending: 'pending',
    rejected: 'rejected',
};

const curationLabelMap: Record<WorkItem['status'], string> = {
    approved: 'Disetujui',
    pending: 'Menunggu Persetujuan',
    rejected: 'Perlu Revisi',
};

const verificationVariantMap: Record<
    AchievementItem['verification_status'],
    StatusVariant
> = {
    verified: 'approved',
    pending: 'pending',
    rejected: 'rejected',
};

const verificationLabelMap: Record<
    AchievementItem['verification_status'],
    string
> = {
    verified: 'Terverifikasi',
    pending: 'Menunggu',
    rejected: 'Ditolak',
};

const applicationVariantMap: Record<ApplicationItem['status'], StatusVariant> =
    {
        accepted: 'approved',
        reviewed: 'neutral',
        pending: 'pending',
        rejected: 'rejected',
    };

const applicationLabelMap: Record<ApplicationItem['status'], string> = {
    accepted: 'Diterima',
    reviewed: 'Ditinjau',
    pending: 'Menunggu',
    rejected: 'Ditolak',
};

function getInitials(name: string): string {
    return name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
}

export default function TalentShow({
    profile,
    works,
    achievements,
    workExperiences,
    organizations,
    applications,
    isOwner,
    categories,
    supervisors,
    workTypes,
}: TalentShowProps) {
    const [workDialogOpen, setWorkDialogOpen] = useState(false);
    const [editingWork, setEditingWork] = useState<WorkItem | null>(null);
    const [achievementDialogOpen, setAchievementDialogOpen] = useState(false);
    const [editingAchievement, setEditingAchievement] =
        useState<AchievementItem | null>(null);

    const totalDownloads = works.reduce(
        (sum, work) => sum + work.downloads_count,
        0,
    );

    const workForm = useForm<{
        title: string;
        category_id: string;
        supervisor_id: string;
        type: WorkType;
        is_thesis: boolean;
        summary: string;
        description: string;
        demo_url: string;
        repo_url: string;
        primary_language: string;
        thumbnail: File | null;
        media_file: File | null;
    }>({
        title: '',
        category_id: categories[0] ? String(categories[0].id) : '',
        supervisor_id: supervisors[0] ? String(supervisors[0].id) : '',
        type: 'aplikasi_web',
        is_thesis: false,
        summary: '',
        description: '',
        demo_url: '',
        repo_url: '',
        primary_language: '',
        thumbnail: null,
        media_file: null,
    });

    const achievementForm = useForm<{
        title: string;
        organizer: string;
        kind: 'prestasi' | 'sertifikasi';
        level: 'internasional' | 'nasional' | 'provinsi' | 'kampus';
        year: string;
        credential_url: string;
        certificate: File | null;
    }>({
        title: '',
        organizer: '',
        kind: 'prestasi',
        level: 'nasional',
        year: String(new Date().getFullYear()),
        credential_url: '',
        certificate: null,
    });

    const openCreateWork = (): void => {
        setEditingWork(null);
        workForm.reset();
        workForm.setData({
            title: '',
            category_id: categories[0] ? String(categories[0].id) : '',
            supervisor_id: supervisors[0] ? String(supervisors[0].id) : '',
            type: 'aplikasi_web',
            is_thesis: false,
            summary: '',
            description: '',
            demo_url: '',
            repo_url: '',
            primary_language: '',
            thumbnail: null,
            media_file: null,
        });
        setWorkDialogOpen(true);
    };

    const openEditWork = (work: WorkItem): void => {
        setEditingWork(work);
        workForm.setData({
            title: work.title,
            category_id: work.category
                ? String(work.category.id)
                : categories[0]
                  ? String(categories[0].id)
                  : '',
            supervisor_id: work.supervisor_id
                ? String(work.supervisor_id)
                : work.supervisor
                  ? String(work.supervisor.id)
                  : supervisors[0]
                    ? String(supervisors[0].id)
                    : '',
            type: work.type,
            is_thesis: work.is_thesis,
            summary: work.summary ?? '',
            description: work.description,
            demo_url: work.demo_url ?? '',
            repo_url: work.repo_url ?? '',
            primary_language: work.primary_language ?? '',
            thumbnail: null,
            media_file: null,
        });
        setWorkDialogOpen(true);
    };

    const submitWork = (event: FormEvent): void => {
        event.preventDefault();
        if (editingWork) {
            workForm.transform((data) => ({
                ...data,
                _method: 'patch',
            }));
            workForm.post(mahasiswa.works.update.url(editingWork.id), {
                forceFormData: true,
                onSuccess: () => {
                    setWorkDialogOpen(false);
                    setEditingWork(null);
                },
            });
        } else {
            workForm.transform((data) => data);
            workForm.post(mahasiswa.works.store.url(), {
                forceFormData: true,
                onSuccess: () => {
                    setWorkDialogOpen(false);
                },
            });
        }
    };

    const openCreateAchievement = (): void => {
        setEditingAchievement(null);
        achievementForm.setData({
            title: '',
            organizer: '',
            kind: 'prestasi',
            level: 'nasional',
            year: String(new Date().getFullYear()),
            credential_url: '',
            certificate: null,
        });
        setAchievementDialogOpen(true);
    };

    const openEditAchievement = (item: AchievementItem): void => {
        setEditingAchievement(item);
        achievementForm.setData({
            title: item.title,
            organizer: item.organizer,
            kind: item.kind,
            level: item.level,
            year: String(item.year),
            credential_url: item.credential_url ?? '',
            certificate: null,
        });
        setAchievementDialogOpen(true);
    };

    const submitAchievement = (event: FormEvent): void => {
        event.preventDefault();
        if (editingAchievement) {
            achievementForm.transform((data) => ({
                ...data,
                _method: 'patch',
            }));
            achievementForm.post(
                mahasiswa.achievements.update.url(editingAchievement.id),
                {
                    forceFormData: true,
                    onSuccess: () => {
                        setAchievementDialogOpen(false);
                        setEditingAchievement(null);
                    },
                },
            );
        } else {
            achievementForm.transform((data) => data);
            achievementForm.post(mahasiswa.achievements.store.url(), {
                forceFormData: true,
                onSuccess: () => {
                    setAchievementDialogOpen(false);
                },
            });
        }
    };

    return (
        <>
            <Head title={`${profile.name} | Portofolio CSE.hub`} />

            <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-12">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Link
                            href={talent.index()}
                            className="transition-colors hover:text-foreground"
                        >
                            Talent Hub
                        </Link>
                        <span>›</span>
                        <span className="font-medium text-foreground">
                            {profile.name}
                        </span>
                    </div>

                    {isOwner ? (
                        <div className="flex flex-wrap items-center gap-2">
                            <Button asChild variant="outline" size="sm">
                                <Link href={mahasiswa.profile.edit()}>
                                    <Pencil className="mr-1.5 size-3.5" />
                                    Edit Profil &amp; Keahlian
                                </Link>
                            </Button>
                            <Button asChild variant="outline" size="sm">
                                <Link href={mahasiswa.cv.show()}>
                                    <FileText className="mr-1.5 size-3.5" />
                                    Buat CV ATS
                                </Link>
                            </Button>
                            <Button
                                type="button"
                                size="sm"
                                onClick={openCreateWork}
                            >
                                <Plus className="mr-1.5 size-3.5" />
                                Tambah Karya
                            </Button>
                        </div>
                    ) : null}
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <div className="space-y-6 lg:col-span-8">
                        <Tabs defaultValue="karya" className="w-full">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <TabsList className="h-auto flex-wrap justify-start">
                                    <TabsTrigger value="karya">
                                        Karya ({works.length})
                                    </TabsTrigger>
                                    <TabsTrigger value="pengalaman">
                                        Pengalaman ({workExperiences.length})
                                    </TabsTrigger>
                                    <TabsTrigger value="organisasi">
                                        Organisasi ({organizations.length})
                                    </TabsTrigger>
                                    <TabsTrigger value="prestasi">
                                        Prestasi &amp; Sertifikasi (
                                        {achievements.length})
                                    </TabsTrigger>
                                    {isOwner ? (
                                        <TabsTrigger value="lamaran">
                                            Lamaran Asprak (
                                            {applications.length})
                                        </TabsTrigger>
                                    ) : null}
                                </TabsList>
                            </div>

                            <TabsContent value="karya" className="mt-4">
                                {works.length === 0 ? (
                                    <EmptyState
                                        icon={FolderGit2}
                                        title="Belum ada karya dipublikasikan"
                                        description={
                                            isOwner
                                                ? 'Unggah proyek aplikasi, desain UI/UX, atau media skripsi pertama Anda agar tampil di portofolio.'
                                                : 'Mahasiswa ini belum mempublikasikan karya ke portofolio.'
                                        }
                                        action={
                                            isOwner ? (
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    onClick={openCreateWork}
                                                >
                                                    <Plus className="mr-1.5 size-3.5" />
                                                    Tambah Karya Pertama
                                                </Button>
                                            ) : null
                                        }
                                    />
                                ) : (
                                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                        {works.map((work) => (
                                            <Card
                                                key={work.id}
                                                className="group overflow-hidden py-0"
                                            >
                                                <Link
                                                    href={worksRoutes.show.url(
                                                        work.slug,
                                                    )}
                                                    className="block aspect-16/10 w-full overflow-hidden border-b border-border bg-muted"
                                                >
                                                    <img
                                                        src={
                                                            work.thumbnail_path ??
                                                            '/images/tumbnail/algovist.png'
                                                        }
                                                        alt={work.title}
                                                        className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                                    />
                                                </Link>
                                                <CardContent className="flex flex-col gap-3 p-4">
                                                    <div className="flex items-start justify-between gap-2">
                                                        <div className="min-w-0">
                                                            <div className="flex flex-wrap items-center gap-1.5">
                                                                {work.category ? (
                                                                    <Badge
                                                                        variant="secondary"
                                                                        className="text-[11px]"
                                                                    >
                                                                        {
                                                                            work
                                                                                .category
                                                                                .name
                                                                        }
                                                                    </Badge>
                                                                ) : null}
                                                                {(work.is_thesis ||
                                                                    isOwner) && (
                                                                    <StatusBadge
                                                                        variant={
                                                                            curationVariantMap[
                                                                                work
                                                                                    .status
                                                                            ]
                                                                        }
                                                                        showCheck={
                                                                            work.status ===
                                                                            'approved'
                                                                        }
                                                                    >
                                                                        {
                                                                            curationLabelMap[
                                                                                work
                                                                                    .status
                                                                            ]
                                                                        }
                                                                    </StatusBadge>
                                                                )}
                                                            </div>
                                                            <Link
                                                                href={worksRoutes.show.url(
                                                                    work.slug,
                                                                )}
                                                                className="mt-2 block truncate text-base font-semibold text-foreground hover:text-primary"
                                                            >
                                                                {work.title}
                                                            </Link>
                                                            {work.supervisor ? (
                                                                <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                                                                    Pembimbing:{' '}
                                                                    {
                                                                        work
                                                                            .supervisor
                                                                            .name
                                                                    }
                                                                </p>
                                                            ) : null}
                                                        </div>
                                                    </div>

                                                    {work.summary ? (
                                                        <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                                                            {work.summary}
                                                        </p>
                                                    ) : null}

                                                    {isOwner &&
                                                    work.status ===
                                                        'rejected' &&
                                                    work.curation_note ? (
                                                        <Alert variant="destructive">
                                                            <AlertCircle className="size-4" />
                                                            <AlertTitle className="text-xs">
                                                                Catatan Revisi
                                                                Dosen
                                                            </AlertTitle>
                                                            <AlertDescription className="text-xs">
                                                                {
                                                                    work.curation_note
                                                                }
                                                            </AlertDescription>
                                                        </Alert>
                                                    ) : null}

                                                    <div className="flex items-center justify-between border-t border-border/70 pt-3 text-xs text-muted-foreground">
                                                        <div className="flex items-center gap-3 font-mono tabular-nums">
                                                            <span className="inline-flex items-center gap-1">
                                                                <Download className="size-3.5" />
                                                                {
                                                                    work.downloads_count
                                                                }
                                                            </span>
                                                            {work.github_stars >
                                                            0 ? (
                                                                <span className="inline-flex items-center gap-1">
                                                                    <Star className="size-3.5" />
                                                                    {
                                                                        work.github_stars
                                                                    }
                                                                </span>
                                                            ) : null}
                                                            {work.primary_language ? (
                                                                <span>
                                                                    {
                                                                        work.primary_language
                                                                    }
                                                                </span>
                                                            ) : null}
                                                        </div>

                                                        {isOwner ? (
                                                            <div className="flex items-center gap-1">
                                                                {work.repo_url ? (
                                                                    <Button
                                                                        type="button"
                                                                        variant="ghost"
                                                                        size="icon"
                                                                        className="size-7"
                                                                        title="Sinkronkan metadata GitHub"
                                                                        onClick={() =>
                                                                            router.post(
                                                                                mahasiswa.works.syncGithub.url(
                                                                                    work.id,
                                                                                ),
                                                                            )
                                                                        }
                                                                    >
                                                                        <RefreshCw className="size-3.5" />
                                                                    </Button>
                                                                ) : null}
                                                                <Button
                                                                    type="button"
                                                                    variant="ghost"
                                                                    size="icon"
                                                                    className="size-7"
                                                                    title="Edit karya"
                                                                    onClick={() =>
                                                                        openEditWork(
                                                                            work,
                                                                        )
                                                                    }
                                                                >
                                                                    <Pencil className="size-3.5" />
                                                                </Button>
                                                                <Button
                                                                    type="button"
                                                                    variant="ghost"
                                                                    size="icon"
                                                                    className="size-7 text-destructive hover:text-destructive"
                                                                    title="Hapus karya"
                                                                    onClick={() => {
                                                                        if (
                                                                            window.confirm(
                                                                                'Hapus karya ini dari portofolio?',
                                                                            )
                                                                        ) {
                                                                            router.delete(
                                                                                mahasiswa.works.destroy.url(
                                                                                    work.id,
                                                                                ),
                                                                            );
                                                                        }
                                                                    }}
                                                                >
                                                                    <Trash2 className="size-3.5" />
                                                                </Button>
                                                            </div>
                                                        ) : null}
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                )}
                            </TabsContent>

                            <TabsContent
                                value="prestasi"
                                className="mt-4 space-y-4"
                            >
                                {isOwner ? (
                                    <div className="flex justify-end">
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            onClick={openCreateAchievement}
                                        >
                                            <Plus className="mr-1.5 size-3.5" />
                                            Tambah Prestasi / Sertifikasi
                                        </Button>
                                    </div>
                                ) : null}

                                {achievements.length === 0 ? (
                                    <EmptyState
                                        icon={Award}
                                        title="Belum ada prestasi atau sertifikasi"
                                        description={
                                            isOwner
                                                ? 'Catat prestasi lomba atau sertifikasi kompetensi Anda untuk melengkapi profil dan rekap akreditasi prodi.'
                                                : 'Belum ada data prestasi atau sertifikasi yang dicatat.'
                                        }
                                    />
                                ) : (
                                    <div className="divide-y divide-border rounded-xl border border-border bg-card">
                                        {achievements.map((item) => (
                                            <div
                                                key={item.id}
                                                className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
                                            >
                                                <div className="flex items-start gap-3">
                                                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted text-primary">
                                                        <Award className="size-4" />
                                                    </div>
                                                    <div>
                                                        <div className="flex flex-wrap items-center gap-2">
                                                            <h3 className="text-sm font-semibold text-foreground">
                                                                {item.title}
                                                            </h3>
                                                            <StatusBadge
                                                                variant={
                                                                    verificationVariantMap[
                                                                        item
                                                                            .verification_status
                                                                    ]
                                                                }
                                                                showCheck={
                                                                    item.verification_status ===
                                                                    'verified'
                                                                }
                                                            >
                                                                {
                                                                    verificationLabelMap[
                                                                        item
                                                                            .verification_status
                                                                    ]
                                                                }
                                                            </StatusBadge>
                                                        </div>
                                                        <p className="mt-1 text-xs text-muted-foreground">
                                                            {item.organizer}{' '}
                                                            &middot;{' '}
                                                            <span className="capitalize">
                                                                {item.kind}
                                                            </span>{' '}
                                                            &middot; Tingkat{' '}
                                                            <span className="capitalize">
                                                                {item.level}
                                                            </span>{' '}
                                                            &middot; {item.year}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-2">
                                                    {item.credential_url ? (
                                                        <Button
                                                            asChild
                                                            variant="outline"
                                                            size="sm"
                                                        >
                                                            <a
                                                                href={
                                                                    item.credential_url
                                                                }
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                            >
                                                                <ExternalLink className="mr-1.5 size-3.5" />
                                                                Bukti
                                                            </a>
                                                        </Button>
                                                    ) : null}

                                                    {isOwner ? (
                                                        <>
                                                            <Button
                                                                type="button"
                                                                variant="ghost"
                                                                size="icon"
                                                                className="size-8"
                                                                onClick={() =>
                                                                    openEditAchievement(
                                                                        item,
                                                                    )
                                                                }
                                                            >
                                                                <Pencil className="size-3.5" />
                                                            </Button>
                                                            <Button
                                                                type="button"
                                                                variant="ghost"
                                                                size="icon"
                                                                className="size-8 text-destructive hover:text-destructive"
                                                                onClick={() => {
                                                                    if (
                                                                        window.confirm(
                                                                            'Hapus data prestasi ini?',
                                                                        )
                                                                    ) {
                                                                        router.delete(
                                                                            mahasiswa.achievements.destroy.url(
                                                                                item.id,
                                                                            ),
                                                                        );
                                                                    }
                                                                }}
                                                            >
                                                                <Trash2 className="size-3.5" />
                                                            </Button>
                                                        </>
                                                    ) : null}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </TabsContent>

                            {isOwner ? (
                                <TabsContent
                                    value="lamaran"
                                    className="mt-4 space-y-4"
                                >
                                    <div className="flex justify-end">
                                        <Button
                                            asChild
                                            size="sm"
                                            variant="outline"
                                        >
                                            <Link href={opportunities.index()}>
                                                <Briefcase className="mr-1.5 size-3.5" />
                                                Cari Lowongan Asprak
                                            </Link>
                                        </Button>
                                    </div>

                                    {applications.length === 0 ? (
                                        <EmptyState
                                            icon={Briefcase}
                                            title="Belum ada lamaran Asprak"
                                            description="Jelajahi lowongan Asisten Praktikum terbuka dan lamar langsung menggunakan portofolio CSE.hub Anda."
                                            action={
                                                <Button asChild size="sm">
                                                    <Link
                                                        href={opportunities.index()}
                                                    >
                                                        Lihat Lowongan
                                                    </Link>
                                                </Button>
                                            }
                                        />
                                    ) : (
                                        <div className="divide-y divide-border rounded-xl border border-border bg-card">
                                            {applications.map((app) => (
                                                <div
                                                    key={app.id}
                                                    className="flex flex-col gap-2 p-4"
                                                >
                                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                                        <div>
                                                            <h3 className="text-sm font-semibold text-foreground">
                                                                {app.opportunity
                                                                    ?.title ??
                                                                    'Lowongan'}
                                                            </h3>
                                                            <p className="text-xs text-muted-foreground">
                                                                {
                                                                    app
                                                                        .opportunity
                                                                        ?.organization
                                                                }
                                                                {app.opportunity
                                                                    ?.course_name
                                                                    ? ` · ${app.opportunity.course_name}`
                                                                    : ''}
                                                            </p>
                                                        </div>
                                                        <StatusBadge
                                                            variant={
                                                                applicationVariantMap[
                                                                    app.status
                                                                ]
                                                            }
                                                            showDot
                                                        >
                                                            {
                                                                applicationLabelMap[
                                                                    app.status
                                                                ]
                                                            }
                                                        </StatusBadge>
                                                    </div>
                                                    {app.reviewer_note ? (
                                                        <p className="rounded-md bg-muted/60 px-3 py-2 text-xs text-muted-foreground">
                                                            Catatan Dosen:{' '}
                                                            {app.reviewer_note}
                                                        </p>
                                                    ) : null}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </TabsContent>
                            ) : null}

                            <TabsContent value="pengalaman" className="mt-4">
                                <WorkExperiencesTab
                                    experiences={workExperiences}
                                    isOwner={isOwner}
                                />
                            </TabsContent>

                            <TabsContent value="organisasi" className="mt-4">
                                <OrganizationsTab
                                    organizations={organizations}
                                    isOwner={isOwner}
                                />
                            </TabsContent>
                        </Tabs>
                    </div>

                    <aside className="self-start lg:sticky lg:top-20 lg:col-span-4">
                        <Card className="overflow-hidden py-0">
                            <div className="h-24 bg-linear-to-r from-primary/20 via-primary/10 to-muted" />
                            <CardContent className="px-5 pt-0 pb-5">
                                <div className="-mt-9 flex items-end justify-between">
                                    <Avatar className="size-18 rounded-xl border-4 border-card shadow-xs">
                                        <AvatarImage
                                            src={profile.avatar ?? undefined}
                                            alt={profile.name}
                                        />
                                        <AvatarFallback className="rounded-xl text-base font-semibold">
                                            {getInitials(profile.name)}
                                        </AvatarFallback>
                                    </Avatar>
                                </div>

                                <div className="mt-3">
                                    <div className="flex items-center gap-1.5">
                                        <h1 className="text-lg font-semibold tracking-tight text-foreground">
                                            {profile.name}
                                        </h1>
                                        {profile.is_verified ? (
                                            <BadgeCheck
                                                className="size-4 text-primary"
                                                aria-label="Terverifikasi Prodi"
                                            />
                                        ) : null}
                                    </div>
                                    <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                                        {profile.nim
                                            ? `NIM ${profile.nim}`
                                            : 'Pendidikan Ilmu Komputer'}
                                        {profile.angkatan
                                            ? ` · Angkatan ${profile.angkatan}`
                                            : ''}
                                    </p>
                                    {profile.headline ? (
                                        <p className="mt-2 text-xs leading-relaxed text-foreground/90">
                                            {profile.headline}
                                        </p>
                                    ) : null}
                                </div>

                                <div className="my-4 grid grid-cols-3 gap-2 border-y border-border/70 py-3 text-center">
                                    <div>
                                        <span className="block font-mono text-base font-semibold tabular-nums">
                                            {works.length}
                                        </span>
                                        <span className="text-[11px] text-muted-foreground">
                                            Karya
                                        </span>
                                    </div>
                                    <div>
                                        <span className="block font-mono text-base font-semibold tabular-nums">
                                            {achievements.length}
                                        </span>
                                        <span className="text-[11px] text-muted-foreground">
                                            Prestasi
                                        </span>
                                    </div>
                                    <div>
                                        <span className="block font-mono text-base font-semibold tabular-nums">
                                            {totalDownloads}
                                        </span>
                                        <span className="text-[11px] text-muted-foreground">
                                            Unduhan
                                        </span>
                                    </div>
                                </div>

                                {profile.bio ? (
                                    <div className="space-y-1.5">
                                        <h2 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                                            Tentang
                                        </h2>
                                        <p className="text-xs leading-relaxed text-muted-foreground">
                                            {profile.bio}
                                        </p>
                                    </div>
                                ) : null}

                                <div className="mt-4 space-y-2 text-xs text-muted-foreground">
                                    <div className="flex items-center gap-2">
                                        <GraduationCap className="size-3.5 shrink-0" />
                                        <span>
                                            Pendidikan Ilmu Komputer · UPI
                                        </span>
                                    </div>
                                    {profile.location ? (
                                        <div className="flex items-center gap-2">
                                            <MapPin className="size-3.5 shrink-0" />
                                            <span>{profile.location}</span>
                                        </div>
                                    ) : null}
                                </div>

                                {profile.skills.length > 0 ? (
                                    <div className="mt-4 space-y-2 border-t border-border/70 pt-4">
                                        <h2 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                                            Keahlian
                                        </h2>
                                        <div className="flex flex-wrap gap-1.5">
                                            {profile.skills.map((skill) => (
                                                <Badge
                                                    key={skill.id}
                                                    variant="secondary"
                                                    className="text-[11px]"
                                                >
                                                    {skill.name}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                ) : null}

                                {workExperiences.length > 0 ? (
                                    <div className="mt-4 space-y-2.5 border-t border-border/70 pt-4">
                                        <h2 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                                            Pengalaman Kerja
                                        </h2>
                                        <div className="space-y-2.5">
                                            {workExperiences
                                                .slice(0, 3)
                                                .map((exp) => (
                                                    <div
                                                        key={exp.id}
                                                        className="flex items-start gap-2.5 text-xs"
                                                    >
                                                        <Briefcase className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
                                                        <div className="min-w-0">
                                                            <p className="font-medium text-foreground">
                                                                {exp.role}
                                                            </p>
                                                            <p className="text-muted-foreground">
                                                                {exp.company}
                                                            </p>
                                                            <p className="text-[11px] text-muted-foreground/80">
                                                                {formatMonthYear(
                                                                    exp.start_date,
                                                                )}{' '}
                                                                –{' '}
                                                                {exp.is_current
                                                                    ? 'Sekarang'
                                                                    : formatMonthYear(
                                                                          exp.end_date,
                                                                      ) ||
                                                                      'Selesai'}
                                                            </p>
                                                        </div>
                                                    </div>
                                                ))}
                                        </div>
                                    </div>
                                ) : null}

                                {organizations.length > 0 ? (
                                    <div className="mt-4 space-y-2.5 border-t border-border/70 pt-4">
                                        <h2 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                                            Organisasi
                                        </h2>
                                        <div className="space-y-2.5">
                                            {organizations
                                                .slice(0, 3)
                                                .map((org) => (
                                                    <div
                                                        key={org.id}
                                                        className="flex items-start gap-2.5 text-xs"
                                                    >
                                                        <Users className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
                                                        <div className="min-w-0">
                                                            <p className="font-medium text-foreground">
                                                                {org.position}
                                                            </p>
                                                            <p className="text-muted-foreground">
                                                                {org.name}
                                                            </p>
                                                            <p className="text-[11px] text-muted-foreground/80">
                                                                {formatMonthYear(
                                                                    org.start_date,
                                                                )}{' '}
                                                                –{' '}
                                                                {org.is_current
                                                                    ? 'Sekarang'
                                                                    : formatMonthYear(
                                                                          org.end_date,
                                                                      ) ||
                                                                      'Selesai'}
                                                            </p>
                                                        </div>
                                                    </div>
                                                ))}
                                        </div>
                                    </div>
                                ) : null}

                                {(profile.github_url ||
                                    profile.linkedin_url ||
                                    profile.website_url) && (
                                    <div className="mt-4 flex flex-wrap gap-2 border-t border-border/70 pt-4">
                                        {profile.github_url ? (
                                            <Button
                                                asChild
                                                variant="outline"
                                                size="sm"
                                            >
                                                <a
                                                    href={profile.github_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    <Github className="mr-1.5 size-3.5" />
                                                    GitHub
                                                </a>
                                            </Button>
                                        ) : null}
                                        {profile.linkedin_url ? (
                                            <Button
                                                asChild
                                                variant="outline"
                                                size="sm"
                                            >
                                                <a
                                                    href={profile.linkedin_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    <Linkedin className="mr-1.5 size-3.5" />
                                                    LinkedIn
                                                </a>
                                            </Button>
                                        ) : null}
                                        {profile.website_url ? (
                                            <Button
                                                asChild
                                                variant="outline"
                                                size="sm"
                                            >
                                                <a
                                                    href={profile.website_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    <Globe className="mr-1.5 size-3.5" />
                                                    Web
                                                </a>
                                            </Button>
                                        ) : null}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </aside>
                </div>
            </section>

            {/* Dialog Tambah/Edit Karya */}
            <Dialog open={workDialogOpen} onOpenChange={setWorkDialogOpen}>
                <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
                    <DialogHeader>
                        <DialogTitle>
                            {editingWork ? 'Edit Karya' : 'Tambah Karya Baru'}
                        </DialogTitle>
                        <DialogDescription>
                            Setiap karya yang diajukan akan ditinjau oleh dosen
                            pembimbing terlebih dahulu sebelum tampil di katalog
                            publik.
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={submitWork} className="space-y-4">
                        <div className="space-y-1.5">
                            <Label htmlFor="work_title">Judul Karya</Label>
                            <Input
                                id="work_title"
                                required
                                value={workForm.data.title}
                                onChange={(e) =>
                                    workForm.setData('title', e.target.value)
                                }
                            />
                            {workForm.errors.title ? (
                                <p className="text-xs text-destructive">
                                    {workForm.errors.title}
                                </p>
                            ) : null}
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div className="space-y-1.5">
                                <Label>Kategori</Label>
                                <Select
                                    value={workForm.data.category_id}
                                    onValueChange={(value) =>
                                        workForm.setData('category_id', value)
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Pilih kategori" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories.map((cat) => (
                                            <SelectItem
                                                key={cat.id}
                                                value={String(cat.id)}
                                            >
                                                {cat.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-1.5">
                                <Label>Jenis Karya</Label>
                                <Select
                                    value={workForm.data.type}
                                    onValueChange={(value) =>
                                        workForm.setData(
                                            'type',
                                            value as WorkType,
                                        )
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {workTypes.map((wt) => (
                                            <SelectItem
                                                key={wt.value}
                                                value={wt.value}
                                            >
                                                {wt.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <Label>Dosen Pembimbing</Label>
                            <Select
                                value={workForm.data.supervisor_id}
                                onValueChange={(value) =>
                                    workForm.setData('supervisor_id', value)
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Pilih dosen pembimbing" />
                                </SelectTrigger>
                                <SelectContent>
                                    {supervisors.map((dosenItem) => (
                                        <SelectItem
                                            key={dosenItem.id}
                                            value={String(dosenItem.id)}
                                        >
                                            {dosenItem.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {workForm.errors.supervisor_id ? (
                                <p className="text-xs text-destructive">
                                    {workForm.errors.supervisor_id}
                                </p>
                            ) : null}
                        </div>

                        <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-muted/40 p-3 text-xs">
                            <Checkbox
                                checked={
                                    workForm.data.is_thesis ||
                                    workForm.data.type === 'media_skripsi'
                                }
                                onCheckedChange={(checked) =>
                                    workForm.setData(
                                        'is_thesis',
                                        checked === true,
                                    )
                                }
                            />
                            <span>
                                Tandai sebagai <strong>Media Skripsi</strong>{' '}
                                (hasil tugas akhir mahasiswa).
                            </span>
                        </label>

                        <div className="space-y-1.5">
                            <Label htmlFor="work_summary">
                                Ringkasan Singkat
                            </Label>
                            <Input
                                id="work_summary"
                                value={workForm.data.summary}
                                onChange={(e) =>
                                    workForm.setData('summary', e.target.value)
                                }
                                placeholder="Maksimal 1–2 kalimat ringkas"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="work_description">
                                Deskripsi Lengkap
                            </Label>
                            <Textarea
                                id="work_description"
                                rows={4}
                                required
                                value={workForm.data.description}
                                onChange={(e) =>
                                    workForm.setData(
                                        'description',
                                        e.target.value,
                                    )
                                }
                            />
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div className="space-y-1.5">
                                <Label htmlFor="work_demo">
                                    URL Demo (Opsional)
                                </Label>
                                <Input
                                    id="work_demo"
                                    type="url"
                                    value={workForm.data.demo_url}
                                    onChange={(e) =>
                                        workForm.setData(
                                            'demo_url',
                                            e.target.value,
                                        )
                                    }
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label htmlFor="work_repo">
                                    URL Repositori GitHub (Opsional)
                                </Label>
                                <Input
                                    id="work_repo"
                                    type="url"
                                    value={workForm.data.repo_url}
                                    onChange={(e) =>
                                        workForm.setData(
                                            'repo_url',
                                            e.target.value,
                                        )
                                    }
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div className="space-y-1.5">
                                <Label htmlFor="work_thumb">
                                    Thumbnail (PNG/JPG, maks 2MB)
                                </Label>
                                <Input
                                    id="work_thumb"
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) =>
                                        workForm.setData(
                                            'thumbnail',
                                            e.target.files?.[0] ?? null,
                                        )
                                    }
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label htmlFor="work_media">
                                    Berkas Media (ZIP/PDF, maks 20MB)
                                </Label>
                                <Input
                                    id="work_media"
                                    type="file"
                                    onChange={(e) =>
                                        workForm.setData(
                                            'media_file',
                                            e.target.files?.[0] ?? null,
                                        )
                                    }
                                />
                            </div>
                        </div>

                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setWorkDialogOpen(false)}
                            >
                                Batal
                            </Button>
                            <Button
                                type="submit"
                                disabled={workForm.processing}
                            >
                                {editingWork
                                    ? 'Simpan Perubahan'
                                    : 'Publikasikan'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Dialog Tambah/Edit Prestasi */}
            <Dialog
                open={achievementDialogOpen}
                onOpenChange={setAchievementDialogOpen}
            >
                <DialogContent className="sm:max-w-lg">
                    <DialogHeader>
                        <DialogTitle>
                            {editingAchievement
                                ? 'Edit Prestasi / Sertifikasi'
                                : 'Tambah Prestasi / Sertifikasi'}
                        </DialogTitle>
                        <DialogDescription>
                            Data ini akan diverifikasi Admin Prodi untuk rekap
                            akreditasi program studi.
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={submitAchievement} className="space-y-4">
                        <div className="space-y-1.5">
                            <Label htmlFor="ach_title">
                                Nama Prestasi / Sertifikasi
                            </Label>
                            <Input
                                id="ach_title"
                                required
                                value={achievementForm.data.title}
                                onChange={(e) =>
                                    achievementForm.setData(
                                        'title',
                                        e.target.value,
                                    )
                                }
                            />
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="ach_org">Penyelenggara</Label>
                            <Input
                                id="ach_org"
                                required
                                value={achievementForm.data.organizer}
                                onChange={(e) =>
                                    achievementForm.setData(
                                        'organizer',
                                        e.target.value,
                                    )
                                }
                            />
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                            <div className="space-y-1.5">
                                <Label>Jenis</Label>
                                <Select
                                    value={achievementForm.data.kind}
                                    onValueChange={(value) =>
                                        achievementForm.setData(
                                            'kind',
                                            value as 'prestasi' | 'sertifikasi',
                                        )
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="prestasi">
                                            Prestasi
                                        </SelectItem>
                                        <SelectItem value="sertifikasi">
                                            Sertifikasi
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-1.5">
                                <Label>Tingkat</Label>
                                <Select
                                    value={achievementForm.data.level}
                                    onValueChange={(value) =>
                                        achievementForm.setData(
                                            'level',
                                            value as
                                                | 'internasional'
                                                | 'nasional'
                                                | 'provinsi'
                                                | 'kampus',
                                        )
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="internasional">
                                            Internasional
                                        </SelectItem>
                                        <SelectItem value="nasional">
                                            Nasional
                                        </SelectItem>
                                        <SelectItem value="provinsi">
                                            Provinsi
                                        </SelectItem>
                                        <SelectItem value="kampus">
                                            Kampus
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="ach_year">Tahun</Label>
                                <Input
                                    id="ach_year"
                                    type="number"
                                    required
                                    value={achievementForm.data.year}
                                    onChange={(e) =>
                                        achievementForm.setData(
                                            'year',
                                            e.target.value,
                                        )
                                    }
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="ach_url">
                                URL Kredensial / Sertifikat (Opsional)
                            </Label>
                            <Input
                                id="ach_url"
                                type="url"
                                value={achievementForm.data.credential_url}
                                onChange={(e) =>
                                    achievementForm.setData(
                                        'credential_url',
                                        e.target.value,
                                    )
                                }
                            />
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="ach_file">
                                Berkas Sertifikat (PDF/JPG/PNG, maks 5MB)
                            </Label>
                            <Input
                                id="ach_file"
                                type="file"
                                accept=".pdf,image/*"
                                onChange={(e) =>
                                    achievementForm.setData(
                                        'certificate',
                                        e.target.files?.[0] ?? null,
                                    )
                                }
                            />
                        </div>

                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setAchievementDialogOpen(false)}
                            >
                                Batal
                            </Button>
                            <Button
                                type="submit"
                                disabled={achievementForm.processing}
                            >
                                Simpan Data
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}
