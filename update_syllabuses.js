const fs = require('fs');
const path = require('path');

const generateComponent = (name, subtitle, title, finishText, stations) => `import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef } from 'react';

const StationNode = ({ data, index, onToggle, isExpanded }) => {
    return (
        <div className="relative flex items-start w-full mb-12 md:mb-32 z-10">
            {/* Left: Node indicator (mobile + desktop) */}
            <div className="flex flex-col items-center mr-4 md:mr-0 md:absolute md:left-1/2 md:transform md:-translate-x-1/2 z-20">
                <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    className={\`w-8 h-8 md:w-8 md:h-8 rounded-full border-4 border-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.4)] flex-shrink-0 \${isExpanded ? 'bg-sky-500' : 'bg-white'}\`}
                />
            </div>

            {/* Content Card */}
            <div className={\`flex-1 md:w-[45%] md:flex-initial \${index % 2 === 0 ? 'md:mr-auto md:pr-12 md:text-right' : 'md:ml-auto md:pl-12 md:text-left'}\`}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="relative group cursor-pointer bg-white border border-slate-200 shadow-xl rounded-2xl md:rounded-3xl p-5 md:p-8 hover:shadow-2xl hover:border-sky-200 transition-all duration-500"
                    onClick={onToggle}
                >
                    <div className={\`flex items-center gap-3 md:gap-4 mb-3 md:mb-4 \${index % 2 === 0 ? 'md:flex-row-reverse' : ''}\`}>
                        <span className="text-3xl md:text-5xl filter drop-shadow-lg">{data.icon}</span>
                        <div>
                            <h3 className="text-lg md:text-3xl font-bold text-slate-800">{data.title}</h3>
                            <p className="text-sky-600 font-medium tracking-wide text-xs uppercase">{data.mission}</p>
                        </div>
                    </div>

                    {/* Expanded Content */}
                    <AnimatePresence>
                        {isExpanded && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                            >
                                <div className="mt-3 md:mt-4 pt-3 md:pt-4 border-t border-slate-100 text-left">
                                    <ul className="space-y-3 md:space-y-4">
                                        {data.milestones.map((milestone, mIdx) => (
                                            <li key={mIdx} className="text-slate-600">
                                                <span className="block text-sky-600 font-bold text-xs md:text-sm mb-1">{milestone.title}</span>
                                                <span className="text-xs md:text-sm opacity-90 leading-relaxed block">{milestone.desc}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Tap Indication */}
                    {!isExpanded && (
                        <div className="mt-3 md:mt-4 text-xs font-bold text-sky-500 uppercase tracking-widest">
                            Tap to Explore
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

const ${name} = ({ onClose }) => {
    const containerRef = useRef(null);
    const [expandedIds, setExpandedIds] = useState({});

    const toggleExpand = (id) => {
        setExpandedIds(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    const stations = ${JSON.stringify(stations, null, 8)};

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-white overflow-hidden flex flex-col"
        >
            {/* Starry Background */}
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

            {/* Close Button */}
            <button
                onClick={onClose}
                className="absolute top-4 right-4 md:top-6 md:right-6 z-50 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-full p-2.5 md:p-3 transition-colors backdrop-blur-md border border-slate-200"
                aria-label="Close syllabus"
            >
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>

            {/* Header */}
            <div className="text-center pt-10 md:pt-12 pb-4 md:pb-6 relative z-10 px-4">
                <motion.span
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-sky-600 font-bold tracking-[0.15em] md:tracking-[0.2em] uppercase text-xs"
                >
                    ${subtitle}
                </motion.span>
                <motion.h2
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-3xl md:text-5xl font-bold text-slate-900 mt-2 drop-shadow-sm"
                >
                    ${title}
                </motion.h2>
            </div>

            {/* Main Scrollable Area */}
            <div ref={containerRef} className="flex-1 overflow-y-auto relative px-4 md:px-6 pb-16 md:pb-20 no-scrollbar">
                <div className="max-w-5xl mx-auto relative pt-10 md:pt-20">

                    {/* Central Line (desktop only) */}
                    <div className="hidden md:block absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-sky-400/40 to-transparent" style={{ backgroundImage: 'repeating-linear-gradient(to bottom, rgba(56,189,248,0.4) 0px, rgba(56,189,248,0.4) 8px, transparent 8px, transparent 16px)' }} />

                    {/* Floating Mascot (desktop only) */}
                    <div className="hidden md:block absolute top-10 left-1/2 -translate-x-1/2 w-24 z-30 pointer-events-none">
                        <motion.img
                            src="/images/teddy-logo-mascot.png"
                            alt="School logo teddy bear"
                            animate={{ rotate: [-5, 5, -5], scale: [1, 1.05, 1] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]"
                            loading="lazy"
                        />
                    </div>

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
                            <span className="text-xl md:text-2xl mr-2">🎓</span> ${finishText}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default ${name};
`;

