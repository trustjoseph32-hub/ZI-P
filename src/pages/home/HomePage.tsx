import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../../shared/ui/Container';
import { Section } from '../../shared/ui/Section';
import { SectionTitle } from '../../shared/ui/SectionTitle';
import { Button } from '../../shared/ui/Button';
import { Card } from '../../shared/ui/Card';
import { Badge } from '../../shared/ui/Badge';
import { ArrowRight, Leaf, ShieldCheck, Heart, Sparkles, Sprout, Gift } from 'lucide-react';

const mockSupplements = [
  { id: '1', name: 'Кордицепс', desc: 'Энергия и иммунитет', label: 'Бестселлер' },
  { id: '2', name: 'Ежовик Гребенчатый', desc: 'Фокус и память', label: 'Новинка' },
  { id: '3', name: 'Чага', desc: 'Антиоксидантная защита', label: '' },
  { id: '4', name: 'Рейши', desc: 'Спокойствие и баланс', label: '' },
];

const mockEcoCategories = [
  { id: '1', name: 'Алтайский мёд' },
  { id: '2', name: 'Фермерские яйца' },
  { id: '3', name: 'Мясо и птица' },
  { id: '4', name: 'Сыродавленные масла' },
  { id: '5', name: 'Дикие ягоды' },
  { id: '6', name: 'Костный бульон' },
  { id: '7', name: 'Подарочные наборы' },
];

