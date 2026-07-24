const fs = require('fs');
const file = 'src/config/assetRegistry.ts';
let code = fs.readFileSync(file, 'utf8');

// Insert after `backgrounds: {`
const bgMatch = code.indexOf('backgrounds: {');
if (bgMatch !== -1) {
  const insertPos = bgMatch + 'backgrounds: {'.length;
  code = code.substring(0, insertPos) + `\n    ecoHero: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80',\n    ecoCategory: 'https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?auto=format&fit=crop&q=80',\n    ecoProductDetail: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&q=80',` + code.substring(insertPos);
}

// Insert before `}` at the end of the default export object. We will just append ecoCategories and ecoProducts to `registry` object.
const endOfRegistry = code.lastIndexOf('};');
if (endOfRegistry !== -1) {
  const newSections = `,
  ecoCategories: {
    honey: 'https://images.unsplash.com/photo-1587049352851-8d4e89134780?auto=format&fit=crop&q=80',
    eggs: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&q=80',
    meatPoultry: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&q=80',
    oil: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80',
    berries: 'https://images.unsplash.com/photo-1490818387583-1baba5e638ce?auto=format&fit=crop&q=80',
    boneBroth: 'https://images.unsplash.com/photo-1548943487-a2e4e43b4850?auto=format&fit=crop&q=80',
    giftSets: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80',
  },
  ecoProducts: {
    demoHoney: 'https://images.unsplash.com/photo-1587049352847-4d4b1ed7355a?auto=format&fit=crop&q=80',
    demoEggs: 'https://images.unsplash.com/photo-1598928636135-d146006ff4be?auto=format&fit=crop&q=80',
    demoMeatPoultry: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&q=80',
    demoOil: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80',
    demoBerries: 'https://images.unsplash.com/photo-1513612254505-fb553147a2e8?auto=format&fit=crop&q=80',
    demoBoneBroth: 'https://images.unsplash.com/photo-1560155016-bd4879ae8f21?auto=format&fit=crop&q=80',
    demoGiftSet: 'https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&q=80',
  }`;
  code = code.substring(0, endOfRegistry) + newSections + code.substring(endOfRegistry);
}

fs.writeFileSync(file, code);
