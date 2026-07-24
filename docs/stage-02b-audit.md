# Аудит Этапа №2b

## Выполненные требования
- **Конфигурация приложения**: Создана (`appConfig.ts`), фиче-флаги (`featureFlags.ts`).
- **DI-контейнер**: Создан (`serviceContainer.ts`).
- **Auth Store**: Создан (`authStore.ts`).
- **Инфраструктура**: Созданы задержки (`mockDelay.ts`), классы ошибок, `storageAdapter.ts`.
- **Контент**: Централизованный контент частично создан (`common.ts`, `home.ts`).
- **Asset Registry**: Создан.
- **Demo Toolbar**: Создан.
- **Репозитории**: Существуют контракты и mock-реализации для `AuthRepository` и `ProductRepository`.
- **Сервисы**: Существуют `AuthService` и `CatalogService`.
- **Seed-данные**: Созданы 4 демо-продукта (БАДы) и 4 демо-пользователя.
- **Маршрут /demo**: Существует.
- **Vitest**: Подключен и содержит минимальные тесты.

## Отсутствующие элементы (для реализации в Этапе 2b)
- **Repository Contracts**: Отсутствуют `CategoryRepository`, `CartRepository`, `OrderRepository`, `LoyaltyRepository`, `AmbassadorRepository`, `ExpertRepository`, `ContentRepository`, `AdminRepository`, `ContactRepository`.
- **Mock Repositories**: Отсутствуют mock-реализации для вышеперечисленных контрактов.
- **Services**: Отсутствуют сервисы для вышеперечисленных репозиториев (а также `UserService`).
- **Route Guards**: Отсутствуют `GuestRoute`, `AuthenticatedRoute`, `RoleRoute`. (Существует только `FeatureRoute`).
- **Seed-данные**: Отсутствуют категории экопродуктов, 6 заказов, уровни лояльности, профили и данные амбассадоров/экспертов, записи контента.
- **Demo Page / Toolbar**: Нужно расширить вывод данных и функционал переключателей.
- **AsyncState / Components**: Нужно добавить `RetryButton`.
- **Forms**: Настроить тестовую форму на странице `/demo`.
- **Tests**: Добавить тесты для `MockAuthRepository`, роут-гардов, `serviceContainer`, `Asset Registry`, дополнительных случаев `storageAdapter`.
- **TypeScript Typecheck**: Нужно настроить команду `typecheck`.

## План действий
1. Дополнить `repository contracts` и `mock repositories`.
2. Дополнить `services` и обновить `serviceContainer`.
3. Добавить недостающие `route guards`.
4. Расширить `seedData.ts`.
5. Обновить `DemoPage.tsx` и `DemoToolbar.tsx`.
6. Дополнить UI компоненты.
7. Дописать недостающие тесты.
8. Настроить `typecheck` и обновить документацию.