export const HomePage = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center bg-brand-bg-secondary overflow-hidden">
        <Container className="relative z-10 grid md:grid-cols-2 gap-12 items-center py-20">
          <div className="max-w-xl">
            <Badge className="mb-6 bg-brand-green text-white">Новая эпоха здоровья</Badge>
            <h1 className="text-display mb-6 text-brand-text-primary">
              Истинное богатство — это баланс
            </h1>
            <p className="text-body-large text-brand-text-secondary mb-10">
              Золото Императора объединяет древнюю мудрость Востока и современные научные исследования для создания эталонных продуктов для здоровья и долголетия.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/choose">
                <Button size="lg" className="gap-2">
                  Подобрать продукт <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" size="lg">Философия бренда</Button>
              </Link>
            </div>
          </div>
          <div className="hidden md:block relative h-[600px] w-full rounded-brand-lg overflow-hidden border border-brand-border bg-brand-bg-primary">
            {/* Image Placeholder representing curated assets */}
            <div className="absolute inset-0 flex items-center justify-center text-brand-text-secondary flex-col gap-4">
              <Leaf className="w-16 h-16 opacity-20" />
              <span className="text-caption tracking-widest uppercase opacity-50">Visual Asset Placeholder</span>
            </div>
          </div>
        </Container>
      </section>

      {/* Choose Your Path */}
      <Section className="bg-brand-bg-primary border-b border-brand-border">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-h2 mb-4">Выберите свой путь</h2>
            <p className="text-body text-brand-text-secondary">Три направления, объединенные одной целью — вашим процветанием.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 hover:border-brand-gold transition-colors flex flex-col h-full">
              <Heart className="w-10 h-10 text-brand-gold mb-6" />
              <h3 className="text-h3 mb-3">Здоровье</h3>
              <p className="text-body text-brand-text-secondary mb-8 flex-1">Биологически активные добавки на основе высших грибов и редких растений.</p>
              <Link to="/supplements" className="text-button text-brand-gold hover:text-brand-gold-hover inline-flex items-center gap-2">
                Перейти к БАДам <ArrowRight className="w-4 h-4" />
              </Link>
            </Card>
            <Card className="p-8 hover:border-brand-green transition-colors flex flex-col h-full">
              <Sprout className="w-10 h-10 text-brand-green mb-6" />
              <h3 className="text-h3 mb-3">Природа</h3>
              <p className="text-body text-brand-text-secondary mb-8 flex-1">Натуральные фермерские продукты, выращенные в экологически чистых районах Алтая.</p>
              <Link to="/eco" className="text-button text-brand-green hover:text-brand-green-hover inline-flex items-center gap-2">
                Смотреть экопродукты <ArrowRight className="w-4 h-4" />
              </Link>
            </Card>
            <Card className="p-8 hover:border-brand-text-primary transition-colors flex flex-col h-full">
              <Sparkles className="w-10 h-10 text-brand-text-primary mb-6" />
              <h3 className="text-h3 mb-3">Партнерство</h3>
              <p className="text-body text-brand-text-secondary mb-8 flex-1">Щедрая партнерская программа для тех, кто хочет делиться здоровьем и зарабатывать.</p>
              <Link to="/partner" className="text-button text-brand-text-primary hover:text-brand-text-secondary inline-flex items-center gap-2">
                Стать партнером <ArrowRight className="w-4 h-4" />
              </Link>
            </Card>
          </div>
        </Container>
      </Section>

      {/* About Brand brief */}
      <Section className="bg-brand-bg-secondary">
        <Container>
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 aspect-square md:aspect-[4/5] rounded-brand-lg overflow-hidden border border-brand-border bg-brand-bg-primary relative flex items-center justify-center">
               <span className="text-caption tracking-widest uppercase opacity-50">Founder Photo Placeholder</span>
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-h2 mb-6">Наука. Природа. Восток.</h2>
              <div className="space-y-6 text-body-large text-brand-text-secondary mb-10">
                <p>Мы не просто создаем добавки. Мы возрождаем культуру бережного отношения к своему телу и духу.</p>
                <p>Каждый продукт — это синергия древних восточных трактатов по медицине и строгих современных клинических исследований. Отборное сырье, щадящие методы экстракции и бескомпромиссный контроль качества.</p>
              </div>
              <Link to="/about">
                <Button variant="outline">Узнать больше о бренде</Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* Supplements preview */}
      <Section className="bg-brand-bg-primary">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <SectionTitle className="mb-4">Линейка БАДов</SectionTitle>
              <p className="text-body text-brand-text-secondary">Чистые экстракты высших грибов для поддержания фундаментального здоровья.</p>
            </div>
            <Link to="/supplements">
              <Button variant="ghost" className="gap-2 shrink-0">Все продукты <ArrowRight className="w-4 h-4" /></Button>
            </Link>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockSupplements.map((prod) => (
              <Link key={prod.id} to={`/supplements/${prod.id}`} className="group">
                <Card className="h-full border-transparent bg-brand-bg-secondary hover:border-brand-gold transition-all duration-300">
                  <div className="aspect-[4/5] bg-brand-disabled-bg/50 p-6 flex flex-col items-center justify-center relative">
                    {prod.label && (
                      <Badge className="absolute top-4 left-4">{prod.label}</Badge>
                    )}
                    <div className="w-24 h-32 border border-brand-border/50 bg-brand-bg-primary shadow-brand-sm group-hover:scale-105 transition-transform duration-500 rounded-sm" />
                  </div>
                  <div className="p-6">
                    <h4 className="text-h4 mb-2">{prod.name}</h4>
                    <p className="text-body-small text-brand-text-secondary mb-4">{prod.desc}</p>
                    <span className="text-button text-brand-gold group-hover:text-brand-gold-hover flex items-center gap-2">
                      Подробнее
                    </span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* Eco preview */}
      <Section className="bg-brand-bg-secondary border-y border-brand-border">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <SectionTitle className="mb-4">Натуральные фермерские продукты</SectionTitle>
            <p className="text-body text-brand-text-secondary">Чистая еда для тех, кто ценит настоящее качество и вкус.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto mb-12">
            {mockEcoCategories.map((cat) => (
              <Link key={cat.id} to={`/eco/${cat.id}`}>
                <span className="inline-block px-6 py-3 rounded-brand-full border border-brand-border bg-brand-bg-primary hover:border-brand-green hover:text-brand-green transition-colors text-body-small font-medium">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link to="/eco">
              <Button variant="outline" className="gap-2">В каталог экопродуктов <ArrowRight className="w-4 h-4" /></Button>
            </Link>
          </div>
        </Container>
      </Section>

      {/* Trust */}
      <Section className="bg-brand-bg-primary">
        <Container>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <ShieldCheck className="w-12 h-12 text-brand-gold mx-auto mb-6" />
              <h4 className="text-h4 mb-3">Стандарты качества</h4>
              <p className="text-body text-brand-text-secondary text-sm">Вся продукция сертифицирована. Производство соответствует международным стандартам безопасности.</p>
            </div>
            <div className="text-center">
              <Sparkles className="w-12 h-12 text-brand-gold mx-auto mb-6" />
              <h4 className="text-h4 mb-3">Научный подход</h4>
              <p className="text-body text-brand-text-secondary text-sm">Участие в профильных медицинских конференциях и сотрудничество с ведущими специалистами.</p>
            </div>
            <div className="text-center">
              <Leaf className="w-12 h-12 text-brand-gold mx-auto mb-6" />
              <h4 className="text-h4 mb-3">Экологичность</h4>
              <p className="text-body text-brand-text-secondary text-sm">Сырье добывается в экологически чистых районах Алтая с бережным отношением к природе.</p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Loyalty Program */}
      <Section className="bg-brand-bg-primary border-t border-brand-border">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionTitle className="mb-6">Присоединяйтесь к сообществу</SectionTitle>
              <p className="text-body-large text-brand-text-secondary mb-10">
                Мы создали уникальную систему, где каждый участник получает выгоду — от приятных скидок на личные покупки до построения серьезного бизнеса.
              </p>
              
              <div className="space-y-6 mb-10">
                <div className="flex gap-4">
                  <div className="mt-1 bg-brand-bg-secondary w-10 h-10 rounded-full flex items-center justify-center shrink-0">1</div>
                  <div>
                    <h5 className="font-semibold text-brand-text-primary mb-1">Покупателям</h5>
                    <p className="text-body-small text-brand-text-secondary">Кэшбек, закрытые распродажи и подарки за лояльность.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="mt-1 bg-brand-bg-secondary w-10 h-10 rounded-full flex items-center justify-center shrink-0">2</div>
                  <div>
                    <h5 className="font-semibold text-brand-text-primary mb-1">Амбассадорам</h5>
                    <p className="text-body-small text-brand-text-secondary">Реферальные ссылки, высокий % комиссии и прозрачные выплаты.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="mt-1 bg-brand-bg-secondary w-10 h-10 rounded-full flex items-center justify-center shrink-0">3</div>
                  <div>
                    <h5 className="font-semibold text-brand-text-primary mb-1">Экспертам</h5>
                    <p className="text-body-small text-brand-text-secondary">Инструменты для ведения пациентов, специальные условия и поддержка.</p>
                  </div>
                </div>
              </div>
              
              <Link to="/loyalty">
                <Button>Узнать больше о программе</Button>
              </Link>
            </div>
            
            <div className="bg-brand-bg-secondary p-8 md:p-12 rounded-brand-lg border border-brand-border">
               <Gift className="w-16 h-16 text-brand-gold mb-8 opacity-50" />
               <h3 className="text-h3 mb-4">Начните свой путь к успеху</h3>
               <p className="text-body text-brand-text-secondary mb-8">
                 Зарегистрируйтесь сегодня, чтобы получить доступ к партнерским ценам и начать рекомендовать продукцию Золото Императора.
               </p>
               <Link to="/auth/register">
                 <Button className="w-full">Стать партнером</Button>
               </Link>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
};
