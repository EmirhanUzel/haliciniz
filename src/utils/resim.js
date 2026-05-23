const FALLBACK = [
  'https://images.unsplash.com/photo-1600166898405-da9535204843?w=800',
  'https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=800',
  'https://images.unsplash.com/photo-1531835551805-16d864c8d311?w=800',
];

export const getHaliResim = (hali, boyut = 'normal') => {
  if (hali?.resimUrl) {
    // Backend'den gelen upload URL'lerini tam URL'ye çevir
    if (hali.resimUrl.startsWith('/uploads/')) {
      return `http://localhost:8080${hali.resimUrl}`;
    }
    return hali.resimUrl;
  }
  // resimUrl yoksa placeholder
  return FALLBACK[(hali.id - 1) % FALLBACK.length];
};
