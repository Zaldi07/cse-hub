import { Head, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    Check,
    Copy,
    FileText,
    Loader2,
    Plus,
    Printer,
    Sparkles,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
    formatMonthYear,
    splitBulletLines,
} from '@/components/cse/profile-experience-tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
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
import profileRoutes from '@/routes/profile';
import type {
    AchievementItem,
    OrganizationItem,
    SkillItem,
    User,
    WorkExperienceItem,
    WorkItem,
} from '@/types';

type ProfileUser = User & {
    skills: SkillItem[];
};

type CvBuilderProps = {
    profile: ProfileUser;
    works: WorkItem[];
    achievements: AchievementItem[];
    workExperiences: WorkExperienceItem[];
    organizations: OrganizationItem[];
    geminiConfigured: boolean;
};

type CvLang = 'id' | 'en';
type CvFont = 'sans' | 'serif';

type AiPolishResult = {
    summary: string;
    suggested_skills: string[];
    tips: string[];
};

const headingsByLang: Record<
    CvLang,
    {
        summary: string;
        education: string;
        experience: string;
        projects: string;
        organizations: string;
        achievements: string;
        skills: string;
        present: string;
        degree: string;
        university: string;
        gpa: string;
        cohort: string;
        addressLabel: string;
        emailLabel: string;
        phoneLabel: string;
        linksLabel: string;
    }
> = {
    id: {
        summary: 'RINGKASAN PROFIL',
        education: 'PENDIDIKAN',
        experience: 'PENGALAMAN KERJA',
        projects: 'PROYEK & KARYA',
        organizations: 'PENGALAMAN ORGANISASI',
        achievements: 'PRESTASI & SERTIFIKASI',
        skills: 'KEAHLIAN',
        present: 'Sekarang',
        degree: 'S1 Pendidikan Ilmu Komputer',
        university: 'Universitas Pendidikan Indonesia (UPI)',
        gpa: 'IPK',
        cohort: 'Angkatan',
        addressLabel: 'Alamat:',
        emailLabel: 'Email:',
        phoneLabel: 'Telepon:',
        linksLabel: 'Tautan:',
    },
    en: {
        summary: 'PROFESSIONAL SUMMARY',
        education: 'EDUCATION',
        experience: 'WORK EXPERIENCE',
        projects: 'PROJECTS',
        organizations: 'ORGANIZATIONAL EXPERIENCE',
        achievements: 'ACHIEVEMENTS & CERTIFICATIONS',
        skills: 'SKILLS',
        present: 'Present',
        degree: 'B.Ed. in Computer Science Education',
        university: 'Universitas Pendidikan Indonesia (UPI)',
        gpa: 'GPA',
        cohort: 'Class of',
        addressLabel: 'Address:',
        emailLabel: 'Email:',
        phoneLabel: 'Phone:',
        linksLabel: 'Links:',
    },
};

