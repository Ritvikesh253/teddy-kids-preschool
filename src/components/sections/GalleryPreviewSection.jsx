import { motion } from 'framer-motion';
import { ArrowRight, Camera } from 'lucide-react';

const PREVIEW_PHOTOS = [
    { src: '/images/gallery/thumbs/photo-05.jpg', rotate: '-2deg', tape: 'bg-honey-light/75' },
    { src: '/images/gallery/thumbs/photo-01.jpg', rotate: '1.8deg', tape: 'bg-sky-200/80' },
    { src: '/images/gallery/thumbs/photo-07.jpg', rotate: '-1.5deg', tape: 'bg-pink-200/80' },
    { src: '/images/gallery/thumbs/photo-08.jpg', rotate: '2deg', tape: 'bg-lavender/90' },
];

const GalleryPreviewSection = ({ onOpenGallery }) => {
    return (
        <section className="relative w-full py-16 md:py-24 px-4 md:px-12 bg-gradient-to-b from-white via-sky-light to-sky-soft overflow-hidden">
            <div className="max-w-6xl mx-auto relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
                    <div>
                        <div className="inline-flex items-center gap-2 text-honey font-bold text-xs uppercase tracking-widest mb-2">
                            <Camera size={14} />
                            Captured Moments
                        </div>
                        <h3 className="text-3xl md:text-5xl font-black text-sky-900">
                            Peek Into Our World
                        </h3>
                    </div>

                    <button
                        onClick={onOpenGallery}
                        className="inline-flex items-center gap-2 self-start md:self-auto px-6 py-3 rounded-full bg-honey hover:bg-amber-500 text-white font-bold text-sm shadow-lg shadow-honey/30 transition-all hover:scale-105"
                    >
                        <span>View All 16 Photos</span>
                        <ArrowRight size={16} />
                    </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-7">
                    {PREVIEW_PHOTOS.map((photo, idx) => (
                        <motion.div
                            key={photo.src}
                            initial={{ opacity: 0, y: 20, rotate: photo.rotate }}
                            whileInView={{ opacity: 1, y: 0, rotate: photo.rotate }}
                            whileHover={{
                                rotate: '0deg',
                                scale: 1.05,
                                zIndex: 10,
                                transition: { type: 'spring', stiffness: 280, damping: 20 },
                            }}
                            transition={{ duration: 0.45, delay: idx * 0.08 }}
                            viewport={{ once: true }}
                            onClick={onOpenGallery}
                            className="relative bg-white p-2 pb-5 md:p-2.5 md:pb-6 rounded-2xl shadow-[0_14px_30px_rgba(12,74,110,0.12)] cursor-pointer aspect-[4/5]"
                        >
                            <div
                                className={`pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-4 rounded-sm rotate-[-2deg] shadow-sm z-10 ${photo.tape}`}
                            />
                            <div className="w-full h-full rounded-xl overflow-hidden bg-sky-50">
                                <img
                                    src={photo.src}
                                    alt="Teddy Kids moment"
                                    className="w-full h-full object-cover object-top"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default GalleryPreviewSection;
