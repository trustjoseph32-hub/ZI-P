# Feature Flags (Флаги функций)

Управление фичами происходит через `src/app/config/featureFlags.ts`.
Они влияют на то, какие разделы сайта доступны, и на поведение `FeatureRoute`.

## Текущие флаги:
- `catalogEnabled`: true (Каталог БАДов)
- `ecoCatalogEnabled`: true (Каталог Экопродуктов)
- `quizEnabled`: false (Квиз подбора)
- `cartEnabled`: false (Корзина)
- `checkoutEnabled`: false (Оформление заказа)
- `customerAccountEnabled`: false (Личный кабинет покупателя)
- `loyaltyEnabled`: true (Программа лояльности)
- `ambassadorEnabled`: false (Партнерский кабинет)
- `expertEnabled`: false (Кабинет эксперта)
- `adminEnabled`: false (Админ-панель)
- `demoToolbarEnabled`: true (Панель демо-инструментов)
