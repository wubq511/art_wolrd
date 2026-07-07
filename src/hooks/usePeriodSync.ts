import { useEffect } from 'react';
import { usePeriod } from '../context/PeriodContext';

export function usePeriodSync() {
  const { currentPeriod, setPeriodById } = usePeriod();

  // Sync URL when period changes
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('period') !== currentPeriod.id) {
      params.set('period', currentPeriod.id);
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}?${params.toString()}`
      );
    }
  }, [currentPeriod]);

  // Read URL on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const periodId = params.get('period');
    if (periodId) {
      setPeriodById(periodId);
    }
  }, [setPeriodById]);
}
