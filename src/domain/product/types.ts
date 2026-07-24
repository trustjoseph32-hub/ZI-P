export type ProductType = 'supplement' | 'eco';
export type ProductStatus = 'active' | 'draft' | 'archived';

export interface ProductCategory {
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
}

export interface ProductTask {
  id: string;
  slug: string;
  name: string;
  description?: string;
  isDemoData: boolean;
}

export interface ProductState {
  id: string;
  slug: string;
  name: string;
  description?: string;
  isDemoData: boolean;
}

export interface ProductAudience {
  id: string;
  slug: string;
  name: string;
  description?: string;
  isDemoData: boolean;
}

export interface ProductCompositionItem {
  name: string;
  amount: string;
  unit: string;
  note?: string;
  isDemoData: boolean;
}

export interface ProductIngredient {
  id: string;
  name: string;
  slug: string;
  description: string;
  isDemoData: boolean;
}

export interface ProductBadge {
  id: string;
  text: string;
  type: 'neutral' | 'highlight' | 'accent';
}

export interface ProductReview {
  id: string;
  productId: string;
  authorName: string;
  rating: number;
  text: string;
  createdAt: string;
  isDemoData: boolean;
}

export interface ProductComparisonData {
  benefits: string[];
  features: string[];
  isDemoData: boolean;
}

export interface ProductSeoData {
  title: string;
  description: string;
  keywords?: string;
}

export type ProductWeightUnit = 'g' | 'kg' | 'ml' | 'l' | 'pcs';
export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock' | 'preorder';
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
}

export interface BaseProduct {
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
  ingredientIds?: string[];
  usageText?: string;
  courseText?: string;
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
}

export interface ProductFilters {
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
}

export type ProductSort = 'default' | 'name' | 'price_asc' | 'price_desc';

export interface ProductListResult {
  items: Product[];
  total: number;
  page: number;
  totalPages: number;
}

