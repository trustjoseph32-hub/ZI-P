const fs = require('fs');
const file = 'src/domain/product/types.ts';
let code = fs.readFileSync(file, 'utf8');

// We want to replace the Product interface and add new types.
// First, find the Product interface.
const productMatch = code.match(/export interface Product \{[\s\S]*?\n\}/);

if (!productMatch) {
  console.log("Product not found");
  process.exit(1);
}

// Replace ProductCategory
const categoryMatch = code.match(/export interface ProductCategory \{[\s\S]*?\n\}/);
const newCategory = `export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
  type: ProductType;
  shortDescription?: string;
  fullDescription?: string;
  imageAssetKey?: string;
  sortOrder?: number;
  status?: ProductStatus;
  seo?: ProductSeoData;
  isDemoData?: boolean;
}`;
code = code.replace(categoryMatch[0], newCategory);

// Replace ProductVariant
const variantMatch = code.match(/export interface ProductVariant \{[\s\S]*?\n\}/);
const newVariant = `export type ProductWeightUnit = 'g' | 'kg' | 'ml' | 'l' | 'pcs';
export type StockStatus = 'in_stock' | 'out_of_stock' | 'preorder';
export type DeliveryProfile = 'standard' | 'fragile' | 'chilled' | 'frozen' | 'local-only' | 'pickup-only';

export interface ProductVariant {
  id: string;
  productId: string;
  name: string;
  sku: string;
  price: number;
  oldPrice?: number;
  currency: string;
  netWeight?: number;
  weightUnit?: ProductWeightUnit;
  packageType?: string;
  stockStatus?: StockStatus;
  availableQuantity?: number;
  isDefault?: boolean;
  isDemoData?: boolean;
  stock: number;
}`;
code = code.replace(variantMatch[0], newVariant);

const newProduct = `export interface BaseProduct {
  id: string;
  slug: string;
  name: string;
  shortName?: string;
  status: ProductStatus;
  categoryId: string;
  
  description: string;
  shortDescription: string;
  fullDescription: string;
  
  price: number;
  oldPrice?: number;
  currency: string;
  
  imageAssetKey: string;
  galleryAssetKeys: string[];
  
  badges: ProductBadge[];
  reviews: ProductReview[];
  seo: ProductSeoData;
  isDemoData: boolean;
  
  variants?: ProductVariant[];
  imageUrl?: string;
}

export interface SupplementProduct extends BaseProduct {
  type: 'supplement';
  taskIds: string[];
  stateIds: string[];
  audienceIds: string[];
  composition: ProductCompositionItem[];
  ingredientIds: string[];
  usageText: string;
  courseText: string;
  storageText?: string;
  comparison: ProductComparisonData;
  ingredients?: any[];
}

export interface EcoProduct extends BaseProduct {
  type: 'eco';
  originText?: string;
  composition?: ProductCompositionItem[];
  storageTemperatureText?: string;
  storageConditionsText?: string;
  shelfLifeText?: string;
  isPerishable?: boolean;
  requiresColdChain?: boolean;
  availableForDelivery?: boolean;
  availableForPickup?: boolean;
  availableForPreorder?: boolean;
  deliveryProfile?: DeliveryProfile;
  deliveryRestrictionText?: string;
}

export type Product = SupplementProduct | EcoProduct;

export function isSupplementProduct(product: Product): product is SupplementProduct {
  return product.type === 'supplement';
}

export function isEcoProduct(product: Product): product is EcoProduct {
  return product.type === 'eco';
}`;

code = code.replace(productMatch[0], newProduct);

// Add coldChain, delivery, availability to ProductFilters
const filtersMatch = code.match(/export interface ProductFilters \{[\s\S]*?\n\}/);
const newFilters = `export interface ProductFilters {
  tasks?: string[];
  states?: string[];
  audiences?: string[];
  search?: string;
  type?: ProductType;
  categoryId?: string;
  availability?: string;
  delivery?: string;
  coldChain?: string;
  page?: number;
  sort?: ProductSort;
}`;
code = code.replace(filtersMatch[0], newFilters);

fs.writeFileSync(file, code);
