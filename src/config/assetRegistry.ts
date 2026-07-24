export const assetRegistry = {
  brand: {
    logo: '/assets/placeholders/logo.svg',
    logoLight: '/assets/placeholders/logo-light.svg',
  },
  backgrounds: {
    ecoHero: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80',
    ecoCategory: 'https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?auto=format&fit=crop&q=80',
    ecoProductDetail: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&q=80',
    homeHero: '/assets/placeholders/home-hero.webp',
    aboutHero: '/assets/placeholders/about-hero.webp',
  },
  products: {
    immunity: '/assets/placeholders/product-immunity.webp',
    men: '/assets/placeholders/product-men.webp',
    women: '/assets/placeholders/product-women.webp',
    antistress: '/assets/placeholders/product-antistress.webp',
  },
  decorations: {},
  founder: {},
  team: {},
  reviews: {},
  events: {},
  content: {},
  placeholders: {
    image: '/assets/placeholders/image.svg',
    immunity: '/assets/placeholders/immunity.svg',
    men: '/assets/placeholders/men.svg',
    women: '/assets/placeholders/women.svg',
    antistress: '/assets/placeholders/antistress.svg'
  }
} as const;

export type AssetRegistry = typeof assetRegistry;

export function getAssetUrl(key: string): string {
  const parts = key.split('.');
  let current: any = assetRegistry;
  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = current[part];
    } else {
      return assetRegistry.placeholders.image; // fallback
    }
  }
  return current as string;
}
