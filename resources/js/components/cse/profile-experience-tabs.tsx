import { router, useForm } from '@inertiajs/react';
import {
    Briefcase,
    Building2,
    Calendar,
    MapPin,
    Pencil,
    Plus,
    Trash2,
    Users,
} from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { EmptyState } from '@/components/cse/empty-state';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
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
import { Textarea } from '@/components/ui/textarea';
import mahasiswa from '@/routes/mahasiswa';
import type {
    EmploymentType,
    OrganizationItem,
    WorkExperienceItem,
} from '@/types';

const employmentTypeLabel: Record<EmploymentType, string> = {
    magang: 'Magang',
    penuh_waktu: 'Penuh Waktu',
    paruh_waktu: 'Paruh Waktu',
    asisten: 'Asisten Praktikum',
    freelance: 'Freelance',
};

export function formatMonthYear(dateValue: string | null): string {
    if (!dateValue) {
        return '';
    }

    const parsed = new Date(`${dateValue}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) {
        return dateValue;
    }

    return new Intl.DateTimeFormat('id-ID', {
        month: 'short',
        year: 'numeric',
    }).format(parsed);
}

export function splitBulletLines(text: string | null): string[] {
    if (!text) {
        return [];
    }

    return text
        .split(/\r?\n/)
        .map((line) => line.replace(/^[-•*]\s*/, '').trim())
        .filter(Boolean);
}

type WorkExperiencesTabProps = {
    experiences: WorkExperienceItem[];
    isOwner: boolean;
};

export function WorkExperiencesTab({
    experiences,
    isOwner,
}: WorkExperiencesTabProps) {
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editing, setEditing] = useState<WorkExperienceItem | null>(null);

    const form = useForm<{
        role: string;
        company: string;
        employment_type: EmploymentType;
        location: string;
        start_date: string;
        end_date: string;
        is_current: boolean;
        description: string;
    }>({
        role: '',
        company: '',
        employment_type: 'magang',
        location: '',
        start_date: '',
        end_date: '',
        is_current: false,
        description: '',
    });

    const openCreate = (): void => {
        setEditing(null);
        form.reset();
        form.clearErrors();
        setDialogOpen(true);
    };

    const openEdit = (item: WorkExperienceItem): void => {
        setEditing(item);
        form.setData({
            role: item.role,
            company: item.company,
            employment_type: item.employment_type,
            location: item.location ?? '',
            start_date: item.start_date,
            end_date: item.end_date ?? '',
            is_current: item.is_current,
            description: item.description ?? '',
        });
        form.clearErrors();
        setDialogOpen(true);
    };

    const submit = (event: FormEvent): void => {
        event.preventDefault();
        if (editing) {
            form.patch(mahasiswa.experiences.update.url(editing.id), {
                onSuccess: () => setDialogOpen(false),
            });
        } else {
            form.post(mahasiswa.experiences.store.url(), {
                onSuccess: () => {
                    form.reset();
                    setDialogOpen(false);
                },
            });
        }
    };

    const handleDelete = (item: WorkExperienceItem): void => {
        if (
            window.confirm(
                `Hapus pengalaman "${item.role} di ${item.company}"?`,
            )
        ) {
            router.delete(mahasiswa.experiences.destroy.url(item.id));
        }
    };

    return (
        <div className="space-y-4">
            {isOwner ? (
                <div className="flex justify-end">
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={openCreate}
                    >
                        <Plus className="mr-1.5 size-3.5" />
                        Tambah Pengalaman Kerja
                    </Button>
                </div>
            ) : null}

            {experiences.length === 0 ? (
                <EmptyState
                    icon={Briefcase}
                    title="Belum ada pengalaman kerja"
                    description={
                        isOwner
                            ? 'Tambahkan pengalaman magang, asisten praktikum, atau pekerjaan agar profil dan CV ATS Anda makin lengkap.'
                            : 'Mahasiswa ini belum menambahkan pengalaman kerja.'
                    }
                    action={
                        isOwner ? (
                            <Button
                                type="button"
                                size="sm"
                                onClick={openCreate}
                            >
                                <Plus className="mr-1.5 size-3.5" />
                                Tambah Pengalaman
                            </Button>
                        ) : null
                    }
                />
            ) : (
                <div className="divide-y divide-border rounded-xl border border-border bg-card">
                    {experiences.map((item) => {
                        const bullets = splitBulletLines(item.description);

                        return (
                            <div
                                key={item.id}
                                className="flex flex-col gap-3 p-5"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div className="min-w-0 space-y-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h3 className="text-sm font-semibold text-foreground">
                                                {item.role}
                                            </h3>
                                            <Badge
                                                variant="secondary"
                                                className="text-[11px]"
                                            >
                                                {
                                                    employmentTypeLabel[
                                                        item.employment_type
                                                    ]
                                                }
                                            </Badge>
                                        </div>
                                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                                            <span className="inline-flex items-center gap-1 font-medium text-foreground/80">
                                                <Building2 className="size-3.5" />
                                                {item.company}
                                            </span>
                                            <span className="inline-flex items-center gap-1">
                                                <Calendar className="size-3.5" />
                                                {formatMonthYear(
                                                    item.start_date,
                                                )}{' '}
                                                –{' '}
                                                {item.is_current
                                                    ? 'Sekarang'
                                                    : formatMonthYear(
                                                          item.end_date,
                                                      ) || 'Selesai'}
                                            </span>
                                            {item.location ? (
                                                <span className="inline-flex items-center gap-1">
                                                    <MapPin className="size-3.5" />
                                                    {item.location}
                                                </span>
                                            ) : null}
                                        </div>
                                    </div>

                                    {isOwner ? (
                                        <div className="flex shrink-0 items-center gap-1">
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                className="size-8"
                                                onClick={() => openEdit(item)}
                                            >
                                                <Pencil className="size-3.5" />
                                                <span className="sr-only">
                                                    Edit pengalaman
                                                </span>
                                            </Button>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                className="size-8 text-destructive hover:text-destructive"
                                                onClick={() =>
                                                    handleDelete(item)
                                                }
                                            >
                                                <Trash2 className="size-3.5" />
                                                <span className="sr-only">
                                                    Hapus pengalaman
                                                </span>
                                            </Button>
                                        </div>
                                    ) : null}
                                </div>

                                {bullets.length > 0 ? (
                                    <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-muted-foreground">
                                        {bullets.map((line, index) => (
                                            <li key={index}>{line}</li>
                                        ))}
                                    </ul>
                                ) : null}
                            </div>
                        );
                    })}
                </div>
            )}

            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
                    <DialogHeader>
                        <DialogTitle>
                            {editing
                                ? 'Edit Pengalaman Kerja'
                                : 'Tambah Pengalaman Kerja'}
                        </DialogTitle>
                        <DialogDescription>
                            Data ini tampil di profil Talent Hub dan otomatis
                            tersedia di pembuat CV ATS.
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={submit} className="space-y-4">
                        <div className="space-y-1.5">
                            <Label htmlFor="exp-role">Posisi / Jabatan</Label>
                            <Input
                                id="exp-role"
                                required
                                value={form.data.role}
                                onChange={(e) =>
                                    form.setData('role', e.target.value)
                                }
                                placeholder="Frontend Developer Intern / Asisten Praktikum"
                            />
                            {form.errors.role ? (
                                <p className="text-xs text-destructive">
                                    {form.errors.role}
                                </p>
                            ) : null}
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div className="space-y-1.5">
                                <Label htmlFor="exp-company">
                                    Perusahaan / Instansi
                                </Label>
                                <Input
                                    id="exp-company"
                                    required
                                    value={form.data.company}
                                    onChange={(e) =>
                                        form.setData('company', e.target.value)
                                    }
                                    placeholder="PT Telkom Indonesia / Lab Pilkom UPI"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label>Jenis Pekerjaan</Label>
                                <Select
                                    value={form.data.employment_type}
                                    onValueChange={(value) =>
                                        form.setData(
                                            'employment_type',
                                            value as EmploymentType,
                                        )
                                    }
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="magang">
                                            Magang
                                        </SelectItem>
                                        <SelectItem value="asisten">
                                            Asisten Praktikum
                                        </SelectItem>
                                        <SelectItem value="paruh_waktu">
                                            Paruh Waktu
                                        </SelectItem>
                                        <SelectItem value="penuh_waktu">
                                            Penuh Waktu
                                        </SelectItem>
                                        <SelectItem value="freelance">
                                            Freelance
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="exp-location">
                                Lokasi (Opsional)
                            </Label>
                            <Input
                                id="exp-location"
                                value={form.data.location}
                                onChange={(e) =>
                                    form.setData('location', e.target.value)
                                }
                                placeholder="Bandung (Hybrid) / Remote"
                            />
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div className="space-y-1.5">
                                <Label htmlFor="exp-start">Tanggal Mulai</Label>
                                <Input
                                    id="exp-start"
                                    type="date"
                                    required
                                    value={form.data.start_date}
                                    onChange={(e) =>
                                        form.setData(
                                            'start_date',
                                            e.target.value,
                                        )
                                    }
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label htmlFor="exp-end">Tanggal Selesai</Label>
                                <Input
                                    id="exp-end"
                                    type="date"
                                    disabled={form.data.is_current}
                                    value={
                                        form.data.is_current
                                            ? ''
                                            : form.data.end_date
                                    }
                                    onChange={(e) =>
                                        form.setData('end_date', e.target.value)
                                    }
                                />
                                {form.errors.end_date ? (
                                    <p className="text-xs text-destructive">
                                        {form.errors.end_date}
                                    </p>
                                ) : null}
                            </div>
                        </div>

                        <label className="flex items-center gap-2 text-xs text-foreground">
                            <Checkbox
                                checked={form.data.is_current}
                                onCheckedChange={(checked) =>
                                    form.setData('is_current', checked === true)
                                }
                            />
                            Masih berlangsung hingga sekarang
                        </label>

                        <div className="space-y-1.5">
                            <Label htmlFor="exp-desc">
                                Tanggung Jawab &amp; Capaian (1 baris = 1 poin
                                CV)
                            </Label>
                            <Textarea
                                id="exp-desc"
                                rows={4}
                                value={form.data.description}
                                onChange={(e) =>
                                    form.setData('description', e.target.value)
                                }
                                placeholder={
                                    'Mengembangkan modul dashboard React & Laravel untuk 200+ pengguna.\nMengoptimalkan waktu muat halaman sebesar 30%.'
                                }
                            />
                        </div>

                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setDialogOpen(false)}
                            >
                                Batal
                            </Button>
                            <Button type="submit" disabled={form.processing}>
                                {form.processing ? 'Menyimpan...' : 'Simpan'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
}

type OrganizationsTabProps = {
    organizations: OrganizationItem[];
    isOwner: boolean;
};

export function OrganizationsTab({
    organizations,
    isOwner,
}: OrganizationsTabProps) {
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editing, setEditing] = useState<OrganizationItem | null>(null);

    const form = useForm<{
        name: string;
        position: string;
        location: string;
        start_date: string;
        end_date: string;
        is_current: boolean;
        description: string;
    }>({
        name: '',
        position: '',
        location: '',
        start_date: '',
        end_date: '',
        is_current: false,
        description: '',
    });

    const openCreate = (): void => {
        setEditing(null);
        form.reset();
        form.clearErrors();
        setDialogOpen(true);
    };

    const openEdit = (item: OrganizationItem): void => {
        setEditing(item);
        form.setData({
            name: item.name,
            position: item.position,
            location: item.location ?? '',
            start_date: item.start_date,
            end_date: item.end_date ?? '',
            is_current: item.is_current,
            description: item.description ?? '',
        });
        form.clearErrors();
        setDialogOpen(true);
    };

    const submit = (event: FormEvent): void => {
        event.preventDefault();
        if (editing) {
            form.patch(mahasiswa.organizations.update.url(editing.id), {
                onSuccess: () => setDialogOpen(false),
            });
        } else {
            form.post(mahasiswa.organizations.store.url(), {
                onSuccess: () => {
                    form.reset();
                    setDialogOpen(false);
                },
            });
        }
    };

    const handleDelete = (item: OrganizationItem): void => {
        if (
            window.confirm(
                `Hapus pengalaman organisasi "${item.position} di ${item.name}"?`,
            )
        ) {
            router.delete(mahasiswa.organizations.destroy.url(item.id));
        }
    };

    return (
        <div className="space-y-4">
            {isOwner ? (
                <div className="flex justify-end">
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={openCreate}
                    >
                        <Plus className="mr-1.5 size-3.5" />
                        Tambah Organisasi
                    </Button>
                </div>
            ) : null}

            {organizations.length === 0 ? (
                <EmptyState
                    icon={Users}
                    title="Belum ada pengalaman organisasi"
                    description={
                        isOwner
                            ? 'Tambahkan keaktifan di BEM, Himpunan, komunitas teknologi, atau kepanitiaan kampus.'
                            : 'Mahasiswa ini belum menambahkan pengalaman organisasi.'
                    }
                    action={
                        isOwner ? (
                            <Button
                                type="button"
                                size="sm"
                                onClick={openCreate}
                            >
                                <Plus className="mr-1.5 size-3.5" />
                                Tambah Organisasi
                            </Button>
                        ) : null
                    }
                />
            ) : (
                <div className="divide-y divide-border rounded-xl border border-border bg-card">
                    {organizations.map((item) => {
                        const bullets = splitBulletLines(item.description);

                        return (
                            <div
                                key={item.id}
                                className="flex flex-col gap-3 p-5"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div className="min-w-0 space-y-1">
                                        <h3 className="text-sm font-semibold text-foreground">
                                            {item.position}
                                        </h3>
                                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                                            <span className="inline-flex items-center gap-1 font-medium text-foreground/80">
                                                <Users className="size-3.5" />
                                                {item.name}
                                            </span>
                                            <span className="inline-flex items-center gap-1">
                                                <Calendar className="size-3.5" />
                                                {formatMonthYear(
                                                    item.start_date,
                                                )}{' '}
                                                –{' '}
                                                {item.is_current
                                                    ? 'Sekarang'
                                                    : formatMonthYear(
                                                          item.end_date,
                                                      ) || 'Selesai'}
                                            </span>
                                            {item.location ? (
                                                <span className="inline-flex items-center gap-1">
                                                    <MapPin className="size-3.5" />
                                                    {item.location}
                                                </span>
                                            ) : null}
                                        </div>
                                    </div>

                                    {isOwner ? (
                                        <div className="flex shrink-0 items-center gap-1">
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                className="size-8"
                                                onClick={() => openEdit(item)}
                                            >
                                                <Pencil className="size-3.5" />
                                                <span className="sr-only">
                                                    Edit organisasi
                                                </span>
                                            </Button>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                className="size-8 text-destructive hover:text-destructive"
                                                onClick={() =>
                                                    handleDelete(item)
                                                }
                                            >
                                                <Trash2 className="size-3.5" />
                                                <span className="sr-only">
                                                    Hapus organisasi
                                                </span>
                                            </Button>
                                        </div>
                                    ) : null}
                                </div>

                                {bullets.length > 0 ? (
                                    <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-muted-foreground">
                                        {bullets.map((line, index) => (
                                            <li key={index}>{line}</li>
                                        ))}
                                    </ul>
                                ) : null}
                            </div>
                        );
                    })}
                </div>
            )}

            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
                    <DialogHeader>
                        <DialogTitle>
                            {editing
                                ? 'Edit Pengalaman Organisasi'
                                : 'Tambah Pengalaman Organisasi'}
                        </DialogTitle>
                        <DialogDescription>
                            Catat peran kepemimpinan, organisasi kampus, atau
                            komunitas untuk profil dan CV ATS Anda.
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={submit} className="space-y-4">
                        <div className="space-y-1.5">
                            <Label htmlFor="org-name">Nama Organisasi</Label>
                            <Input
                                id="org-name"
                                required
                                value={form.data.name}
                                onChange={(e) =>
                                    form.setData('name', e.target.value)
                                }
                                placeholder="BEM Kemakom FPMIPA UPI / GDGoC UPI"
                            />
                            {form.errors.name ? (
                                <p className="text-xs text-destructive">
                                    {form.errors.name}
                                </p>
                            ) : null}
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div className="space-y-1.5">
                                <Label htmlFor="org-position">
                                    Jabatan / Peran
                                </Label>
                                <Input
                                    id="org-position"
                                    required
                                    value={form.data.position}
                                    onChange={(e) =>
                                        form.setData('position', e.target.value)
                                    }
                                    placeholder="Kepala Divisi Riset & Teknologi"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label htmlFor="org-location">
                                    Lokasi (Opsional)
                                </Label>
                                <Input
                                    id="org-location"
                                    value={form.data.location}
                                    onChange={(e) =>
                                        form.setData('location', e.target.value)
                                    }
                                    placeholder="Bandung"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div className="space-y-1.5">
                                <Label htmlFor="org-start">Tanggal Mulai</Label>
                                <Input
                                    id="org-start"
                                    type="date"
                                    required
                                    value={form.data.start_date}
                                    onChange={(e) =>
                                        form.setData(
                                            'start_date',
                                            e.target.value,
                                        )
                                    }
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label htmlFor="org-end">Tanggal Selesai</Label>
                                <Input
                                    id="org-end"
                                    type="date"
                                    disabled={form.data.is_current}
                                    value={
                                        form.data.is_current
                                            ? ''
                                            : form.data.end_date
                                    }
                                    onChange={(e) =>
                                        form.setData('end_date', e.target.value)
                                    }
                                />
                                {form.errors.end_date ? (
                                    <p className="text-xs text-destructive">
                                        {form.errors.end_date}
                                    </p>
                                ) : null}
                            </div>
                        </div>

                        <label className="flex items-center gap-2 text-xs text-foreground">
                            <Checkbox
                                checked={form.data.is_current}
                                onCheckedChange={(checked) =>
                                    form.setData('is_current', checked === true)
                                }
                            />
                            Masih aktif hingga sekarang
                        </label>

                        <div className="space-y-1.5">
                            <Label htmlFor="org-desc">
                                Kontribusi &amp; Pencapaian (1 baris = 1 poin
                                CV)
                            </Label>
                            <Textarea
                                id="org-desc"
                                rows={4}
                                value={form.data.description}
                                onChange={(e) =>
                                    form.setData('description', e.target.value)
                                }
                                placeholder={
                                    'Memimpin tim beranggotakan 8 orang untuk menyelenggarakan workshop web.\nMeningkatkan partisipasi peserta sebesar 40%.'
                                }
                            />
                        </div>

                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setDialogOpen(false)}
                            >
                                Batal
                            </Button>
                            <Button type="submit" disabled={form.processing}>
                                {form.processing ? 'Menyimpan...' : 'Simpan'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
}
