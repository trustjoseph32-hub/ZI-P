# Архитектура каталога

Каталог построен по слоистой архитектуре:

1. **Presentation Layer (React Components + Pages)**
   - `SupplementsPage`: Главная страница каталога с фильтрацией, поиском и сортировкой. Синхронизирует состояние с URL (`searchParams`).
   - `SupplementDetailPage`: Страница отдельного продукта. Запрашивает данные по `slug`.
   - `ProductCard`: Переиспользуемый компонент карточки товара.
   
2. **Service Layer (`CatalogService`)**
   - Инкапсулирует бизнес-логику каталога.
   - `normalizeFilters`: Парсит и валидирует сырые параметры из URL в строго типизированные `ProductFilters`.
   - `getSupplementsList`, `getProductDetail`, `getRelatedProducts`: Обрабатывают запросы и возвращают готовые DTO.

3. **Repository Layer (`MockProductRepository`)**
   - Имитирует работу с БД/API.
   - Выполняет поиск по названию, фильтрацию по спискам ID (`tasks`, `states`, `audiences`), и сортировку.
   - Поддерживает пагинацию (базовая реализация).

4. **Domain Layer (`Product` Types)**
   - Определяет структуру данных: `Product`, `ProductTask`, `ProductCompositionItem` и т.д.

Связь между UI и URL:
- UI обновляет `searchParams`.
- При изменении `searchParams`, вызывается `CatalogService`, который нормализует параметры и запрашивает данные у репозитория.
