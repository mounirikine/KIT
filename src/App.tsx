import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { AudioPlayerProvider } from './context/AudioPlayerContext';
import { Navbar } from './components/navigation/Navbar';
import { Footer } from './components/layout/Footer';
import { MusicPlayerBar } from './components/music/MusicPlayerBar';
import { FloatingSocialDock } from './components/ui/SocialBrandIcons';

const Home = lazy(() => import('./pages/Home'));
const PressKit = lazy(() => import('./pages/PressKit'));
const PrivateListening = lazy(() => import('./pages/PrivateListening'));
const NotFound = lazy(() => import('./pages/NotFound'));

function ScrollToTopOnRoute() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LanguageProvider>
          <AudioPlayerProvider>
            <BrowserRouter>
              <ScrollToTopOnRoute />
              <div className="min-h-screen flex flex-col bg-[var(--bg-main)] text-[var(--text-primary)]">
                <Navbar />
                <div className="flex-1">
                  <Suspense
                    fallback={
                      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-main)] text-[var(--text-primary)] font-mono-meta text-xs tracking-[0.22em]">
                        MOUUNIR
                      </div>
                    }
                  >
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/press-kit" element={<PressKit />} />
                      <Route path="/private-listening" element={<PrivateListening />} />
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </Suspense>
                </div>
                <Footer />
                <FloatingSocialDock />
                <MusicPlayerBar />
              </div>
            </BrowserRouter>
          </AudioPlayerProvider>
        </LanguageProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
