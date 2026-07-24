const fs = require('fs');

let serviceCode = fs.readFileSync('src/services/CartService.ts', 'utf8');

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
}
`;

serviceCode = serviceCode.replace(/}\s*$/, analyzeMethod);
fs.writeFileSync('src/services/CartService.ts', serviceCode);
