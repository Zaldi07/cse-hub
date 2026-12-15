import { Form, Head } from '@inertiajs/react';
import { GraduationCap, Users } from 'lucide-react';
import { useState } from 'react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { cn } from '@/lib/utils';
import { login } from '@/routes';
import { store } from '@/routes/register';

type Props = {
    passwordRules: string;
};

type AccountType = 'mahasiswa' | 'umum';

export default function Register({ passwordRules }: Props) {
    const searchParams =
        typeof window !== 'undefined'
            ? new URLSearchParams(window.location.search)
            : null;
    const prefilledName = searchParams?.get('name') ?? '';
    const prefilledEmail = searchParams?.get('email') ?? '';
    const [accountType, setAccountType] = useState<AccountType>('mahasiswa');

    return (
        <>
            <Head title="Daftar Akun | CSE.hub" />
            <Form
                {...store.form()}
                resetOnSuccess={['password', 'password_confirmation']}
                disableWhileProcessing
                className="flex flex-col gap-5"
            >
                {({ processing, errors }) => (
                    <>
                        <input
                            type="hidden"
                            name="account_type"
                            value={accountType}
                        />

                        <div className="grid gap-4">
                            <div className="grid gap-2">
                                <Label>Daftar Sebagai</Label>
                                <div className="grid grid-cols-2 gap-2.5">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setAccountType('mahasiswa')
                                        }
                                        className={cn(
                                            'flex items-center gap-2 rounded-lg border px-3 py-2.5 text-left text-xs font-medium transition-colors',
                                            accountType === 'mahasiswa'
                                                ? 'border-primary bg-primary/8 text-primary'
                                                : 'border-border bg-card text-muted-foreground hover:text-foreground',
                                        )}
                                    >
                                        <GraduationCap className="size-4 shrink-0" />
                                        <div>
                                            <span className="block font-semibold">
                                                Mahasiswa
                                            </span>
                                            <span className="text-[10px] opacity-80">
                                                Portofolio &amp; CV ATS
                                            </span>
                                        </div>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setAccountType('umum')}
                                        className={cn(
                                            'flex items-center gap-2 rounded-lg border px-3 py-2.5 text-left text-xs font-medium transition-colors',
                                            accountType === 'umum'
                                                ? 'border-primary bg-primary/8 text-primary'
                                                : 'border-border bg-card text-muted-foreground hover:text-foreground',
                                        )}
                                    >
                                        <Users className="size-4 shrink-0" />
                                        <div>
                                            <span className="block font-semibold">
                                                Umum / Guru
                                            </span>
                                            <span className="text-[10px] opacity-80">
                                                Unduh &amp; ulas karya
                                            </span>
                                        </div>
                                    </button>
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="name">Nama Lengkap</Label>
                                <Input
                                    id="name"
                                    type="text"
                                    required
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="name"
                                    name="name"
                                    defaultValue={prefilledName}
                                    placeholder="Nama lengkap Anda"
                                />
                                <InputError message={errors.name} />
                            </div>

                            {accountType === 'mahasiswa' ? (
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="grid gap-2">
                                        <Label htmlFor="nim">
                                            NIM (Opsional)
                                        </Label>
                                        <Input
                                            id="nim"
                                            type="text"
                                            name="nim"
                                            tabIndex={2}
                                            placeholder="2201940"
                                        />
                                        <InputError message={errors.nim} />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="angkatan">
                                            Angkatan (Opsional)
                                        </Label>
                                        <Input
                                            id="angkatan"
                                            type="number"
                                            name="angkatan"
                                            min={2000}
                                            max={2100}
                                            tabIndex={2}
                                            placeholder="2022"
                                        />
                                        <InputError message={errors.angkatan} />
                                    </div>
                                </div>
                            ) : null}

                            <div className="grid gap-2">
                                <Label htmlFor="email">Alamat Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    required
                                    tabIndex={3}
                                    autoComplete="email"
                                    name="email"
                                    defaultValue={prefilledEmail}
                                    placeholder={
                                        accountType === 'mahasiswa'
                                            ? 'nama@upi.edu'
                                            : 'nama@email.com'
                                    }
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="password">Kata Sandi</Label>
                                <PasswordInput
                                    id="password"
                                    required
                                    tabIndex={4}
                                    autoComplete="new-password"
                                    name="password"
                                    placeholder="Minimal 8 karakter"
                                    passwordrules={passwordRules}
                                />
                                <InputError message={errors.password} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="password_confirmation">
                                    Konfirmasi Kata Sandi
                                </Label>
                                <PasswordInput
                                    id="password_confirmation"
                                    required
                                    tabIndex={5}
                                    autoComplete="new-password"
                                    name="password_confirmation"
                                    placeholder="Ulangi kata sandi"
                                    passwordrules={passwordRules}
                                />
                                <InputError
                                    message={errors.password_confirmation}
                                />
                            </div>

                            <Button
                                type="submit"
                                className="mt-2 w-full"
                                tabIndex={6}
                                data-test="register-user-button"
                            >
                                {processing && <Spinner />}
                                Daftar Sekarang
                            </Button>
                        </div>

                        <div className="text-center text-sm text-muted-foreground">
                            Sudah punya akun?{' '}
                            <TextLink href={login()} tabIndex={7}>
                                Masuk
                            </TextLink>
                        </div>
                    </>
                )}
            </Form>
        </>
    );
}

Register.layout = {
    title: 'Buat Akun CSE.hub',
    description:
        'Daftar langsung tanpa perlu menunggu verifikasi email untuk mengakses portal.',
};
