import { PeriodProvider } from './context/PeriodContext';
import { GlobeCanvas } from './globe/GlobeCanvas';
import { usePeriodSync } from './hooks/usePeriodSync';
import { Timeline } from './ui/Timeline';
import { PeriodDetail } from './ui/PeriodDetail';
import { LoadingScreen } from './ui/LoadingScreen';

function AppContent() {
  usePeriodSync();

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
