import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Camera, Save } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import mahasiswa from '@/routes/mahasiswa';
import profileRoutes from '@/routes/profile';
import type { SkillItem, User } from '@/types';

type ProfileUser = User & {
    skills: SkillItem[];
};

type EditProfileProps = {
    profile: ProfileUser;
    allSkills: SkillItem[];
};

function getInitials(name: string): string {
    return name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
}

export default function EditProfile({ profile, allSkills }: EditProfileProps) {
    const [avatarPreview, setAvatarPreview] = useState<string | null>(
        profile.avatar ?? null,
    );

    const form = useForm<{
        name: string;
        nim: string;
        angkatan: string;
        headline: string;
        bio: string;
        location: string;
        github_url: string;
        linkedin_url: string;
        website_url: string;
        avatar: File | null;
        skill_ids: number[];
    }>({
        name: profile.name,
        nim: profile.nim ?? '',
        angkatan: profile.angkatan ? String(profile.angkatan) : '',
        headline: profile.headline ?? '',
        bio: profile.bio ?? '',
        location: profile.location ?? '',
        github_url: profile.github_url ?? '',
        linkedin_url: profile.linkedin_url ?? '',
        website_url: profile.website_url ?? '',
        avatar: null,
        skill_ids: profile.skills.map((skill) => skill.id),
    });

    useEffect(() => {
        return () => {
            if (avatarPreview && avatarPreview.startsWith('blob:')) {
                URL.revokeObjectURL(avatarPreview);
            }
        };
    }, [avatarPreview]);

    const handleAvatarChange = (event: ChangeEvent<HTMLInputElement>): void => {
        const file = event.target.files?.[0] ?? null;
        form.setData('avatar', file);

        if (file) {
            const objectUrl = URL.createObjectURL(file);
            setAvatarPreview(objectUrl);
        }
    };

    const toggleSkill = (skillId: number): void => {
        const exists = form.data.skill_ids.includes(skillId);
        form.setData(
            'skill_ids',
            exists
                ? form.data.skill_ids.filter((id) => id !== skillId)
                : [...form.data.skill_ids, skillId],
        );
    };

    const submit = (event: FormEvent): void => {
        event.preventDefault();
        form.transform((data) => ({
            ...data,
            _method: 'patch',
        }));
        form.post(mahasiswa.profile.update.url(), {
            forceFormData: true,
        });
    };

    const backHref = profileRoutes.show.url(
        profile.username ?? String(profile.id),
    );

    return (
        <>
            <Head title="Edit Profil Portofolio | CSE.hub" />

            <section className="mx-auto max-w-4xl px-6 py-10 lg:px-10 lg:py-12">
                <div className="mb-6">
                    <Button asChild variant="outline" size="sm">
                        <Link href={backHref}>
                            <ArrowLeft className="mr-1.5 size-3.5" />
                            Kembali ke Profil
                        </Link>
                    </Button>
                </div>

                <form onSubmit={submit} className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">
                                Foto &amp; Identitas Profil
                            </CardTitle>
                            <CardDescription>
                                Perbarui foto profil, nama tampilan, serta
                                informasi akademik Anda.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-5">
                            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                                <Avatar className="size-20 rounded-2xl border border-border">
                                    <AvatarImage
                                        src={avatarPreview ?? undefined}
                                        alt={form.data.name}
                                    />
                                    <AvatarFallback className="rounded-2xl text-lg font-semibold">
                                        {getInitials(form.data.name)}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="space-y-2">
                                    <Label
                                        htmlFor="avatar"
                                        className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-secondary px-3.5 py-2 text-xs font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
                                    >
                                        <Camera className="size-3.5" />
                                        Ubah Foto Profil
                                    </Label>
                                    <Input
                                        id="avatar"
                                        type="file"
                                        accept="image/png,image/jpeg,image/webp"
                                        onChange={handleAvatarChange}
                                        className="hidden"
                                    />
                                    <p className="text-[11px] text-muted-foreground">
                                        Format JPG, PNG, atau WebP. Maksimal 2
                                        MB.
                                    </p>
                                    {form.errors.avatar ? (
                                        <p className="text-xs text-destructive">
                                            {form.errors.avatar}
                                        </p>
                                    ) : null}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                <div className="space-y-1.5 sm:col-span-1">
                                    <Label htmlFor="name">Nama Lengkap</Label>
                                    <Input
                                        id="name"
                                        required
                                        value={form.data.name}
                                        onChange={(e) =>
                                            form.setData('name', e.target.value)
                                        }
                                    />
                                    {form.errors.name ? (
                                        <p className="text-xs text-destructive">
                                            {form.errors.name}
                                        </p>
                                    ) : null}
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="nim">NIM</Label>
                                    <Input
                                        id="nim"
                                        value={form.data.nim}
                                        onChange={(e) =>
                                            form.setData('nim', e.target.value)
                                        }
                                    />
                                    {form.errors.nim ? (
                                        <p className="text-xs text-destructive">
                                            {form.errors.nim}
                                        </p>
                                    ) : null}
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="angkatan">Angkatan</Label>
                                    <Input
                                        id="angkatan"
                                        type="number"
                                        value={form.data.angkatan}
                                        onChange={(e) =>
                                            form.setData(
                                                'angkatan',
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="headline">
                                    Headline Singkat
                                </Label>
                                <Input
                                    id="headline"
                                    value={form.data.headline}
                                    onChange={(e) =>
                                        form.setData('headline', e.target.value)
                                    }
                                    placeholder="Contoh: Full-stack Developer Laravel & React"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="bio">Bio Portofolio</Label>
                                <Textarea
                                    id="bio"
                                    rows={4}
                                    value={form.data.bio}
                                    onChange={(e) =>
                                        form.setData('bio', e.target.value)
                                    }
                                    placeholder="Ceritakan minat riset, pengalaman proyek, dan fokus keahlian Anda..."
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">
                                Tautan &amp; Keahlian
                            </CardTitle>
                            <CardDescription>
                                Kelola lokasi, tautan portofolio eksternal, dan
                                skill tag untuk direktori Talent Hub.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-5">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="space-y-1.5">
                                    <Label htmlFor="location">Lokasi</Label>
                                    <Input
                                        id="location"
                                        value={form.data.location}
                                        onChange={(e) =>
                                            form.setData(
                                                'location',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Bandung, Indonesia"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="github_url">
                                        URL GitHub
                                    </Label>
                                    <Input
                                        id="github_url"
                                        type="url"
                                        value={form.data.github_url}
                                        onChange={(e) =>
                                            form.setData(
                                                'github_url',
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="linkedin_url">
                                        URL LinkedIn
                                    </Label>
                                    <Input
                                        id="linkedin_url"
                                        type="url"
                                        value={form.data.linkedin_url}
                                        onChange={(e) =>
                                            form.setData(
                                                'linkedin_url',
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="website_url">
                                        URL Website / Portofolio
                                    </Label>
                                    <Input
                                        id="website_url"
                                        type="url"
                                        value={form.data.website_url}
                                        onChange={(e) =>
                                            form.setData(
                                                'website_url',
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label>Keahlian (Skill Tags)</Label>
                                <div className="grid grid-cols-2 gap-2.5 rounded-lg border border-border p-4 sm:grid-cols-3">
                                    {allSkills.map((skill) => {
                                        const checked =
                                            form.data.skill_ids.includes(
                                                skill.id,
                                            );

                                        return (
                                            <label
                                                key={skill.id}
                                                className="flex cursor-pointer items-center gap-2 text-xs font-medium"
                                            >
                                                <Checkbox
                                                    checked={checked}
                                                    onCheckedChange={() =>
                                                        toggleSkill(skill.id)
                                                    }
                                                />
                                                <span>{skill.name}</span>
                                            </label>
                                        );
                                    })}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex items-center justify-end gap-3">
                        <Button asChild variant="outline">
                            <Link href={backHref}>Batal</Link>
                        </Button>
                        <Button type="submit" disabled={form.processing}>
                            <Save className="mr-1.5 size-4" />
                            Simpan Perubahan
                        </Button>
                    </div>
                </form>
            </section>
        </>
    );
}
