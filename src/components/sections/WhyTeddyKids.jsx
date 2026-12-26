import { motion } from 'framer-motion';
import { Camera, Tv, Dumbbell, Music, Palette, ShieldCheck, Star, Users } from 'lucide-react';

const features = [
    {
        icon: ShieldCheck,
        title: "CCTV Monitored",
        desc: "24/7 camera surveillance across all classrooms and play areas for complete parent peace of mind.",
        color: "text-green-500",
        bg: "bg-green-50",
        border: "border-green-100",
    },
    {
        icon: Star,
        title: "Trained Teachers",
        desc: "All our educators are professionally trained in early childhood development and child psychology.",
        color: "text-yellow-500",
        bg: "bg-yellow-50",
        border: "border-yellow-100",
    },
    {
        icon: Tv,
        title: "Projector Accessible",
        desc: "Smart classrooms equipped with interactive projectors to make learning visual, fun, and engaging.",
        color: "text-blue-500",
        bg: "bg-blue-50",
        border: "border-blue-100",
    },
    {
        icon: Dumbbell,
        title: "Play Area & Games",
        desc: "Dedicated outdoor and indoor play zones with age-appropriate games, slides, and activity sets.",
        color: "text-orange-500",
        bg: "bg-orange-50",
        border: "border-orange-100",
    },
    {
        icon: Music,
        title: "Dance & Music",
        desc: "Western dance, classical dance, and music sessions that nurture creativity and cultural appreciation.",
        color: "text-purple-500",
        bg: "bg-purple-50",
        border: "border-purple-100",
    },
    {
        icon: Palette,
        title: "Arts & Crafts",
        desc: "Regular art, clay modeling, and craft sessions to develop fine motor skills and creative expression.",
        color: "text-pink-500",
        bg: "bg-pink-50",
        border: "border-pink-100",
    },
    {
        icon: Users,
        title: "Extracurricular Activities",
        desc: "Aerobics, Zumba, cooking adventures, brain-boosting activities, shlokas, and much more.",
        color: "text-indigo-500",
        bg: "bg-indigo-50",
        border: "border-indigo-100",
    },
    {
        icon: Camera,
        title: "Safe Environment",
        desc: "Fully child-proofed, hygienic classrooms with safety-first policies and caring staff at every step.",
        color: "text-red-500",
        bg: "bg-red-50",
        border: "border-red-100",
    },
];

const WhyTeddyKids = () => {
    return (
        <section className="relative py-20 md:py-32 px-4 md:px-8 bg-slate-50" id="why-us">
            <div className="max-w-[85rem] mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 md:mb-24 text-center"
                >
                    <span className="text-slate-400 font-bold tracking-widest uppercase text-sm mb-4 block">Why Parents Choose Us</span>
                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-tight">
                        Everything your child <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-purple-500">needs to thrive.</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
                    {features.map((f, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-30px" }}
                            transition={{ delay: idx * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            className={`group relative bg-white rounded-[1.5rem] p-7 md:p-8 border ${f.border} hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-default`}
                        >
                            <div className={`w-12 h-12 md:w-14 md:h-14 ${f.bg} rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110`}>
                                <f.icon className={`w-6 h-6 md:w-7 md:h-7 ${f.color}`} strokeWidth={1.75} />
                            </div>
                            <h3 className="text-lg md:text-xl font-extrabold text-slate-900 mb-3 tracking-tight">{f.title}</h3>
                            <p className="text-slate-500 font-medium leading-relaxed text-sm md:text-base">{f.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyTeddyKids;
