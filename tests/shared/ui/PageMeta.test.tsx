import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render } from '@testing-library/react';
import { PageMeta } from '../../../src/shared/ui/PageMeta';
import React from 'react';

describe('PageMeta', () => {
  beforeEach(() => {
    document.title = '';
    document.head.innerHTML = '';
  });

  afterEach(() => {
    document.title = '';
    document.head.innerHTML = '';
  });

  it('sets document title', () => {
    render(<PageMeta title="Test Title" />);
    expect(document.title).toBe('Test Title');
  });

  it('sets description meta tag', () => {
    render(<PageMeta title="Test Title" description="Test Description" />);
    const metaDesc = document.querySelector('meta[name="description"]');
    expect(metaDesc).not.toBeNull();
    expect(metaDesc?.getAttribute('content')).toBe('Test Description');
  });

  it('sets og:title and og:description', () => {
    render(<PageMeta title="Test Title" description="Test Description" />);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDesc = document.querySelector('meta[property="og:description"]');
    
    expect(ogTitle?.getAttribute('content')).toBe('Test Title');
    expect(ogDesc?.getAttribute('content')).toBe('Test Description');
  });

  it('sets robots noindex when specified', () => {
    render(<PageMeta title="Test" noindex={true} />);
    const robots = document.querySelector('meta[name="robots"]');
    expect(robots?.getAttribute('content')).toBe('noindex, nofollow');
  });
});
