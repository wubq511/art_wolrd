import { useEffect, useState } from 'react';

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-space transition-opacity duration-700">
      <div className="relative mb-8 h-24 w-24">
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-white/10 border-t-period-renaissance" />
        <div className="absolute inset-2 animate-spin rounded-full border-2 border-white/10 border-t-period-egypt" style={{ animationDirection: 'reverse', animationDuration: '2s' }} />
      </div>
      <h1 className="font-serif text-2xl text-white">世界艺术地球仪</h1>
      <p className="mt-2 text-sm text-white/50">自然的镜子</p>
    </div>
  );
}
