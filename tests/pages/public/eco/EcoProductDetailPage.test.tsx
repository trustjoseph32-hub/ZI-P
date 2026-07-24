import { describe, it, expect, vi } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { EcoProductDetailPage } from '../../../../src/pages/public/eco/EcoProductDetailPage';

vi.mock('../../../../src/app/providers/serviceContainer', () => ({
  services: {
    config: {
      getAssetUrl: (key: string) => `mock_url_for_${key}`,
    },
    catalog: {
      getEcoProductBySlug: vi.fn().mockResolvedValue(null), // Mocking not found
      getRelatedEcoProducts: vi.fn().mockResolvedValue([]),
    },
    cart: {
      addItem: vi.fn(),
    }
  }
}));

describe('EcoProductDetailPage', () => {
  it('renders correctly and shows not found', async () => {
    await act(async () => {
      render(
        <MemoryRouter initialEntries={['/eco/product/unknown']}>
          <Routes>
            <Route path="/eco/product/:slug" element={<EcoProductDetailPage />} />
          </Routes>
        </MemoryRouter>
      );
    });
    expect(screen.getAllByText('Продукт не найден')).toBeDefined();
  });
});
