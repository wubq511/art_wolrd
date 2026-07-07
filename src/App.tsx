import { PeriodProvider } from './context/PeriodContext';

function AppContent() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <h1 className="text-3xl font-serif text-white">世界艺术地球仪</h1>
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
