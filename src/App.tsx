import { PeriodProvider } from './context/PeriodContext';
import { GlobeCanvas } from './globe/GlobeCanvas';
import { WebGLFallback } from './globe/WebGLFallback';
import { usePeriodSync } from './hooks/usePeriodSync';
import { useKeyboardNavigation } from './hooks/useKeyboardNavigation';
import { isWebGLAvailable } from './utils/webgl';
import { Timeline } from './ui/Timeline';
import { PeriodDetail } from './ui/PeriodDetail';
import { LoadingScreen } from './ui/LoadingScreen';

function AppContent() {
  usePeriodSync();
  useKeyboardNavigation();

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
