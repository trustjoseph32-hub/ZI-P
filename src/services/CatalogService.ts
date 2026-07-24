import { ProductRepository, ProductFilters } from '../repositories/contracts/ProductRepository';
import { CategoryRepository } from '../repositories/contracts/CategoryRepository';
import { Product, ProductCategory, ProductListResult, ProductTask, ProductState, ProductAudience, ProductIngredient, ProductSort } from '../domain/product/types';

export class CatalogService {
  constructor(
    private productRepo: ProductRepository,
    private categoryRepo: CategoryRepository
  ) {}

  async getProducts(filters?: ProductFilters): Promise<Product[]> {
    return this.productRepo.getAll(filters);
  }

  async getSupplementsList(filters?: ProductFilters): Promise<ProductListResult> {
    return this.productRepo.getList({ ...filters, type: 'supplement' });
  }

  async getEcoList(filters?: ProductFilters): Promise<ProductListResult> {
    return this.productRepo.getList({ ...filters, type: 'eco' });
  }

  async getProductDetail(slug: string): Promise<Product | null> {
    return this.productRepo.getBySlug(slug);
  }

  async getProductsByIds(ids: string[]): Promise<Product[]> {
    return this.productRepo.getByIds(ids);
  }
  
  async getIngredients(): Promise<ProductIngredient[]> {
    return this.productRepo.getIngredients();
  }

  async getCategories(type: 'supplement' | 'eco'): Promise<ProductCategory[]> {
    if (type === 'supplement') {
      return this.categoryRepo.getSupplementCategories();
    }
    return this.categoryRepo.getEcoCategories();
  }

  async getFilterDictionaries() {
    const [tasks, states, audiences, ingredients] = await Promise.all([
      this.productRepo.getTasks(),
      this.productRepo.getStates(),
      this.productRepo.getAudiences(),
      this.productRepo.getIngredients()
    ]);
    
    return { tasks, states, audiences, ingredients };
  }

  async getRelatedProducts(productId: string): Promise<Product[]> {
    return this.productRepo.getRelatedProducts(productId);
  }

  
  async getEcoProductsByCategory(categorySlug: string, filters?: ProductFilters): Promise<ProductListResult> {
    const category = (await this.categoryRepo.getEcoCategories()).find(c => c.slug === categorySlug);
    if (!category) {
      return { items: [], total: 0, page: 1, totalPages: 1 };
    }
    return this.productRepo.getList({ ...filters, type: 'eco', categoryId: category.id });
  }

  async getEcoProductBySlug(slug: string): Promise<Product | null> {
    const product = await this.productRepo.getBySlug(slug);
    if (product && product.type === 'eco') {
      return product;
    }
    return null;
  }

  async getProductVariants(productId: string) {
    // Actually, variants are attached to Product. Just return from product.
    const product = (await this.productRepo.getByIds([productId]))[0];
    return product?.variants || [];
  }

  async getRelatedEcoProducts(productId: string): Promise<Product[]> {
    const related = await this.productRepo.getRelatedProducts(productId);
    return related.filter(p => p.type === 'eco');
  }

  getEcoFilterOptions() {
    return {
      availability: [
        { value: 'in_stock', label: 'В наличии' },
        { value: 'preorder', label: 'Под заказ' }
      ],
      deliveryProfiles: [
        { value: 'standard', label: 'Стандартная доставка' },
        { value: 'chilled', label: 'Охлажденные (Cold Chain)' },
        { value: 'frozen', label: 'Замороженные (-18°C)' },
        { value: 'local-only', label: 'Только по городу' },
        { value: 'pickup-only', label: 'Только самовывоз' }
      ]
    };
  }

  normalizeEcoFilters(raw: Record<string, string | string[]>): ProductFilters {
    const filters: ProductFilters = {};
    
    if (raw.search && typeof raw.search === 'string') {
      filters.search = raw.search;
    }
    if (raw.category && typeof raw.category === 'string') {
      // we usually pass categorySlug to getEcoProductsByCategory directly, but let's keep it if needed
      // Actually we will use category param from path in EcoCategoryPage
    }
    
    if (raw.availability && typeof raw.availability === 'string') {
      filters.availability = raw.availability;
    }
    if (raw.delivery && typeof raw.delivery === 'string') {
      filters.delivery = raw.delivery;
    }
    if (raw.coldChain && typeof raw.coldChain === 'string') {
      filters.coldChain = raw.coldChain;
    }
    
    if (raw.sort && typeof raw.sort === 'string') {
      filters.sort = this.validateSort(raw.sort);
    }
    
    if (raw.page && typeof raw.page === 'string') {
      const page = parseInt(raw.page, 10);
      if (!isNaN(page) && page > 0) filters.page = page;
    }
    return filters;
  }

  normalizeFilters(raw: Record<string, string | string[]>): ProductFilters {
    const filters: ProductFilters = {};
    
    if (raw.search && typeof raw.search === 'string') {
      filters.search = raw.search;
    }
    
    const parseArray = (val: string | string[] | undefined) => {
      if (!val) return undefined;
      if (Array.isArray(val)) return val;
      return val.split(',').map(s => s.trim()).filter(Boolean);
    };

    const tasks = parseArray(raw.tasks);
    if (tasks && tasks.length > 0) filters.tasks = tasks;

    const states = parseArray(raw.states);
    if (states && states.length > 0) filters.states = states;

    const audiences = parseArray(raw.audiences);
    if (audiences && audiences.length > 0) filters.audiences = audiences;

    if (raw.sort && typeof raw.sort === 'string') {
      filters.sort = this.validateSort(raw.sort);
    }
    
    if (raw.page && typeof raw.page === 'string') {
      const page = parseInt(raw.page, 10);
      if (!isNaN(page) && page > 0) filters.page = page;
    }

    return filters;
  }

  validateSort(sort: string): ProductSort {
    const validSorts: ProductSort[] = ['default', 'name', 'price_asc', 'price_desc'];
    if (validSorts.includes(sort as ProductSort)) {
      return sort as ProductSort;
    }
    return 'default';
  }
}
