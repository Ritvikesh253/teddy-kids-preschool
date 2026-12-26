import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Heart, ShieldCheck, Sun, Clock, Sparkles, CheckCircle2, UserCheck, Activity } from 'lucide-react';

const DayCareSyllabus = ({ onClose }) => {
    const [activeTab, setActiveTab] = useState('overview');

    const highlights = [
        { icon: Clock, title: "Flexible Timings", desc: "Full-day & Half-day daycare options designed for working parents.", color: "text-amber-500 bg-amber-50 border-amber-200" },
        { icon: ShieldCheck, title: "100% Safe & Monitored", desc: "CCTV enabled, child-proof environment with trained caregivers.", color: "text-rose-500 bg-rose-50 border-rose-200" },
        { icon: Sun, title: "Rest & Nap Room", desc: "Cozy, hygienic sleeping area for peaceful afternoon naps.", color: "text-sky-500 bg-sky-50 border-sky-200" },
        { icon: Heart, title: "Nurturing Care", desc: "Warm, motherly attention, timely meals, and hygiene routines.", color: "text-pink-500 bg-pink-50 border-pink-200" },
    ];

    const schedule = [
        { time: "08:30 AM - 09:30 AM", title: "Warm Welcome & Free Play", desc: "Gentle drop-off, morning greetings, and interactive toy play." },
        { time: "09:30 AM - 10:30 AM", title: "Healthy Snack & Guided Activity", desc: "Nutritious morning snack followed by guided motor skill activities." },
        { time: "10:30 AM - 12:30 PM", title: "Playground & Creative Fun", desc: "Outdoor games, sensory play, storytelling, and music sessions." },
        { time: "12:30 PM - 01:30 PM", title: "Lunch & Hygiene Routine", desc: "Wholesome lunch, hand washing, and soothing cool-down time." },
        { time: "01:30 PM - 03:30 PM", title: "Rest & Nap Time", desc: "Calm music, peaceful sleep in dedicated temperature-controlled nap zone." },
        { time: "03:30 PM - 04:30 PM", title: "Evening Snack & Milk", desc: "Re-energizing healthy snacks and fresh milk." },
        { time: "04:30 PM - 06:30 PM", title: "Fun Corner & Pickup", desc: "Puzzles, cartoons, art sessions, and parent pickup." },
    ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-white overflow-hidden flex flex-col"
        >
            {/* Ambient Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-amber-400/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 left-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-rose-400/10 rounded-full blur-[100px]" />
            </div>

            {/* Close Button */}
            <button
                onClick={onClose}
                className="absolute top-4 right-4 md:top-6 md:right-6 z-50 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-full p-2.5 md:p-3 transition-colors backdrop-blur-md border border-slate-200"
                aria-label="Close daycare modal"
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
                    className="text-amber-600 font-bold tracking-[0.15em] md:tracking-[0.2em] uppercase text-xs"
                >
                    Day Care Program • Ages 1.5 - 10 Years
                </motion.span>
                <motion.h2
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-3xl md:text-5xl font-black text-slate-900 mt-2 drop-shadow-sm"
                >
                    A Safe & Loving Home Away From Home
                </motion.h2>
                <p className="text-slate-500 max-w-xl mx-auto mt-2 text-sm md:text-base font-medium">
                    Premier day care facilities with structured play, healthy meal routines, and attentive caregivers.
                </p>
            </div>

            {/* Tabs */}
            <div className="flex justify-center gap-3 relative z-10 mb-6 px-4">
                <button
                    onClick={() => setActiveTab('overview')}
                    className={`px-5 py-2.5 rounded-full font-bold text-sm transition-all ${activeTab === 'overview' ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                >
                    Care Highlights
                </button>
                <button
                    onClick={() => setActiveTab('schedule')}
                    className={`px-5 py-2.5 rounded-full font-bold text-sm transition-all ${activeTab === 'schedule' ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                >
                    Daily Routine
                </button>
            </div>

            {/* Content Container */}
            <div className="flex-1 overflow-y-auto relative px-4 md:px-8 pb-16 no-scrollbar">
                <div className="max-w-4xl mx-auto pt-4">
                    {activeTab === 'overview' ? (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-8"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                {highlights.map((h, idx) => (
                                    <div key={idx} className={`p-6 rounded-3xl border bg-white shadow-sm flex items-start gap-4`}>
                                        <div className={`p-3.5 rounded-2xl ${h.color} flex-shrink-0`}>
                                            <h.icon size={26} />
                                        </div>
                                        <div>
                                            <h3 className="font-extrabold text-slate-900 text-lg md:text-xl mb-1">{h.title}</h3>
                                            <p className="text-slate-500 font-medium text-sm md:text-base leading-relaxed">{h.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Special Facilities Banner */}
                            <div className="bg-gradient-to-r from-amber-500 to-rose-500 rounded-3xl p-8 text-white shadow-xl">
                                <h3 className="text-2xl font-black mb-4 flex items-center gap-2">
                                    <Sparkles className="w-6 h-6 text-amber-200" />
                                    What Makes Our Day Care Special?
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {[
                                        "Available alongside Play Group, Nursery, PP1 & PP2",
                                        "After-school daycare for older kids",
                                        "CCTV access & real-time updates for parents",
                                        "Strict hygiene & sanitized sleeping spaces",
                                        "Assistance with homework for school-goers",
                                        "Nutritious snacks & meal assistance"
                                    ].map((item, idx) => (
                                        <div key={idx} className="flex items-center gap-2.5 text-white/95 font-semibold text-sm md:text-base">
                                            <CheckCircle2 className="w-5 h-5 text-amber-200 flex-shrink-0" />
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-4 max-w-2xl mx-auto"
                        >
                            {schedule.map((slot, idx) => (
                                <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
                                    <div className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold font-mono self-start md:self-center">
                                        {slot.time}
                                    </div>
                                    <div className="flex-1 md:text-right">
                                        <h4 className="font-bold text-slate-900 text-base md:text-lg">{slot.title}</h4>
                                        <p className="text-slate-500 text-xs md:text-sm font-medium">{slot.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default DayCareSyllabus;
