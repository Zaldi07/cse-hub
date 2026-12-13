import { Head, router, useForm } from '@inertiajs/react';
import { Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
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
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import admin from '@/routes/admin';
import type { CategoryItem, SkillItem, User } from '@/types';

type MasterDataProps = {
    users: User[];
    categories: CategoryItem[];
    skills: SkillItem[];
};

export default function AdminMasterData({
    users,
    categories,
    skills,
}: MasterDataProps) {
    const [userDialogOpen, setUserDialogOpen] = useState(false);

    const userForm = useForm({
        name: '',
        email: '',
        role: 'mahasiswa',
        nim: '',
        nip: '',
        angkatan: '2025',
        password: 'password',
    });

    const categoryForm = useForm({
        name: '',
        description: '',
    });

    const skillForm = useForm({
        name: '',
    });

    const submitUser = (event: FormEvent): void => {
        event.preventDefault();
        userForm.post(admin.master.users.store.url(), {
            onSuccess: () => {
                setUserDialogOpen(false);
                userForm.reset('name', 'email', 'nim', 'nip');
            },
        });
    };

    const submitCategory = (event: FormEvent): void => {
        event.preventDefault();
        categoryForm.post(admin.master.categories.store.url(), {
            onSuccess: () => categoryForm.reset(),
        });
    };

    const submitSkill = (event: FormEvent): void => {
        event.preventDefault();
        skillForm.post(admin.master.skills.store.url(), {
            onSuccess: () => skillForm.reset(),
        });
    };

    return (
        <>
            <Head title="Master Data Prodi | CSE.hub" />

            <div className="flex flex-1 flex-col gap-6 p-4 lg:p-6">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Master Data Program Studi
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Kelola akun Mahasiswa &amp; Dosen, kategori karya, serta
                        daftar keahlian (skill tags).
                    </p>
                </div>

                <Tabs defaultValue="users">
                    <TabsList>
                        <TabsTrigger value="users">
                            Mahasiswa &amp; Dosen ({users.length})
                        </TabsTrigger>
                        <TabsTrigger value="categories">
                            Kategori Karya ({categories.length})
                        </TabsTrigger>
                        <TabsTrigger value="skills">
                            Skill Tags ({skills.length})
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="users" className="mt-4 space-y-4">
                        <div className="flex justify-end">
                            <Button
                                type="button"
                                size="sm"
                                onClick={() => setUserDialogOpen(true)}
                            >
                                <Plus className="mr-1.5 size-3.5" />
                                Tambah Mahasiswa / Dosen
                            </Button>
                        </div>

                        <Card>
                            <CardContent className="p-0">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Nama</TableHead>
                                            <TableHead>Email</TableHead>
                                            <TableHead>Peran</TableHead>
                                            <TableHead>NIM / NIP</TableHead>
                                            <TableHead className="text-right">
                                                Aksi
                                            </TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {users.map((u) => (
                                            <TableRow key={u.id}>
                                                <TableCell className="font-medium">
                                                    {u.name}
                                                </TableCell>
                                                <TableCell className="text-xs text-muted-foreground">
                                                    {u.email}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge
                                                        variant="secondary"
                                                        className="capitalize"
                                                    >
                                                        {u.role}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="font-mono text-xs">
                                                    {u.nim ?? u.nip ?? '-'}
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="icon"
                                                        className="size-8 text-destructive hover:text-destructive"
                                                        onClick={() => {
                                                            if (
                                                                window.confirm(
                                                                    'Hapus akun ini?',
                                                                )
                                                            ) {
                                                                router.delete(
                                                                    admin.master.users.destroy.url(
                                                                        u.id,
                                                                    ),
                                                                );
                                                            }
                                                        }}
                                                    >
                                                        <Trash2 className="size-3.5" />
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="categories" className="mt-4 space-y-4">
                        <Card>
                            <CardContent className="pt-5">
                                <form
                                    onSubmit={submitCategory}
                                    className="flex flex-wrap items-end gap-3"
                                >
                                    <div className="min-w-48 flex-1 space-y-1.5">
                                        <Label htmlFor="cat_name">
                                            Nama Kategori
                                        </Label>
                                        <Input
                                            id="cat_name"
                                            required
                                            value={categoryForm.data.name}
                                            onChange={(e) =>
                                                categoryForm.setData(
                                                    'name',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Misal: IoT & Embedded"
                                        />
                                    </div>
                                    <div className="min-w-64 flex-1 space-y-1.5">
                                        <Label htmlFor="cat_desc">
                                            Deskripsi Singkat
                                        </Label>
                                        <Input
                                            id="cat_desc"
                                            value={
                                                categoryForm.data.description
                                            }
                                            onChange={(e) =>
                                                categoryForm.setData(
                                                    'description',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                    </div>
                                    <Button
                                        type="submit"
                                        disabled={categoryForm.processing}
                                    >
                                        Tambah Kategori
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardContent className="p-0">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Kategori</TableHead>
                                            <TableHead>Jumlah Karya</TableHead>
                                            <TableHead className="text-right">
                                                Aksi
                                            </TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {categories.map((cat) => (
                                            <TableRow key={cat.id}>
                                                <TableCell className="font-medium">
                                                    {cat.name}
                                                </TableCell>
                                                <TableCell className="font-mono text-xs">
                                                    {cat.works_count ?? 0}
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="icon"
                                                        className="size-8 text-destructive hover:text-destructive"
                                                        onClick={() =>
                                                            router.delete(
                                                                admin.master.categories.destroy.url(
                                                                    cat.id,
                                                                ),
                                                            )
                                                        }
                                                    >
                                                        <Trash2 className="size-3.5" />
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="skills" className="mt-4 space-y-4">
                        <Card>
                            <CardContent className="pt-5">
                                <form
                                    onSubmit={submitSkill}
                                    className="flex flex-wrap items-end gap-3"
                                >
                                    <div className="min-w-56 flex-1 space-y-1.5">
                                        <Label htmlFor="skill_name">
                                            Nama Skill Tag
                                        </Label>
                                        <Input
                                            id="skill_name"
                                            required
                                            value={skillForm.data.name}
                                            onChange={(e) =>
                                                skillForm.setData(
                                                    'name',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Misal: Docker, Figma, TensorFlow"
                                        />
                                    </div>
                                    <Button
                                        type="submit"
                                        disabled={skillForm.processing}
                                    >
                                        Tambah Skill
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>

                        <div className="flex flex-wrap gap-2">
                            {skills.map((skill) => (
                                <Badge
                                    key={skill.id}
                                    variant="secondary"
                                    className="gap-2 py-1.5 pr-1.5 pl-3 text-xs"
                                >
                                    <span>
                                        {skill.name} ({skill.users_count ?? 0})
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            router.delete(
                                                admin.master.skills.destroy.url(
                                                    skill.id,
                                                ),
                                            )
                                        }
                                        className="cursor-pointer rounded-full p-0.5 text-muted-foreground hover:bg-destructive/15 hover:text-destructive"
                                        aria-label={`Hapus ${skill.name}`}
                                    >
                                        <Trash2 className="size-3" />
                                    </button>
                                </Badge>
                            ))}
                        </div>
                    </TabsContent>
                </Tabs>
            </div>

            <Dialog open={userDialogOpen} onOpenChange={setUserDialogOpen}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Tambah Mahasiswa / Dosen</DialogTitle>
                        <DialogDescription>
                            Buat akun resmi Prodi Pendidikan Ilmu Komputer UPI.
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={submitUser} className="space-y-4">
                        <div className="space-y-1.5">
                            <Label htmlFor="mu_name">Nama Lengkap</Label>
                            <Input
                                id="mu_name"
                                required
                                value={userForm.data.name}
                                onChange={(e) =>
                                    userForm.setData('name', e.target.value)
                                }
                            />
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="mu_email">Email UPI</Label>
                            <Input
                                id="mu_email"
                                type="email"
                                required
                                value={userForm.data.email}
                                onChange={(e) =>
                                    userForm.setData('email', e.target.value)
                                }
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1.5">
                                <Label>Peran</Label>
                                <Select
                                    value={userForm.data.role}
                                    onValueChange={(value) =>
                                        userForm.setData('role', value)
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="mahasiswa">
                                            Mahasiswa
                                        </SelectItem>
                                        <SelectItem value="dosen">
                                            Dosen
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-1.5">
                                <Label htmlFor="mu_angkatan">Angkatan</Label>
                                <Input
                                    id="mu_angkatan"
                                    type="number"
                                    value={userForm.data.angkatan}
                                    onChange={(e) =>
                                        userForm.setData(
                                            'angkatan',
                                            e.target.value,
                                        )
                                    }
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="mu_id">
                                {userForm.data.role === 'mahasiswa'
                                    ? 'NIM'
                                    : 'NIP'}
                            </Label>
                            <Input
                                id="mu_id"
                                value={
                                    userForm.data.role === 'mahasiswa'
                                        ? userForm.data.nim
                                        : userForm.data.nip
                                }
                                onChange={(e) =>
                                    userForm.setData(
                                        userForm.data.role === 'mahasiswa'
                                            ? 'nim'
                                            : 'nip',
                                        e.target.value,
                                    )
                                }
                            />
                        </div>

                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setUserDialogOpen(false)}
                            >
                                Batal
                            </Button>
                            <Button
                                type="submit"
                                disabled={userForm.processing}
                            >
                                Simpan Akun
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}

AdminMasterData.layout = {
    breadcrumbs: [
        { title: 'Dashboard Admin Prodi', href: admin.dashboard() },
        { title: 'Master Data', href: admin.master.index() },
    ],
};
