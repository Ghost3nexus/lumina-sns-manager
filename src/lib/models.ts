import { AgencyModel } from '@/types';

export const MODELS: AgencyModel[] = [
  { id: 'ladies-intl-01', name: 'ELENA', category: 'Ladies International', vibe: 'Scandinavian editorial, Jil Sander / The Row', personaFile: 'ladies-intl-01.md' },
  { id: 'ladies-intl-02', name: 'AMARA', category: 'Ladies International', vibe: 'Haute couture, Balenciaga / Rick Owens', personaFile: 'ladies-intl-02.md' },
  { id: 'ladies-intl-03', name: 'SOFIA', category: 'Ladies International', vibe: 'Mediterranean editorial, Valentino / Bottega Veneta', personaFile: 'ladies-intl-03.md' },
  { id: 'ladies-asia-01', name: 'MIKU', category: 'Ladies Asia', vibe: 'Japanese avant-garde, CdG / Sacai', personaFile: 'ladies-asia-01.md' },
  { id: 'ladies-asia-02', name: 'HARIN', category: 'Ladies Asia', vibe: 'K-beauty editorial, Celine / quiet luxury', personaFile: 'ladies-asia-02.md' },
  { id: 'ladies-asia-03', name: 'LIEN', category: 'Ladies Asia', vibe: 'Franco-Asian editorial, Dior / Loewe', personaFile: 'ladies-asia-03.md' },
  { id: 'men-intl-01', name: 'IDRIS', category: 'Men International', vibe: 'Luxury menswear, Prada / Dior Homme', personaFile: 'men-intl-01.md' },
  { id: 'men-intl-02', name: 'LARS', category: 'Men International', vibe: 'Scandi minimal, COS / Lemaire', personaFile: 'men-intl-02.md' },
  { id: 'men-intl-03', name: 'MATEO', category: 'Men International', vibe: 'Mediterranean luxury, Tom Ford / Zegna', personaFile: 'men-intl-03.md' },
  { id: 'men-asia-01', name: 'SHOTA', category: 'Men Asia', vibe: 'Japanese minimalist, Issey Miyake / HOMME PLISSÉ', personaFile: 'men-asia-01.md' },
  { id: 'men-asia-02', name: 'JIHO', category: 'Men Asia', vibe: 'Androgynous editorial, Raf Simons / Loewe', personaFile: 'men-asia-02.md' },
  { id: 'men-asia-03', name: 'TAKU', category: 'Men Asia', vibe: 'Mature menswear, Auralee / COMOLI', personaFile: 'men-asia-03.md' },
  { id: 'men-street-01', name: 'RYO', category: 'Men Asia', vibe: 'Tokyo street culture, WTAPS / WACKO MARIA / BEDWIN', personaFile: 'men-street-01.md' },
  { id: 'influencer-girl-01', name: 'RINKA', category: 'Influencer', vibe: 'Tokyo street style, Harajuku creative', personaFile: 'influencer-girl-01.md' },
  { id: 'influencer-boy-01', name: 'KAI', category: 'Influencer', vibe: 'Tokyo × Byron Bay, lifestyle creative', personaFile: 'influencer-boy-01.md' },
];

export function getModel(id: string): AgencyModel | undefined {
  return MODELS.find(m => m.id === id);
}
