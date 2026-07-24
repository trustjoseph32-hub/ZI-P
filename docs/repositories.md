# Репозитории (Repositories)

Слой для общения с источниками данных.

## Контракты (`src/repositories/contracts`):
- `AuthRepository`: Интерфейсы авторизации.
- `ProductRepository`: Работа с товарами.
- `UserRepository`: Работа с профилями.

## Mock Реализации (`src/repositories/mock`):
- `MockAuthRepository`: Сохраняет сессию в localStorage через `storageAdapter`, имитирует задержку сети.
- `MockProductRepository`: Отдает Seed-данные.
