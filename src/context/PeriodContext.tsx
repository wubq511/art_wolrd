import { createContext, useContext, useState, ReactNode } from 'react';
import type { PeriodNode } from '../types';
import data from '../data/periods.json';

const periods: PeriodNode[] = data.periods as PeriodNode[];

interface PeriodContextValue {
  periods: PeriodNode[];
  currentIndex: number;
  currentPeriod: PeriodNode;
  setPeriodById: (id: string) => void;
  goToNext: () => void;
  goToPrev: () => void;
}

const PeriodContext = createContext<PeriodContextValue | null>(null);

export function PeriodProvider({ children }: { children: ReactNode }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentPeriod = periods[currentIndex];

  const setPeriodById = (id: string) => {
    const index = periods.findIndex((p) => p.id === id);
    if (index !== -1) {
      setCurrentIndex(index);
    }
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % periods.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + periods.length) % periods.length);
  };

  return (
    <PeriodContext.Provider
      value={{
        periods,
        currentIndex,
        currentPeriod,
        setPeriodById,
        goToNext,
        goToPrev
      }}
    >
      {children}
    </PeriodContext.Provider>
  );
}

export function usePeriod() {
  const context = useContext(PeriodContext);
  if (!context) {
    throw new Error('usePeriod must be used within PeriodProvider');
  }
  return context;
}
