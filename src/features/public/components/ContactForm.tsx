import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';

const contactSchema = z.object({
  name: z.string().min(2, 'Имя должно содержать минимум 2 символа'),
  contact: z.string().min(5, 'Укажите email или телефон'),
  subject: z.string().min(5, 'Укажите тему обращения'),
  message: z.string().min(10, 'Сообщение должно содержать минимум 10 символов'),
  agreement: z.boolean().refine(val => val === true, 'Необходимо согласие на обработку данных')
});

type ContactFormData = z.infer<typeof contactSchema>;

interface ContactFormProps {
  content: {
    nameLabel: string;
    contactLabel: string;
    subjectLabel: string;
    messageLabel: string;
    agreement: string;
    submit: string;
    successMessage: string;
    demoWarning: string;
  };
}

export const ContactForm: React.FC<ContactFormProps> = ({ content }) => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = async (data: ContactFormData) => {
    // Simulate network request
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Contact form submitted:', data);
    toast.success(content.successMessage);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-zinc-900 p-8 rounded-2xl border border-zinc-800">
      <div className="text-xs text-amber-500/80 mb-6 bg-amber-500/10 p-3 rounded-lg border border-amber-500/20">
        {content.demoWarning}
      </div>

      <div>
        <label className="block text-sm font-medium text-zinc-400 mb-2">{content.nameLabel}</label>
        <input
          {...register('name')}
          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:border-emerald-500 transition-colors"
          placeholder="Иван Иванов"
        />
        {errors.name && <p className="mt-2 text-sm text-red-400">{errors.name.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-zinc-400 mb-2">{content.contactLabel}</label>
        <input
          {...register('contact')}
          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:border-emerald-500 transition-colors"
          placeholder="ivan@example.com или +7 (999) 000-00-00"
        />
        {errors.contact && <p className="mt-2 text-sm text-red-400">{errors.contact.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-zinc-400 mb-2">{content.subjectLabel}</label>
        <input
          {...register('subject')}
          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:border-emerald-500 transition-colors"
          placeholder="Вопрос по заказу"
        />
        {errors.subject && <p className="mt-2 text-sm text-red-400">{errors.subject.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-zinc-400 mb-2">{content.messageLabel}</label>
        <textarea
          {...register('message')}
          rows={4}
          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
          placeholder="Напишите ваше сообщение..."
        />
        {errors.message && <p className="mt-2 text-sm text-red-400">{errors.message.message}</p>}
      </div>

      <div className="flex items-start">
        <div className="flex items-center h-5">
          <input
            type="checkbox"
            {...register('agreement')}
            className="w-4 h-4 rounded border-zinc-700 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-zinc-900 bg-zinc-900"
          />
        </div>
        <div className="ml-3 text-sm">
          <label className="text-zinc-400">{content.agreement}</label>
          {errors.agreement && <p className="mt-1 text-sm text-red-400">{errors.agreement.message}</p>}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-4 bg-emerald-900 hover:bg-emerald-800 text-emerald-50 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Отправка...' : content.submit}
      </button>
    </form>
  );
};
