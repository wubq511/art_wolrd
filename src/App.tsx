import { PeriodProvider, usePeriod } from './context/PeriodContext';
import { GlobeCanvas } from './globe/GlobeCanvas';
import { usePeriodSync } from './hooks/usePeriodSync';

function AppContent() {
  usePeriodSync();
  const { currentPeriod } = usePeriod();

  return (
    <div className="relative h-full w-full bg-space">
      <GlobeCanvas />
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <h1 className="text-4xl font-serif text-white text-shadow">
          {currentPeriod.title}
        </h1>
      </div>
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
