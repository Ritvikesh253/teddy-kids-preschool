import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useRef } from 'react';

const TeddyMascot = () => {
    return (
        <div className="relative w-full h-full flex items-center justify-center p-4 md:p-8">
            <div className="absolute inset-4 bg-gradient-to-tr from-blue-400/20 to-purple-400/20 rounded-full blur-3xl -z-10 pointer-events-none" />
            <motion.div
                className="relative z-10 will-change-transform"
                animate={{ y: [-12, 12, -12] }}
                transition={{ duration: 5, ease: "easeInOut", repeat: Infinity }}
            >
                <img
                    src="/images/hero-new.png"
                    alt="Teddy Kids Play School — Care, Play, Learn — Children's playful learning illustration"
                    className="w-full h-auto max-h-[350px] md:max-h-[550px] object-contain"
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                />
            </motion.div>
        </div>
    );
};

const HeroSection = () => {
    const ref = useRef(null);

    return (
        <section
            ref={ref}
            className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-b from-sky-soft to-white"
        >
            {/* Static soft ambient blobs (no continuous blur repaints) */}
            <div className="absolute top-20 right-20 w-64 md:w-96 h-64 md:h-96 bg-purple-200/25 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-20 left-20 w-48 md:w-80 h-48 md:h-80 bg-blue-200/25 rounded-full blur-3xl pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-8 md:gap-12 items-center relative z-10">

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6 md:space-y-8 text-center lg:text-left"
                >
                    <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-tight text-sky-900 drop-shadow-sm">
                        Learning That <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-honey to-orange-400 relative">
                            Lifts You Up
                            <svg className="absolute w-full h-3 -bottom-1 left-0 text-honey/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                            </svg>
                        </span>
                    </h1>

                    <p className="text-base md:text-xl lg:text-2xl text-slate-600 font-medium max-w-lg leading-relaxed mx-auto lg:mx-0">
                        Unleash your child's curiosity in our zero-gravity playroom.
                        Where education feels lighter than air.
                    </p>

                    <div className="flex items-center justify-center lg:justify-start gap-6 pt-2 md:pt-4">
                        <a
                            href="#programs"
                            className="flex items-center gap-2 font-bold text-sky-700 hover:gap-4 transition-all duration-300 group"
                        >
                            Explore Programs <ArrowRight size={20} className="group-hover:text-honey transition-colors" />
                        </a>
                    </div>
                </motion.div>

                {/* Mascot */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="relative flex justify-center lg:justify-end"
                >
                    <div className="relative w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] lg:w-[550px] lg:h-[550px]">
                        <div className="absolute inset-0 bg-blue-100/50 rounded-full blur-2xl" />
                        <TeddyMascot />

                        {/* Floating Emojis */}
                        <motion.div
                            animate={{ y: [-10, 10, -10] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute top-10 md:top-20 left-0 bg-white/80 backdrop-blur-md p-3 md:p-4 rounded-xl shadow-xl border border-white/50"
                        >
                            <span className="text-2xl md:text-4xl">🚀</span>
                        </motion.div>
                        <motion.div
                            animate={{ y: [10, -10, 10] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute bottom-20 md:bottom-40 right-2 md:right-10 bg-white/80 backdrop-blur-md p-3 md:p-4 rounded-xl shadow-xl border border-white/50"
                        >
                            <span className="text-2xl md:text-4xl">🎨</span>
                        </motion.div>
                    </div>
                </motion.div>

            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <div className="w-6 h-10 border-2 border-sky-300 rounded-full flex justify-center p-1">
                    <div className="w-1 h-2 bg-sky-400 rounded-full" />
                </div>
            </motion.div>
        </section>
    );
};

export default HeroSection;
