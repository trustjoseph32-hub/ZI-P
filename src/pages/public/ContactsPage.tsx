import React from 'react';
import { PageMeta } from '../../shared/ui/PageMeta';
import { Breadcrumbs } from '../../shared/ui/Breadcrumbs';
import { contacts, common } from '../../content/ru';
import { HeroSection } from '../../features/public/components/HeroSection';
import { ContactForm } from '../../features/public/components/ContactForm';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const ContactsPage: React.FC = () => {
  return (
    <div className="flex flex-col" data-page="contacts">
      <PageMeta title={contacts.meta.title} description={contacts.meta.description} />

      <HeroSection 
        title={contacts.hero.title}
        subtitle={contacts.hero.subtitle}
        breadcrumbs={<Breadcrumbs items={[{ label: 'Контакты' }]} />}
      />

      <section className="py-12 pb-24" data-section="contact-content">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            <div className="space-y-12">
              <div>
                <h2 className="text-2xl font-medium text-zinc-50 mb-8">Контактная информация</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-emerald-500" />
                    </div>
                    <div>
                      <p className="text-sm text-zinc-500 mb-1">Телефон</p>
                      <p className="text-lg text-zinc-300 font-medium">{contacts.info.phone}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-emerald-500" />
                    </div>
                    <div>
                      <p className="text-sm text-zinc-500 mb-1">Email</p>
                      <p className="text-lg text-zinc-300 font-medium">{contacts.info.email}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-emerald-500" />
                    </div>
                    <div>
                      <p className="text-sm text-zinc-500 mb-1">Время работы</p>
                      <p className="text-lg text-zinc-300 font-medium">{contacts.info.schedule}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800/50">
                <h3 className="text-lg font-medium text-zinc-50 mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-emerald-500" />
                  {contacts.legal.title}
                </h3>
                <div className="space-y-2 text-sm text-zinc-400">
                  <p>{contacts.legal.name}</p>
                  <p>ИНН: {contacts.legal.inn} / ОГРН: {contacts.legal.ogrn}</p>
                  <p>{contacts.legal.address}</p>
                </div>
              </div>
            </div>
            
            <div>
              <ContactForm content={{
                ...contacts.form,
                submit: common.buttons.submit
              }} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
