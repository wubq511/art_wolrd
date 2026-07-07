import { useState, useEffect } from 'react';
import { PeriodProvider } from './context/PeriodContext';
import { GlobeCanvas } from './globe/GlobeCanvas';
import { WebGLFallback } from './globe/WebGLFallback';
import { usePeriodSync } from './hooks/usePeriodSync';
import { useKeyboardNavigation } from './hooks/useKeyboardNavigation';
import { isWebGLAvailable } from './utils/webgl';
import { Timeline } from './ui/Timeline';
import { PeriodDetail } from './ui/PeriodDetail';
import { LoadingScreen } from './ui/LoadingScreen';
import { MobileTimeline } from './ui/MobileTimeline';

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return isMobile;
}

function AppContent() {
  usePeriodSync();
  useKeyboardNavigation();
  const isMobile = useIsMobile();

  if (isMobile) {
    return <MobileTimeline />;
  }

  if (!isWebGLAvailable()) {
    return <WebGLFallback />;
  }

  return (
    <div className="relative h-full w-full bg-space">
      <GlobeCanvas />
      <Timeline />
      <PeriodDetail />
    </div>
  );
}

function App() {
  return (
    <PeriodProvider>
      <LoadingScreen />
      <AppContent />
    </PeriodProvider>
  );
}

export default App;
