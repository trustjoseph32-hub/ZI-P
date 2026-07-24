# Архитектура каталога Экопродуктов

## Обзор
Каталог экопродуктов работает параллельно с основным каталогом добавок. Он использует тот же ServiceContainer и адаптеры, но фильтруется по `type === 'eco'`.

## Ключевые компоненты
- **CatalogService**: Расширен методами `getEcoList`, `getEcoProductsByCategory`, `getEcoProductBySlug`, `getRelatedEcoProducts`.
- **Product Union Type**: Модель `Product` разбита на `SupplementProduct` и `EcoProduct` для поддержки специфичных полей (например, `deliveryProfile`, `requiresColdChain`).
- **EcoCatalogPage**: Отображает список экопродуктов с фильтрацией по наличию, доставке и Cold Chain.
- **EcoCategoryPage**: Отображает товары определенной категории экопродуктов.
- **EcoProductDetailPage**: Детальная карточка экопродукта, учитывающая особые свойства доставки и хранения.

