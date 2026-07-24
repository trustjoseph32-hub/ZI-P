import React, { useState, useEffect } from 'react';
import { Container } from '../../shared/ui/Container';
import { Section } from '../../shared/ui/Section';
import { SectionTitle } from '../../shared/ui/SectionTitle';
import { featureFlags } from '../../app/config/featureFlags';
import { appConfig } from '../../app/config/appConfig';
import { Badge } from '../../shared/ui/Badge';
import { Card } from '../../shared/ui/Card';
import { Button } from '../../shared/ui/Button';
import { services } from '../../app/providers/serviceContainer';
import { AsyncState } from '../../shared/ui/async/types';
import { LoadingState } from '../../shared/ui/async/LoadingState';
import { ErrorState } from '../../shared/ui/async/ErrorState';
import { EmptyState } from '../../shared/ui/async/EmptyState';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { useMockConfigStore } from '../../app/store/mockConfigStore';
import { Link } from 'react-router-dom';

const contactSchema = z.object({
  name: z.string().min(2, 'Минимум 2 символа'),
  email: z.string().email('Некорректный email'),
  subject: z.string().min(2, 'Минимум 2 символа'),
  message: z.string().min(10, 'Минимум 10 символов'),
  agreement: z.boolean().refine(v => v, 'Необходимо согласие')
});
type ContactForm = z.infer<typeof contactSchema>;

