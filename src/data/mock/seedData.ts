import { User, UserRole, RoleStatus } from '../../domain/user/types';
import { Product, ProductCategory, ProductTask, ProductState, ProductAudience, ProductIngredient } from '../../domain/product/types';
import { Order } from '../../domain/order/types';
import { LoyaltyLevel, LoyaltyAccount, LoyaltyTransaction } from '../../domain/loyalty/types';
import { AmbassadorProfile, ReferralLink, PromoCode, CommissionTransaction } from '../../domain/ambassador/types';
import { ExpertProfile, ExpertRecommendation, ExpertClient } from '../../domain/expert/types';
import { NewsItem, BlogArticle, IngredientArticle, FAQItem, PartnerLocation } from '../../domain/content/types';

export const isDemoData = true;

const now = new Date().toISOString();

export const mockUsers: Record<UserRole, User> = {
  customer: {
    id: 'user-1',
    email: 'customer@example.com',
    role: 'customer',
    roles: ['customer'],
    activeRole: 'customer',
    roleStatuses: {
      customer: 'approved',
      ambassador: 'not_requested',
      expert: 'not_requested',
      admin: 'not_requested'
    },
    createdAt: now
  },
  ambassador: {
    id: 'user-2',
    email: 'ambassador@example.com',
    role: 'ambassador',
    roles: ['customer', 'ambassador'],
    activeRole: 'ambassador',
    roleStatuses: {
      customer: 'approved',
      ambassador: 'approved',
      expert: 'not_requested',
      admin: 'not_requested'
    },
    createdAt: now
  },
  expert: {
    id: 'user-3',
    email: 'expert@example.com',
    role: 'expert',
    roles: ['customer', 'expert'],
    activeRole: 'expert',
    roleStatuses: {
      customer: 'approved',
      ambassador: 'not_requested',
      expert: 'approved',
      admin: 'not_requested'
    },
    createdAt: now
  },
  admin: {
    id: 'user-4',
    email: 'admin@example.com',
    role: 'admin',
    roles: ['customer', 'admin'],
    activeRole: 'admin',
    roleStatuses: {
      customer: 'approved',
      ambassador: 'not_requested',
      expert: 'not_requested',
      admin: 'approved'
    },
    createdAt: now
  }
};

export const mockTasks: ProductTask[] = [
  { id: 'task-1', slug: 'immunity', name: 'Поддержка иммунной системы', isDemoData: true },
  { id: 'task-2', slug: 'energy', name: 'Поддержка при повышенной нагрузке', isDemoData: true },
  { id: 'task-3', slug: 'stress', name: 'Поддержка эмоционального равновесия', isDemoData: true },
  { id: 'task-4', slug: 'men-health', name: 'Поддержка мужского рациона', isDemoData: true },
  { id: 'task-5', slug: 'women-health', name: 'Поддержка женского рациона', isDemoData: true },
  { id: 'task-6', slug: 'wellbeing', name: 'Поддержка общего самочувствия', isDemoData: true }
];

export const mockStates: ProductState[] = [
  { id: 'state-1', slug: 'high-load', name: 'Повышенная нагрузка', isDemoData: true },
  { id: 'state-2', slug: 'busy-schedule', name: 'Напряжённый график', isDemoData: true },
  { id: 'state-3', slug: 'seasonal', name: 'Сезонная смена рациона', isDemoData: true },
  { id: 'state-4', slug: 'daily', name: 'Необходимость поддержки повседневного рациона', isDemoData: true },
  { id: 'state-5', slug: 'recovery', name: 'Восстановление режима', isDemoData: true },
  { id: 'state-6', slug: 'care', name: 'Забота о ежедневном самочувствии', isDemoData: true }
];

