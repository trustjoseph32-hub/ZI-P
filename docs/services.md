# Сервисы (Services)

Бизнес-логика приложения инкапсулирована в сервисах.

## Существующие сервисы:
- `AuthService`: Обертка над `AuthRepository` для логина/выхода и проверки сессии.
- `CatalogService`: Обертка над `ProductRepository` для работы с каталогом.

## Инъекция зависимостей:
Используется простой контейнер `src/app/providers/serviceContainer.ts`:
```ts
export const services = {
  auth: new AuthService(new MockAuthRepository()),
  catalog: new CatalogService(new MockProductRepository()),
};
```
Zustand сторы (например, `authStore`) используют этот контейнер.
