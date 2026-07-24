import { describe, it, expect, vi } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { EcoCategoryPage } from '../../../../src/pages/public/eco/EcoCategoryPage';

vi.mock('../../../../src/app/providers/serviceContainer', () => ({
  services: {
    config: {
      getAssetUrl: (key: string) => `mock_url_for_${key}`,
    },
    catalog: {
      getCategories: vi.fn().mockResolvedValue([{ slug: 'honey', name: 'Honey', type: 'eco' }]),
      getEcoFilterOptions: vi.fn().mockReturnValue({ availability: [], deliveryProfiles: [] }),
      normalizeEcoFilters: vi.fn().mockReturnValue({}),
      getEcoProductsByCategory: vi.fn().mockResolvedValue({ items: [], total: 0, page: 1, totalPages: 1 }),
    }
  }
}));

describe('EcoCategoryPage', () => {
  it('renders correctly', async () => {
    await act(async () => {
      render(
        <MemoryRouter initialEntries={['/eco/honey']}>
          <Routes>
            <Route path="/eco/:category" element={<EcoCategoryPage />} />
          </Routes>
        </MemoryRouter>
      );
    });
    expect(screen.getAllByText('Главная')).toBeDefined(); // Breadcrumbs part
  });
});
