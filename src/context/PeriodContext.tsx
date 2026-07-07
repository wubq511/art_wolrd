import { createContext, useContext, useState, useCallback, useMemo, ReactNode } from 'react';
import type { PeriodNode } from '../types';
import data from '../data/periods.json';

const periods: PeriodNode[] = data.periods as PeriodNode[];

function getInitialIndex(): number {
  if (typeof window === 'undefined') return 0;
  const params = new URLSearchParams(window.location.search);
  const id = params.get('period');
  if (!id) return 0;
  const index = periods.findIndex((p) => p.id === id);
  return index >= 0 ? index : 0;
}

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
  const [currentIndex, setCurrentIndex] = useState(getInitialIndex);
  const currentPeriod = periods[currentIndex];

  const setPeriodById = useCallback((id: string) => {
    const index = periods.findIndex((p) => p.id === id);
    if (index !== -1) {
      setCurrentIndex(index);
    }
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % periods.length);
  }, []);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + periods.length) % periods.length);
  }, []);

  const value = useMemo(
    () => ({
      periods,
      currentIndex,
      currentPeriod,
      setPeriodById,
      goToNext,
      goToPrev
    }),
    [currentIndex, currentPeriod, setPeriodById, goToNext, goToPrev]
  );

  return (
    <PeriodContext.Provider value={value}>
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
