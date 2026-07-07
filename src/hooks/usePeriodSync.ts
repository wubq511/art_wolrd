import { useEffect, useRef } from 'react';
import { usePeriod } from '../context/PeriodContext';

export function usePeriodSync() {
  const { currentPeriod } = usePeriod();
  const hasMounted = useRef(false);

  // Sync URL when period changes, but skip the first render so we don't
  // overwrite the initial URL that PeriodProvider already respected.
  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }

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
}
