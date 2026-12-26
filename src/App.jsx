import { useState, useEffect, lazy, Suspense } from 'react';
import GlassNav from './components/ui/GlassNav';
import HeroSection from './components/sections/HeroSection';
import OrbitingStats from './components/sections/OrbitingStats';
import BentoPrograms from './components/sections/BentoPrograms';
import LogoText from './components/ui/LogoText';
import TeddyCursor from './components/ui/TeddyCursor';
import { MessageSquarePlus, Instagram, Phone, MessageCircle } from 'lucide-react';

const WhyTeddyKids = lazy(() => import('./components/sections/WhyTeddyKids'));
const AboutSection = lazy(() => import('./components/sections/AboutSection'));
const AdmissionsSection = lazy(() => import('./components/sections/AdmissionsSection'));
const TestimonialsSection = lazy(() => import('./components/sections/TestimonialsSection'));
const TimingsAndVisitSection = lazy(() => import('./components/sections/TimingsAndVisitSection'));
const FaqSection = lazy(() => import('./components/sections/FaqSection'));
const GalleryPreviewSection = lazy(() => import('./components/sections/GalleryPreviewSection'));
const ContactSection = lazy(() => import('./components/sections/ContactSection'));
const GalleryPage = lazy(() => import('./components/pages/GalleryPage'));
const FeedbackModal = lazy(() => import('./components/ui/FeedbackModal'));

const isGalleryUrl = () =>
  window.location.pathname === '/gallery' || window.location.hash === '#gallery';

function App() {
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(() =>
    isGalleryUrl() ? 'gallery' : 'home'
  );

  useEffect(() => {
    const syncRoute = () => {
      setCurrentPage(isGalleryUrl() ? 'gallery' : 'home');
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  useEffect(() => {
    document.title =
      currentPage === 'gallery'
        ? 'Photo Gallery — Teddy Kids Play School | Pragathi Nagar, Hyderabad'
        : 'Teddy Kids Play School — Best Preschool & Day Care in Pragathi Nagar, Hyderabad';
  }, [currentPage]);

  const handleNavigate = (page, sectionId) => {
    setCurrentPage(page);
    if (page === 'gallery') {
      window.history.pushState(null, '', '/gallery');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (sectionId) {
      window.history.pushState(null, '', `/#${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.history.pushState(null, '', '/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <main className="relative w-full min-h-screen">
      <TeddyCursor />
      <GlassNav currentPage={currentPage} onNavigate={handleNavigate} />

      <Suspense fallback={<div className="min-h-[40vh]" />}>
        {currentPage === 'gallery' ? (
          <GalleryPage onBack={() => handleNavigate('home')} />
        ) : (
          <>
            <HeroSection />
            <OrbitingStats />
            <BentoPrograms />
            <WhyTeddyKids />
            <AboutSection />
            <TestimonialsSection />
            <AdmissionsSection />
            <TimingsAndVisitSection />
            <FaqSection />
            <GalleryPreviewSection onOpenGallery={() => handleNavigate('gallery')} />
            <ContactSection />
          </>
        )}
      </Suspense>

      {/* Footer */}
      <footer className="py-10 md:py-14 bg-slate-900 text-center flex flex-col items-center gap-6 px-4">
        <LogoText className="text-3xl md:text-4xl" />
        <p className="text-slate-400 font-medium text-sm max-w-md">
          Plot No. 1356/A, Behind Karur Vysya Bank, Manjeera Tank Road,<br />
          Pragathi Nagar, Hyderabad, Telangana 500090.
        </p>
        <div className="flex items-center gap-5">
          <a
            href="tel:+919642779444"
            className="flex items-center gap-2 text-slate-300 hover:text-white font-bold transition-colors text-sm"
          >
            <Phone size={16} /> +91 96427 79444
          </a>
          <div className="w-px h-4 bg-slate-600" />
          <a
            href="https://www.instagram.com/teddykidsplayschool/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-pink-400 hover:text-pink-300 font-bold transition-colors text-sm"
          >
            <Instagram size={16} /> @teddykidsplayschool
          </a>
        </div>
        <p className="text-slate-600 text-xs">© 2026 Teddy Kids Play School. All rights reserved.</p>
      </footer>

      {/* Floating WhatsApp Quick-Chat Button */}
      <a
        href="https://wa.me/919642779444?text=Hi%20Teddy%20Kids%20Play%20School!%20I%27d%20like%20to%20know%20about%20admissions."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-50 flex items-center gap-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 px-5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-emerald-500/40 group"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
        <span className="text-sm hidden sm:inline">WhatsApp</span>
      </a>

      {/* Floating Feedback Button */}
      <button
        onClick={() => setFeedbackOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-slate-900 hover:bg-slate-700 text-white font-bold py-3.5 px-5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-slate-900/40 group"
        aria-label="Open feedback form"
      >
        <MessageSquarePlus size={20} className="group-hover:rotate-6 transition-transform" />
        <span className="text-sm">Feedback</span>
      </button>

      {feedbackOpen && (
        <Suspense fallback={null}>
          <FeedbackModal isOpen={feedbackOpen} onClose={() => setFeedbackOpen(false)} />
        </Suspense>
      )}
    </main>
  );
}

export default App;
