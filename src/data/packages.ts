import type { Package } from '../types';

export const PACKAGES: Package[] = [
  {
    id: 1,
    name: 'Creative Design Package',
    tier: 'Lets Go',
    items: [
      { name: 'Social Media Poster Design', noContent: 8,  woPrice: 1000, pkgPrice: 700 },
      { name: 'Cover Photo',                noContent: 1,  woPrice: 1200, pkgPrice: 700 },
    ],
  },
  {
    id: 2,
    name: 'Video Editing Package',
    tier: 'Standard',
    items: [
      { name: 'Promo Video (1-2 Min)', noContent: 1, woPrice: 5000, pkgPrice: 3500 },
      { name: 'Reels (30sec - 1min)',  noContent: 4, woPrice: 2000, pkgPrice: 1500 },
      { name: 'Thumbnail',            noContent: 1, woPrice: 1000, pkgPrice: 700  },
      { name: 'Video Script',         noContent: 1, woPrice: 800,  pkgPrice: 500  },
      { name: 'Reels Script',         noContent: 4, woPrice: 500,  pkgPrice: 300  },
    ],
  },
  {
    id: 3,
    name: 'Complete Content Package',
    tier: 'Standard',
    items: [
      { name: 'Social Media Poster Design', noContent: 8, woPrice: 1000, pkgPrice: 700  },
      { name: 'Promo Video (1-2 Min)',      noContent: 1, woPrice: 5000, pkgPrice: 3500 },
      { name: 'Reels (30sec - 1min)',       noContent: 4, woPrice: 2000, pkgPrice: 1500 },
      { name: 'Thumbnail',                  noContent: 1, woPrice: 1000, pkgPrice: 700  },
      { name: 'Video Script',               noContent: 1, woPrice: 800,  pkgPrice: 500  },
      { name: 'Reels Script',               noContent: 4, woPrice: 500,  pkgPrice: 300  },
    ],
  },
];
