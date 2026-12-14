import Reveal from "./Reveal";

export default function SectionHeading({
    en,
    title,
    lead,
    center = false,
}: {
    en: string;
    title: React.ReactNode;
    lead?: React.ReactNode;
    center?: boolean;
}) {
    return (
        <Reveal className={`mb-10 ${center ? "text-center" : ""}`}>
            <div className={`mb-4 h-1.5 w-14 rounded-full bg-brand ${center ? "mx-auto" : ""}`} />
            <p className="text-sm font-extrabold tracking-[0.2em] text-brand">{en}</p>
            <h2 className="mt-2 text-2xl font-extrabold leading-snug text-navy md:text-4xl">{title}</h2>
            {lead && <p className="mt-4 leading-relaxed text-ink-muted md:text-lg">{lead}</p>}
        </Reveal>
    );
}
