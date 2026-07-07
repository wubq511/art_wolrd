import { usePeriod } from '../context/PeriodContext';

export function WebGLFallback() {
  const { periods, currentPeriod, setPeriodById } = usePeriod();

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-space p-8 text-center">
      <h2 className="mb-4 font-serif text-2xl text-white">世界艺术地球仪</h2>
      <p className="mb-8 max-w-md text-sm text-white/60">
        您的设备不支持 WebGL，已切换为时间线视图。
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {periods.map((period) => (
          <button
            key={period.id}
            onClick={() => setPeriodById(period.id)}
            className={`rounded-lg border px-4 py-3 text-left transition-colors ${
              period.id === currentPeriod.id
                ? `border-period-${period.id} bg-period-${period.id}/10`
                : 'border-white/10 bg-white/5 hover:bg-white/10'
            }`}
          >
            <div className="text-sm font-medium text-white">{period.title}</div>
            <div className="text-xs text-white/50">{period.yearRange}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
