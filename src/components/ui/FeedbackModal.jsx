import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { X, Star, CheckCircle, ExternalLink, Copy } from 'lucide-react';

const GOOGLE_MAPS_REVIEW_URL =
    'https://www.google.com/maps/place/Teddy+Kids+Play+School/@17.522296,78.3928639,17z/data=!4m10!1m2!2m1!1stedy+kdis!3m6!1s0x3bcb8e1b64eb1689:0xdc471f365654e89c!8m2!3d17.522296!4d78.3976275!15sCgp0ZWRkeSBraWRzkgEJcHJlc2Nob29s4AEA!16s%2Fg%2F119wmlv6t?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D';

const FeedbackModal = ({ isOpen, onClose }) => {
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [submitted, setSubmitted] = useState(false);
    const [copied, setCopied] = useState(false);
    const [form, setForm] = useState({ name: '', phone: '', child: '', message: '' });

    const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (form.message.trim() && navigator.clipboard?.writeText) {
            try {
                await navigator.clipboard.writeText(form.message.trim());
                setCopied(true);
            } catch {
                setCopied(false);
            }
        }
        window.open(GOOGLE_MAPS_REVIEW_URL, '_blank', 'noopener,noreferrer');
        setSubmitted(true);
    };

    const handleClose = () => {
        onClose();
        setTimeout(() => {
            setSubmitted(false);
            setCopied(false);
            setRating(0);
            setForm({ name: '', phone: '', child: '', message: '' });
        }, 400);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4"
                    onClick={handleClose}
                >
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 30 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 30 }}
                        transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
                        className="relative bg-white rounded-[2rem] shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
                        onClick={e => e.stopPropagation()}
                    >
                        <button
                            onClick={handleClose}
                            className="absolute top-5 right-5 w-9 h-9 bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center text-slate-500 transition-colors z-10"
                        >
                            <X size={18} />
                        </button>

                        {!submitted ? (
                            <div className="p-8 md:p-10">
                                <div className="mb-8">
                                    <span className="text-xs font-bold tracking-widest uppercase text-sky-500">Share Your Experience</span>
                                    <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2 tracking-tight">Give Us Feedback</h2>
                                    <p className="text-slate-500 mt-2 font-medium">Your thoughts help us improve for every child.</p>
                                </div>

                                {/* Star Rating */}
                                <div className="mb-8">
                                    <label className="text-sm font-bold text-slate-700 uppercase tracking-widest block mb-3">Your Rating</label>
                                    <div className="flex gap-2">
                                        {[1,2,3,4,5].map(n => (
                                            <button
                                                key={n}
                                                type="button"
                                                onMouseEnter={() => setHoverRating(n)}
                                                onMouseLeave={() => setHoverRating(0)}
                                                onClick={() => setRating(n)}
                                                className="transition-transform hover:scale-110 focus:outline-none"
                                            >
                                                <Star
                                                    size={36}
                                                    className={`transition-colors duration-150 ${n <= (hoverRating || rating) ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200'}`}
                                                />
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    {[
                                        { id: 'name', label: "Your Name", placeholder: "e.g. Priya Sharma", type: "text", required: true },
                                        { id: 'phone', label: "Phone Number", placeholder: "e.g. +91 98765 43210", type: "tel", required: false },
                                        { id: 'child', label: "Child's Name & Class", placeholder: "e.g. Aryan, Nursery", type: "text", required: false },
                                    ].map(field => (
                                        <div key={field.id}>
                                            <label htmlFor={field.id} className="block text-sm font-bold text-slate-700 mb-1.5">{field.label}</label>
                                            <input
                                                id={field.id}
                                                name={field.id}
                                                type={field.type}
                                                required={field.required}
                                                placeholder={field.placeholder}
                                                value={form[field.id]}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 font-medium bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-all text-sm md:text-base placeholder:text-slate-300"
                                            />
                                        </div>
                                    ))}

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-bold text-slate-700 mb-1.5">Your Message</label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            required
                                            rows={4}
                                            placeholder="Tell us about your experience at Teddy Kids..."
                                            value={form.message}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 font-medium bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-all text-sm md:text-base placeholder:text-slate-300 resize-none"
                                        />
                                    </div>

                                    <motion.button
                                        type="submit"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="w-full bg-slate-900 hover:bg-slate-700 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-colors text-base"
                                    >
                                        <ExternalLink size={18} />
                                        Submit &amp; Rate on Google Maps
                                    </motion.button>
                                </form>
                            </div>
                        ) : (
                            <div className="p-10 flex flex-col items-center justify-center text-center min-h-[400px]">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring", bounce: 0.5 }}
                                >
                                    <CheckCircle className="w-20 h-20 text-green-500 mb-6" strokeWidth={1.5} />
                                </motion.div>
                                <h2 className="text-3xl font-extrabold text-slate-900 mb-3">Thank You! 🎉</h2>
                                <p className="text-slate-500 font-medium text-base mb-4">
                                    We&apos;ve opened Google Maps so you can share your rating and review for Teddy Kids Play School.
                                </p>
                                {copied && (
                                    <p className="inline-flex items-center gap-2 text-xs font-bold text-sky-700 bg-sky-50 border border-sky-200 px-3.5 py-2 rounded-full mb-6">
                                        <Copy size={14} />
                                        Your feedback message was copied — just paste it on Maps!
                                    </p>
                                )}
                                <div className="flex flex-col sm:flex-row gap-3 w-full justify-center">
                                    <a
                                        href={GOOGLE_MAPS_REVIEW_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 bg-honey hover:bg-amber-500 text-white font-bold py-3 px-6 rounded-xl transition-colors"
                                    >
                                        <ExternalLink size={16} />
                                        Open Google Maps
                                    </a>
                                    <button
                                        onClick={handleClose}
                                        className="bg-slate-900 text-white font-bold py-3 px-8 rounded-xl hover:bg-slate-700 transition-colors"
                                    >
                                        Close
                                    </button>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default FeedbackModal;
