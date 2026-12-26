import { motion } from 'framer-motion';
import { Clock, Sparkles } from 'lucide-react';

const TIMINGS = [
    { program: 'Play Group', age: '1.8 – 2.5 yrs', time: '9:30 AM – 12:30 PM' },
    { program: 'Nursery', age: '2.5 – 3.5 yrs', time: '9:00 AM – 12:30 PM' },
    { program: 'PP1 (LKG)', age: '3.5 – 4.5 yrs', time: '9:00 AM – 1:00 PM' },
    { program: 'PP2 (UKG)', age: '4.5 – 5.5 yrs', time: '9:00 AM – 1:00 PM' },
    { program: 'Day Care', age: '1.8 – 8 yrs', time: '9:00 AM – 6:30 PM' },
];

const TimingsAndVisitSection = () => {
    return (
        <section className="relative w-full py-16 md:py-24 px-4 md:px-12 bg-gradient-to-b from-sky-soft/60 to-white overflow-hidden" id="timings">
            <div className="max-w-3xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: -16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center max-w-2xl mx-auto mb-10 md:mb-12"
                >
                    <h2 className="text-sm font-bold tracking-widest text-pink-500 mb-2 uppercase">
                        Daily Schedule
                    </h2>
                    <h3 className="text-3xl md:text-5xl font-black text-sky-900 mb-4">
                        School Timings
                    </h3>
                    <p className="text-slate-600 text-base md:text-lg">
                        Check our program schedules and working hours.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-3xl p-7 md:p-8 border border-sky-100 shadow-xl shadow-sky-900/5"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-sky-50 rounded-2xl text-sky-500">
                            <Clock className="w-6 h-6" />
                        </div>
                        <div>
                            <h4 className="text-xl font-black text-sky-900">School Hours</h4>
                            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">
                                Monday – Saturday
                            </p>
                        </div>
                    </div>

                    <div className="divide-y divide-slate-100">
                        {TIMINGS.map((item) => (
                            <div
                                key={item.program}
                                className="flex items-center justify-between py-3.5 gap-3"
                            >
                                <div>
                                    <p className="font-bold text-slate-800 text-sm md:text-base">
                                        {item.program}
                                    </p>
                                    <p className="text-slate-400 text-xs font-semibold">
                                        {item.age}
                                    </p>
                                </div>
                                <span className="text-xs md:text-sm font-bold text-sky-700 bg-sky-50 border border-sky-100 px-3 py-1.5 rounded-full whitespace-nowrap">
                                    {item.time}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 flex items-center gap-2 text-xs font-bold text-amber-700 bg-amber-50 border border-amber-100 px-4 py-3 rounded-2xl">
                        <Sparkles size={15} className="flex-shrink-0 text-honey" />
                        <span>Closed on Sundays &amp; public holidays. Office open 9:00 AM – 6:30 PM.</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default TimingsAndVisitSection;
