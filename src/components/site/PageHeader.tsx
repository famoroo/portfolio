import Reveal from "./Reveal";

export default function PageHeader({
    en,
    title,
    lead,
}: {
    en: string;
    title: string;
    lead?: React.ReactNode;
}) {
    return (
        <section className="bg-grid border-b border-navy/10">
            <Reveal y={16} className="mx-auto max-w-6xl px-5 py-14 md:py-20">
                <div className="mb-4 h-1.5 w-14 rounded-full bg-brand" />
                <p className="text-sm font-extrabold tracking-[0.2em] text-brand">{en}</p>
                <h1 className="mt-2 text-3xl font-extrabold text-navy md:text-5xl">{title}</h1>
                {lead && <p className="mt-5 max-w-3xl leading-relaxed text-ink-muted md:text-lg">{lead}</p>}
            </Reveal>
        </section>
    );
}