export const mockAudiences: ProductAudience[] = [
  { id: 'aud-1', slug: 'adults', name: 'Взрослые', isDemoData: true },
  { id: 'aud-2', slug: 'men', name: 'Мужчины', isDemoData: true },
  { id: 'aud-3', slug: 'women', name: 'Женщины', isDemoData: true },
  { id: 'aud-4', slug: 'busy', name: 'Люди с напряжённым графиком', isDemoData: true },
  { id: 'aud-5', slug: 'base', name: 'Люди, выбирающие базовую поддержку', isDemoData: true }
];

export const mockIngredientsList: ProductIngredient[] = [
  { id: 'ing-1', slug: 'cordyceps', name: 'Кордицепс', description: 'TO_BE_CONFIRMED_BY_CLIENT', isDemoData: true },
  { id: 'ing-2', slug: 'lion-mane', name: 'Ежовик Гребенчатый', description: 'TO_BE_CONFIRMED_BY_CLIENT', isDemoData: true },
  { id: 'ing-3', slug: 'vitamin-d3', name: 'Витамин D3', description: 'TO_BE_CONFIRMED_BY_CLIENT', isDemoData: true },
  { id: 'ing-4', slug: 'zinc', name: 'Цинк', description: 'TO_BE_CONFIRMED_BY_CLIENT', isDemoData: true }
];

