import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { Button } from '../../shared/ui/Button';
import { Link } from 'react-router-dom';

const schema = z.object({
  name: z.string().min(2, 'Имя должно содержать минимум 2 символа'),
  email: z.string().email('Некорректный email'),
  phone: z.string().min(10, 'Некорректный телефон'),
  agreement: z.boolean().refine(val => val, { message: 'Необходимо согласие' })
});

type FormData = z.infer<typeof schema>;

export const RegisterPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema)
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    toast.success('Демо-регистрация успешна! (данные не сохранены)');
  };

  return (
    <div className="max-w-md mx-auto p-8 border rounded-lg mt-8">
      <h2 className="text-2xl font-bold mb-4">Регистрация (Демо)</h2>
      
      <div className="bg-blue-50 text-blue-800 p-3 rounded text-sm mb-6">
        Production-регистрация будет подключена после переноса на VPS. Введённые данные никуда не отправляются.
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm mb-1">Имя</label>
          <input {...register('name')} className="w-full border p-2 rounded" />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-sm mb-1">Email</label>
          <input {...register('email')} className="w-full border p-2 rounded" />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-sm mb-1">Телефон</label>
          <input {...register('phone')} className="w-full border p-2 rounded" />
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
        </div>

        <div>
          <label className="flex items-start gap-2">
            <input type="checkbox" {...register('agreement')} className="mt-1" />
            <span className="text-sm">Согласен на обработку персональных данных</span>
          </label>
          {errors.agreement && <p className="text-red-500 text-xs mt-1">{errors.agreement.message}</p>}
        </div>

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Отправка...' : 'Зарегистрироваться'}
        </Button>
      </form>

      <div className="mt-4 text-center">
        <Link to="/auth/login" className="text-brand-gold hover:underline text-sm">Уже есть аккаунт? Войти</Link>
      </div>
    </div>
  );
};
