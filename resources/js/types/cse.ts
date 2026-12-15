export type WorkType =
    | 'aplikasi_web'
    | 'media_skripsi'
    | 'gim_edukasi'
    | 'ui_ux'
    | 'riset';

export type CurationStatus = 'pending' | 'approved' | 'rejected';

export type VerificationStatus = 'pending' | 'verified' | 'rejected';

export type OpportunityType = 'asprak' | 'alumni';

export type ApplicationStatus =
    | 'pending'
    | 'reviewed'
    | 'accepted'
    | 'rejected';

export type CategoryItem = {
    id: number;
    name: string;
    slug: string;
    description?: string | null;
    works_count?: number;
};

export type SkillItem = {
    id: number;
    name: string;
    slug: string;
    users_count?: number;
};

export type SupervisorOption = {
    id: number;
    name: string;
    nip?: string | null;
};

export type WorkItem = {
    id: number;
    title: string;
    slug: string;
    type: WorkType;
    is_thesis: boolean;
    summary: string | null;
    description: string;
    thumbnail_path: string | null;
    media_file_path: string | null;
    demo_url: string | null;
    repo_url: string | null;
    primary_language: string | null;
    github_stars: number;
    github_synced_at: string | null;
    status: CurationStatus;
    curation_note: string | null;
    downloads_count: number;
    reviews_count?: number;
    supervisor_id?: number | null;
    supervisor?: SupervisorOption | null;
    curator?: {
        id: number;
        name: string;
    } | null;
    category?: CategoryItem | null;
    user?: {
        id: number;
        name: string;
        username: string | null;
        nim?: string | null;
        angkatan?: number | null;
        avatar?: string | null;
        headline?: string | null;
        is_verified?: boolean;
    };
    created_at: string;
};

export type EmploymentType =
    | 'magang'
    | 'penuh_waktu'
    | 'paruh_waktu'
    | 'asisten'
    | 'freelance';

export type WorkExperienceItem = {
    id: number;
    role: string;
    company: string;
    employment_type: EmploymentType;
    location: string | null;
    start_date: string;
    end_date: string | null;
    is_current: boolean;
    description: string | null;
};

export type OrganizationItem = {
    id: number;
    name: string;
    position: string;
    location: string | null;
    start_date: string;
    end_date: string | null;
    is_current: boolean;
    description: string | null;
};

export type AchievementItem = {
    id: number;
    title: string;
    organizer: string;
    kind: 'prestasi' | 'sertifikasi';
    level: 'internasional' | 'nasional' | 'provinsi' | 'kampus';
    year: number;
    certificate_path: string | null;
    credential_url: string | null;
    verification_status: VerificationStatus;
    verification_note: string | null;
    user?: {
        id: number;
        name: string;
        username: string | null;
        nim?: string | null;
        angkatan?: number | null;
    };
};

export type OpportunityItem = {
    id: number;
    type: OpportunityType;
    title: string;
    slug: string;
    organization: string;
    course_name: string | null;
    location: string | null;
    highlight: string | null;
    quota: number | null;
    tags: string[];
    description: string;
    requirements: string | null;
    external_url: string | null;
    deadline: string | null;
    is_open: boolean;
    applications_count?: number;
    has_applied?: boolean;
    creator?: {
        id: number;
        name: string;
    };
};

export type ApplicationItem = {
    id: number;
    motivation: string | null;
    status: ApplicationStatus;
    reviewer_note: string | null;
    created_at: string;
    opportunity?: OpportunityItem;
    user?: {
        id: number;
        name: string;
        username: string | null;
        nim: string | null;
        angkatan: number | null;
        headline: string | null;
        avatar: string | null;
        works_count?: number;
        achievements_count?: number;
        skills?: SkillItem[];
    };
};

export type ReviewItem = {
    id: number;
    rating: number;
    comment: string;
    is_academic: boolean;
    created_at: string;
    user?: {
        id: number;
        name: string;
        username: string | null;
        role: string;
        avatar: string | null;
    };
};

export type TalentProfileItem = {
    id: number;
    name: string;
    username: string | null;
    nim: string | null;
    angkatan: number | null;
    headline: string | null;
    bio: string | null;
    avatar: string | null;
    location: string | null;
    github_url: string | null;
    linkedin_url: string | null;
    website_url: string | null;
    is_verified: boolean;
    works_count: number;
    achievements_count: number;
    work_experiences_count?: number;
    skills: SkillItem[];
};