export const mockProducts: Product[] = [
  {
    id: 'prod-1',
    name: 'Кордицепс "Иммунитет"',
    slug: 'immunity',
    type: 'supplement',
    status: 'active',
    categoryId: 'mushrooms',
    
    description: 'Комплекс для поддержки иммунитета и жизненного тонуса. TO_BE_CONFIRMED_BY_CLIENT',
    shortDescription: 'Энергия и иммунитет',
    fullDescription: 'DEMO_CONTENT Полное описание комплекса для поддержки иммунитета. Содержит нейтральную информацию о свойствах компонентов. Не является лекарственным средством.',
    
    taskIds: ['task-1', 'task-2', 'task-6'],
    stateIds: ['state-1', 'state-3', 'state-5'],
    audienceIds: ['aud-1', 'aud-5'],
    
    composition: [
      { name: 'Экстракт кордицепса', amount: 'DEMO', unit: 'мг', note: 'TO_BE_CONFIRMED_BY_CLIENT', isDemoData: true },
      { name: 'Витамин C', amount: 'DEMO', unit: 'мг', isDemoData: true }
    ],
    ingredientIds: ['ing-1'],
    
    storageText: 'В сухом, защищенном от света месте.',
    
    price: 2900,
    currency: 'RUB',
    
    imageAssetKey: 'ecoProducts.demoHoney',
    galleryAssetKeys: ['products.immunityGallery'],
    
    badges: [{ id: 'b-1', text: 'Хит продаж', type: 'highlight' }],
    
    reviews: [
      { id: 'r-1', productId: 'prod-1', authorName: 'Покупатель платформы', rating: 5, text: 'DEMO_CONTENT Отличная добавка к рациону.', createdAt: now, isDemoData: true },
      { id: 'r-2', productId: 'prod-1', authorName: 'Участник демонстрации', rating: 4, text: 'DEMO_CONTENT Хорошее качество.', createdAt: now, isDemoData: true }
    ],
    
    comparison: {
      benefits: ['Поддержка тонуса', 'Базовый рацион'],
      features: ['Растительный экстракт', 'Удобная форма'],
      isDemoData: true
    },
    
    seo: {
      title: 'Кордицепс "Иммунитет" - Золото Императора',
      description: 'Комплекс для поддержки иммунитета и жизненного тонуса. DEMO_CONTENT'
    },
    
    isDemoData: true,

    // Legacy
    ingredients: [],
    variants: [
      { id: 'v-1', productId: 'prod-1', name: '60 капсул', sku: 'IMM-60', price: 2900, stock: 100 , currency: 'RUB', stockStatus: 'in_stock', isDefault: false }
    ],
    imageUrl: 'immunity'
  },
  {
    id: 'prod-2',
    name: 'Мужская формула',
    slug: 'men-formula',
    type: 'supplement',
    status: 'active',
    categoryId: 'complexes',
    
    description: 'Системный подход к мужскому здоровью. TO_BE_CONFIRMED_BY_CLIENT',
    shortDescription: 'Мужское здоровье',
    fullDescription: 'DEMO_CONTENT Поддержка мужского организма в условиях повышенных нагрузок. Не является лекарственным средством.',
    
    taskIds: ['task-2', 'task-4'],
    stateIds: ['state-1', 'state-2'],
    audienceIds: ['aud-2', 'aud-4'],
    
    composition: [
      { name: 'Экстракт корня женьшеня', amount: 'DEMO', unit: 'мг', isDemoData: true },
      { name: 'Цинк', amount: 'DEMO', unit: 'мг', isDemoData: true }
    ],
    ingredientIds: ['ing-4'],
    
    
    price: 3200,
    currency: 'RUB',
    
    imageAssetKey: 'products.men',
    galleryAssetKeys: ['products.menGallery'],
    
    badges: [],
    
    reviews: [
      { id: 'r-3', productId: 'prod-2', authorName: 'Покупатель платформы', rating: 5, text: 'DEMO_CONTENT', createdAt: now, isDemoData: true }
    ],
    
    comparison: {
      benefits: ['Мужской рацион', 'Восстановление'],
      features: ['Комплексный подход'],
      isDemoData: true
    },
    
    seo: {
      title: 'Мужская формула - Золото Императора',
      description: 'Системный подход к мужскому здоровью. DEMO_CONTENT'
    },
    
    isDemoData: true,

    // Legacy
    ingredients: [],
    variants: [
      { id: 'v-2', productId: 'prod-2', name: '60 капсул', sku: 'MEN-60', price: 3200, stock: 50 , currency: 'RUB', stockStatus: 'in_stock', isDefault: false }
    ],
    imageUrl: 'men'
  },
  {
    id: 'prod-3',
    name: 'Женская формула',
    slug: 'women-formula',
    type: 'supplement',
    status: 'active',
    categoryId: 'complexes',
    
    description: 'Мягкая поддержка женского организма. TO_BE_CONFIRMED_BY_CLIENT',
    shortDescription: 'Женское здоровье',
    fullDescription: 'DEMO_CONTENT Комплексная поддержка для женщин, направленная на восполнение базовых нутриентов.',
    
    taskIds: ['task-5', 'task-6'],
    stateIds: ['state-4', 'state-6'],
    audienceIds: ['aud-3', 'aud-5'],
    
    composition: [
      { name: 'Экстракт дикого ямса', amount: 'DEMO', unit: 'мг', isDemoData: true },
      { name: 'Магний', amount: 'DEMO', unit: 'мг', isDemoData: true }
    ],
    
    
    price: 3200,
    currency: 'RUB',
    
    imageAssetKey: 'products.women',
    galleryAssetKeys: ['products.womenGallery'],
    
    badges: [{ id: 'b-2', text: 'Новинка', type: 'accent' }],
    
    reviews: [],
    
    comparison: {
      benefits: ['Женский рацион', 'Баланс'],
      features: ['Растительные экстракты'],
      isDemoData: true
    },
    
    seo: {
      title: 'Женская формула - Золото Императора',
      description: 'Мягкая поддержка женского организма. DEMO_CONTENT'
    },
    
    isDemoData: true,

    // Legacy
    ingredients: [],
    variants: [
      { id: 'v-3', productId: 'prod-3', name: '60 капсул', sku: 'WOM-60', price: 3200, stock: 50 , currency: 'RUB', stockStatus: 'in_stock', isDefault: false }
    ],
    imageUrl: 'women'
  },
  {
    id: 'prod-4',
    name: 'Ежовик Гребенчатый "Антистресс"',
    slug: 'antistress',
    type: 'supplement',
    status: 'active',
    categoryId: 'mushrooms',
    
    description: 'Поддержка нервной системы и когнитивных функций. TO_BE_CONFIRMED_BY_CLIENT',
    shortDescription: 'Фокус и память',
    fullDescription: 'DEMO_CONTENT Формула для поддержки эмоционального равновесия при напряженном графике.',
    
    taskIds: ['task-3', 'task-6'],
    stateIds: ['state-2', 'state-4'],
    audienceIds: ['aud-1', 'aud-4'],
    
    composition: [
      { name: 'Мицелий ежовика гребенчатого', amount: 'DEMO', unit: 'мг', isDemoData: true }
    ],
    ingredientIds: ['ing-2'],
    
    
    price: 2800,
    oldPrice: 3500,
    currency: 'RUB',
    
    imageAssetKey: 'products.antistress',
    galleryAssetKeys: ['products.antistressGallery'],
    
    badges: [{ id: 'b-3', text: 'Скидка', type: 'neutral' }],
    
    reviews: [
      { id: 'r-4', productId: 'prod-4', authorName: 'Отзыв требует подтверждения', rating: 5, text: 'DEMO_CONTENT Мягко успокаивает.', createdAt: now, isDemoData: true }
    ],
    
    comparison: {
      benefits: ['Эмоциональный фон', 'Концентрация'],
      features: ['Грибной мицелий'],
      isDemoData: true
    },
    
    seo: {
      title: 'Ежовик Гребенчатый "Антистресс" - Золото Императора',
      description: 'Поддержка нервной системы. DEMO_CONTENT'
    },
    
    isDemoData: true,

    // Legacy
    ingredients: [],
    variants: [
      { id: 'v-4', productId: 'prod-4', name: '60 капсул', sku: 'STR-60', price: 2800, stock: 80 , currency: 'RUB', stockStatus: 'in_stock', isDefault: false }
    ],
    imageUrl: 'antistress'
  },
  {
    id: 'prod-eco-1',
    name: 'Мёд с Алтая',
    slug: 'altay-honey',
    type: 'eco',
    status: 'active',
    categoryId: 'cat-3',
    
    description: 'Натуральный мёд с горных пасек Алтая.',
    shortDescription: 'Горный мёд',
    fullDescription: 'Натуральный мёд, собранный в экологически чистых районах Горного Алтая. Богатый вкус и множество полезных свойств.',
    
    
    
    composition: [
      { name: 'Мёд натуральный цветочный', amount: '100', unit: '%', isDemoData: true }
    ],
    
    
    price: 950,
    currency: 'RUB',
    
    imageAssetKey: 'ecoProducts.demoHoney', // fallback
    galleryAssetKeys: [],
    
    badges: [{ id: 'b-eco-1', text: 'Эко', type: 'highlight' }],
    
    reviews: [],
    seo: { title: 'Мёд с Алтая - Экопродукты Золото Императора', description: 'Экологически чистый мёд' },
    isDemoData: true,
    originText: 'Алтай', storageTemperatureText: '+5...+20', storageConditionsText: 'В сухом месте', shelfLifeText: '1 год', isPerishable: false, requiresColdChain: false, availableForDelivery: true, availableForPickup: true, availableForPreorder: false, deliveryProfile: 'standard', variants: [{ id: 'v-eco-1', productId: 'prod-eco-1', name: '500 г', sku: 'HON-500', price: 950, currency: 'RUB', netWeight: 500, weightUnit: 'g', stockStatus: 'in_stock', stock: 100, isDefault: true, isDemoData: true }, { id: 'v-eco-1-large', productId: 'prod-eco-1', name: '1 кг', sku: 'HON-1000', price: 1800, currency: 'RUB', netWeight: 1000, weightUnit: 'g', stockStatus: 'low_stock', stock: 2, isDefault: false, isDemoData: true }]
  },
  {
    id: 'prod-eco-2',
    name: 'Фермерские яйца',
    slug: 'farm-eggs',
    type: 'eco',
    status: 'active',
    categoryId: 'cat-4',
    
    description: 'Свежие яйца с фермы.',
    shortDescription: '10 шт',
    fullDescription: 'Натуральные фермерские яйца от кур свободного выгула.',
    
    
    
    composition: [],
    
    
    price: 250,
    currency: 'RUB',
    
    imageAssetKey: 'ecoProducts.demoEggs', // fallback
    galleryAssetKeys: [],
    
    badges: [],
    
    reviews: [],
    seo: { title: 'Фермерские яйца - Экопродукты', description: 'Свежие фермерские яйца' },
    isDemoData: true,
    originText: 'Ферма "Золотой петушок"', 
    storageTemperatureText: '0...+20', 
    storageConditionsText: 'В сухом прохладном месте', 
    shelfLifeText: '25 суток', 
    isPerishable: true, 
    requiresColdChain: false, 
    availableForDelivery: true, 
    availableForPickup: true, 
    availableForPreorder: false, 
    deliveryProfile: 'fragile', 
    variants: [{ id: 'v-eco-2', productId: 'prod-eco-2', name: '10 шт (С0)', sku: 'EGG-10', price: 250, currency: 'RUB', netWeight: 700, weightUnit: 'g', stockStatus: 'out_of_stock', stock: 0, isDefault: true, isDemoData: true }]
  },
  {
    id: 'prod-eco-3',
    name: 'Фермерская курица',
    slug: 'farm-chicken',
    type: 'eco',
    status: 'active',
    categoryId: 'cat-5',
    description: 'DEMO_CONTENT',
    shortDescription: 'Свежая фермерская курица',
    fullDescription: 'DEMO_CONTENT TO_BE_CONFIRMED_BY_CLIENT',
    price: 650,
    currency: 'RUB',
    imageAssetKey: 'ecoProducts.demoMeatPoultry',
    galleryAssetKeys: [],
    badges: [],
    reviews: [],
    seo: { title: 'Фермерская курица - DEMO', description: 'DEMO_CONTENT' },
    isDemoData: true,
    originText: 'DEMO_CONTENT',
    storageTemperatureText: '+2...+4',
    storageConditionsText: 'В холодильнике',
    shelfLifeText: '5 суток',
    isPerishable: true,
    requiresColdChain: true,
    availableForDelivery: true,
    availableForPickup: true,
    availableForPreorder: false,
    deliveryProfile: 'chilled',
    variants: [{ id: 'v-eco-3', productId: 'prod-eco-3', name: '1 шт (около 2 кг)', sku: 'CHK-1', price: 650, currency: 'RUB', netWeight: 2, weightUnit: 'kg', stockStatus: 'in_stock', stock: 10, isDefault: true, isDemoData: true }]
  },
  {
    id: 'prod-eco-4',
    name: 'Масло Гхи',
    slug: 'ghee-butter',
    type: 'eco',
    status: 'active',
    categoryId: 'cat-6',
    description: 'DEMO_CONTENT',
    shortDescription: 'Натуральное топленое масло',
    fullDescription: 'DEMO_CONTENT TO_BE_CONFIRMED_BY_CLIENT',
    price: 1200,
    currency: 'RUB',
    imageAssetKey: 'ecoProducts.demoOil',
    galleryAssetKeys: [],
    badges: [],
    reviews: [],
    seo: { title: 'Масло Гхи - DEMO', description: 'DEMO_CONTENT' },
    isDemoData: true,
    originText: 'DEMO_CONTENT',
    storageTemperatureText: '+2...+25',
    storageConditionsText: 'В темном месте',
    shelfLifeText: '6 месяцев',
    isPerishable: false,
    requiresColdChain: false,
    availableForDelivery: true,
    availableForPickup: true,
    availableForPreorder: false,
    deliveryProfile: 'standard',
    variants: [{ id: 'v-eco-4', productId: 'prod-eco-4', name: '500 мл', sku: 'GHEE-500', price: 1200, currency: 'RUB', netWeight: 500, weightUnit: 'ml', stockStatus: 'in_stock', stock: 50, isDefault: true, isDemoData: true }]
  },
  {
    id: 'prod-eco-5',
    name: 'Лесная черника',
    slug: 'wild-berries',
    type: 'eco',
    status: 'active',
    categoryId: 'cat-7',
    description: 'DEMO_CONTENT',
    shortDescription: 'Свежая лесная ягода',
    fullDescription: 'DEMO_CONTENT TO_BE_CONFIRMED_BY_CLIENT',
    price: 800,
    currency: 'RUB',
    imageAssetKey: 'ecoProducts.demoBerries',
    galleryAssetKeys: [],
    badges: [],
    reviews: [],
    seo: { title: 'Лесная черника - DEMO', description: 'DEMO_CONTENT' },
    isDemoData: true,
    originText: 'DEMO_CONTENT',
    storageTemperatureText: '0...+4',
    storageConditionsText: 'В холодильнике',
    shelfLifeText: '3 суток',
    isPerishable: true,
    requiresColdChain: true,
    availableForDelivery: true,
    availableForPickup: true,
    availableForPreorder: true,
    deliveryProfile: 'chilled',
    variants: [{ id: 'v-eco-5', productId: 'prod-eco-5', name: '1 кг', sku: 'BER-1', price: 800, currency: 'RUB', netWeight: 1, weightUnit: 'kg', stockStatus: 'preorder', stock: 0, isDefault: true, isDemoData: true }]
  },
  {
    id: 'prod-eco-6',
    name: 'Костный бульон говяжий',
    slug: 'beef-bone-broth',
    type: 'eco',
    status: 'active',
    categoryId: 'cat-8',
    description: 'DEMO_CONTENT',
    shortDescription: 'Наваристый костный бульон',
    fullDescription: 'DEMO_CONTENT TO_BE_CONFIRMED_BY_CLIENT',
    price: 450,
    currency: 'RUB',
    imageAssetKey: 'ecoProducts.demoBoneBroth',
    galleryAssetKeys: [],
    badges: [],
    reviews: [],
    seo: { title: 'Костный бульон - DEMO', description: 'DEMO_CONTENT' },
    isDemoData: true,
    originText: 'DEMO_CONTENT',
    storageTemperatureText: '-18',
    storageConditionsText: 'В морозильнике',
    shelfLifeText: '3 месяца',
    isPerishable: true,
    requiresColdChain: true,
    availableForDelivery: true,
    availableForPickup: true,
    availableForPreorder: false,
    deliveryProfile: 'frozen',
    variants: [{ id: 'v-eco-6', productId: 'prod-eco-6', name: '500 мл', sku: 'BROTH-500', price: 450, currency: 'RUB', netWeight: 500, weightUnit: 'ml', stockStatus: 'in_stock', stock: 20, isDefault: true, isDemoData: true }]
  },
  {
    id: 'prod-eco-7',
    name: 'Подарочный эко-набор',
    slug: 'eco-gift-set',
    type: 'eco',
    status: 'active',
    categoryId: 'cat-9',
    description: 'DEMO_CONTENT',
    shortDescription: 'Набор фермерских продуктов',
    fullDescription: 'DEMO_CONTENT TO_BE_CONFIRMED_BY_CLIENT',
    price: 2500,
    currency: 'RUB',
    imageAssetKey: 'ecoProducts.demoGiftSet',
    galleryAssetKeys: [],
    badges: [],
    reviews: [],
    seo: { title: 'Эко-набор - DEMO', description: 'DEMO_CONTENT' },
    isDemoData: true,
    originText: 'DEMO_CONTENT',
    storageTemperatureText: '+2...+4',
    storageConditionsText: 'В холодильнике',
    shelfLifeText: '5 суток',
    isPerishable: true,
    requiresColdChain: true,
    availableForDelivery: false,
    availableForPickup: true,
    availableForPreorder: false,
    deliveryProfile: 'pickup-only',
    variants: [{ id: 'v-eco-7', productId: 'prod-eco-7', name: '1 набор', sku: 'GIFT-1', price: 2500, currency: 'RUB', netWeight: 3, weightUnit: 'kg', stockStatus: 'in_stock', stock: 5, isDefault: true, isDemoData: true }]
  }
];

