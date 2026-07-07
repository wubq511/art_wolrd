import { useEffect, useRef } from 'react';
import { GlobeScene } from './GlobeScene';
import { usePeriod } from '../context/PeriodContext';

export function GlobeCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<GlobeScene | null>(null);
  const { periods, currentPeriod, setPeriodById } = usePeriod();

  // Initialize scene once
  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new GlobeScene(
      containerRef.current,
      periods,
      (id) => setPeriodById(id)
    );
    sceneRef.current = scene;

    return () => {
      scene.destroy();
      sceneRef.current = null;
    };
  }, [periods, setPeriodById]);

  // Fly to current period when it changes
  useEffect(() => {
    if (sceneRef.current) {
      sceneRef.current.flyToPeriod(currentPeriod);
    }
  }, [currentPeriod]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0"
      aria-label="3D globe showing art history periods"
    />
  );
}
