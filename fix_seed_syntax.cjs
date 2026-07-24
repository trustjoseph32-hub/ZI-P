const fs = require('fs');
let code = fs.readFileSync('src/data/mock/seedData.ts', 'utf8');

// I replaced: code.replace(/id: 'prod-eco-2',([\s\S]*?)isDemoData: true\s*\n\s*\}/g, ... )
// So it removed the closing } of prod-eco-2 and the following comma maybe.
// Let's just fix it.
code = code.replace(/isDemoData: true,\n  \{/g, "isDemoData: true\n  },\n  {");
fs.writeFileSync('src/data/mock/seedData.ts', code);