export const mockCategories: ProductCategory[] = [
  { id: 'cat-1', name: 'Грибы', slug: 'mushrooms', type: 'supplement' },
  { id: 'cat-2', name: 'Комплексы', slug: 'complexes', type: 'supplement' },
  { id: 'cat-3', name: 'Мёд', slug: 'honey', type: 'eco', shortDescription: 'DEMO_CONTENT', fullDescription: 'DEMO_CONTENT', imageAssetKey: 'ecoCategories.honey', isDemoData: true },
  { id: 'cat-4', name: 'Яйца', slug: 'eggs', type: 'eco', shortDescription: 'DEMO_CONTENT', fullDescription: 'DEMO_CONTENT', imageAssetKey: 'ecoCategories.eggs', isDemoData: true },
  { id: 'cat-5', name: 'Мясо и птица', slug: 'meat-poultry', type: 'eco', shortDescription: 'DEMO_CONTENT', fullDescription: 'DEMO_CONTENT', imageAssetKey: 'ecoCategories.meatPoultry', isDemoData: true },
  { id: 'cat-6', name: 'Масло', slug: 'oil', type: 'eco', shortDescription: 'DEMO_CONTENT', fullDescription: 'DEMO_CONTENT', imageAssetKey: 'ecoCategories.oil', isDemoData: true },
  { id: 'cat-7', name: 'Ягоды', slug: 'berries', type: 'eco', shortDescription: 'DEMO_CONTENT', fullDescription: 'DEMO_CONTENT', imageAssetKey: 'ecoCategories.berries', isDemoData: true },
  { id: 'cat-8', name: 'Костный бульон', slug: 'bone-broth', type: 'eco', shortDescription: 'DEMO_CONTENT', fullDescription: 'DEMO_CONTENT', imageAssetKey: 'ecoCategories.boneBroth', isDemoData: true },
  { id: 'cat-9', name: 'Подарочные наборы', slug: 'gift-sets', type: 'eco', shortDescription: 'DEMO_CONTENT', fullDescription: 'DEMO_CONTENT', imageAssetKey: 'ecoCategories.giftSets', isDemoData: true },
];

