import { ContentRepository, ContentFilters } from '../repositories/contracts/ContentRepository';
import { NewsItem, BlogArticle, IngredientArticle, FAQItem, PartnerLocation } from '../domain/content/types';

export class ContentService {
  constructor(private contentRepo: ContentRepository) {}
  async getNews(filters?: ContentFilters): Promise<NewsItem[]> { return this.contentRepo.getNews(filters); }
  async getBlogArticles(filters?: ContentFilters): Promise<BlogArticle[]> { return this.contentRepo.getBlogArticles(filters); }
  async getIngredientArticles(filters?: ContentFilters): Promise<IngredientArticle[]> { return this.contentRepo.getIngredientArticles(filters); }
  async getFaqItems(): Promise<FAQItem[]> { return this.contentRepo.getFaqItems(); }
  async getPartnerLocations(): Promise<PartnerLocation[]> { return this.contentRepo.getPartnerLocations(); }
}
