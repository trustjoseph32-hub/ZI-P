const fs = require('fs');

// Patch order types
let typesCode = fs.readFileSync('src/domain/order/types.ts', 'utf8');
typesCode = "import { ProductType, DeliveryProfile } from '../product/types';\n" + typesCode;
typesCode = typesCode.replace(/export interface CartItem \{[\s\S]*?\}/, `export interface CartItem {
  productId: string;
  variantId: string;
  productType: ProductType;
  quantity: number;
  unitPrice: number;
  deliveryProfile?: DeliveryProfile;
  requiresColdChain?: boolean;
  isDemoData?: boolean;
}`);
fs.writeFileSync('src/domain/order/types.ts', typesCode);

// We need to implement analyzeCartDeliveryCompatibility in CartService
let serviceCode = fs.readFileSync('src/services/CartService.ts', 'utf8');
serviceCode = serviceCode.replace("import { Cart } from '../domain/order/types';", "import { Cart, CartItem } from '../domain/order/types';\nimport { DeliveryProfile } from '../domain/product/types';");

const analyzeMethod = `
  analyzeCartDeliveryCompatibility(items: CartItem[]) {
    const profiles = new Set<DeliveryProfile>();
    let requiresColdChain = false;
    let localOnly = false;
    let pickupOnly = false;
    let hasStandard = false;
    
    items.forEach(item => {
      if (item.deliveryProfile) profiles.add(item.deliveryProfile);
      if (item.requiresColdChain) requiresColdChain = true;
      if (item.deliveryProfile === 'local-only') localOnly = true;
      if (item.deliveryProfile === 'pickup-only') pickupOnly = true;
      if (item.deliveryProfile === 'standard') hasStandard = true;
    });

    const warnings: string[] = [];
    let requiresSplitShipment = false;
    
    if (pickupOnly && (hasStandard || requiresColdChain || localOnly)) {
      requiresSplitShipment = true;
      warnings.push('Некоторые товары доступны только для самовывоза.');
    }
    
    if (localOnly && hasStandard) {
      warnings.push('В корзине есть локальные товары. Доставка возможна только в пределах региона.');
    }

    if (requiresColdChain) {
      warnings.push('В корзине есть товары, требующие температурного режима (Cold Chain).');
    }

    return {
      compatible: !requiresSplitShipment,
      profiles: Array.from(profiles),
      requiresSplitShipment,
      warnings
    };
  }
`;

serviceCode = serviceCode.replace(/}$/, analyzeMethod + '\n}');
fs.writeFileSync('src/services/CartService.ts', serviceCode);