export const mockOrders: Order[] = [
  { id: 'ord-1', userId: 'user-1', items: [{ id: 'oi-1', variantId: 'v-1', quantity: 1, price: 2900 }], totalAmount: 2900, status: 'new', paymentStatus: 'pending', deliveryStatus: 'pending', createdAt: now },
  { id: 'ord-2', userId: 'user-1', items: [{ id: 'oi-2', variantId: 'v-2', quantity: 2, price: 3200 }], totalAmount: 6400, status: 'processing', paymentStatus: 'paid', deliveryStatus: 'pending', createdAt: now },
  { id: 'ord-3', userId: 'user-1', items: [{ id: 'oi-3', variantId: 'v-3', quantity: 1, price: 3200 }], totalAmount: 3200, status: 'shipped', paymentStatus: 'paid', deliveryStatus: 'in_transit', createdAt: now },
  { id: 'ord-4', userId: 'user-2', items: [{ id: 'oi-4', variantId: 'v-4', quantity: 1, price: 2800 }], totalAmount: 2800, status: 'delivered', paymentStatus: 'paid', deliveryStatus: 'delivered', createdAt: now },
  { id: 'ord-5', userId: 'user-3', items: [{ id: 'oi-5', variantId: 'v-1', quantity: 3, price: 2900 }], totalAmount: 8700, status: 'cancelled', paymentStatus: 'refunded', deliveryStatus: 'pending', createdAt: now },
  { id: 'ord-6', userId: 'user-1', items: [{ id: 'oi-6', variantId: 'v-4', quantity: 1, price: 2800 }], totalAmount: 2800, status: 'processing', paymentStatus: 'paid', deliveryStatus: 'pending', createdAt: now }
];

