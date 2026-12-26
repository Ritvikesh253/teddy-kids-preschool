import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';

// 16 school photos from photos_for_gallery/ arranged in a balanced 4×7 Polaroid bento wall.
// Landscape photos span 2 columns; portrait & tall photos keep vertical proportions.
const GALLERY_IMAGES = [
    // Rows 1–2 (8 cells)
    { id: 5, thumb: '/images/gallery/thumbs/photo-05.jpg', src: '/images/gallery/photo-05.jpg', alt: 'Teddy Kids memory', span: 'md:col-span-2 md:row-span-2', rotate: '-1.2deg', tape: 'bg-honey-light/75' },
    { id: 6, thumb: '/images/gallery/thumbs/photo-06.jpg', src: '/images/gallery/photo-06.jpg', alt: 'Teddy Kids memory', span: 'md:col-span-1 md:row-span-2', rotate: '1.6deg', tape: 'bg-sky-200/80' },
    { id: 1, thumb: '/images/gallery/thumbs/photo-01.jpg', src: '/images/gallery/photo-01.jpg', alt: 'Teddy Kids memory', span: 'md:col-span-1 md:row-span-1', rotate: '-1.8deg', tape: 'bg-pink-200/80' },
    { id: 2, thumb: '/images/gallery/thumbs/photo-02.jpg', src: '/images/gallery/photo-02.jpg', alt: 'Teddy Kids memory', span: 'md:col-span-1 md:row-span-1', rotate: '2deg', tape: 'bg-lavender/90' },

    // Row 3 (4 cells)
    { id: 3, thumb: '/images/gallery/thumbs/photo-03.jpg', src: '/images/gallery/photo-03.jpg', alt: 'Teddy Kids memory', span: 'md:col-span-1 md:row-span-1', rotate: '-1.5deg', tape: 'bg-emerald-200/80' },
    { id: 7, thumb: '/images/gallery/thumbs/photo-07.jpg', src: '/images/gallery/photo-07.jpg', alt: 'Teddy Kids memory', span: 'md:col-span-2 md:row-span-1', rotate: '1.1deg', tape: 'bg-honey-light/75' },
    { id: 4, thumb: '/images/gallery/thumbs/photo-04.jpg', src: '/images/gallery/photo-04.jpg', alt: 'Teddy Kids memory', span: 'md:col-span-1 md:row-span-1', rotate: '-2deg', tape: 'bg-sky-200/80' },

    // Rows 4–5 (8 cells)
    { id: 8, thumb: '/images/gallery/thumbs/photo-08.jpg', src: '/images/gallery/photo-08.jpg', alt: 'Teddy Kids memory', span: 'md:col-span-1 md:row-span-2', rotate: '1.8deg', tape: 'bg-pink-200/80' },
    { id: 9, thumb: '/images/gallery/thumbs/photo-09.jpg', src: '/images/gallery/photo-09.jpg', alt: 'Teddy Kids memory', span: 'md:col-span-2 md:row-span-1', rotate: '-1deg', tape: 'bg-lavender/90' },
    { id: 10, thumb: '/images/gallery/thumbs/photo-10.jpg', src: '/images/gallery/photo-10.jpg', alt: 'Teddy Kids memory', span: 'md:col-span-1 md:row-span-2', rotate: '1.4deg', tape: 'bg-emerald-200/80' },
    { id: 14, thumb: '/images/gallery/thumbs/photo-14.jpg', src: '/images/gallery/photo-14.jpg', alt: 'Teddy Kids memory', span: 'md:col-span-2 md:row-span-1', rotate: '-1.4deg', tape: 'bg-honey-light/75' },

    // Rows 6–7 (8 cells)
    { id: 11, thumb: '/images/gallery/thumbs/photo-11.jpg', src: '/images/gallery/photo-11.jpg', alt: 'Teddy Kids memory', span: 'md:col-span-1 md:row-span-2', rotate: '-1.6deg', tape: 'bg-sky-200/80' },
    { id: 15, thumb: '/images/gallery/thumbs/photo-15.jpg', src: '/images/gallery/photo-15.jpg', alt: 'Teddy Kids memory', span: 'md:col-span-2 md:row-span-1', rotate: '1.3deg', tape: 'bg-pink-200/80' },
    { id: 12, thumb: '/images/gallery/thumbs/photo-12.jpg', src: '/images/gallery/photo-12.jpg', alt: 'Teddy Kids memory', span: 'md:col-span-1 md:row-span-1', rotate: '-1.9deg', tape: 'bg-lavender/90' },
    { id: 16, thumb: '/images/gallery/thumbs/photo-16.jpg', src: '/images/gallery/photo-16.jpg', alt: 'Teddy Kids memory', span: 'md:col-span-2 md:row-span-1', rotate: '-0.9deg', tape: 'bg-emerald-200/80' },
    { id: 13, thumb: '/images/gallery/thumbs/photo-13.jpg', src: '/images/gallery/photo-13.jpg', alt: 'Teddy Kids memory', span: 'md:col-span-1 md:row-span-1', rotate: '2deg', tape: 'bg-honey-light/75' },
];

