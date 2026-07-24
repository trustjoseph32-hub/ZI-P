const fs = require('fs');

let code = fs.readFileSync('src/data/mock/seedData.ts', 'utf8');
// Fix missing properties in ProductVariant that was missed by regex
code = code.replace(/\{ id: 'v-eco-\d+', productId: 'prod-eco-\d+', name: '1 шт', sku: 'E-\d+', price: \d+, stock: \d+ \}/g, (match) => {
  return match.replace('}', ", currency: 'RUB', stockStatus: 'in_stock', isDefault: false }");
});

fs.writeFileSync('src/data/mock/seedData.ts', code);
