import React, { useEffect } from 'react';
import { useAuthStore } from '../../app/store/authStore';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Button } from '../../shared/ui/Button';

export const LoginPage = () => {
  const { login, session } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/account';

  useEffect(() => {
    if (session) {
      navigate(from, { replace: true });
    }
  }, [session, navigate, from]);

  const handleLogin = async (userId: string) => {
    await login(userId);
    navigate(from, { replace: true });
  };

  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="bg-amber-50 border border-amber-200 text-amber-800 p-4 rounded-lg mb-8">
        <h2 className="font-bold mb-2">Демонстрационный режим входа</h2>
        <p className="text-sm">Выберите пользователя для входа. Пароль не требуется.</p>
        <Link to="/demo" className="text-sm underline mt-2 block">Подробнее о демо-режиме →</Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { id: 'user-1', name: 'Покупатель', role: 'customer' },
          { id: 'user-2', name: 'Амбассадор', role: 'ambassador' },
          { id: 'user-3', name: 'Эксперт', role: 'expert' },
          { id: 'user-4', name: 'Администратор', role: 'admin' },
        ].map(user => (
          <div key={user.id} className="border p-4 rounded-lg flex flex-col gap-4">
            <div>
              <h3 className="font-bold">{user.name}</h3>
              <div className="text-sm text-gray-500">Роль: {user.role}</div>
            </div>
            <Button onClick={() => handleLogin(user.id)}>Войти</Button>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link to="/auth/register" className="text-brand-gold hover:underline">У меня нет аккаунта (демо-регистрация)</Link>
      </div>
    </div>
  );
};
