import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Menu, X, Instagram } from 'lucide-react';
import LogoText from './LogoText';

const NAV_ITEMS = [
    { label: 'Programs', href: '#programs' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'About', href: '#about' },
    { label: 'Admissions', href: '#admissions' },
    { label: 'Contact', href: '#contact' },
    { label: 'Gallery', href: '/gallery', isPage: true },
];

const GlassNav = ({ currentPage = 'home', onNavigate }) => {
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('');
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
            if (currentPage === 'gallery') {
                setActiveSection('gallery');
                return;
            }
            const sections = NAV_ITEMS.filter(item => !item.isPage).map(item => item.href.replace('#', ''));
            let current = '';
            for (const id of sections) {
                const el = document.getElementById(id);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    if (rect.top <= 150) current = id;
                }
            }
            setActiveSection(current);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, [currentPage]);

    const handleNavClick = (e, item) => {
        e.preventDefault();
        setMobileOpen(false);

        if (item.isPage) {
            if (onNavigate) onNavigate('gallery');
            return;
        }

        const id = item.href.replace('#', '');
        if (currentPage !== 'home' && onNavigate) {
            onNavigate('home', id);
            return;
        }

        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const handleLogoClick = (e) => {
        e.preventDefault();
        setMobileOpen(false);
        if (currentPage !== 'home' && onNavigate) {
            onNavigate('home');
            return;
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <>
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`fixed top-4 left-0 right-0 z-50 flex justify-center transition-all duration-300 ${scrolled ? 'top-2 scale-[0.97]' : 'scale-100'}`}
            >
                <div className="glass-panel rounded-full px-6 py-3 md:px-8 md:py-4 flex items-center justify-between gap-6 md:gap-10 max-w-5xl w-full mx-4">
                    <a href="#" onClick={handleLogoClick}>
                        <LogoText className="text-xl md:text-3xl" />
                    </a>

                    <div className="hidden md:flex items-center gap-6">
                        {NAV_ITEMS.map((item) => {
                            const isActive = activeSection === item.href.replace(/^[#/]+/, '');
                            return (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    onClick={(e) => handleNavClick(e, item)}
                                    className={`font-bold transition-colors relative group text-sm ${isActive ? 'text-honey' : 'text-sky-900/80 hover:text-sky-600'}`}
                                >
                                    {item.label}
                                    <span className={`absolute -bottom-1 left-0 h-0.5 bg-honey transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                                </a>
                            );
                        })}
                        <a
                            href="https://www.instagram.com/teddykidsplayschool/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-2 w-9 h-9 bg-gradient-to-tr from-pink-500 to-orange-400 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform shadow-md"
                            aria-label="Instagram"
                        >
                            <Instagram size={16} />
                        </a>
                    </div>

                    <button
                        className="md:hidden p-2 text-sky-900/80 hover:text-sky-600 transition-colors"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                    >
                        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </motion.nav>

            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-40 bg-sky-soft/95 backdrop-blur-xl pt-24 px-8 md:hidden"
                    >
                        <div className="flex flex-col gap-6">
                            {NAV_ITEMS.map((item) => {
                                const isActive = activeSection === item.href.replace(/^[#/]+/, '');
                                return (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        onClick={(e) => handleNavClick(e, item)}
                                        className={`text-2xl font-bold py-3 border-b border-sky-200/50 transition-colors ${isActive ? 'text-honey' : 'text-sky-900'}`}
                                    >
                                        {item.label}
                                    </a>
                                );
                            })}
                            <a
                                href="https://www.instagram.com/teddykidsplayschool/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 text-2xl font-bold py-3 text-pink-500"
                            >
                                <Instagram size={24} /> Instagram
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default GlassNav;
