import { motion } from 'framer-motion';

const stats = [
    { value: "14+", label: "Years of Excellence" },
    { value: "2000+", label: "Happy Alumni" },
    { value: "Top 10", label: "Awarded Preschool" },
    { value: "4", label: "Age Groups" },
    { value: "100%", label: "Safety Certified" },
    { value: "Since 2010", label: "Trusted by Families" },
];

const MarqueeItem = ({ value, label }) => (
    <div className="flex items-center gap-4 flex-shrink-0 px-10 md:px-14">
        <span className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap">{value}</span>
        <span className="text-slate-400 font-bold text-sm md:text-base uppercase tracking-widest leading-tight max-w-[80px]">{label}</span>
        <div className="w-px h-10 bg-slate-200 ml-4 flex-shrink-0" />
    </div>
);

const OrbitingStats = () => {
    const doubled = [...stats, ...stats];

    return (
        <section className="relative py-12 md:py-16 bg-white border-y border-slate-100 overflow-hidden">
            <div className="flex" style={{ animation: "marquee 30s linear infinite" }}>
                {doubled.map((s, i) => (
                    <MarqueeItem key={i} value={s.value} label={s.label} />
                ))}
            </div>
            <style>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
            `}</style>
        </section>
    );
};

export default OrbitingStats;
