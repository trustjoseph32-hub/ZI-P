import { describe, it, expect, vi, beforeEach } from 'vitest';
import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { GuestRoute } from '../../src/app/router/guards/GuestRoute';
import { AuthenticatedRoute } from '../../src/app/router/guards/AuthenticatedRoute';
import { RoleRoute } from '../../src/app/router/guards/RoleRoute';
import { FeatureRoute } from '../../src/app/router/guards/FeatureRoute';
import { useAuthStore } from '../../src/app/store/authStore';

// Mock dependencies
vi.mock('../../src/app/store/authStore', () => ({
  useAuthStore: vi.fn()
}));

vi.mock('../../src/app/config/featureFlags', () => ({
  featureFlags: { demoToolbarEnabled: true, anotherFlag: false }
}));

vi.mock('../../src/app/config/appConfig', () => ({
  appConfig: { environment: 'demo', demoMode: true }
}));

describe('Route Guards', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  describe('GuestRoute', () => {
    it('should render children for guest', () => {
      vi.mocked(useAuthStore).mockImplementation((selector) => {
        const state = { session: null, isLoading: false };
        return selector(state as any);
      });
      render(
        <MemoryRouter initialEntries={['/login']}>
          <Routes>
            <Route path="/login" element={<GuestRoute><div>Login Page</div></GuestRoute>} />
          </Routes>
        </MemoryRouter>
      );
      expect(screen.getByText('Login Page')).toBeDefined();
    });

    it('should redirect authenticated user', () => {
      vi.mocked(useAuthStore).mockImplementation((selector) => {
        const state = { session: { userId: '1' }, isLoading: false };
        return selector(state as any);
      });
      render(
        <MemoryRouter initialEntries={['/login']}>
          <Routes>
            <Route path="/login" element={<GuestRoute><div>Login Page</div></GuestRoute>} />
            <Route path="/account" element={<div>Account Page</div>} />
          </Routes>
        </MemoryRouter>
      );
      expect(screen.getByText('Account Page')).toBeDefined();
    });
  });

  describe('AuthenticatedRoute', () => {
    it('should render children for authenticated user', () => {
      vi.mocked(useAuthStore).mockImplementation((selector) => {
        const state = { session: { userId: '1' }, isLoading: false };
        return selector(state as any);
      });
      render(
        <MemoryRouter initialEntries={['/account']}>
          <Routes>
            <Route path="/account" element={<AuthenticatedRoute><div>Account Page</div></AuthenticatedRoute>} />
          </Routes>
        </MemoryRouter>
      );
      expect(screen.getByText('Account Page')).toBeDefined();
    });

    it('should redirect guest user', () => {
      vi.mocked(useAuthStore).mockImplementation((selector) => {
        const state = { session: null, isLoading: false };
        return selector(state as any);
      });
      render(
        <MemoryRouter initialEntries={['/account']}>
          <Routes>
            <Route path="/account" element={<AuthenticatedRoute><div>Account Page</div></AuthenticatedRoute>} />
            <Route path="/auth/login" element={<div>Login Page</div>} />
          </Routes>
        </MemoryRouter>
      );
      expect(screen.getByText('Login Page')).toBeDefined();
    });
  });

  describe('RoleRoute', () => {
    it('should render children for correct role', () => {
      vi.mocked(useAuthStore).mockImplementation((selector) => {
        const state = { 
          session: { activeRole: 'admin', roleStatuses: { admin: 'approved' } }, 
          isLoading: false 
        };
        return selector(state as any);
      });
      render(
        <MemoryRouter initialEntries={['/admin']}>
          <Routes>
            <Route path="/admin" element={<RoleRoute requiredRole="admin"><div>Admin Page</div></RoleRoute>} />
          </Routes>
        </MemoryRouter>
      );
      expect(screen.getByText('Admin Page')).toBeDefined();
    });

    it('should redirect wrong role', () => {
      vi.mocked(useAuthStore).mockImplementation((selector) => {
        const state = { 
          session: { activeRole: 'customer', roleStatuses: { customer: 'approved' } }, 
          isLoading: false 
        };
        return selector(state as any);
      });
      render(
        <MemoryRouter initialEntries={['/admin']}>
          <Routes>
            <Route path="/admin" element={<RoleRoute requiredRole="admin"><div>Admin Page</div></RoleRoute>} />
            <Route path="/account/access-denied" element={<div>Access Denied</div>} />
          </Routes>
        </MemoryRouter>
      );
      expect(screen.getByText('Access Denied')).toBeDefined();
    });
  });

  describe('FeatureRoute', () => {
    it('should render if flag enabled', () => {
      render(
        <MemoryRouter initialEntries={['/feature']}>
          <Routes>
            <Route path="/feature" element={<FeatureRoute flag="demoToolbarEnabled"><div>Feature Page</div></FeatureRoute>} />
          </Routes>
        </MemoryRouter>
      );
      expect(screen.getByText('Feature Page')).toBeDefined();
    });
  });
});