export const mockLoyaltyLevels: LoyaltyLevel[] = [
  { id: 'lvl-1', name: 'Base', requiredPoints: 0, discountPercentage: 3 },
  { id: 'lvl-2', name: 'Silver', requiredPoints: 10000, discountPercentage: 5 },
  { id: 'lvl-3', name: 'Gold', requiredPoints: 50000, discountPercentage: 10 },
  { id: 'lvl-4', name: 'Platinum', requiredPoints: 150000, discountPercentage: 15 }
];

export const mockLoyaltyAccounts: Record<string, LoyaltyAccount> = {
  'user-1': { userId: 'user-1', levelId: 'lvl-2', pointsBalance: 1250 }
};

export const mockLoyaltyTransactions: LoyaltyTransaction[] = [
  { id: 'lt-1', userId: 'user-1', amount: 150, type: 'earn', description: 'Покупка заказа #ord-4', createdAt: now },
  { id: 'lt-2', userId: 'user-1', amount: -50, type: 'spend', description: 'Списание на заказ #ord-6', createdAt: now },
];

export const mockAmbassadorProfile: AmbassadorProfile = {
  userId: 'user-2', referralCode: 'AMB-2026', totalCommissions: 15000, availableBalance: 3500
};

export const mockReferralLinks: ReferralLink[] = [
  { id: 'rl-1', ambassadorId: 'user-2', url: 'https://example.com/ref/AMB-2026', clicks: 145 }
];

