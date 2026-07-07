import { PeriodProvider } from './context/PeriodContext';
import { GlobeCanvas } from './globe/GlobeCanvas';
import { usePeriodSync } from './hooks/usePeriodSync';
import { Timeline } from './ui/Timeline';

function AppContent() {
  usePeriodSync();

  return (
    <div className="relative h-full w-full bg-space">
      <GlobeCanvas />
      <Timeline />
    </div>
  );
}

function App() {
  return (
    <PeriodProvider>
      <AppContent />
    </PeriodProvider>
  );
}

export default App;
