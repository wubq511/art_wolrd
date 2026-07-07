import type { Artwork } from '../types';

interface ArtworkCardProps {
  artwork: Artwork;
}

export function ArtworkCard({ artwork }: ArtworkCardProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-white/10 bg-white/5">
      <div className="relative aspect-video w-full bg-white/5">
        <img
          src={artwork.image}
          alt={artwork.title}
          className="h-full w-full object-cover"
          loading="lazy"
          decoding="async"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
        {artwork.imageType === 'generated' && (
          <span className="absolute right-2 top-2 rounded bg-black/60 px-2 py-0.5 text-[10px] uppercase text-white/70">
            AI 生成
          </span>
        )}
      </div>
      <div className="p-4">
        <div className="text-sm font-medium text-white">{artwork.title}</div>
        <div className="text-xs text-white/50">
          {artwork.artist}，{artwork.year}
        </div>
        <p className="mt-2 text-sm leading-relaxed text-white/70">
          {artwork.caption}
        </p>
      </div>
    </div>
  );
}
