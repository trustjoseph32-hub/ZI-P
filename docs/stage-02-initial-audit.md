# Аудит исходного проекта перед Этапом 2

## Существующая структура
- `src/app` - Содержит инициализацию приложения (`App.tsx`) и роутер (`router.tsx`).
- `src/domain` - Содержит доменные типы (`user`, `product`, `order`, `loyalty`, `ambassador`, `expert`, `content`).
- `src/pages` - Содержит `home/HomePage.tsx` и `placeholder/PlaceholderPage.tsx`.
- `src/shared` - Содержит `ui` (базовые компоненты), `layout` (`Header`, `Footer`, `MobileMenu`, `Layout`), `lib` (`utils.ts`).
- Отсутствуют папки: `src/features`, `src/services`, `src/repositories`, `src/data`, `src/infrastructure`, `src/config`, `src/content`.

## Найденные архитектурные проблемы
- Отсутствуют слои `services`, `repositories`, `infrastructure`, `features`.
- Доменные типы созданы, но не используются в связке с репозиториями (так как самих репозиториев нет).
- Роутинг напрямую содержит хардкод страниц, нет защиты маршрутов (Route Guards).
- `HomePage` содержит захардкоженные mock-данные (массивы внутри JSX компонентов).
- Тексты прямо в JSX.
- Отсутствует глобальное хранилище состояний (Zustand подключён в `package.json`, но не используется).
- Отсутствует система обработки ошибок и асинхронных состояний (заглушки есть, но не интегрированы с данными).

## Зависимости для добавления
- `react-hook-form`
- `@hookform/resolvers`
- `vitest` (для тестов)
