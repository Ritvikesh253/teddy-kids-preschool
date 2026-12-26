import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';

const ContactSection = () => {
    const [showMap, setShowMap] = useState(false);
    const mapContainerRef = useRef(null);

    useEffect(() => {
        const el = mapContainerRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShowMap(true);
                    observer.disconnect();
                }
            },
            { rootMargin: '300px' }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);
    return (
        <section className="relative w-full py-16 md:py-24 px-4 md:px-12 bg-white overflow-hidden" id="contact">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

            <div className="max-w-4xl mx-auto relative z-10">

                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mb-10 md:mb-14"
                >
                    <h2 className="text-sm font-bold tracking-widest text-pink-500 mb-2 uppercase">
                        Get in Touch
                    </h2>
                    <h1 className="text-3xl md:text-5xl font-black text-slate-800 mb-4 md:mb-6">
                        Contact Us
                    </h1>
                    <p className="text-slate-600 text-base md:text-lg max-w-xl">
                        We'd love to hear from you. Reach out to us by phone, email, or visit us directly at our school.
                    </p>
                </motion.div>

                <div className="space-y-4 md:space-y-6">
                    {/* Address Card */}
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="flex items-start gap-4 p-4 md:p-6 bg-white rounded-2xl border border-slate-100 shadow-xl shadow-slate-200/50"
                    >
                        <div className="p-3 bg-blue-50 rounded-xl text-blue-500 flex-shrink-0">
                            <MapPin className="w-5 h-5 md:w-6 md:h-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800 mb-1">Our Address</h3>
                            <p className="text-slate-600 leading-relaxed text-sm">
                                Plot No. 1356/A, Behind Karur Vysya Bank,<br />
                                Manjeera Tank Road, Pragathi Nagar,<br />
                                Hyderabad, Telangana 500090.
                            </p>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                        {/* Phone */}
                        <motion.a
                            href="tel:+919642779444"
                            whileHover={{ scale: 1.02 }}
                            className="flex items-center gap-4 p-4 md:p-6 bg-white rounded-2xl border border-slate-100 shadow-lg shadow-slate-200/50 cursor-pointer group"
                        >
                            <div className="p-3 bg-green-50 rounded-xl text-green-500 group-hover:bg-green-500 group-hover:text-white transition-colors flex-shrink-0">
                                <Phone className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-800 text-sm opacity-60">Phone</h3>
                                <p className="text-slate-800 font-bold text-sm md:text-base">+91 96427 79444</p>
                            </div>
                        </motion.a>

                        {/* Email */}
                        <motion.a
                            href="mailto:teddykidsplayschool41@gmail.com"
                            whileHover={{ scale: 1.02 }}
                            className="flex items-center gap-4 p-4 md:p-6 bg-white rounded-2xl border border-slate-100 shadow-lg shadow-slate-200/50 cursor-pointer group"
                        >
                            <div className="p-3 bg-purple-50 rounded-xl text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-colors flex-shrink-0">
                                <Mail className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-800 text-sm opacity-60">Email</h3>
                                <p className="text-slate-800 font-bold text-xs md:text-sm break-all">teddykidsplayschool41@gmail.com</p>
                            </div>
                        </motion.a>
                    </div>

                    {/* Map Link */}
                    <a
                        href="https://maps.app.goo.gl/YJdm1vgawEyNjy8j9"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-4 bg-blue-50 rounded-2xl border border-blue-100 text-blue-600 font-bold hover:bg-blue-100 transition-colors group text-sm md:text-base"
                    >
                        <MapPin className="w-5 h-5 flex-shrink-0" />
                        <span>Open in Google Maps</span>
                        <ExternalLink className="w-4 h-4 ml-auto opacity-50 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                    </a>

                    {/* Embedded Google Map (lazy-mounted near viewport) */}
                    <div
                        ref={mapContainerRef}
                        className="w-full h-72 md:h-80 rounded-3xl overflow-hidden border border-slate-200 shadow-xl shadow-slate-200/60 bg-slate-100 flex items-center justify-center"
                    >
                        {showMap ? (
                            <iframe
                                title="Teddy Kids Play School Location"
                                src="https://maps.google.com/maps?q=17.522296,78.3976275&z=16&output=embed"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        ) : (
                            <span className="text-slate-400 text-sm font-semibold">Loading map preview…</span>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
