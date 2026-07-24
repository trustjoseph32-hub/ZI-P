import { ContentRepository, ContentFilters } from '../contracts/ContentRepository';
import { NewsItem, BlogArticle, IngredientArticle, FAQItem, PartnerLocation } from '../../domain/content/types';
import { mockDelay } from '../../infrastructure/delay/mockDelay';
import { mockNews, mockBlog, mockIngredients, mockFaq, mockPartnerLocations } from '../../data/mock/seedData';

export class MockContentRepository implements ContentRepository {
  async getNews(filters?: ContentFilters): Promise<NewsItem[]> {
    await mockDelay();
    return [...mockNews];
  }
  async getNewsBySlug(slug: string): Promise<NewsItem | null> {
    await mockDelay();
    return mockNews.find(n => n.slug === slug) || null;
  }
  async getBlogArticles(filters?: ContentFilters): Promise<BlogArticle[]> {
    await mockDelay();
    return [...mockBlog];
  }
  async getBlogArticleBySlug(slug: string): Promise<BlogArticle | null> {
    await mockDelay();
    return mockBlog.find(b => b.slug === slug) || null;
  }
  async getIngredientArticles(filters?: ContentFilters): Promise<IngredientArticle[]> {
    await mockDelay();
    return [...mockIngredients];
  }
  async getIngredientBySlug(slug: string): Promise<IngredientArticle | null> {
    await mockDelay();
    // mockIngredients don't have slug yet, just return null or find by id for now
    return null; 
  }
  async getFaqItems(): Promise<FAQItem[]> {
    await mockDelay();
    return [...mockFaq];
  }
  async getPartnerLocations(): Promise<PartnerLocation[]> {
    await mockDelay();
    return [...mockPartnerLocations];
  }
}
