import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { AudioPlayerProvider } from './context/AudioPlayerContext';
import { Navbar } from './components/navigation/Navbar';
import { Footer } from './components/layout/Footer';
import { MusicPlayerBar } from './components/music/MusicPlayerBar';
import { FloatingSocialDock } from './components/ui/SocialBrandIcons';
import { AppIntro, RouteLoader } from './components/ui/AppIntro';

const loadHome = () => import('./pages/Home');
const loadPressKit = () => import('./pages/PressKit');
const loadPrivateListening = () => import('./pages/PrivateListening');
const loadNotFound = () => import('./pages/NotFound');
const Home = lazy(loadHome);
const PressKit = lazy(loadPressKit);
const PrivateListening = lazy(loadPrivateListening);
const NotFound = lazy(loadNotFound);

function AppExperience() {
  const { pathname } = useLocation();
  const [pageReady, setPageReady] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);
  const revealPage = useCallback(() => setPageReady(true), []);
  const finishIntro = useCallback(() => setIntroComplete(true), []);
  const loadPage = pathname === '/' ? loadHome : pathname === '/press-kit' ? loadPressKit : pathname === '/private-listening' ? loadPrivateListening : loadNotFound;

  return (
    <>
      {!introComplete && <AppIntro loadPage={loadPage} preloadHero={pathname === '/'} onReady={revealPage} onComplete={finishIntro} />}
      {pageReady && (
        <div inert={!introComplete} aria-hidden={!introComplete} className="min-h-screen flex flex-col bg-[var(--bg-main)] text-[var(--text-primary)]">
          <ScrollToTopOnRoute />
          <Navbar />
          <div className="flex-1">
            <Suspense fallback={<RouteLoader />}>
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
      )}
    </>
  );
}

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
              <AppExperience />
            </BrowserRouter>
          </AudioPlayerProvider>
        </LanguageProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
