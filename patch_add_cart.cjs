const fs = require('fs');

let code = fs.readFileSync('src/repositories/contracts/CartRepository.ts', 'utf8');
code = code.replace(/export interface AddToCartInput \{[\s\S]*?\n\}/, `export interface AddToCartInput extends CartItem {}`);
fs.writeFileSync('src/repositories/contracts/CartRepository.ts', code);

// Need to update MockCartRepository to handle totalPrice calculation since CartItem has unitPrice now.
let mockCode = fs.readFileSync('src/repositories/mock/MockCartRepository.ts', 'utf8');
const calculatePrice = `
    cart.totalPrice = cart.items.reduce((acc, item) => acc + (item.unitPrice * item.quantity), 0);
    storageAdapter.set(this.getCartKey(userId), cart);
`;
mockCode = mockCode.replace(/storageAdapter.set\(this\.getCartKey\(userId\), cart\);/g, calculatePrice);
fs.writeFileSync('src/repositories/mock/MockCartRepository.ts', mockCode);