export const DemoPage = () => {
  const [dataState, setDataState] = useState<AsyncState<any>>({ status: 'idle' });
  const { forceError, slowMode, delayMultiplier, resetDemoState } = useMockConfigStore();
  const [shouldThrowError, setShouldThrowError] = useState(false);

  const fetchData = async () => {
    setDataState({ status: 'loading' });
    try {
      const [users, products, ecoCats, suppCats, orders, adminStats] = await Promise.all([
        services.admin.getUsers(),
        services.catalog.getProducts(),
        services.catalog.getCategories('eco'),
        services.catalog.getCategories('supplement'),
        services.admin.getOrders(),
        services.admin.getDashboardSummary()
      ]);
      setDataState({ 
        status: 'success', 
        data: { users, products, categories: [...ecoCats, ...suppCats], orders, adminStats } 
      });
    } catch (err: any) {
      setDataState({ status: 'error', error: { message: err.message || 'Ошибка загрузки данных' } });
    }
  };

  useEffect(() => {
    fetchData();
  }, [forceError, slowMode]);

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema)
  });

  const onContactSubmit = async (data: ContactForm) => {
    try {
      await services.contact.sendMessage({ name: data.name, email: data.email, message: data.message });
      toast.success('Сообщение успешно отправлено');
      reset();
    } catch (e: any) {
      toast.error(e.message || 'Ошибка отправки сообщения');
    }
  };

  if (shouldThrowError) {
    throw new Error('Специальная UI ошибка для тестирования ErrorBoundary');
  }

  return (
    <Section className="bg-brand-bg-primary py-12">
      <Container>
        <div className="flex justify-between items-end mb-12">
          <div>
            <SectionTitle>Демонстрационная панель (2b-2)</SectionTitle>
            <p className="text-body text-brand-text-secondary">
              Панель управления состоянием и проверка всех слоев.
            </p>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" className="border-red-200 text-red-600 hover:bg-red-50" onClick={() => setShouldThrowError(true)}>
              Вызвать тестовую UI-ошибку
            </Button>
            <Button variant="outline" className="border-red-200 text-red-600 hover:bg-red-50" onClick={resetDemoState}>
              Сброс состояния
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <Card className="p-6">
            <h3 className="text-h4 mb-4">Состояние среды</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between border-b pb-2"><span>Environment:</span> <strong>{appConfig.environment}</strong></li>
              <li className="flex justify-between border-b pb-2"><span>Demo Mode:</span> <strong>{appConfig.demoMode ? 'true' : 'false'}</strong></li>
              <li className="flex justify-between border-b pb-2"><span>Force Error:</span> <strong>{forceError ? 'Вкл' : 'Выкл'}</strong></li>
              <li className="flex justify-between border-b pb-2"><span>Slow Mode:</span> <strong>{slowMode ? 'Вкл (x3)' : 'Выкл'}</strong></li>
              <li className="flex justify-between border-b pb-2"><span>Mock Delay:</span> <strong>{appConfig.mockDelayMs * delayMultiplier}ms</strong></li>
            </ul>
          </Card>

          <Card className="p-6">
            <h3 className="text-h4 mb-4">Feature Flags</h3>
            <ul className="space-y-2 max-h-[250px] overflow-y-auto">
              {Object.entries(featureFlags).map(([key, value]) => (
                <li key={key} className="flex justify-between items-center text-sm border-b border-brand-border/50 pb-2">
                  <span>{key}</span>
                  <Badge className={value ? 'bg-green-600' : 'bg-gray-400'}>{value ? 'Вкл' : 'Выкл'}</Badge>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <h2 className="text-h3 mb-6 mt-12">Навигация и Guards</h2>
        <div className="flex flex-wrap gap-4 mb-12">
          <Link to="/"><Button variant="outline">На главную</Button></Link>
          <Link to="/account"><Button variant="outline">Кабинет покупателя</Button></Link>
          <Link to="/account/ambassador"><Button variant="outline">Кабинет амбассадора</Button></Link>
          <Link to="/account/expert"><Button variant="outline">Кабинет эксперта</Button></Link>
          <Link to="/admin"><Button variant="outline">Админка</Button></Link>
          <Link to="/auth/login"><Button variant="outline">Вход</Button></Link>
          <Link to="/auth/register"><Button variant="outline">Регистрация</Button></Link>
        </div>

        {dataState.status === 'loading' && <LoadingState />}
        {dataState.status === 'error' && <ErrorState error={dataState.error!} onRetry={fetchData} />}
        
        {dataState.status === 'success' && (
          <>
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <Card className="p-6">
                <h3 className="text-h4 mb-4">Пользователи ({dataState.data.users.length})</h3>
                <ul className="space-y-4 max-h-[300px] overflow-y-auto">
                  {dataState.data.users.map((user: any) => (
                    <li key={user.id} className="text-sm border-b pb-2">
                      <div className="font-semibold">{user.email} (ID: {user.id})</div>
                      <div className="text-brand-text-secondary mt-1">
                        Активная роль: <Badge>{user.activeRole}</Badge>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {user.roles.map((r: string) => (
                          <span key={r} className={`text-xs px-1 rounded ${user.roleStatuses[r] === 'approved' ? 'bg-green-100 text-green-800' : 'bg-gray-100'}`}>
                            {r} ({user.roleStatuses[r]})
                          </span>
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="p-6">
                <h3 className="text-h4 mb-4">Заказы ({dataState.data.orders.length})</h3>
                <ul className="space-y-2 max-h-[300px] overflow-y-auto">
                  {dataState.data.orders.map((o: any) => (
                    <li key={o.id} className="text-sm border-b border-brand-border/50 pb-2">
                      <div className="flex justify-between">
                        <span className="font-semibold">{o.id}</span>
                        <Badge className="bg-brand-gold text-brand-black">{o.status}</Badge>
                      </div>
                      <div className="text-brand-text-secondary">Сумма: {o.totalAmount} ₽ | Покупатель: {o.userId}</div>
                      <div className="text-xs">Оплата: {o.paymentStatus} | Доставка: {o.deliveryStatus}</div>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <Card className="p-6">
                <h3 className="text-h4 mb-4">Продукты (БАДы) ({dataState.data.products.filter((p:any)=>p.type==='supplement').length})</h3>
                <div className="space-y-2">
                  {dataState.data.products.filter((p:any)=>p.type==='supplement').map((p: any) => (
                    <div key={p.id} className="border border-brand-border rounded p-2 text-sm flex justify-between">
                      <div>
                        <div className="font-medium">{p.name}</div>
                        <div className="text-xs text-brand-text-secondary">Slug: {p.slug} | Статус: active | isDemoData: true</div>
                      </div>
                      <div className="text-brand-gold font-bold">{p.variants[0]?.price} ₽</div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-h4 mb-4">Категории экопродуктов ({dataState.data.categories.filter((c:any)=>c.type==='eco').length})</h3>
                <div className="flex flex-wrap gap-2">
                  {dataState.data.categories.filter((c:any)=>c.type==='eco').map((c: any) => (
                    <Badge key={c.id} className="bg-brand-bg-secondary text-brand-text-primary border-brand-border">
                      {c.name}
                    </Badge>
                  ))}
                </div>
              </Card>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <Card className="p-6 bg-brand-black text-brand-gold">
                <h3 className="text-h4 mb-2">Лояльность (Base)</h3>
                <div className="text-sm">
                  <div>Пользователь: user-1</div>
                  <div>Уровень: Silver (5%)</div>
                  <div>Баланс: 1250 баллов</div>
                  <div className="mt-2 text-xs">Списаний: 1, Начислений: 1</div>
                  <div className="mt-2 text-white/50 text-xs">Персональное предложение: -15% до 30.07</div>
                </div>
              </Card>
              <Card className="p-6 bg-brand-gold text-brand-black">
                <h3 className="text-h4 mb-2">Амбассадор</h3>
                <div className="text-sm">
                  <div>Пользователь: user-2</div>
                  <div>Промокод: AMB-2026-SALE</div>
                  <div>Комиссии: 15 000 ₽</div>
                  <div>Ожидает: 3 500 ₽</div>
                  <div className="mt-2 text-xs">Заявок на выплату: 1</div>
                </div>
              </Card>
              <Card className="p-6 bg-white border border-brand-border">
                <h3 className="text-h4 mb-2">Эксперт</h3>
                <div className="text-sm">
                  <div>Пользователь: user-3</div>
                  <div>Публичный slug: dr-smith</div>
                  <div>Клиентов: 1</div>
                  <div>Рекомендаций: 1</div>
                  <div>Ожидает: 2 100 ₽</div>
                </div>
              </Card>
            </div>

            <Card className="p-6 mb-8">
              <h3 className="text-h4 mb-4">Контент</h3>
              <div className="flex gap-4">
                <Badge>Новостей: 1</Badge>
                <Badge>Статей: 1</Badge>
                <Badge>Ингредиентов: 1</Badge>
                <Badge>FAQ: 1</Badge>
                <Badge>Партнёров: 1</Badge>
              </div>
            </Card>
          </>
        )}

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          <Card className="p-6">
            <h3 className="text-h4 mb-4">Техническая contact-форма</h3>
            <p className="text-xs text-brand-text-secondary mb-4">Проверка ContactService и Validation (Zod)</p>
            <form onSubmit={handleSubmit(onContactSubmit)} className="space-y-4">
              <div>
                <input {...register('name')} placeholder="Имя" className="w-full border p-2 text-sm rounded" />
                {errors.name && <div className="text-red-500 text-xs mt-1">{errors.name.message}</div>}
              </div>
              <div>
                <input {...register('email')} placeholder="Email" className="w-full border p-2 text-sm rounded" />
                {errors.email && <div className="text-red-500 text-xs mt-1">{errors.email.message}</div>}
              </div>
              <div>
                <input {...register('subject')} placeholder="Тема" className="w-full border p-2 text-sm rounded" />
                {errors.subject && <div className="text-red-500 text-xs mt-1">{errors.subject.message}</div>}
              </div>
              <div>
                <textarea {...register('message')} placeholder="Сообщение" className="w-full border p-2 text-sm rounded h-24" />
                {errors.message && <div className="text-red-500 text-xs mt-1">{errors.message.message}</div>}
              </div>
              <div>
                <label className="flex items-start gap-2">
                  <input type="checkbox" {...register('agreement')} className="mt-1" />
                  <span className="text-xs">Согласен на обработку данных</span>
                </label>
                {errors.agreement && <div className="text-red-500 text-xs mt-1">{errors.agreement.message}</div>}
              </div>
              
              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? 'Отправка...' : 'Отправить'}
              </Button>
            </form>
          </Card>
          <Card className="p-6">
             <h3 className="text-h4 mb-4">Асинхронные состояния (тест)</h3>
             <div className="space-y-4">
                <div className="border rounded p-4 relative">
                  <div className="absolute top-2 left-2 text-xs text-gray-400">LoadingState</div>
                  <LoadingState />
                </div>
                <div className="border rounded p-4 relative">
                  <div className="absolute top-2 left-2 text-xs text-gray-400">ErrorState</div>
                  <ErrorState error={{ message: 'Демонстрационная ошибка' }} onRetry={() => {}} />
                </div>
                <div className="border rounded p-4 relative">
                  <div className="absolute top-2 left-2 text-xs text-gray-400">EmptyState</div>
                  <EmptyState title="Корзина пуста" description="Добавьте товары в корзину" />
                </div>
             </div>
          </Card>
        </div>
      </Container>
    </Section>
  );
};
