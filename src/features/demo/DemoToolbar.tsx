import React, { useState } from 'react';
import { useAuthStore } from '../../app/store/authStore';
import { useMockConfigStore } from '../../app/store/mockConfigStore';
import { UserRole } from '../../domain/user/types';
import { Button } from '../../shared/ui/Button';
import { appConfig } from '../../app/config/appConfig';
import { featureFlags } from '../../app/config/featureFlags';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

export const DemoToolbar = () => {
  const { session, login, logout, switchRole } = useAuthStore();
  const { forceError, slowMode, setForceError, setSlowMode, resetDemoState } = useMockConfigStore();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  if (!appConfig.demoMode || !featureFlags.demoToolbarEnabled) {
    return null;
  }

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 left-4 z-50 bg-brand-black text-white px-3 py-1 rounded-full text-xs font-mono shadow-lg opacity-50 hover:opacity-100"
        aria-label="Открыть инструменты демо"
      >
        Demo Tools
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 left-4 z-50 bg-white border border-brand-border p-4 rounded-lg shadow-xl w-72 text-sm text-brand-black max-h-[90vh] overflow-y-auto">
      <div className="flex justify-between items-center mb-4 border-b pb-2">
        <h3 className="font-bold">Demo Toolbar</h3>
        <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-black">✕</button>
      </div>
      
      <div className="mb-4">
        <div className="text-xs text-brand-text-secondary mb-1">Пользователь:</div>
        <div className="font-medium text-brand-black">{session ? session.userId : 'Гость'}</div>
        <div className="text-xs text-brand-text-secondary mb-1 mt-2">Активная роль:</div>
        <div className="font-medium text-brand-gold capitalize">{session ? session.activeRole : '—'}</div>
      </div>

      <div className="space-y-2 mb-4">
        {!session ? (
          <>
            <Button size="sm" variant="outline" className="w-full justify-start" onClick={() => login('user-1')}>Войти как Покупатель</Button>
            <Button size="sm" variant="outline" className="w-full justify-start" onClick={() => login('user-2')}>Войти как Амбассадор</Button>
            <Button size="sm" variant="outline" className="w-full justify-start" onClick={() => login('user-3')}>Войти как Эксперт</Button>
            <Button size="sm" variant="outline" className="w-full justify-start" onClick={() => login('user-4')}>Войти как Админ</Button>
          </>
        ) : (
          <>
            <div className="text-xs font-semibold mb-2 mt-4 text-brand-text-secondary">Переключить роль:</div>
            {session.roles.map(r => {
              const status = session.roleStatuses[r];
              const isApproved = status === 'approved';
              return (
                <Button 
                  key={r}
                  size="sm" 
                  variant={session.activeRole === r ? 'primary' : 'outline'} 
                  className="w-full justify-start text-xs" 
                  disabled={!isApproved || session.activeRole === r}
                  onClick={() => switchRole(r)}
                >
                  {r} {!isApproved ? `(${status})` : ''}
                </Button>
              )
            })}
            <Button size="sm" variant="outline" className="w-full mt-2" onClick={() => logout()}>Выйти</Button>
          </>
        )}
      </div>

      <div className="space-y-2 mb-4 pt-4 border-t border-brand-border">
        <div className="text-xs text-brand-text-secondary font-semibold mb-2">Навигация</div>
        <Button size="sm" variant="outline" className="w-full" onClick={() => navigate('/demo')}>Перейти на /demo</Button>
      </div>

      <div className="space-y-2 mb-4 pt-4 border-t border-brand-border">
        <div className="text-xs text-brand-text-secondary font-semibold mb-2">Мокирование сети</div>
        <label className="flex items-center gap-2 text-xs cursor-pointer">
          <input type="checkbox" checked={slowMode} onChange={(e) => {
            setSlowMode(e.target.checked);
            toast.info(`Медленная сеть ${e.target.checked ? 'включена' : 'выключена'}`);
          }} />
          Медленная сеть (x3 задержка)
        </label>
        <label className="flex items-center gap-2 text-xs cursor-pointer mt-2">
          <input type="checkbox" checked={forceError} onChange={(e) => {
            setForceError(e.target.checked);
            toast.info(`Ошибки сети ${e.target.checked ? 'включены' : 'выключены'}`);
          }} />
          Принудительные ошибки (500)
        </label>
      </div>

      <div className="pt-4 border-t border-brand-border">
        <Button size="sm" variant="outline" className="w-full border-red-200 text-red-600 hover:bg-red-50" onClick={resetDemoState}>
          Сбросить все данные
        </Button>
      </div>
    </div>
  );
};
