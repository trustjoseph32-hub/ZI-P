import { NewsItem, BlogArticle, IngredientArticle, FAQItem, PartnerLocation } from '../../domain/content/types';

export interface ContentFilters {
  limit?: number;
  offset?: number;
}

export interface ContentRepository {
  getNews(filters?: ContentFilters): Promise<NewsItem[]>;
  getNewsBySlug(slug: string): Promise<NewsItem | null>;
  getBlogArticles(filters?: ContentFilters): Promise<BlogArticle[]>;
  getBlogArticleBySlug(slug: string): Promise<BlogArticle | null>;
  getIngredientArticles(filters?: ContentFilters): Promise<IngredientArticle[]>;
  getIngredientBySlug(slug: string): Promise<IngredientArticle | null>;
  getFaqItems(): Promise<FAQItem[]>;
  getPartnerLocations(): Promise<PartnerLocation[]>;
}
