import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Container } from '../../shared/ui/Container';
import { Section } from '../../shared/ui/Section';
import { EmptyState } from '../../shared/ui/EmptyState';
import { Button } from '../../shared/ui/Button';

export const PlaceholderPage = () => {
  const location = useLocation();

  return (
    <Section className="flex-1 flex items-center justify-center">
      <Container className="max-w-3xl">
        <EmptyState 
          title="Раздел в разработке" 
          description={`Вы перешли на маршрут ${location.pathname}. Раздел будет реализован на следующем этапе.`}
        >
          <Link to="/">
            <Button>Вернуться на главную</Button>
          </Link>
        </EmptyState>
      </Container>
    </Section>
  );
};
