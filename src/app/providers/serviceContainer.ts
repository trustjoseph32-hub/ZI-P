import { assetRegistry } from '../../config/assetRegistry';
import { MockAuthRepository } from '../../repositories/mock/MockAuthRepository';
import { MockProductRepository } from '../../repositories/mock/MockProductRepository';
import { MockUserRepository } from '../../repositories/mock/MockUserRepository';
import { MockCategoryRepository } from '../../repositories/mock/MockCategoryRepository';
import { MockCartRepository } from '../../repositories/mock/MockCartRepository';
import { MockOrderRepository } from '../../repositories/mock/MockOrderRepository';
import { MockLoyaltyRepository } from '../../repositories/mock/MockLoyaltyRepository';
import { MockAmbassadorRepository } from '../../repositories/mock/MockAmbassadorRepository';
import { MockExpertRepository } from '../../repositories/mock/MockExpertRepository';
import { MockContentRepository } from '../../repositories/mock/MockContentRepository';
import { MockAdminRepository } from '../../repositories/mock/MockAdminRepository';
import { MockContactRepository } from '../../repositories/mock/MockContactRepository';
import { MockQuizRepository } from '../../repositories/mock/MockQuizRepository';

import { AuthService } from '../../services/AuthService';
import { CatalogService } from '../../services/CatalogService';
import { UserService } from '../../services/UserService';
import { CartService } from '../../services/CartService';
import { OrderService } from '../../services/OrderService';
import { LoyaltyService } from '../../services/LoyaltyService';
import { AmbassadorService } from '../../services/AmbassadorService';
import { ExpertService } from '../../services/ExpertService';
import { ContentService } from '../../services/ContentService';
import { AdminService } from '../../services/AdminService';
import { ContactService } from '../../services/ContactService';
import { QuizService } from '../../services/QuizService';

const authRepo = new MockAuthRepository();
const productRepo = new MockProductRepository();
const userRepo = new MockUserRepository();
const categoryRepo = new MockCategoryRepository();
const cartRepo = new MockCartRepository();
const orderRepo = new MockOrderRepository();
const loyaltyRepo = new MockLoyaltyRepository();
const ambassadorRepo = new MockAmbassadorRepository();
const expertRepo = new MockExpertRepository();
const contentRepo = new MockContentRepository();
const adminRepo = new MockAdminRepository();
const contactRepo = new MockContactRepository();
const quizRepo = new MockQuizRepository();

export const services = {
  config: assetRegistry,
  auth: new AuthService(authRepo),
  catalog: new CatalogService(productRepo, categoryRepo),
  user: new UserService(userRepo),
  cart: new CartService(cartRepo),
  order: new OrderService(orderRepo),
  loyalty: new LoyaltyService(loyaltyRepo),
  ambassador: new AmbassadorService(ambassadorRepo),
  expert: new ExpertService(expertRepo),
  content: new ContentService(contentRepo),
  admin: new AdminService(adminRepo),
  contact: new ContactService(contactRepo),
  quiz: new QuizService(quizRepo, productRepo),
};

export type ServiceContainer = typeof services;
