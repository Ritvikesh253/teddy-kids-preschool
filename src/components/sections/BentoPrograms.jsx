import { motion, AnimatePresence } from 'framer-motion';
import { lazy, Suspense, useState, useRef } from 'react';
import { ArrowRight } from 'lucide-react';

const PlayGroupSyllabus = lazy(() => import('../syllabus/PlayGroupSyllabus'));
const NurserySyllabus = lazy(() => import('../syllabus/NurserySyllabus'));
const PP1Syllabus = lazy(() => import('../syllabus/PP1Syllabus'));
const PP2Syllabus = lazy(() => import('../syllabus/PP2Syllabus'));
const DayCareSyllabus = lazy(() => import('../syllabus/DayCareSyllabus'));

const SyllabusLoader = () => (
    <div className="fixed inset-0 z-50 bg-white/90 backdrop-blur-xl flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-slate-900 border-t-transparent rounded-full animate-spin" />
            <p className="text-slate-900 font-bold tracking-widest uppercase text-sm">Loading...</p>
        </div>
    </div>
);

const ProgramCard = ({ title, age, highlightColor, delay, description, features, onLearnMore, isFeatured }) => {
    const cardRef = useRef(null);
    const glowRef = useRef(null);

    const handleMouseMove = (e) => {
        if (!cardRef.current || !glowRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        glowRef.current.style.background = `radial-gradient(600px circle at ${x}px ${y}px, ${highlightColor}10, transparent 40%)`;
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onClick={onLearnMore}
            className={`group relative overflow-hidden rounded-[2.5rem] bg-white border border-slate-200 cursor-pointer transition-all duration-700 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] hover:-translate-y-1 ${isFeatured ? 'lg:col-span-2 bg-gradient-to-br from-amber-500/5 via-white to-rose-500/5 border-amber-200' : ''}`}
        >
            {/* Soft inner glow following cursor */}
            <div
                ref={glowRef}
                className="absolute pointer-events-none -inset-px opacity-0 transition-opacity duration-500 group-hover:opacity-100 z-0"
            />
            
            <div className="relative z-10 flex flex-col h-full p-8 md:p-12">
                <div className="flex-1">
                    <div className="flex items-center justify-between mb-4">
                        <p className="text-xs md:text-sm font-bold tracking-[0.2em] uppercase" style={{ color: highlightColor }}>
                            {age}
                        </p>
                        {isFeatured && (
                            <span className="px-3 py-1 rounded-full bg-amber-500 text-white text-xs font-black tracking-widest uppercase shadow-md shadow-amber-500/20">
                                Day Care Facility Available
                            </span>
                        )}
                    </div>
                    <h3 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 transition-colors duration-500">
                        {title}
                    </h3>
                    <p className="text-slate-500 leading-relaxed max-w-xl font-medium text-base md:text-lg mb-8">
                        {description}
                    </p>
                    
                    <ul className={`space-y-4 ${isFeatured ? 'grid grid-cols-1 md:grid-cols-3 gap-4 space-y-0' : ''}`}>
                        {features.map((feature, idx) => (
                            <li key={idx} className="flex items-center text-sm md:text-base font-semibold text-slate-700">
                                <div className="w-1.5 h-1.5 rounded-full mr-4 transition-transform duration-300 group-hover:scale-150" style={{ backgroundColor: highlightColor }} />
                                {feature}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="mt-10 md:mt-14 flex items-center justify-between border-t border-slate-100 pt-7">
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            onLearnMore();
                        }}
                        className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full text-white font-bold text-sm md:text-base transition-all duration-300 group-hover:scale-[1.03] active:scale-[0.98]"
                        style={{
                            backgroundColor: highlightColor,
                            boxShadow: `0 12px 26px -6px ${highlightColor}66`,
                        }}
                    >
                        <span>{isFeatured ? 'Explore Day Care Features' : 'Explore Curriculum'}</span>
                        <span className="w-7 h-7 rounded-full bg-white/25 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
                            <ArrowRight size={16} />
                        </span>
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

const BentoPrograms = () => {
    const [showPlayGroupSyllabus, setShowPlayGroupSyllabus] = useState(false);
    const [showNurserySyllabus, setShowNurserySyllabus] = useState(false);
    const [showPP1Syllabus, setShowPP1Syllabus] = useState(false);
    const [showPP2Syllabus, setShowPP2Syllabus] = useState(false);
    const [showDayCareSyllabus, setShowDayCareSyllabus] = useState(false);

    return (
        <section id="programs" className="py-24 md:py-32 px-4 md:px-8 relative bg-slate-50">
            <Suspense fallback={<SyllabusLoader />}>
                <AnimatePresence>
                    {showPlayGroupSyllabus && <PlayGroupSyllabus onClose={() => setShowPlayGroupSyllabus(false)} />}
                    {showNurserySyllabus && <NurserySyllabus onClose={() => setShowNurserySyllabus(false)} />}
                    {showPP1Syllabus && <PP1Syllabus onClose={() => setShowPP1Syllabus(false)} />}
                    {showPP2Syllabus && <PP2Syllabus onClose={() => setShowPP2Syllabus(false)} />}
                    {showDayCareSyllabus && <DayCareSyllabus onClose={() => setShowDayCareSyllabus(false)} />}
                </AnimatePresence>
            </Suspense>

            <div className="max-w-[85rem] mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8"
                >
                    <div className="max-w-2xl">
                        <span className="text-slate-500 font-bold tracking-widest uppercase text-sm mb-4 block font-mono">Our Offerings</span>
                        <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-tight">
                            Programs & <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-sky-500 to-indigo-500">Day Care</span> for boundless growth.
                        </h2>
                    </div>
                    <p className="text-slate-500 font-medium text-lg max-w-sm leading-relaxed">
                        Complete early learning programs (Play Group, Nursery, PP1 & PP2) alongside safe, loving Day Care services.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
                    <ProgramCard
                        title="Play Group"
                        age="2 - 3 Years"
                        highlightColor="#a855f7" 
                        delay={0.1}
                        description="A gentle transition from home to school. We focus on sensory exploration, social interaction, and early language development in a safe, nurturing environment."
                        features={["Sensory & Tactile Play", "Fine & Gross Motor Skills", "Social Bonding & Empathy"]}
                        onLearnMore={() => setShowPlayGroupSyllabus(true)}
                    />
                    
                    <ProgramCard
                        title="Nursery"
                        age="3 - 4 Years"
                        highlightColor="#0ea5e9"
                        delay={0.2}
                        description="Sparking curiosity and independence. Children dive into structured play, expressive arts, and foundational literacy to build confidence."
                        features={["Early Literacy Foundations", "Creative & Expressive Arts", "Logic & Number Sense"]}
                        onLearnMore={() => setShowNurserySyllabus(true)}
                    />

                    <ProgramCard
                        title="PP1 (LKG)"
                        age="4 - 5 Years"
                        highlightColor="#6366f1"
                        delay={0.3}
                        description="Building confidence and critical thinking. Focused on collaborative learning, reading readiness, and actively exploring the world around them."
                        features={["Reading & Phonics Readiness", "Collaborative Group Projects", "World Exploration & Science"]}
                        onLearnMore={() => setShowPP1Syllabus(true)}
                    />
                    
                    <ProgramCard
                        title="PP2 (UKG)"
                        age="5 - 6 Years"
                        highlightColor="#10b981"
                        delay={0.4}
                        description="Preparing for primary school excellence. Advanced focus on communication, mathematical thinking, and self-guided independence."
                        features={["Advanced Math Concepts", "Scientific Inquiry & Logic", "Leadership & Independence"]}
                        onLearnMore={() => setShowPP2Syllabus(true)}
                    />

                    {/* Day Care Banner Card */}
                    <ProgramCard
                        title="Day Care"
                        age="1.5 - 10 Years • Full Day & Half Day"
                        highlightColor="#f59e0b"
                        delay={0.5}
                        isFeatured={true}
                        description="A warm, safe, home-like environment for children with flexible full-day & half-day options. Available for Play Group, Nursery, PP1, PP2, and after-school students with cozy nap facilities & meal care."
                        features={[
                            "Flexible Hours & Meal Care",
                            "Hygiene Nap Rooms & CCTV",
                            "Homework Assistance & Activities"
                        ]}
                        onLearnMore={() => setShowDayCareSyllabus(true)}
                    />
                </div>
            </div>
        </section>
    );
};

export default BentoPrograms;
