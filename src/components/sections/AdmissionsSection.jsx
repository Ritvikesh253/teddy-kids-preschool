import { motion } from 'framer-motion';
import { Plane, Calendar } from 'lucide-react';

const AdmissionsSection = () => {
    return (
        <section className="relative w-full py-16 md:py-24 px-4 md:px-12 bg-slate-50 overflow-hidden" id="admissions">
            {/* Background */}
            <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/2 left-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-200/20 rounded-full blur-[100px]" />
            </div>

            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-10 md:mb-16"
                >
                    <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-600 text-xs md:text-sm font-bold tracking-wider mb-4 border border-blue-200 uppercase">
                        Enrolment Information
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-800">
                        Admissions Open
                    </h2>
                </motion.div>

                {/* Boarding Pass Container */}
                <div className="relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 flex flex-col md:flex-row max-w-5xl mx-auto"
                    >

                        {/* Left: Flight Info */}
                        <div className="md:w-2/3 p-6 md:p-8 lg:p-12 border-b md:border-b-0 md:border-r border-dashed border-slate-300 relative bg-white/50 backdrop-blur-sm">

                            {/* Ticket holes */}
                            <div className="absolute -top-4 right-[-16px] w-8 h-8 bg-slate-50 rounded-full hidden md:block" />
                            <div className="absolute -bottom-4 right-[-16px] w-8 h-8 bg-slate-50 rounded-full hidden md:block" />

                            <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8">
                                <div className="p-2 md:p-3 bg-blue-500 rounded-xl text-white">
                                    <Plane className="w-5 h-5 md:w-6 md:h-6" />
                                </div>
                                <div>
                                    <h3 className="text-lg md:text-xl font-bold text-slate-800">Class Structure</h3>
                                    <p className="text-xs md:text-sm text-slate-500">Age-wise Eligibility</p>
                                </div>
                            </div>

                            {/* Class Table */}
                            <div className="overflow-hidden bg-white/60 rounded-2xl border border-slate-100 shadow-inner">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-blue-50/50">
                                            <th className="p-3 md:p-4 text-xs md:text-sm font-bold text-slate-500 uppercase tracking-wider">Class</th>
                                            <th className="p-3 md:p-4 text-xs md:text-sm font-bold text-slate-500 uppercase tracking-wider text-right">Age Group</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {[
                                            { class: "Play Group", age: "2 - 3 Years" },
                                            { class: "Nursery", age: "3 - 4 Years" },
                                            { class: "PP1 (LKG)", age: "4 - 5 Years" },
                                            { class: "PP2 (UKG)", age: "5 - 6 Years" },
                                        ].map((row, idx) => (
                                            <tr key={idx} className="hover:bg-blue-50/30 transition-colors">
                                                <td className="p-3 md:p-4 font-bold text-sm md:text-base text-slate-700">{row.class}</td>
                                                <td className="p-3 md:p-4 text-sm md:text-base text-slate-600 font-mono text-right">{row.age}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Right: Boarding Details */}
                        <div className="md:w-1/3 bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-6 md:p-8 lg:p-12 flex flex-col justify-between relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />

                            <div>
                                <div className="mb-6 md:mb-8">
                                    <div className="text-blue-100 text-xs font-bold uppercase tracking-widest mb-1">Academic Year</div>
                                    <div className="text-xl md:text-2xl font-bold flex items-center gap-2">
                                        <Calendar className="w-5 h-5 opacity-80" />
                                        June - March
                                    </div>
                                </div>

                                <div className="mb-6 md:mb-8">
                                    <div className="text-blue-100 text-xs font-bold uppercase tracking-widest mb-1">Summer Camp</div>
                                    <div className="text-lg md:text-xl font-bold flex items-center gap-2 mb-3">
                                        <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
                                        April - May
                                    </div>

                                    <div className="grid grid-cols-1 gap-1.5">
                                        {[
                                            "Aerobics, Zumba & Western Dance",
                                            "Artistry & Clay Modeling",
                                            "Water Fun Day",
                                            "Shlokas & Songs",
                                            "Skills to Excel",
                                            "Cooking Adventures",
                                            "Brain Boosting Activities",
                                            "Fun Games"
                                        ].map((item, idx) => (
                                            <div key={idx} className="flex items-center gap-2 text-blue-50/90 text-xs md:text-sm font-medium">
                                                <div className="w-1 h-1 rounded-full bg-white/40 flex-shrink-0" />
                                                {item}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default AdmissionsSection;
