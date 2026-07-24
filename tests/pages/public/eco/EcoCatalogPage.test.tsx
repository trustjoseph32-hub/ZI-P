import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { EcoCatalogPage } from '../../../../src/pages/public/eco/EcoCatalogPage';

vi.mock('../../../../src/app/providers/serviceContainer', () => ({
  services: {
    config: {
      getAssetUrl: (key: string) => `mock_url_for_${key}`,
    },
    catalog: {
      getCategories: vi.fn().mockResolvedValue([]),
      getEcoFilterOptions: vi.fn().mockReturnValue({ availability: [], deliveryProfiles: [] }),
      normalizeEcoFilters: vi.fn().mockReturnValue({}),
      getEcoList: vi.fn().mockResolvedValue({ items: [], total: 0, page: 1, totalPages: 1 }),
    }
  }
}));

describe('EcoCatalogPage', () => {
  it('renders correctly', async () => {
    await act(async () => {
      render(<MemoryRouter><EcoCatalogPage /></MemoryRouter>);
    });
    expect(screen.getAllByText('Экопродукты')).toBeDefined();
  });
});
