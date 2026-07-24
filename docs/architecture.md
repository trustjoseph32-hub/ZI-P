# Архитектура проекта

## Технический стек
- React 19
- TypeScript
- Vite
- React Router DOM
- Tailwind CSS 4
- Zustand
- Zod
- React Hook Form
- Sonner
- lucide-react (иконки)

## Структура папок
Проект следует принципам Clean Architecture:
- `src/app`: Конфигурация, роутер, глобальные сторы (Zustand), DI контейнер (Providers), Error Boundary.
- `src/domain`: Доменные типы и интерфейсы сущностей.
- `src/features`: Изолированные фичи (например, DemoToolbar).
- `src/pages`: Страницы и роутинг.
- `src/shared`: Общие UI-компоненты (Async UI, Forms), лейауты, утилиты.
- `src/services`: Логика бизнес-сервисов (AuthService, CatalogService).
- `src/repositories`:
  - `contracts/`: Интерфейсы репозиториев (Product, Auth, User).
  - `mock/`: Мок-реализации с задержками и ошибками.
- `src/infrastructure`: Инфраструктурный код (Delay, Errors, StorageAdapter).
- `src/content`: Локализированные тексты страниц.
- `src/config`: Глобальные конфиги, Feature Flags, Asset Registry.
- `src/data/mock`: Seed данные.

## Принципы
- **Page -> Feature -> Service -> Repository**: Компоненты страниц обращаются за данными к сервисам.
- **Внедрение зависимостей**: Сервисы получают репозитории через DI-контейнер (`serviceContainer`).
- Локальное хранилище данных изолировано в `storageAdapter`.
- Текстовый контент вынесен в `src/content`.
- Все изображения управляются через `assetRegistry`.
