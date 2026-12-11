export interface FloatingGarnishAsset {
  id: 'ginger' | 'shiso' | 'sesame' | 'roe' | 'wasabi';
  label: string;
  /**
   * Leave empty to use the built-in vector garnish.
   * Drop your transparent PNG/WebP inside `public/images/garnishes/` and set e.g.:
   * '/images/garnishes/garnish-01-ginger.webp'
   */
  imageSrc: string;
}

export const GARNISH_ASSETS: Record<FloatingGarnishAsset['id'], FloatingGarnishAsset> = {
  ginger: {
    id: 'ginger',
    label: 'Pickled Ginger Petal (Gari)',
    imageSrc: '/images/garnishes/garnish-01-ginger.webp',
  },
  shiso: {
    id: 'shiso',
    label: 'Fresh Green Shiso Leaf',
    imageSrc: '/images/garnishes/garnish-02-shiso.webp',
  },
  sesame: {
    id: 'sesame',
    label: 'Toasted White & Black Sesame Cluster',
    imageSrc: '/images/garnishes/garnish-03-sesame.webp',
  },
  roe: {
    id: 'roe',
    label: 'Glistening Ikura Roe Pearls',
    imageSrc: '/images/garnishes/garnish-04-roe.webp',
  },
  wasabi: {
    id: 'wasabi',
    label: 'Fresh Grated Izu Wasabi Swirl',
    imageSrc: '/images/garnishes/garnish-05-wasabi.webp',
  },
};
