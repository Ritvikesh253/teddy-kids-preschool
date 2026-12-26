import { motion } from 'framer-motion';
import { Heart, BookOpen, Palette } from 'lucide-react';

const AboutSection = () => {
    return (
        <section className="relative w-full py-16 md:py-24 px-4 md:px-12 bg-white overflow-hidden" id="about">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-48 md:w-64 h-48 md:h-64 bg-blue-100 rounded-full blur-3xl opacity-40" />
                <div className="absolute bottom-20 right-10 w-56 md:w-80 h-56 md:h-80 bg-pink-100 rounded-full blur-3xl opacity-40" />
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center relative z-10">
                {/* Left: Text Content */}
                <div className="space-y-6 md:space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-sm font-bold tracking-widest text-blue-500 mb-2 uppercase">
                            The Teddy Kids Philosophy
                        </h2>
                        <h3 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-800 leading-tight">
                            Where Every Child's <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                                Curiosity Comes Alive.
                            </span>
                        </h3>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="p-5 md:p-6 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm"
                    >
                        <h4 className="text-xl md:text-2xl font-black text-slate-700 mb-2">CARE. PLAY. LEARN.</h4>
                        <p className="text-slate-600 leading-relaxed font-medium text-sm md:text-base">
                            At Teddy Kids, we don't just teach — we nurture. Our curriculum is designed to let curiosity lead the way. We believe in building every child's confidence in a warm, safe, and joyful environment where imagination knows no bounds.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-3 gap-3 md:gap-4">
                        {[
                            { label: "4 Programs", sub: "Classes" },
                            { label: "100% Safety", sub: "Certified" },
                            { label: "Creative", sub: "Syllabus" }
                        ].map((stat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.4 + (idx * 0.1) }}
                                viewport={{ once: true }}
                                className="bg-white rounded-xl p-3 md:p-4 text-center shadow-lg shadow-blue-500/5 hover:-translate-y-1 transition-transform duration-300 border border-slate-100"
                            >
                                <div className="text-base md:text-xl font-bold text-blue-500">{stat.label}</div>
                                <div className="text-[10px] md:text-xs text-slate-400 font-bold uppercase">{stat.sub}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Right: Collage */}
                <div className="relative h-[300px] md:h-[500px] flex items-center justify-center">
                    <motion.div
                        animate={{ y: [-10, 10, -10] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute z-20 w-48 h-48 md:w-64 md:h-64 bg-gradient-to-br from-blue-50 to-white rounded-3xl shadow-2xl flex items-center justify-center border border-white/60"
                    >
                        <div className="text-center px-4">
                            <div className="text-5xl md:text-7xl font-black text-blue-100 mb-2">JOY</div>
                            <div className="text-slate-900 font-bold text-base md:text-lg">Joyful Learning</div>
                        </div>
                    </motion.div>

                    {[
                        { Icon: Heart, color: "text-pink-500", bg: "bg-pink-50", pos: "top-0 right-4 md:right-10", delay: 0 },
                        { Icon: BookOpen, color: "text-blue-500", bg: "bg-blue-50", pos: "bottom-4 md:bottom-10 left-4 md:left-10", delay: 2 },
                        { Icon: Palette, color: "text-purple-500", bg: "bg-purple-50", pos: "top-10 md:top-20 left-0", delay: 4 },
                    ].map((item, idx) => (
                        <motion.div
                            key={idx}
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: item.delay }}
                            className={`absolute ${item.pos} w-14 h-14 md:w-20 md:h-20 ${item.bg} rounded-2xl shadow-lg flex items-center justify-center border border-white/80 z-30`}
                        >
                            <item.Icon className={`w-6 h-6 md:w-8 md:h-8 ${item.color}`} />
                        </motion.div>
                    ))}

                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 md:w-80 h-60 md:h-80 bg-blue-400/5 rounded-full blur-xl -z-10" />
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
