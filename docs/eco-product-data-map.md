# Карта данных Экопродуктов

В отличие от добавок, экопродукты имеют следующие специфичные поля (модель `EcoProduct`):

- **deliveryProfile**: `DeliveryProfile` (standard, chilled, frozen, local-only, pickup-only).
- **requiresColdChain**: `boolean`. Указывает на необходимость соблюдения температурного режима.
- **availableForPreorder**: `boolean`. Можно ли оформить предзаказ, если нет в наличии.
- **availableForPickup**: `boolean`. Можно ли забрать самовывозом.
- **availableForDelivery**: `boolean`. Доступна ли доставка.
- **originText**: `string`. Место происхождения (например, "Алтайский край").
- **storageTemperatureText**: `string`. Температура хранения.
- **storageConditionsText**: `string`. Условия хранения.
- **shelfLifeText**: `string`. Срок годности.
- **isPerishable**: `boolean`. Является ли товар скоропортящимся.

Для совместимости, поля `usageText` и `courseText`, специфичные для БАДов, сделаны опциональными и отсутствуют у экопродуктов.
