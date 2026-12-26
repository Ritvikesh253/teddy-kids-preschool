import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQS = [
    {
        q: 'What are the age criteria for admission?',
        a: 'Play Group is for ages 1.8 to 2.5 years, Nursery for 2.5 to 3.5 years, PP1 (LKG) for 3.5 to 4.5 years, and PP2 (UKG) for 4.5 to 5.5 years. Day Care is available for ages 1.8 to 8 years.',
    },
    {
        q: 'Is the campus safe and monitored by CCTV?',
        a: 'Yes. Child safety is our top priority — the school features supervised entry/exit, child-safe classrooms and play areas, and attentive teachers and caretakers throughout the day.',
    },
    {
        q: 'What documents are required for admission?',
        a: "Please bring a copy of your child's birth certificate, recent passport-size photographs of the child and parents, and a copy of a parent's ID/address proof. Feel free to call us before visiting if you have any questions.",
    },
    {
        q: 'Do you offer Day Care along with preschool?',
        a: 'Yes! Parents can choose flexible Day Care timings (up to 6:30 PM) alongside Play Group, Nursery, PP1, or PP2, or enroll in standalone Day Care.',
    },
    {
        q: 'How can I schedule a school visit before enrolling?',
        a: 'You can message us on WhatsApp or call us directly at +91 96427 79444. We are happy to show you around and answer all your questions in person!',
    },
];

const FaqSection = () => {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section className="relative w-full py-16 md:py-24 px-4 md:px-12 bg-white overflow-hidden" id="faqs">
            <div className="max-w-3xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: -16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-10 md:mb-12"
                >
                    <h2 className="text-sm font-bold tracking-widest text-sky-500 mb-2 uppercase">
                        Good to Know
                    </h2>
                    <h3 className="text-3xl md:text-5xl font-black text-sky-900 mb-3">
                        Frequently Asked Questions
                    </h3>
                    <p className="text-slate-600 text-base md:text-lg">
                        Quick answers to the questions parents ask most.
                    </p>
                </motion.div>

                <div className="space-y-3.5">
                    {FAQS.map((item, idx) => {
                        const isOpen = openIndex === idx;
                        return (
                            <div
                                key={item.q}
                                className={`rounded-2xl border transition-colors ${
                                    isOpen
                                        ? 'bg-sky-light/70 border-sky-200 shadow-md shadow-sky-900/5'
                                        : 'bg-white border-slate-100 hover:border-sky-200'
                                }`}
                            >
                                <button
                                    type="button"
                                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                                    className="w-full flex items-center justify-between gap-4 text-left px-5 md:px-6 py-4 md:py-5"
                                    aria-expanded={isOpen}
                                >
                                    <span className="font-bold text-sky-900 text-sm md:text-base">
                                        {item.q}
                                    </span>
                                    <ChevronDown
                                        size={20}
                                        className={`flex-shrink-0 text-honey transition-transform duration-300 ${
                                            isOpen ? 'rotate-180' : ''
                                        }`}
                                    />
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.25 }}
                                            className="overflow-hidden"
                                        >
                                            <p className="px-5 md:px-6 pb-5 text-slate-600 text-sm md:text-base leading-relaxed">
                                                {item.a}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FaqSection;
