import React, { useEffect, useState } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Projects } from './pages/Projects';
import { Services } from './pages/Services';
import { Team } from './pages/Team';
import { Gallery } from './pages/Gallery';
import { Contact } from './pages/Contact';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsOfService } from './pages/TermsOfService';
import { VCardLanding } from './pages/VCardLanding';
import { VCardProfile } from './pages/VCardProfile';
import { NotFound } from './pages/NotFound';
import { Preloader, ScrollProgressBar, MOTION_TOKENS } from './components/MotionSystem';
import { VCardRouteGuard } from './components/vcard/VCardRouteGuard';
import { setVCardLockStatus } from './config/vcardSecurity';

// Helper to scroll to top on every route transition and manage security boundaries
const ScrollToTopOnNavigate: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = 'MTPRODUCTION | STORIES BEYOND IMAGINATION';

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' as ScrollBehavior,
    });

    // Reset V-Card lock whenever user leaves the /vcard system
    if (!pathname.startsWith('/vcard')) {
      setVCardLockStatus(false);
    }
  }, [pathname]);

  return null;
};

// Animated route transitions
const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: MOTION_TOKENS.duration.standard,
        ease: MOTION_TOKENS.ease.cinematic,
      }}
      className="flex-1 flex flex-col"
    >
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/services" element={<Services />} />
        <Route path="/team" element={<Team />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        
        {/* Supporting both .html and non-.html routes per dossier specifications */}
        <Route path="/privacy.html" element={<PrivacyPolicy />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms.html" element={<TermsOfService />} />
        <Route path="/terms" element={<TermsOfService />} />

        {/* MT Production V-Card Digital Identity System (Universal Passcode Protected) */}
        <Route element={<VCardRouteGuard />}>
          <Route path="/vcard" element={<VCardLanding />} />
          <Route path="/vcard/" element={<VCardLanding />} />
          <Route path="/vcard.html" element={<VCardLanding />} />
          <Route path="/vcard/:slug" element={<VCardProfile />} />
          <Route path="/vcard/:slug/" element={<VCardProfile />} />
          <Route path="/vcard/:slug.html" element={<VCardProfile />} />
        </Route>
        
        <Route path="*" element={<NotFound />} />
      </Routes>
    </motion.div>
  );
};

export default function App() {
  const [showPreloader, setShowPreloader] = useState(true);

  return (
    <HashRouter>
      <ScrollToTopOnNavigate />
      <ScrollProgressBar />
      
      {/* Cinematic first-load preloader (dismisses in ~750ms or immediately if reduced motion) */}
      <AnimatePresence>
        {showPreloader && (
          <Preloader onComplete={() => setShowPreloader(false)} />
        )}
      </AnimatePresence>

      <div className="min-h-screen flex flex-col bg-[#090909] text-white">
        <Navbar />
        <main className="flex-1 flex flex-col">
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}

