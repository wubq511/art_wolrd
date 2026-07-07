import { useState } from 'react';
import { usePeriod } from '../context/PeriodContext';
import { ArtworkCard } from './ArtworkCard';
import { ComparisonStrip } from './ComparisonStrip';

export function MobileTimeline() {
  const { periods, currentPeriod, setPeriodById } = usePeriod();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activePeriod =
    selectedId ? periods.find((p) => p.id === selectedId) || currentPeriod : currentPeriod;

  return (
    <div className="flex h-full w-full flex-col bg-space">
      <div className="flex-1 overflow-y-auto p-4">
        <h1 className="mb-6 font-serif text-2xl text-white">世界艺术地球仪</h1>
        <div className="space-y-3">
          {periods.map((period) => (
            <button
              key={period.id}
              onClick={() => {
                setPeriodById(period.id);
                setSelectedId(period.id);
              }}
              className={`w-full rounded-lg border p-4 text-left transition-colors ${
                period.id === activePeriod.id
                  ? `border-period-${period.id} bg-period-${period.id}/10`
                  : 'border-white/10 bg-white/5'
              }`}
            >
              <div className="text-sm font-medium text-white">{period.title}</div>
              <div className="text-xs text-white/50">{period.yearRange}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="max-h-[60vh] overflow-y-auto border-t border-white/10 bg-black/80 p-4">
        <div className="mb-2 text-xs font-bold uppercase tracking-widest text-white/40">
          {activePeriod.yearRange} · {activePeriod.locationName}
        </div>
        <h2 className="mb-2 font-serif text-2xl text-white">{activePeriod.title}</h2>
        <p className="mb-4 text-sm text-white/70">{activePeriod.summary}</p>
        <ComparisonStrip gainLoss={activePeriod.gainLoss} />
        <div className="mt-4 space-y-3">
          {activePeriod.artworks.map((artwork) => (
            <ArtworkCard key={artwork.id} artwork={artwork} />
          ))}
        </div>
      </div>
    </div>
  );
}
