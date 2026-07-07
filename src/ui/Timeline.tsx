import { usePeriod } from '../context/PeriodContext';

export function Timeline() {
  const { periods, currentIndex, setPeriodById } = usePeriod();

  return (
    <div className="pointer-events-auto absolute left-0 top-0 z-20 flex h-full w-64 flex-col justify-center border-r border-white/10 bg-black/40 p-6 backdrop-blur-md">
      <h2 className="mb-8 text-sm font-bold uppercase tracking-widest text-white/50">
        自然的镜子
      </h2>
      <div className="relative flex flex-col gap-6">
        <div className="absolute left-[11px] top-2 h-[calc(100%-16px)] w-px bg-white/10" />
        {periods.map((period, index) => {
          const isActive = index === currentIndex;
          return (
            <button
              key={period.id}
              onClick={() => setPeriodById(period.id)}
              className="group relative flex items-start gap-4 text-left"
            >
              <div
                className={`relative z-10 mt-1.5 h-6 w-6 rounded-full border-2 transition-all duration-300 ${
                  isActive
                    ? 'scale-125 border-period-egypt bg-period-egypt shadow-[0_0_15px_rgba(245,158,11,0.6)]'
                    : 'border-white/30 bg-space group-hover:border-white/60'
                }`}
                style={{
                  backgroundColor: isActive
                    ? `var(--period-${period.id})`
                    : undefined,
                  boxShadow: isActive
                    ? `0 0 15px var(--period-${period.id})`
                    : undefined
                }}
              />
              <div>
                <div
                  className={`text-sm font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-white/60 group-hover:text-white/90'
                  }`}
                >
                  {period.title}
                </div>
                <div className="text-xs text-white/40">{period.yearRange}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