export const mockPromoCodes: PromoCode[] = [
  { id: 'pc-1', code: 'AMB-2026-SALE', discountPercentage: 10, isActive: true }
];

export const mockCommissionTransactions: CommissionTransaction[] = [
  { id: 'ct-1', ambassadorId: 'user-2', orderId: 'ord-3', amount: 320, createdAt: now }
];

export const mockExpertProfile: ExpertProfile = {
  userId: 'user-3', specialty: 'Нутрициолог', bio: 'Опыт работы 10 лет.', verificationStatus: 'verified'
};

export const mockExpertRecommendations: ExpertRecommendation[] = [
  { id: 'er-1', expertId: 'user-3', clientId: 'client-1', productIds: ['prod-1', 'prod-4'], notes: 'Принимать утром.', createdAt: now }
];

export const mockExpertClients: ExpertClient[] = [
  { id: 'ec-1', expertId: 'user-3', userId: 'user-1', status: 'active' }
];

export const mockNews: NewsItem[] = [
  { id: 'n-1', title: 'Запуск новой линейки экопродуктов DEMO', slug: 'new-eco', excerpt: 'Скоро в продаже.', content: 'DEMO_CONTENT', publishedAt: now }
];

export const mockBlog: BlogArticle[] = [
  { id: 'b-1', title: 'Польза ежовика гребенчатого DEMO', slug: 'benefits-of-lion-mane', excerpt: 'TO_BE_CONFIRMED_BY_CLIENT', content: 'DEMO_CONTENT', authorId: 'user-3', publishedAt: now }
];

export const mockIngredients: IngredientArticle[] = [
  { id: 'i-1', ingredientId: 'ing-1', content: 'TO_BE_CONFIRMED_BY_CLIENT', references: [] }
];

export const mockFaq: FAQItem[] = [
  { id: 'f-1', category: 'Оплата', question: 'Как оплатить?', answer: 'DEMO_CONTENT' }
];

export const mockPartnerLocations: PartnerLocation[] = [
  { id: 'pl-1', name: 'Клиника Здоровья DEMO', address: 'Москва, ул. Демо, 1', coordinates: { lat: 55.75, lng: 37.61 }, type: 'clinic' }
];
