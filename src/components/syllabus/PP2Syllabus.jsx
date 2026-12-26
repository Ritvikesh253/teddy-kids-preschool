import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef } from 'react';
import { Radio, Calculator, Globe, Film, Rocket , Plus } from 'lucide-react';

const COLORS = [
    { bg: 'from-sky-600 to-blue-700', light: 'bg-sky-50', badge: 'bg-sky-100 text-sky-700', num: 'text-sky-200', border: 'border-sky-400', dot: 'bg-sky-500 border-sky-500', hover: 'group-hover:text-sky-300', milestone: 'bg-white/10 border-white/20' },
    { bg: 'from-violet-600 to-purple-700', light: 'bg-violet-50', badge: 'bg-violet-100 text-violet-700', num: 'text-violet-200', border: 'border-violet-400', dot: 'bg-violet-500 border-violet-500', hover: 'group-hover:text-violet-300', milestone: 'bg-white/10 border-white/20' },
    { bg: 'from-emerald-500 to-teal-600', light: 'bg-emerald-50', badge: 'bg-emerald-100 text-emerald-700', num: 'text-emerald-200', border: 'border-emerald-400', dot: 'bg-emerald-500 border-emerald-500', hover: 'group-hover:text-emerald-300', milestone: 'bg-white/10 border-white/20' },
    { bg: 'from-orange-500 to-red-500', light: 'bg-orange-50', badge: 'bg-orange-100 text-orange-700', num: 'text-orange-200', border: 'border-orange-400', dot: 'bg-orange-500 border-orange-500', hover: 'group-hover:text-orange-300', milestone: 'bg-white/10 border-white/20' },
];

