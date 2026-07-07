import type { GainLoss } from '../types';

interface ComparisonStripProps {
  gainLoss: GainLoss;
}

export function ComparisonStrip({ gainLoss }: ComparisonStripProps) {
  return (
    <div className="grid grid-cols-2 gap-3 rounded-lg border border-white/10 bg-white/5 p-4">
      <div>
        <div className="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-400">
          获得
        </div>
        <p className="text-sm text-white/80">{gainLoss.gain}</p>
      </div>
      <div>
        <div className="mb-1 text-xs font-bold uppercase tracking-wider text-rose-400">
          失去
        </div>
        <p className="text-sm text-white/80">{gainLoss.loss}</p>
      </div>
    </div>
  );
}
