// サービスごとのアイコン（線画）
const paths: Record<string, React.ReactNode> = {
    system: (
        <>
            <rect x="3" y="4" width="18" height="14" rx="2" />
            <path d="M3 8h18M8 12h8M8 15h5" />
        </>
    ),
    automation: (
        <>
            <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
            <path d="m13 7 3-3 3 3" />
        </>
    ),
    repair: (
        <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z" />
    ),
    website: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </>
    ),
};

export default function ServiceIcon({ id }: { id: string }) {
    return (
        <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-brand-light text-brand transition-colors group-hover:bg-brand group-hover:text-white">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {paths[id]}
            </svg>
        </span>
    );
}
