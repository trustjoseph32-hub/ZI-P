import React from 'react';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import { PublicLayout } from '../features/public/layout/PublicLayout';
import { HomePage } from '../pages/public/HomePage';
import { AboutPage } from '../pages/public/AboutPage';
import { FaqPage } from '../pages/public/FaqPage';
import { ContactsPage } from '../pages/public/ContactsPage';
import { PlaceholderPage } from '../pages/public/PlaceholderPage';
import { EcoCategoryPage } from '../pages/public/eco/EcoCategoryPage';
import { DemoPage } from '../pages/demo/DemoPage';
import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { AccessDeniedPage } from '../pages/account/AccessDeniedPage';
import { GuestRoute } from './router/guards/GuestRoute';
import { AuthenticatedRoute } from './router/guards/AuthenticatedRoute';
import { RoleRoute } from './router/guards/RoleRoute';
import { DemoToolbar } from '../features/demo/DemoToolbar';
import { LegalPage } from '../pages/public/LegalPage';
import { SupplementsPage } from '../pages/public/SupplementsPage';
import { SupplementDetailPage } from '../pages/public/SupplementDetailPage';
import { ComparePage } from '../pages/public/ComparePage';

import { EcoCatalogPage } from '../pages/public/eco/EcoCatalogPage';
import { EcoProductDetailPage } from '../pages/public/eco/EcoProductDetailPage';

import { QuizPage } from '../pages/public/quiz/QuizPage';

import { IngredientsPage } from '../pages/public/ingredients/IngredientsPage';
import { IngredientDetailPage } from '../pages/public/ingredients/IngredientDetailPage';

const RootLayout = () => (
  <>
    <Outlet />
    <DemoToolbar />
  </>
);

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: '/',
        element: <PublicLayout />,
        errorElement: <PlaceholderPage />,
        children: [
          {
            index: true,
            element: <HomePage />,
          },
          { path: 'about', element: <AboutPage /> },
          { path: 'faq', element: <FaqPage /> },
          { path: 'contacts', element: <ContactsPage /> },
          
          { path: 'demo', element: <DemoPage /> },

          // Supplements
          { path: 'supplements', element: <SupplementsPage /> },
          { path: 'supplements/compare', element: <ComparePage /> },
          { path: 'supplements/:slug', element: <SupplementDetailPage /> },

          // Eco
          { path: 'eco', element: <EcoCatalogPage /> },
          { path: 'eco/:category', element: <EcoCategoryPage /> },
          { path: 'eco/product/:slug', element: <EcoProductDetailPage /> },

          // General
          { path: 'choose', element: <QuizPage /> },
          { path: 'ingredients', element: <IngredientsPage /> },
          { path: 'ingredients/:slug', element: <IngredientDetailPage /> },
          { path: 'news', element: <PlaceholderPage /> },
          { path: 'news/:slug', element: <PlaceholderPage /> },
          { path: 'blog', element: <PlaceholderPage /> },
          { path: 'blog/:slug', element: <PlaceholderPage /> },
          { path: 'where-to-buy', element: <PlaceholderPage /> },
          { path: 'loyalty', element: <PlaceholderPage /> },
          { path: 'partner', element: <PlaceholderPage /> },
          { path: 'experts/:slug', element: <PlaceholderPage /> },
          { path: 'cart', element: <PlaceholderPage /> },
          { path: 'checkout', element: <PlaceholderPage /> },
          
          // Legal
          { path: 'privacy', element: <LegalPage /> },
          { path: 'terms', element: <LegalPage /> },
          { path: 'offer', element: <LegalPage /> },
          { path: 'consent', element: <LegalPage /> },

          // Auth
          { path: 'auth/login', element: <GuestRoute><LoginPage /></GuestRoute> },
          { path: 'auth/register', element: <GuestRoute><RegisterPage /></GuestRoute> },
          
          // Account (Authenticated)
          { path: 'account', element: <AuthenticatedRoute><PlaceholderPage /></AuthenticatedRoute> },
          { path: 'account/orders', element: <AuthenticatedRoute><PlaceholderPage /></AuthenticatedRoute> },
          { path: 'account/bonuses', element: <AuthenticatedRoute><PlaceholderPage /></AuthenticatedRoute> },
          { path: 'account/recommendations', element: <AuthenticatedRoute><PlaceholderPage /></AuthenticatedRoute> },
          { path: 'account/profile', element: <AuthenticatedRoute><PlaceholderPage /></AuthenticatedRoute> },
          { path: 'account/access-denied', element: <AccessDeniedPage /> },
          
          // Ambassador
          { 
            path: 'account/ambassador', 
            element: <AuthenticatedRoute><RoleRoute requiredRole="ambassador"><PlaceholderPage /></RoleRoute></AuthenticatedRoute>,
            children: [
              { path: 'dashboard', element: <PlaceholderPage /> },
              { path: 'sales', element: <PlaceholderPage /> },
              { path: 'income', element: <PlaceholderPage /> },
              { path: 'tools', element: <PlaceholderPage /> },
              { path: 'training', element: <PlaceholderPage /> },
              { path: 'library', element: <PlaceholderPage /> },
            ]
          },
          
          // Expert
          { 
            path: 'account/expert', 
            element: <AuthenticatedRoute><RoleRoute requiredRole="expert"><PlaceholderPage /></RoleRoute></AuthenticatedRoute>,
            children: [
              { path: 'dashboard', element: <PlaceholderPage /> },
              { path: 'recommendations', element: <PlaceholderPage /> },
              { path: 'income', element: <PlaceholderPage /> },
              { path: 'clients', element: <PlaceholderPage /> },
              { path: 'training', element: <PlaceholderPage /> },
              { path: 'profile', element: <PlaceholderPage /> },
            ]
          },
          
          // Admin
          { 
            path: 'admin', 
            element: <AuthenticatedRoute><RoleRoute requiredRole="admin"><PlaceholderPage /></RoleRoute></AuthenticatedRoute>,
            children: [
              { path: 'dashboard', element: <PlaceholderPage /> },
              { path: 'products', element: <PlaceholderPage /> },
              { path: 'orders', element: <PlaceholderPage /> },
              { path: 'users', element: <PlaceholderPage /> },
              { path: 'roles', element: <PlaceholderPage /> },
              { path: 'content', element: <PlaceholderPage /> },
              { path: 'settings', element: <PlaceholderPage /> },
            ]
          },
          
          // 404
          { path: '*', element: <PlaceholderPage /> },
        ],
      },
    ]
  }
]);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
