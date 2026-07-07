import { usePeriod } from '../context/PeriodContext';
import { ArtworkCard } from './ArtworkCard';
import { ComparisonStrip } from './ComparisonStrip';

export function PeriodDetail() {
  const { currentPeriod } = usePeriod();

  return (
    <div className="pointer-events-auto absolute right-0 top-0 z-20 h-full w-96 overflow-y-auto border-l border-white/10 bg-black/60 p-8 backdrop-blur-md">
      <div className="mb-2 text-xs font-bold uppercase tracking-widest text-white/40">
        {currentPeriod.yearRange} · {currentPeriod.locationName}
      </div>
      <h2 className="mb-2 font-serif text-3xl text-white">{currentPeriod.title}</h2>
      <div className="mb-6 text-sm italic text-white/50">{currentPeriod.subtitle}</div>

      <div className="mb-6 rounded-lg border border-white/10 bg-white/5 p-4">
        <div className="mb-2 text-sm font-medium text-amber-300">
          {currentPeriod.question}
        </div>
        <p className="text-sm leading-relaxed text-white/70">
          {currentPeriod.summary}
        </p>
      </div>

      <div className="mb-6">
        <ComparisonStrip gainLoss={currentPeriod.gainLoss} />
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-white/40">
          代表作
        </h3>
        {currentPeriod.artworks.map((artwork) => (
          <ArtworkCard key={artwork.id} artwork={artwork} />
        ))}
      </div>
    </div>
  );
}
