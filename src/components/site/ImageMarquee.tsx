import Image from "next/image";

// 画像を横に流し続ける帯（マウスを乗せると止まる）
export default function ImageMarquee({
    items,
}: {
    items: { id: string; image: string; label: string }[];
}) {
    const loop = [...items, ...items];
    return (
        <div className="group relative overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
            <ul className="flex w-max gap-6 [animation:marquee_45s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:[animation:none]">
                {loop.map((it, i) => (
                    <li key={`${it.id}-${i}`} className="w-[300px] flex-none md:w-[380px]" aria-hidden={i >= items.length}>
                        <div className="overflow-hidden rounded-xl border border-navy/10 bg-white shadow-[0_10px_30px_rgba(30,50,80,.10)]">
                            <Image src={it.image} alt={`${it.label}のホームページのイメージ`} width={1600} height={1200} className="h-auto w-full" />
                        </div>
                        <p className="mt-3 text-center text-sm font-bold text-navy">{it.label}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}