const StationNode = ({ data, index, onToggle, isExpanded }) => {
    const c = COLORS[index % COLORS.length];
    return (
        <div className="relative flex items-start w-full mb-16 md:mb-28 z-10 group/timeline">
            {/* Timeline dot */}
            <div className="flex flex-col items-center mr-5 md:mr-0 md:absolute md:left-1/2 md:transform md:-translate-x-1/2 z-20 mt-8 md:mt-10">
                <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className={`w-5 h-5 md:w-6 md:h-6 rounded-full border-4 border-white shadow-lg flex-shrink-0 transition-all duration-500 ${isExpanded ? c.dot + ' scale-125 shadow-xl' : 'bg-white border-slate-300 group-hover/timeline:' + c.dot}`}
                />
            </div>

            {/* Content Card */}
            <div className={`flex-1 md:w-[45%] md:flex-initial ${index % 2 === 0 ? 'md:mr-auto md:pr-14 md:text-right' : 'md:ml-auto md:pl-14 md:text-left'}`}>
                <motion.div
                    initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className={`relative group cursor-pointer bg-gradient-to-br ${c.bg} rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden`}
                    onClick={onToggle}
                >
                    {/* Watermark Number — now vivid */}
                    <div className={`absolute -top-8 ${index % 2 === 0 ? '-left-4' : '-right-4'} text-[9rem] md:text-[11rem] font-black ${c.num} opacity-25 pointer-events-none select-none leading-none transition-transform duration-700 group-hover:scale-110`}>
                        {data.icon}
                    </div>

                    <div className="relative z-10 p-7 md:p-9">
                        {/* Mission badge */}
                        <div className={`flex mb-3 ${index % 2 === 0 ? 'justify-end' : 'justify-start'}`}>
                            <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-[10px] font-extrabold tracking-[0.25em] uppercase px-3 py-1 rounded-full border border-white/30">
                                {data.mission}
                            </span>
                        </div>

                        {/* Title */}
                        <h3 className={`text-2xl md:text-3xl font-extrabold text-white leading-tight mb-1 drop-shadow-sm ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                            {data.title}
                        </h3>

                        {/* Divider */}
                        <div className={`h-[2px] w-12 bg-white/40 rounded-full mt-3 mb-1 ${index % 2 === 0 ? 'ml-auto' : ''}`} />

                        {/* Expanded milestone content */}
                        <AnimatePresence>
                            {isExpanded && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                                    className="overflow-hidden"
                                >
                                    <ul className={`mt-5 space-y-3 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                                        {data.milestones.map((milestone, mIdx) => (
                                            <li key={mIdx} className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                                                <span className="block text-white font-extrabold text-sm md:text-base mb-1">{milestone.title}</span>
                                                <span className="text-white/85 text-sm md:text-[15px] leading-relaxed font-medium">{milestone.desc}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Tap cue */}
                        {!isExpanded && (
                            <div className={`mt-5 flex items-center gap-1.5 text-white/60 text-xs font-bold uppercase tracking-widest group-hover:text-white/90 transition-colors duration-300 ${index % 2 === 0 ? 'justify-end' : 'justify-start'}`}>
                                <Plus size={13} strokeWidth={2.5} />
                                <span>Tap to explore</span>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default function PP2Syllabus({ onClose }) {
    const containerRef = useRef(null);
    const [expandedIds, setExpandedIds] = useState({});

    const toggleExpand = (id) => {
        setExpandedIds(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    const stations = [
        {
            id: 1,
            title: "Comms System",
            mission: "English & Literacy",
            icon: "01",
            milestones: [
                { title: "Phonics Mastery", desc: "Revision of A-Z Sounds, Vowels: Short & Long sounds of 'a, e, i, o, u', Blends: bl, cl, fl... Digraphs: ch, sh, th, wh, Ending Blends" },
                { title: "Grammar Logic", desc: "Articles: 'A' vs 'An', Pointers: This/That, These/Those, Concept: One vs Many (s/es), Position Words, Reading: Sight Words, Sentences" }
            ]
        },
        {
            id: 2,
            title: "Navigation Core",
            mission: "Maths & Logic",
            icon: "02",
            milestones: [
                { title: "Number Operations", desc: "Oral Counting: 1 to 500, Written Numbers: 1 to 500, Number Names: 1 to 100, Skip Counting: By 2s, 5s, and 10s" },
                { title: "Calculations", desc: "Simple Addition (+) with objects and numbers, Simple Subtraction (-)" },
                { title: "Advanced Logic", desc: "Comparison: >, <, =, Ordering: Ascending & Descending, Place Value: Tens and Ones, Time & Money, Shapes: Oval, Cone, Cylinder" }
            ]
        },
        {
            id: 3,
            title: "Planetary Scanner",
            mission: "General Knowledge",
            icon: "03",
            milestones: [
                { title: "Life Science", desc: "Living vs Non-Living, Life Cycles: Butterfly, Plants: Parts of a Plant, Germination, Animals: Wild, Domestic, Water Animals, Insects" },
                { title: "Earth & Space", desc: "Elements: Air, Water, Weather, Seasons: Monsoon, Winter, Summer, Day & Night" },
                { title: "Community & Country", desc: "My India: National Symbols, Festivals: Diwali, Independence Day, Transport: Modes of Transport, Tech: Parts of a Computer" }
            ]
        },
        {
            id: 4,
            title: "Holodeck",
            mission: "Stories, Rhymes & Values",
            icon: "04",
            milestones: [
                { title: "Story Library", desc: "The Fox and The Stork, The Lion and The Mouse, The Very Hungry Caterpillar, Mrs. Penguin's Perfect Palace, The Rabbit's Ears, The Greedy Dog" },
                { title: "Rhyme Station", desc: "Incy Wincy Spider, The Sun / My Kite, Traffic Lights, Months of the Year, God's Love is so Wonderful" },
                { title: "Value System", desc: "Safety: Road Safety, Manners: Magical Words, Environment: 'Reduce, Reuse, Recycle'" }
            ]
        }
    ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-white overflow-hidden flex flex-col"
        >
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(12)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute bg-sky-200 rounded-full"
                        style={{
                            width: Math.random() * 2 + 1 + 'px',
                            height: Math.random() * 2 + 1 + 'px',
                            top: Math.random() * 100 + '%',
                            left: Math.random() * 100 + '%',
                        }}
                        animate={{ opacity: [0, 0.7, 0] }}
                        transition={{ duration: Math.random() * 3 + 2, repeat: Infinity, delay: Math.random() * 5 }}
                    />
                ))}
                <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-sky-500/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 left-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-purple-500/10 rounded-full blur-[100px]" />
            </div>

            <button
                onClick={onClose}
                className="absolute top-4 right-4 md:top-6 md:right-6 z-50 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-full p-2.5 md:p-3 transition-colors backdrop-blur-md border border-slate-200"
                aria-label="Close syllabus"
            >
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>

            <div className="text-center pt-10 md:pt-12 pb-4 md:pb-6 relative z-10 px-4">
                <motion.span
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-sky-600 font-bold tracking-[0.15em] md:tracking-[0.2em] uppercase text-xs"
                >
                    PP2 • Ages 5-6
                </motion.span>
                <motion.h2
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-3xl md:text-5xl font-bold text-slate-900 mt-2 drop-shadow-sm"
                >
                    Ready for Launch
                </motion.h2>
            </div>

            <div ref={containerRef} className="flex-1 overflow-y-auto relative px-4 md:px-6 pb-16 md:pb-20 no-scrollbar">
                <div className="max-w-5xl mx-auto relative pt-10 md:pt-20">
                    <div className="hidden md:block absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-sky-400/40 to-transparent" style={{ backgroundImage: 'repeating-linear-gradient(to bottom, rgba(56,189,248,0.4) 0px, rgba(56,189,248,0.4) 8px, transparent 8px, transparent 16px)' }} />

                    {stations.map((station, index) => (
                        <StationNode
                            key={station.id}
                            data={station}
                            index={index}
                            isExpanded={!!expandedIds[station.id]}
                            onToggle={() => toggleExpand(station.id)}
                            isLast={index === stations.length - 1}
                        />
                    ))}

                    <div className="text-center py-8 md:py-12 relative z-10">
                        <div className="inline-block p-3 md:p-4 rounded-full bg-white border border-slate-200 shadow-lg text-slate-800 animate-pulse text-sm md:text-base">
                            <Rocket className="inline-block w-6 h-6 mr-2 text-sky-500" strokeWidth={1.5} /> Ready for Primary School!
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
