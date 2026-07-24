import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Container } from '../../shared/ui/Container';
import { Section } from '../../shared/ui/Section';
import { Button } from '../../shared/ui/Button';

export const AccessDeniedPage = () => {
  const location = useLocation();
  const reason = location.state?.reason || 'Доступ запрещён';

  return (
    <Section className="flex-1 flex items-center justify-center">
      <Container className="max-w-2xl text-center">
        <h1 className="text-3xl font-bold text-red-600 mb-4">Доступ закрыт</h1>
        <p className="text-gray-600 mb-8">{reason}</p>
        
        <div className="flex gap-4 justify-center">
          <Link to="/account">
            <Button variant="primary">В личный кабинет</Button>
          </Link>
          <Link to="/">
            <Button variant="outline">На главную</Button>
          </Link>
        </div>
      </Container>
    </Section>
  );
};
