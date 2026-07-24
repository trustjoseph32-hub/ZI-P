# Asset Registry (Реестр ассетов)

Все изображения в проекте регистрируются в `src/config/assetRegistry.ts` и выводятся с помощью компонента `src/shared/ui/BrandImage.tsx`.

## Преимущества:
- Нет захардкоженных путей к картинкам в JSX компонентах.
- Единое место для замены placeholder'ов на реальные изображения на следующих этапах.
- Встроенная логика загрузки, lazy load и fallback-состояний в `<BrandImage />`.

## Пример использования:
```tsx
import { assetRegistry } from '../../config/assetRegistry';
import { BrandImage } from '../../shared/ui/BrandImage';

<BrandImage assetPath={assetRegistry.products.immunity} alt="Иммунитет" />
```
