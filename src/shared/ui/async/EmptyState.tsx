import React, { ReactNode } from 'react';

interface EmptyStateProps {
  title?: string;
  description?: string;
  children?: ReactNode;
}

export const EmptyState = ({ title = 'Нет данных', description, children }: EmptyStateProps) => (
  <div className="flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-brand-border rounded-lg">
    <h3 className="text-h4 mb-2">{title}</h3>
    {description && <p className="text-brand-text-secondary mb-4">{description}</p>}
    {children}
  </div>
);