const GalleryPage = ({ onBack }) => {
    const [selectedIndex, setSelectedIndex] = useState(null);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    useEffect(() => {
        if (selectedIndex === null) return;
        const handleKey = (e) => {
            if (e.key === 'Escape') setSelectedIndex(null);
            if (e.key === 'ArrowRight') {
                setSelectedIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
            }
            if (e.key === 'ArrowLeft') {
                setSelectedIndex((prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
            }
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [selectedIndex]);

    const selectedImage = selectedIndex !== null ? GALLERY_IMAGES[selectedIndex] : null;

    return (
        <section className="relative w-full min-h-screen pt-28 md:pt-36 pb-24 px-4 md:px-12 bg-gradient-to-b from-sky-soft via-sky-light to-white overflow-hidden">
            {/* Subtle background grid matching site aesthetic */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#0284c70d_1px,transparent_1px),linear-gradient(to_bottom,#0284c70d_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

            {/* Soft floating color blobs */}
            <div className="absolute top-20 -left-24 w-72 h-72 bg-lavender/40 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-64 -right-24 w-80 h-80 bg-honey-light/30 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-pink-200/30 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-6xl mx-auto relative z-10">
                {/* Back button */}
                <motion.button
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                    onClick={onBack}
                    className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full bg-white/75 hover:bg-white border border-sky-200/70 text-sky-900 font-bold text-sm shadow-sm transition-all hover:scale-105"
                >
                    <ArrowLeft size={16} />
                    Back to Home
                </motion.button>

                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: -16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-2xl mx-auto mb-12 md:mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/75 border border-sky-200/70 text-honey font-bold text-xs uppercase tracking-widest mb-4 shadow-sm">
                        <Camera size={14} />
                        Memories
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black text-sky-900 mb-3 tracking-tight">
                        Our Gallery
                    </h1>
                    <p className="text-slate-600 text-base md:text-lg font-medium">
                        A wall of happy smiles and special moments from Teddy Kids Play School.
                    </p>
                </motion.div>

                {/* Balanced 4×7 Polaroid Scrapbook Bento Wall */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 md:grid-flow-dense auto-rows-[260px] md:auto-rows-[255px] gap-7 md:gap-8">
                    {GALLERY_IMAGES.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 24, rotate: item.rotate }}
                            animate={{ opacity: 1, y: 0, rotate: item.rotate }}
                            whileHover={{
                                rotate: '0deg',
                                scale: 1.04,
                                zIndex: 20,
                                transition: { type: 'spring', stiffness: 280, damping: 20 },
                            }}
                            transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.5) }}
                            onClick={() => setSelectedIndex(idx)}
                            className={`group relative bg-white p-2.5 pb-6 md:p-3 md:pb-7 rounded-2xl shadow-[0_14px_34px_rgba(12,74,110,0.14)] hover:shadow-[0_24px_48px_rgba(12,74,110,0.22)] transition-shadow duration-300 cursor-pointer ${item.span}`}
                        >
                            {/* Cute washi tape accent */}
                            <div
                                className={`pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 md:w-20 h-5 rounded-sm rotate-[-2deg] shadow-sm backdrop-blur-sm z-10 ${item.tape}`}
                            />

                            <div className="w-full h-full rounded-xl overflow-hidden bg-sky-50">
                                <img
                                    src={item.thumb}
                                    alt={item.alt}
                                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Full-screen Lightbox Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedIndex(null)}
                        className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
                    >
                        <button
                            onClick={() => setSelectedIndex(null)}
                            className="absolute top-5 right-5 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                            aria-label="Close preview"
                        >
                            <X size={24} />
                        </button>

                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setSelectedIndex(
                                    (selectedIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
                                );
                            }}
                            className="absolute left-3 md:left-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                            aria-label="Previous photo"
                        >
                            <ChevronLeft size={28} />
                        </button>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setSelectedIndex((selectedIndex + 1) % GALLERY_IMAGES.length);
                            }}
                            className="absolute right-3 md:right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                            aria-label="Next photo"
                        >
                            <ChevronRight size={28} />
                        </button>

                        <motion.div
                            key={selectedImage.id}
                            initial={{ scale: 0.92, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.92, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white p-3 pb-6 rounded-2xl shadow-2xl max-w-4xl flex flex-col items-center"
                        >
                            <img
                                src={selectedImage.src}
                                alt={selectedImage.alt}
                                className="max-h-[75vh] w-auto rounded-xl object-contain"
                            />
                            <p className="text-slate-400 text-xs font-bold mt-3">
                                {selectedIndex + 1} / {GALLERY_IMAGES.length}
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default GalleryPage;
