import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { FaqPage } from '../../../src/pages/public/FaqPage';
import React from 'react';
import { MemoryRouter } from 'react-router-dom';

describe('FaqPage', () => {
  it('renders loading state initially', () => {
    render(
      <MemoryRouter>
        <FaqPage />
      </MemoryRouter>
    );
    expect(screen.queryByText('Загрузка вопросов...')).not.toBeNull();
  });

  it('renders FAQ items after loading', async () => {
    render(
      <MemoryRouter>
        <FaqPage />
      </MemoryRouter>
    );
    
    await waitFor(() => {
      expect(screen.queryByText('Загрузка вопросов...')).toBeNull();
    });

    expect(screen.queryByText('Как оплатить?')).not.toBeNull();
  });

  it('filters items by search query', async () => {
    render(
      <MemoryRouter>
        <FaqPage />
      </MemoryRouter>
    );
    
    await waitFor(() => {
      expect(screen.queryByText('Загрузка вопросов...')).toBeNull();
    });

    const searchInput = screen.getByPlaceholderText('Поиск по вопросам...');
    fireEvent.change(searchInput, { target: { value: 'Как оплатить' } });

    expect(screen.queryByText('Как оплатить?')).not.toBeNull();
    
    fireEvent.change(searchInput, { target: { value: 'Something that does not exist' } });
    
    await waitFor(() => {
      expect(screen.queryByText('Как оплатить?')).toBeNull();
      expect(screen.queryByText('По вашему запросу ничего не найдено.')).not.toBeNull();
    });
  });
});
