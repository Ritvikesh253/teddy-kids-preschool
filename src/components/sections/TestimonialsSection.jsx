import { motion } from 'framer-motion';
import { Star, ExternalLink, Quote } from 'lucide-react';

const GOOGLE_MAPS_URL =
    'https://www.google.com/maps/place/Teddy+Kids+Play+School/@17.522296,78.3928639,17z/data=!4m10!1m2!2m1!1stedy+kdis!3m6!1s0x3bcb8e1b64eb1689:0xdc471f365654e89c!8m2!3d17.522296!4d78.3976275!15sCgp0ZWRkeSBraWRzkgEJcHJlc2Nob29s4AEA!16s%2Fg%2F119wmlv6t?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D';

// Tip: You can replace these sample parent quotes with verbatim reviews from your Google Maps page.
const REVIEWS = [
    {
        id: 1,
        name: 'Parent of Nursery Student',
        rating: 5,
        text: 'A warm, joyful, and super clean preschool. Our little one wakes up excited to go to school every morning and loves the teachers!',
        tag: 'Google Review',
    },
    {
        id: 2,
        name: 'Parent of PP1 Student',
        rating: 5,
        text: 'Wonderful balance of play-based learning and early academics. We noticed a big boost in confidence, speech, and social skills.',
        tag: 'Google Review',
    },
    {
        id: 3,
        name: 'Parent of Play Group Student',
        rating: 5,
        text: 'Very caring staff, safe environment, and great communication with parents. Truly feels like a second home for young kids.',
        tag: 'Google Review',
    },
];

const TestimonialsSection = () => {
    return (
        <section className="relative w-full py-16 md:py-24 px-4 md:px-12 bg-gradient-to-b from-white via-sky-light/60 to-sky-soft/60 overflow-hidden">
            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: -16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center max-w-2xl mx-auto mb-12 md:mb-14"
                >
                    <h2 className="text-sm font-bold tracking-widest text-honey mb-2 uppercase">
                        Parent Love
                    </h2>
                    <h3 className="text-3xl md:text-5xl font-black text-sky-900 mb-4">
                        What Parents Say
                    </h3>
                    <p className="text-slate-600 text-base md:text-lg">
                        Trusted by happy families in Pragathi Nagar, Hyderabad.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {REVIEWS.map((review, idx) => (
                        <motion.div
                            key={review.id}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -6 }}
                            className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-7 border border-sky-100 shadow-xl shadow-sky-900/5 flex flex-col justify-between"
                        >
                            <Quote className="w-9 h-9 text-sky-100 absolute top-5 right-5" />
                            <div>
                                <div className="flex gap-1 mb-4">
                                    {Array.from({ length: review.rating }).map((_, i) => (
                                        <Star
                                            key={i}
                                            size={18}
                                            className="text-amber-400 fill-amber-400"
                                        />
                                    ))}
                                </div>
                                <p className="text-slate-600 font-medium leading-relaxed text-sm md:text-base mb-6">
                                    &ldquo;{review.text}&rdquo;
                                </p>
                            </div>
                            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                                <span className="font-bold text-sky-900 text-sm">
                                    {review.name}
                                </span>
                                <span className="text-[11px] font-bold uppercase tracking-wider text-sky-600 bg-sky-50 px-2.5 py-1 rounded-full">
                                    {review.tag}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-10">
                    <a
                        href={GOOGLE_MAPS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-sky-900 hover:text-white text-sky-900 font-bold text-sm border border-sky-200 shadow-md transition-all duration-300"
                    >
                        <span>See all reviews on Google Maps</span>
                        <ExternalLink size={16} />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
