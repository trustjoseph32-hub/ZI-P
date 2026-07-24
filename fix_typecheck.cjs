const fs = require('fs');

// 1. Fix ProductVariant currency in seedData
let code = fs.readFileSync('src/data/mock/seedData.ts', 'utf8');
code = code.replace(/\{ id: 'v-\d+', productId: 'prod-\d+', name: '.*?', sku: '.*?', price: \d+, stock: \d+ \}/g, (match) => {
  return match.replace('}', ", currency: 'RUB', stockStatus: 'in_stock', isDefault: false }");
});
// Also fix the EcoProduct having taskIds issue
code = code.replace(/taskIds: \[\],/g, "");
fs.writeFileSync('src/data/mock/seedData.ts', code);


// 2. Fix serviceContainer missing 'config'
let container = fs.readFileSync('src/app/providers/serviceContainer.ts', 'utf8');
if (!container.includes('config: assetRegistry')) {
  container = "import { assetRegistry } from '../../config/assetRegistry';\n" + container;
  container = container.replace(/export const services = \{/, "export const services = {\n  config: assetRegistry,");
  fs.writeFileSync('src/app/providers/serviceContainer.ts', container);
}

// 3. Fix ProductCard
let pCard = fs.readFileSync('src/features/catalog/components/ProductCard.tsx', 'utf8');
pCard = "import { isSupplementProduct } from '../../../domain/product/types';\n" + pCard;
pCard = pCard.replace(/product\.taskIds/g, "(isSupplementProduct(product) ? product.taskIds : [])");
pCard = pCard.replace(/product\.audienceIds/g, "(isSupplementProduct(product) ? product.audienceIds : [])");
fs.writeFileSync('src/features/catalog/components/ProductCard.tsx', pCard);

// 4. Fix ComparePage
let compare = fs.readFileSync('src/pages/public/ComparePage.tsx', 'utf8');
compare = "import { isSupplementProduct } from '../../domain/product/types';\n" + compare;
compare = compare.replace(/product\.comparison/g, "(isSupplementProduct(product) ? product.comparison : undefined)");
compare = compare.replace(/product\.usageText/g, "(isSupplementProduct(product) ? product.usageText : '')");
compare = compare.replace(/product\.courseText/g, "(isSupplementProduct(product) ? product.courseText : '')");
fs.writeFileSync('src/pages/public/ComparePage.tsx', compare);

// 5. Fix SupplementDetailPage
let supDetail = fs.readFileSync('src/pages/public/SupplementDetailPage.tsx', 'utf8');
supDetail = "import { isSupplementProduct } from '../../domain/product/types';\n" + supDetail;
supDetail = supDetail.replace(/product\.taskIds/g, "(isSupplementProduct(product) ? product.taskIds : [])");
supDetail = supDetail.replace(/product\.audienceIds/g, "(isSupplementProduct(product) ? product.audienceIds : [])");
supDetail = supDetail.replace(/product\.usageText/g, "(isSupplementProduct(product) ? product.usageText : undefined)");
supDetail = supDetail.replace(/product\.courseText/g, "(isSupplementProduct(product) ? product.courseText : undefined)");
supDetail = supDetail.replace(/product\.storageText/g, "(isSupplementProduct(product) ? product.storageText : undefined)");
supDetail = supDetail.replace(/product\.comparison/g, "(isSupplementProduct(product) ? product.comparison : undefined)");
fs.writeFileSync('src/pages/public/SupplementDetailPage.tsx', supDetail);

// 6. Fix MockProductRepository tests
let mRepoTest = fs.readFileSync('tests/repositories/MockProductRepository.test.ts', 'utf8');
mRepoTest = "import { isSupplementProduct } from '../../src/domain/product/types';\n" + mRepoTest;
mRepoTest = mRepoTest.replace(/p\.taskIds/g, "(isSupplementProduct(p) ? p.taskIds : [])");
mRepoTest = mRepoTest.replace(/p\.stateIds/g, "(isSupplementProduct(p) ? p.stateIds : [])");
mRepoTest = mRepoTest.replace(/p\.audienceIds/g, "(isSupplementProduct(p) ? p.audienceIds : [])");
fs.writeFileSync('tests/repositories/MockProductRepository.test.ts', mRepoTest);

