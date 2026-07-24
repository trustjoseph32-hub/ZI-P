export const navigation = {
  main: [
    { label: 'Главная', path: '/' },
    { label: 'О бренде', path: '/about' },
    { label: 'БАДы', path: '/supplements' },
    { label: 'Экопродукты', path: '/eco' },
    { label: 'Как выбрать', path: '/choose' },
    {
      label: 'Знания', 
      items: [
        { label: 'Ингредиенты', path: '/ingredients' },
        { label: 'Новости', path: '/news' },
        { label: 'Блог', path: '/blog' },
      ]
    },
    { label: 'Где купить', path: '/where-to-buy' },
    { label: 'Партнёрство', path: '/partner' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Контакты', path: '/contacts' },
  ],
  footer: {
    brand: 'Золото Императора',
    buyers: [
      { label: 'Доставка и оплата', path: '/faq?category=delivery' },
      { label: 'Программа лояльности', path: '/loyalty' },
      { label: 'Возврат', path: '/faq?category=return' },
      { label: 'Личный кабинет', path: '/account' },
    ],
    legal: [
      { label: 'Политика конфиденциальности', path: '/privacy' },
      { label: 'Пользовательское соглашение', path: '/terms' },
      { label: 'Публичная оферта', path: '/offer' },
      { label: 'Согласие на обработку данных', path: '/consent' },
    ]
  }
};
