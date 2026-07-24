const fs = require('fs');
const file = 'src/data/mock/seedData.ts';
let code = fs.readFileSync(file, 'utf8');

code = code.replace(/id: 'prod-eco-1',([\s\S]*?)imageAssetKey: '[^']*'/, "id: 'prod-eco-1',$1imageAssetKey: 'ecoProducts.demoHoney'");
code = code.replace(/id: 'prod-eco-2',([\s\S]*?)imageAssetKey: '[^']*'/, "id: 'prod-eco-2',$1imageAssetKey: 'ecoProducts.demoEggs'");

fs.writeFileSync(file, code);
