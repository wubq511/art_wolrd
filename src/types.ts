export interface Artwork {
  id: string;
  title: string;
  artist: string;
  year: string;
  image: string;
  imageType: 'public-domain' | 'generated';
  caption: string;
  source?: string;
}

export interface GainLoss {
  gain: string;
  loss: string;
}

export interface PeriodNode {
  id: string;
  title: string;
  subtitle: string;
  yearRange: string;
  coordinates: [number, number];
  locationName: string;
  question: string;
  summary: string;
  gainLoss: GainLoss;
  artworks: Artwork[];
}
