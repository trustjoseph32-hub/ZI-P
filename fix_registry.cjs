const fs = require('fs');
let code = fs.readFileSync('src/config/assetRegistry.ts', 'utf8');

const helper = `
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
`;

code = code + helper;
fs.writeFileSync('src/config/assetRegistry.ts', code);

// Now patch EcoCatalogPage and EcoCategoryPage to import getAssetUrl
const fixImport = (file) => {
  let content = fs.readFileSync(file, 'utf8');
  content = "import { getAssetUrl } from '../../../config/assetRegistry';\n" + content;
  content = content.replace(/services\.config\.getAssetUrl/g, 'getAssetUrl');
  fs.writeFileSync(file, content);
};

fixImport('src/pages/public/eco/EcoCatalogPage.tsx');
fixImport('src/pages/public/eco/EcoCategoryPage.tsx');