function formatDateByLang(dateValue: string | null, lang: CvLang): string {
    if (!dateValue) {
        return '';
    }

    if (lang === 'id') {
        return formatMonthYear(dateValue);
    }

    const parsed = new Date(`${dateValue}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) {
        return dateValue;
    }

    return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        year: 'numeric',
    }).format(parsed);
}

function stripProtocol(url: string): string {
    return url.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');
}

function getXsrfToken(): string {
    const match = document.cookie
        .split('; ')
        .find((row) => row.startsWith('XSRF-TOKEN='));
    return match ? decodeURIComponent(match.split('=')[1] ?? '') : '';
}

export default function CvBuilder({
    profile,
    works,
    achievements,
    workExperiences,
    organizations,
    geminiConfigured,
}: CvBuilderProps) {
    const [lang, setLang] = useState<CvLang>('id');
    const [font, setFont] = useState<CvFont>('sans');
    const [showPhoto, setShowPhoto] = useState<boolean>(
        Boolean(profile.avatar),
    );
    const [copied, setCopied] = useState(false);

    const [fullName, setFullName] = useState(profile.name);
    const [headline, setHeadline] = useState(profile.headline ?? '');
    const [phone, setPhone] = useState('');
    const [location, setLocation] = useState(
        profile.location ?? 'Bandung, Indonesia',
    );
    const [gpa, setGpa] = useState('');
    const [summary, setSummary] = useState(profile.bio ?? '');
    const [extraSkills, setExtraSkills] = useState('');

    const [aiLoading, setAiLoading] = useState(false);
    const [aiError, setAiError] = useState<string | null>(null);
    const [aiResult, setAiResult] = useState<AiPolishResult | null>(null);

    const [selectedExperienceIds, setSelectedExperienceIds] = useState<
        number[]
    >(() => workExperiences.map((item) => item.id));
    const [selectedWorkIds, setSelectedWorkIds] = useState<number[]>(() =>
        works.slice(0, 4).map((item) => item.id),
    );
    const [selectedOrgIds, setSelectedOrgIds] = useState<number[]>(() =>
        organizations.map((item) => item.id),
    );
    const [selectedAchievementIds, setSelectedAchievementIds] = useState<
        number[]
    >(() => achievements.map((item) => item.id));

    const labels = headingsByLang[lang];

    const toggleId = (
        list: number[],
        setter: (next: number[]) => void,
        id: number,
    ): void => {
        setter(
            list.includes(id)
                ? list.filter((item) => item !== id)
                : [...list, id],
        );
    };

    const includedExperiences = useMemo(
        () =>
            workExperiences.filter((item) =>
                selectedExperienceIds.includes(item.id),
            ),
        [workExperiences, selectedExperienceIds],
    );

    const includedWorks = useMemo(
        () => works.filter((item) => selectedWorkIds.includes(item.id)),
        [works, selectedWorkIds],
    );

    const includedOrganizations = useMemo(
        () => organizations.filter((item) => selectedOrgIds.includes(item.id)),
        [organizations, selectedOrgIds],
    );

    const includedAchievements = useMemo(
        () =>
            achievements.filter((item) =>
                selectedAchievementIds.includes(item.id),
            ),
        [achievements, selectedAchievementIds],
    );

    const combinedSkills = useMemo(() => {
        const base = profile.skills.map((skill) => skill.name);
        const extras = extraSkills
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean);
        return Array.from(new Set([...base, ...extras]));
    }, [profile.skills, extraSkills]);

    const profileLinks = useMemo(() => {
        const links: string[] = [];
        if (profile.linkedin_url) {
            links.push(stripProtocol(profile.linkedin_url));
        }
        if (profile.github_url) {
            links.push(stripProtocol(profile.github_url));
        }
        if (profile.website_url) {
            links.push(stripProtocol(profile.website_url));
        }
        return links;
    }, [profile.linkedin_url, profile.github_url, profile.website_url]);

    const handleAiPolish = async (): Promise<void> => {
        setAiLoading(true);
        setAiError(null);

        try {
            const response = await fetch(mahasiswa.cv.aiPolish.url(), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    'X-XSRF-TOKEN': getXsrfToken(),
                },
                body: JSON.stringify({
                    lang,
                    target_role: headline,
                    summary,
                    skills: combinedSkills,
                    experiences: includedExperiences.map(
                        (exp) => `${exp.role} di ${exp.company}`,
                    ),
                    projects: includedWorks.map(
                        (work) =>
                            `${work.title}${work.primary_language ? ` (${work.primary_language})` : ''}`,
                    ),
                    organizations: includedOrganizations.map(
                        (org) => `${org.position} di ${org.name}`,
                    ),
                }),
            });

            const data = (await response.json()) as Partial<AiPolishResult> & {
                message?: string;
            };

            if (!response.ok) {
                setAiError(
                    data.message ?? 'Gagal memproses optimasi Gemini AI.',
                );
                return;
            }

            if (data.summary) {
                const parsed: AiPolishResult = {
                    summary: data.summary,
                    suggested_skills: data.suggested_skills ?? [],
                    tips: data.tips ?? [],
                };
                setAiResult(parsed);
                setSummary(parsed.summary);
            }
        } catch {
            setAiError(
                'Terjadi kesalahan jaringan saat menghubungi server AI.',
            );
        } finally {
            setAiLoading(false);
        }
    };

    const appendSkill = (skill: string): void => {
        if (
            combinedSkills.some(
                (item) => item.toLowerCase() === skill.toLowerCase(),
            )
        ) {
            return;
        }
        setExtraSkills((prev) =>
            prev.trim() ? `${prev.trim()}, ${skill}` : skill,
        );
    };

    const buildPlainText = (): string => {
        const lines: string[] = [];
        lines.push((fullName || profile.name).toUpperCase());
        if (headline.trim()) {
            lines.push(headline.trim());
        }
        if (location.trim()) {
            lines.push(`${labels.addressLabel} ${location.trim()}`);
        }
        if (profile.email) {
            lines.push(`${labels.emailLabel} ${profile.email}`);
        }
        if (phone.trim()) {
            lines.push(`${labels.phoneLabel} ${phone.trim()}`);
        }
        if (profileLinks.length > 0) {
            lines.push(`${labels.linksLabel} ${profileLinks.join(' | ')}`);
        }
        lines.push('');

        if (summary.trim()) {
            lines.push(labels.summary);
            lines.push(summary.trim());
            lines.push('');
        }

        if (includedExperiences.length > 0) {
            lines.push(labels.experience);
            for (const exp of includedExperiences) {
                const period = `${formatDateByLang(exp.start_date, lang)} - ${exp.is_current ? labels.present : formatDateByLang(exp.end_date, lang)}`;
                lines.push(`${exp.role}, ${exp.company} (${period})`);
                for (const bullet of splitBulletLines(exp.description)) {
                    lines.push(`- ${bullet}`);
                }
            }
            lines.push('');
        }

        if (includedWorks.length > 0) {
            lines.push(labels.projects);
            for (const work of includedWorks) {
                const meta = [work.primary_language, work.category?.name]
                    .filter(Boolean)
                    .join(', ');
                lines.push(`${work.title}${meta ? ` (${meta})` : ''}`);
                if (work.summary) {
                    lines.push(`- ${work.summary}`);
                }
            }
            lines.push('');
        }

        lines.push(labels.education);
        lines.push(
            `${labels.degree} (${labels.cohort} ${profile.angkatan ?? '-'}) - ${labels.university}${gpa.trim() ? ` | ${labels.gpa}: ${gpa.trim()}` : ''}`,
        );
        lines.push('');

        if (includedOrganizations.length > 0) {
            lines.push(labels.organizations);
            for (const org of includedOrganizations) {
                const period = `${formatDateByLang(org.start_date, lang)} - ${org.is_current ? labels.present : formatDateByLang(org.end_date, lang)}`;
                lines.push(`${org.position}, ${org.name} (${period})`);
                for (const bullet of splitBulletLines(org.description)) {
                    lines.push(`- ${bullet}`);
                }
            }
            lines.push('');
        }

        if (includedAchievements.length > 0) {
            lines.push(labels.achievements);
            for (const ach of includedAchievements) {
                lines.push(`- ${ach.title} - ${ach.organizer} (${ach.year})`);
            }
            lines.push('');
        }

        if (combinedSkills.length > 0) {
            lines.push(labels.skills);
            lines.push(combinedSkills.join(', '));
        }

        return lines.join('\n').trim();
    };

    const handleCopyText = async (): Promise<void> => {
        try {
            await navigator.clipboard.writeText(buildPlainText());
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
        } catch {
            // Clipboard permission denied
        }
    };

    const handlePrint = (): void => {
        const previousTitle = document.title;
        const safeName =
            (fullName || profile.name)
                .trim()
                .replace(/[^a-zA-Z0-9\s-]/g, '')
                .replace(/\s+/g, '_') || 'Mahasiswa';
        document.title = `CV_${safeName}`;
        window.print();
        window.setTimeout(() => {
            document.title = previousTitle;
        }, 500);
    };

    const backHref = profileRoutes.show.url(
        profile.username ?? String(profile.id),
    );

    return (
        <>
            <Head title="Buat CV ATS-Friendly | CSE.hub" />

            <section className="mx-auto max-w-7xl px-6 py-8 lg:px-10 lg:py-10 print:max-w-none print:p-0">
                <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
                    <Button asChild variant="outline" size="sm">
                        <Link href={backHref}>
                            <ArrowLeft className="mr-1.5 size-3.5" />
                            Kembali ke Profil
                        </Link>
                    </Button>

                    <div className="flex flex-wrap items-center gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={handleCopyText}
                        >
                            {copied ? (
                                <Check className="mr-1.5 size-3.5 text-emerald-600" />
                            ) : (
                                <Copy className="mr-1.5 size-3.5" />
                            )}
                            {copied ? 'Tersalin' : 'Salin Teks ATS'}
                        </Button>
                        <Button type="button" size="sm" onClick={handlePrint}>
                            <Printer className="mr-1.5 size-3.5" />
                            Unduh PDF / Cetak CV
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 print:block">
                    {/* Sidebar Controls */}
                    <aside className="no-print lg:col-span-5">
                        <Card className="overflow-hidden shadow-xs">
                            <CardHeader className="border-b border-border/70 px-5 py-3.5">
                                <CardTitle className="flex items-center justify-between gap-2 text-sm">
                                    <span className="flex items-center gap-2">
                                        <FileText className="size-4 text-primary" />
                                        Editor CV ATS
                                    </span>
                                    <Badge
                                        variant="secondary"
                                        className="font-mono text-[10px]"
                                    >
                                        A4
                                    </Badge>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-4">
                                <Tabs
                                    defaultValue="identitas"
                                    className="w-full"
                                >
                                    <TabsList className="grid w-full grid-cols-3">
                                        <TabsTrigger
                                            value="identitas"
                                            className="text-xs"
                                        >
                                            Data Diri
                                        </TabsTrigger>
                                        <TabsTrigger
                                            value="konten"
                                            className="text-xs"
                                        >
                                            Isi CV
                                        </TabsTrigger>
                                        <TabsTrigger
                                            value="ai"
                                            className="gap-1 text-xs"
                                        >
                                            <Sparkles className="size-3" />
                                            Asisten Karier
                                        </TabsTrigger>
                                    </TabsList>

                                    <TabsContent
                                        value="identitas"
                                        className="mt-4 space-y-3"
                                    >
                                        <div className="grid grid-cols-2 gap-2.5">
                                            <div className="space-y-1">
                                                <Label className="text-[11px] text-muted-foreground">
                                                    Bahasa CV
                                                </Label>
                                                <Select
                                                    value={lang}
                                                    onValueChange={(value) =>
                                                        setLang(value as CvLang)
                                                    }
                                                >
                                                    <SelectTrigger className="h-9 w-full text-xs">
                                                        <SelectValue />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="id">
                                                            Indonesia
                                                        </SelectItem>
                                                        <SelectItem value="en">
                                                            English
                                                        </SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            <div className="space-y-1">
                                                <Label className="text-[11px] text-muted-foreground">
                                                    Tipografi
                                                </Label>
                                                <Select
                                                    value={font}
                                                    onValueChange={(value) =>
                                                        setFont(value as CvFont)
                                                    }
                                                >
                                                    <SelectTrigger className="h-9 w-full text-xs">
                                                        <SelectValue />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="sans">
                                                            Sans-Serif
                                                        </SelectItem>
                                                        <SelectItem value="serif">
                                                            Serif Klasik
                                                        </SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                        </div>

                                        {profile.avatar ? (
                                            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-border/70 bg-muted/35 px-3 py-2 text-xs text-foreground">
                                                <Checkbox
                                                    checked={showPhoto}
                                                    onCheckedChange={(
                                                        checked,
                                                    ) =>
                                                        setShowPhoto(
                                                            checked === true,
                                                        )
                                                    }
                                                />
                                                <span className="flex-1">
                                                    Tampilkan foto di header
                                                </span>
                                                <Badge
                                                    variant="secondary"
                                                    className="text-[10px]"
                                                >
                                                    Opsional
                                                </Badge>
                                            </label>
                                        ) : null}

                                        <div className="space-y-1">
                                            <Label
                                                htmlFor="cv-name"
                                                className="text-[11px] text-muted-foreground"
                                            >
                                                Nama Lengkap
                                            </Label>
                                            <Input
                                                id="cv-name"
                                                className="h-9 text-xs"
                                                value={fullName}
                                                onChange={(e) =>
                                                    setFullName(e.target.value)
                                                }
                                            />
                                        </div>

                                        <div className="space-y-1">
                                            <Label
                                                htmlFor="cv-headline"
                                                className="text-[11px] text-muted-foreground"
                                            >
                                                Target Peran / Headline
                                            </Label>
                                            <Input
                                                id="cv-headline"
                                                className="h-9 text-xs"
                                                value={headline}
                                                onChange={(e) =>
                                                    setHeadline(e.target.value)
                                                }
                                                placeholder="Full-Stack Web Developer"
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-2.5">
                                            <div className="space-y-1">
                                                <Label
                                                    htmlFor="cv-phone"
                                                    className="text-[11px]"
                                                >
                                                    Telepon
                                                </Label>
                                                <Input
                                                    id="cv-phone"
                                                    className="h-9 text-xs"
                                                    value={phone}
                                                    onChange={(e) =>
                                                        setPhone(e.target.value)
                                                    }
                                                    placeholder="+62 812-xxxx"
                                                />
                                            </div>
                                            <div className="space-y-1">
                                                <Label
                                                    htmlFor="cv-gpa"
                                                    className="text-[11px]"
                                                >
                                                    IPK (Opsional)
                                                </Label>
                                                <Input
                                                    id="cv-gpa"
                                                    className="h-9 text-xs"
                                                    value={gpa}
                                                    onChange={(e) =>
                                                        setGpa(e.target.value)
                                                    }
                                                    placeholder="3.85 / 4.00"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-1">
                                            <Label
                                                htmlFor="cv-location"
                                                className="text-[11px]"
                                            >
                                                Alamat / Domisili
                                            </Label>
                                            <Input
                                                id="cv-location"
                                                className="h-9 text-xs"
                                                value={location}
                                                onChange={(e) =>
                                                    setLocation(e.target.value)
                                                }
                                            />
                                        </div>

                                        <div className="space-y-1">
                                            <div className="flex items-center justify-between gap-2">
                                                <Label
                                                    htmlFor="cv-summary"
                                                    className="text-[11px]"
                                                >
                                                    Ringkasan Profil
                                                </Label>
                                                <button
                                                    type="button"
                                                    disabled={aiLoading}
                                                    onClick={handleAiPolish}
                                                    className="inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline disabled:opacity-50"
                                                >
                                                    {aiLoading ? (
                                                        <Loader2 className="size-3 animate-spin" />
                                                    ) : (
                                                        <Sparkles className="size-3" />
                                                    )}
                                                    {aiLoading
                                                        ? 'Menyusun...'
                                                        : 'Susun Otomatis'}
                                                </button>
                                            </div>
                                            <Textarea
                                                id="cv-summary"
                                                rows={3}
                                                className="text-xs leading-relaxed"
                                                value={summary}
                                                onChange={(e) =>
                                                    setSummary(e.target.value)
                                                }
                                            />
                                        </div>

                                        <div className="space-y-1">
                                            <Label
                                                htmlFor="cv-skills"
                                                className="text-[11px]"
                                            >
                                                Keahlian Tambahan (pisahkan
                                                koma)
                                            </Label>
                                            <Input
                                                id="cv-skills"
                                                className="h-9 text-xs"
                                                value={extraSkills}
                                                onChange={(e) =>
                                                    setExtraSkills(
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Git, Docker, REST API, Figma"
                                            />
                                        </div>
                                    </TabsContent>

                                    <TabsContent
                                        value="konten"
                                        className="mt-4 space-y-4 text-xs"
                                    >
                                        {workExperiences.length > 0 ? (
                                            <div className="space-y-2">
                                                <p className="font-semibold text-foreground">
                                                    Pengalaman Kerja
                                                </p>
                                                {workExperiences.map((item) => (
                                                    <label
                                                        key={item.id}
                                                        className="flex cursor-pointer items-start gap-2 text-muted-foreground"
                                                    >
                                                        <Checkbox
                                                            checked={selectedExperienceIds.includes(
                                                                item.id,
                                                            )}
                                                            onCheckedChange={() =>
                                                                toggleId(
                                                                    selectedExperienceIds,
                                                                    setSelectedExperienceIds,
                                                                    item.id,
                                                                )
                                                            }
                                                        />
                                                        <span>
                                                            {item.role} ·{' '}
                                                            {item.company}
                                                        </span>
                                                    </label>
                                                ))}
                                            </div>
                                        ) : null}

                                        {works.length > 0 ? (
                                            <div className="space-y-2">
                                                <p className="font-semibold text-foreground">
                                                    Proyek &amp; Karya
                                                </p>
                                                {works.map((work) => (
                                                    <label
                                                        key={work.id}
                                                        className="flex cursor-pointer items-start gap-2 text-muted-foreground"
                                                    >
                                                        <Checkbox
                                                            checked={selectedWorkIds.includes(
                                                                work.id,
                                                            )}
                                                            onCheckedChange={() =>
                                                                toggleId(
                                                                    selectedWorkIds,
                                                                    setSelectedWorkIds,
                                                                    work.id,
                                                                )
                                                            }
                                                        />
                                                        <span>
                                                            {work.title}
                                                        </span>
                                                    </label>
                                                ))}
                                            </div>
                                        ) : null}

                                        {organizations.length > 0 ? (
                                            <div className="space-y-2">
                                                <p className="font-semibold text-foreground">
                                                    Organisasi
                                                </p>
                                                {organizations.map((org) => (
                                                    <label
                                                        key={org.id}
                                                        className="flex cursor-pointer items-start gap-2 text-muted-foreground"
                                                    >
                                                        <Checkbox
                                                            checked={selectedOrgIds.includes(
                                                                org.id,
                                                            )}
                                                            onCheckedChange={() =>
                                                                toggleId(
                                                                    selectedOrgIds,
                                                                    setSelectedOrgIds,
                                                                    org.id,
                                                                )
                                                            }
                                                        />
                                                        <span>
                                                            {org.position} ·{' '}
                                                            {org.name}
                                                        </span>
                                                    </label>
                                                ))}
                                            </div>
                                        ) : null}

                                        {achievements.length > 0 ? (
                                            <div className="space-y-2">
                                                <p className="font-semibold text-foreground">
                                                    Prestasi &amp; Sertifikasi
                                                </p>
                                                {achievements.map((ach) => (
                                                    <label
                                                        key={ach.id}
                                                        className="flex cursor-pointer items-start gap-2 text-muted-foreground"
                                                    >
                                                        <Checkbox
                                                            checked={selectedAchievementIds.includes(
                                                                ach.id,
                                                            )}
                                                            onCheckedChange={() =>
                                                                toggleId(
                                                                    selectedAchievementIds,
                                                                    setSelectedAchievementIds,
                                                                    ach.id,
                                                                )
                                                            }
                                                        />
                                                        <span>
                                                            {ach.title} (
                                                            {ach.year})
                                                        </span>
                                                    </label>
                                                ))}
                                            </div>
                                        ) : null}

                                        {workExperiences.length === 0 &&
                                        works.length === 0 &&
                                        organizations.length === 0 &&
                                        achievements.length === 0 ? (
                                            <p className="py-4 text-center text-muted-foreground">
                                                Belum ada item portofolio untuk
                                                dipilih.
                                            </p>
                                        ) : null}
                                    </TabsContent>

                                    <TabsContent
                                        value="ai"
                                        className="mt-4 space-y-3 text-xs"
                                    >
                                        <p className="leading-relaxed text-muted-foreground">
                                            Rapikan ringkasan profil, dapatkan
                                            rekomendasi kata kunci yang relevan,
                                            serta saran penyesuaian CV langsung
                                            dari data portofolio CSE.hub Anda.
                                        </p>

                                        <Button
                                            type="button"
                                            size="sm"
                                            className="w-full"
                                            disabled={aiLoading}
                                            onClick={handleAiPolish}
                                        >
                                            {aiLoading ? (
                                                <Loader2 className="mr-1.5 size-3.5 animate-spin" />
                                            ) : (
                                                <Sparkles className="mr-1.5 size-3.5" />
                                            )}
                                            {aiLoading
                                                ? 'Menyusun ringkasan...'
                                                : 'Susun Ringkasan & Kata Kunci'}
                                        </Button>

                                        {!geminiConfigured ? (
                                            <p className="rounded-md border border-border bg-muted/40 px-2.5 py-2 text-[11px] leading-relaxed text-muted-foreground">
                                                Tambahkan{' '}
                                                <code className="font-mono text-foreground">
                                                    GEMINI_API_KEY
                                                </code>{' '}
                                                gratis dari{' '}
                                                <a
                                                    href="https://aistudio.google.com/apikey"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="font-medium text-primary underline"
                                                >
                                                    Google AI Studio
                                                </a>{' '}
                                                ke file{' '}
                                                <code className="font-mono text-foreground">
                                                    .env
                                                </code>
                                                .
                                            </p>
                                        ) : null}

                                        {aiError ? (
                                            <p className="rounded-md bg-destructive/10 px-2.5 py-2 text-[11px] text-destructive">
                                                {aiError}
                                            </p>
                                        ) : null}

                                        {aiResult ? (
                                            <div className="space-y-3 border-t border-border/70 pt-3">
                                                {aiResult.suggested_skills
                                                    .length > 0 ? (
                                                    <div className="space-y-1.5">
                                                        <p className="font-semibold text-foreground">
                                                            Rekomendasi Kata
                                                            Kunci ATS:
                                                        </p>
                                                        <div className="flex flex-wrap gap-1.5">
                                                            {aiResult.suggested_skills.map(
                                                                (skill) => (
                                                                    <button
                                                                        key={
                                                                            skill
                                                                        }
                                                                        type="button"
                                                                        onClick={() =>
                                                                            appendSkill(
                                                                                skill,
                                                                            )
                                                                        }
                                                                        className="inline-flex items-center gap-1 rounded-md border border-primary/30 bg-card px-2 py-0.5 text-[11px] font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                                                                    >
                                                                        <Plus className="size-3" />
                                                                        {skill}
                                                                    </button>
                                                                ),
                                                            )}
                                                        </div>
                                                    </div>
                                                ) : null}

                                                {aiResult.tips.length > 0 ? (
                                                    <div className="space-y-1">
                                                        <p className="font-semibold text-foreground">
                                                            Tips Peningkatan
                                                            ATS:
                                                        </p>
                                                        <ul className="list-disc space-y-1 pl-4 text-[11px] leading-relaxed text-muted-foreground">
                                                            {aiResult.tips.map(
                                                                (tip, idx) => (
                                                                    <li
                                                                        key={
                                                                            idx
                                                                        }
                                                                    >
                                                                        {tip}
                                                                    </li>
                                                                ),
                                                            )}
                                                        </ul>
                                                    </div>
                                                ) : null}
                                            </div>
                                        ) : null}
                                    </TabsContent>
                                </Tabs>
                            </CardContent>
                        </Card>
                    </aside>

                    {/* Live A4 CV Preview */}
                    <div className="lg:col-span-7 print:col-span-12">
                        <div className="overflow-x-auto pb-2 print:overflow-visible print:pb-0">
                            <article
                                className={`cv-sheet mx-auto min-h-[297mm] w-full max-w-[210mm] rounded-xl border border-border bg-white px-7 py-8 text-[#111111] shadow-sm sm:px-[18mm] sm:py-[15mm] ${
                                    font === 'serif'
                                        ? 'font-serif'
                                        : 'font-sans'
                                }`}
                            >
                                {/* Header (Left-aligned photo + structured contact info) */}
                                <div className="flex items-start gap-5">
                                    {showPhoto && profile.avatar ? (
                                        <img
                                            src={profile.avatar}
                                            alt={fullName || profile.name}
                                            className="size-[94px] shrink-0 rounded-[2px] border border-neutral-200 object-cover"
                                        />
                                    ) : null}

                                    <div className="min-w-0 flex-1">
                                        <h1 className="text-[20pt] leading-tight font-bold tracking-wide text-neutral-900 uppercase">
                                            {fullName || profile.name}
                                        </h1>
                                        {headline.trim() ? (
                                            <p className="mt-0.5 text-[10pt] font-medium text-neutral-600">
                                                {headline.trim()}
                                            </p>
                                        ) : null}

                                        <div className="mt-2.5 space-y-1 text-[9.5pt] leading-snug text-neutral-800">
                                            {location.trim() ? (
                                                <div className="grid grid-cols-[92px_1fr] gap-2">
                                                    <span className="font-bold text-black">
                                                        {labels.addressLabel}
                                                    </span>
                                                    <span>
                                                        {location.trim()}
                                                    </span>
                                                </div>
                                            ) : null}
                                            {profile.email ? (
                                                <div className="grid grid-cols-[92px_1fr] gap-2">
                                                    <span className="font-bold text-black">
                                                        {labels.emailLabel}
                                                    </span>
                                                    <span>{profile.email}</span>
                                                </div>
                                            ) : null}
                                            {phone.trim() ? (
                                                <div className="grid grid-cols-[92px_1fr] gap-2">
                                                    <span className="font-bold text-black">
                                                        {labels.phoneLabel}
                                                    </span>
                                                    <span>{phone.trim()}</span>
                                                </div>
                                            ) : null}
                                            {profileLinks.length > 0 ? (
                                                <div className="grid grid-cols-[92px_1fr] gap-2">
                                                    <span className="font-bold text-black">
                                                        {labels.linksLabel}
                                                    </span>
                                                    <span className="break-all">
                                                        {profileLinks.join(
                                                            ' · ',
                                                        )}
                                                    </span>
                                                </div>
                                            ) : null}
                                        </div>
                                    </div>
                                </div>

                                {/* Professional Summary */}
                                {summary.trim() ? (
                                    <section className="mt-5">
                                        <h2 className="border-b border-neutral-400 pb-1 text-[10.5pt] font-bold tracking-wide text-neutral-900 uppercase">
                                            {labels.summary}
                                        </h2>
                                        <p className="mt-2 text-justify text-[10pt] leading-[1.5] text-neutral-900">
                                            {summary.trim()}
                                        </p>
                                    </section>
                                ) : null}

                                {/* Work Experience */}
                                {includedExperiences.length > 0 ? (
                                    <section className="mt-5">
                                        <h2 className="border-b border-neutral-400 pb-1 text-[10.5pt] font-bold tracking-wide text-neutral-900 uppercase">
                                            {labels.experience}
                                        </h2>
                                        <div className="mt-2.5 space-y-3.5">
                                            {includedExperiences.map((exp) => {
                                                const bullets =
                                                    splitBulletLines(
                                                        exp.description,
                                                    );
                                                const period = `${formatDateByLang(exp.start_date, lang)} – ${exp.is_current ? labels.present : formatDateByLang(exp.end_date, lang)}`;

                                                return (
                                                    <div
                                                        key={exp.id}
                                                        className="cv-entry"
                                                    >
                                                        <p className="text-[10pt] leading-snug text-black">
                                                            <span className="font-bold">
                                                                {exp.role},{' '}
                                                                {exp.company}
                                                            </span>{' '}
                                                            <span className="font-semibold text-neutral-800 italic">
                                                                ({period})
                                                            </span>
                                                        </p>
                                                        {exp.location ? (
                                                            <p className="text-[9.5pt] text-neutral-600">
                                                                {exp.location}
                                                            </p>
                                                        ) : null}
                                                        {bullets.length > 0 ? (
                                                            <ul className="mt-1 list-disc space-y-1 pl-5 text-[10pt] leading-[1.45] text-neutral-900">
                                                                {bullets.map(
                                                                    (
                                                                        line,
                                                                        idx,
                                                                    ) => (
                                                                        <li
                                                                            key={
                                                                                idx
                                                                            }
                                                                        >
                                                                            {
                                                                                line
                                                                            }
                                                                        </li>
                                                                    ),
                                                                )}
                                                            </ul>
                                                        ) : null}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </section>
                                ) : null}

                                {/* Projects / Portfolio */}
                                {includedWorks.length > 0 ? (
                                    <section className="mt-5">
                                        <h2 className="border-b border-neutral-400 pb-1 text-[10.5pt] font-bold tracking-wide text-neutral-900 uppercase">
                                            {labels.projects}
                                        </h2>
                                        <div className="mt-2.5 space-y-3">
                                            {includedWorks.map((work) => {
                                                const meta = [
                                                    work.primary_language,
                                                    work.category?.name,
                                                ]
                                                    .filter(Boolean)
                                                    .join(', ');
                                                const link =
                                                    work.demo_url ??
                                                    work.repo_url;

                                                return (
                                                    <div
                                                        key={work.id}
                                                        className="cv-entry"
                                                    >
                                                        <p className="text-[10pt] leading-snug text-black">
                                                            <span className="font-bold">
                                                                {work.title}
                                                            </span>
                                                            {meta ? (
                                                                <span className="text-neutral-700 italic">
                                                                    {' '}
                                                                    ({meta})
                                                                </span>
                                                            ) : null}
                                                        </p>
                                                        {link ? (
                                                            <p className="text-[9.5pt] text-neutral-600">
                                                                {stripProtocol(
                                                                    link,
                                                                )}
                                                            </p>
                                                        ) : null}
                                                        {work.summary ? (
                                                            <ul className="mt-1 list-disc pl-5 text-[10pt] leading-[1.45] text-neutral-900">
                                                                <li>
                                                                    {
                                                                        work.summary
                                                                    }
                                                                </li>
                                                            </ul>
                                                        ) : null}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </section>
                                ) : null}

                                {/* Education */}
                                <section className="mt-5">
                                    <h2 className="border-b border-neutral-400 pb-1 text-[10.5pt] font-bold tracking-wide text-neutral-900 uppercase">
                                        {labels.education}
                                    </h2>
                                    <div className="cv-entry mt-2.5">
                                        <p className="text-[10pt] leading-snug text-black">
                                            <span className="font-bold">
                                                {labels.degree}
                                            </span>
                                            {profile.angkatan ? (
                                                <span className="font-semibold text-neutral-800 italic">
                                                    {' '}
                                                    ({labels.cohort}{' '}
                                                    {profile.angkatan})
                                                </span>
                                            ) : null}
                                        </p>
                                        <p className="text-[10pt] text-neutral-800">
                                            {labels.university}
                                        </p>
                                        {gpa.trim() ? (
                                            <ul className="mt-1 list-disc pl-5 text-[10pt] leading-[1.45] text-neutral-900">
                                                <li>
                                                    {labels.gpa}: {gpa.trim()}
                                                </li>
                                            </ul>
                                        ) : null}
                                    </div>
                                </section>

                                {/* Organizational Experience */}
                                {includedOrganizations.length > 0 ? (
                                    <section className="mt-5">
                                        <h2 className="border-b border-neutral-400 pb-1 text-[10.5pt] font-bold tracking-wide text-neutral-900 uppercase">
                                            {labels.organizations}
                                        </h2>
                                        <div className="mt-2.5 space-y-3.5">
                                            {includedOrganizations.map(
                                                (org) => {
                                                    const bullets =
                                                        splitBulletLines(
                                                            org.description,
                                                        );
                                                    const period = `${formatDateByLang(org.start_date, lang)} – ${org.is_current ? labels.present : formatDateByLang(org.end_date, lang)}`;

                                                    return (
                                                        <div
                                                            key={org.id}
                                                            className="cv-entry"
                                                        >
                                                            <p className="text-[10pt] leading-snug text-black">
                                                                <span className="font-bold">
                                                                    {
                                                                        org.position
                                                                    }
                                                                    , {org.name}
                                                                </span>{' '}
                                                                <span className="font-semibold text-neutral-800 italic">
                                                                    ({period})
                                                                </span>
                                                            </p>
                                                            {org.location ? (
                                                                <p className="text-[9.5pt] text-neutral-600">
                                                                    {
                                                                        org.location
                                                                    }
                                                                </p>
                                                            ) : null}
                                                            {bullets.length >
                                                            0 ? (
                                                                <ul className="mt-1 list-disc space-y-1 pl-5 text-[10pt] leading-[1.45] text-neutral-900">
                                                                    {bullets.map(
                                                                        (
                                                                            line,
                                                                            idx,
                                                                        ) => (
                                                                            <li
                                                                                key={
                                                                                    idx
                                                                                }
                                                                            >
                                                                                {
                                                                                    line
                                                                                }
                                                                            </li>
                                                                        ),
                                                                    )}
                                                                </ul>
                                                            ) : null}
                                                        </div>
                                                    );
                                                },
                                            )}
                                        </div>
                                    </section>
                                ) : null}

                                {/* Achievements & Certifications */}
                                {includedAchievements.length > 0 ? (
                                    <section className="mt-5">
                                        <h2 className="border-b border-neutral-400 pb-1 text-[10.5pt] font-bold tracking-wide text-neutral-900 uppercase">
                                            {labels.achievements}
                                        </h2>
                                        <ul className="mt-2 list-disc space-y-1 pl-5 text-[10pt] leading-[1.45] text-neutral-900">
                                            {includedAchievements.map((ach) => (
                                                <li
                                                    key={ach.id}
                                                    className="cv-entry"
                                                >
                                                    <span className="font-bold text-black">
                                                        {ach.title}
                                                    </span>
                                                    {' — '}
                                                    {ach.organizer}{' '}
                                                    <span className="italic">
                                                        ({ach.year})
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </section>
                                ) : null}

                                {/* Technical Skills */}
                                {combinedSkills.length > 0 ? (
                                    <section className="mt-5">
                                        <h2 className="border-b border-neutral-400 pb-1 text-[10.5pt] font-bold tracking-wide text-neutral-900 uppercase">
                                            {labels.skills}
                                        </h2>
                                        <ul className="mt-2 list-disc space-y-1 pl-5 text-[10pt] leading-[1.45] text-neutral-900">
                                            <li>{combinedSkills.join(', ')}</li>
                                        </ul>
                                    </section>
                                ) : null}
                            </article>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