const playgroup = generateComponent(
    'PlayGroupSyllabus',
    'Play Group • Ages 2-3',
    "Your Child's Journey",
    'Ready for Nursery',
    [
        {
            id: 1, title: "Language World", mission: "English & Literacy", icon: "🅰️",
            milestones: [
                { title: "Letters", desc: "A to Z (Oral Recognition & Object Association)" },
                { title: "Vocabulary", desc: "Building basic vocabulary (Family, Items, Body)" },
                { title: "Writing", desc: "Pre-writing Skills (Standing, Sleeping, Slanting Lines)" }
            ]
        },
        {
            id: 2, title: "Number World", mission: "Maths & Logic", icon: "🔢",
            milestones: [
                { title: "Counting", desc: "Oral Counting 1 to 15" },
                { title: "Recognition", desc: "Identifying Numbers 1 to 10" },
                { title: "Shapes", desc: "Basic Shape Recognition (Circle, Square, Triangle, Star)" }
            ]
        },
        {
            id: 3, title: "Nature World", mission: "General Knowledge", icon: "🌍",
            milestones: [
                { title: "My Environment", desc: "Fruits, Vegetables & Flowers" },
                { title: "Animals", desc: "Wild & Farm Animals" },
                { title: "Colors & Body", desc: "Colors & Body Parts" }
            ]
        },
        {
            id: 4, title: "Action World", mission: "Rhymes & Movement", icon: "🎵",
            milestones: [
                { title: "Physical", desc: "Gross Motor Skills (Jumping, Running, Bending)" },
                { title: "Life Skills", desc: "Daily Activities (Eating, Washing, Pouring)" },
                { title: "Rhymes", desc: "Famous & Regional Rhymes (Twinkle Twinkle, Wheels on the Bus)" }
            ]
        }
    ]
);

const pp1 = generateComponent(
    'PP1Syllabus',
    'PP1 • Ages 4-5',
    'The Knowledge Galaxy',
    'Ready for PP2',
    [
        {
            id: 1, title: "Literacy", mission: "English Mastery", icon: "📜",
            milestones: [
                { title: "Oral Mastery", desc: "A-Z Phonics (A-Acting to Z-Zooming), Action Words" },
                { title: "Written Mastery", desc: "Capital & Small A-Z, Intro to Vowels, 2-Letter Words" }
            ]
        },
        {
            id: 2, title: "Logic", mission: "Maths & Shapes", icon: "📐",
            milestones: [
                { title: "Numbers", desc: "1 to 100 (Oral & Written), Number Names 1-10, Zero Concept" },
                { title: "Concepts", desc: "Backward Counting (10-1), Before/After/Between, Big/Small" },
                { title: "Shapes", desc: "Square, Triangle, Circle, Rectangle, Star" }
            ]
        },
        {
            id: 3, title: "The World", mission: "General Knowledge", icon: "🌍",
            milestones: [
                { title: "Me & Surroundings", desc: "My Body, Family, School, Helpers" },
                { title: "Nature", desc: "Seasons (Monsoon), Weather, Living World (Animals, Plants)" },
                { title: "Transport", desc: "Road, Water, Air, Traffic Rules" }
            ]
        },
        {
            id: 4, title: "Expression", mission: "Arts & Values", icon: "🎭",
            milestones: [
                { title: "Stories", desc: "The Cap Seller, Apu & Grandma, Fox & Grapes, Hare & Tortoise" },
                { title: "Rhymes", desc: "Ten Little Fingers, Hot Cross Buns, Wheels on the Bus" },
                { title: "Values", desc: "Sharing is Caring, Safety Rules, Greeting Guests" }
            ]
        }
    ]
);

const pp2 = generateComponent(
    'PP2Syllabus',
    'PP2 • Ages 5-6',
    'Mission Control',
    'Ready for Grade 1',
    [
        {
            id: 1, title: "Comms System", mission: "English & Literacy", icon: "📡",
            milestones: [
                { title: "Phonics Mastery", desc: "A-Z Sounds, Vowels, Blends (bl, cl), Digraphs (ch, sh)" },
                { title: "Grammar Logic", desc: "Articles, Pointers, Singular/Plural, Position Words, Sight Words" }
            ]
        },
        {
            id: 2, title: "Navigation Core", mission: "Maths & Logic", icon: "🧮",
            milestones: [
                { title: "Number Operations", desc: "Oral & Written 1-500, Names 1-100, Skip Counting" },
                { title: "Calculations", desc: "Simple Addition (+) and Subtraction (-)" },
                { title: "Advanced Logic", desc: ">, <, =, Ascending/Descending, Place Value, Time, Money, 3D Shapes" }
            ]
        },
        {
            id: 3, title: "Planetary Scanner", mission: "General Knowledge", icon: "🌍",
            milestones: [
                { title: "Life Science", desc: "Living/Non-Living, Life Cycles, Plants, Animals & Insects" },
                { title: "Earth & Space", desc: "Air, Water, Seasons, Day & Night" },
                { title: "Community", desc: "National Symbols, Festivals, Transport, Computer Parts" }
            ]
        },
        {
            id: 4, title: "Holodeck", mission: "Stories, Rhymes & Values", icon: "🎬",
            milestones: [
                { title: "Story Library", desc: "Fox & Stork, Lion & Mouse, Hungry Caterpillar, Greedy Dog" },
                { title: "Rhyme Station", desc: "Incy Wincy, My Kite, Traffic Lights, Months & Days" },
                { title: "Value System", desc: "Road Safety, Magical Words, Reduce/Reuse/Recycle" }
            ]
        }
    ]
);

fs.writeFileSync(path.join(__dirname, 'src/components/syllabus/PlayGroupSyllabus.jsx'), playgroup);
fs.writeFileSync(path.join(__dirname, 'src/components/syllabus/PP1Syllabus.jsx'), pp1);
fs.writeFileSync(path.join(__dirname, 'src/components/syllabus/PP2Syllabus.jsx'), pp2);

console.log("Successfully generated all syllabus files!");
