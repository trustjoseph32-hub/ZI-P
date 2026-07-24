const fs = require('fs');
let code = fs.readFileSync('src/data/mock/seedData.ts', 'utf8');

code = code.replace(/isDefault: true, isDemoData: true \}\]\n  \}\n  \}\n\];/, "isDefault: true, isDemoData: true }]\n  }\n];");

fs.writeFileSync('src/data/mock/seedData.ts', code);
