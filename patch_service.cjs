const fs = require('fs');
const file = 'src/services/CatalogService.ts';
let code = fs.readFileSync(file, 'utf8');

const newMethods = `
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
`;

code = code.replace(/normalizeFilters/, newMethods + '\n  normalizeFilters');

fs.writeFileSync(file, code);
