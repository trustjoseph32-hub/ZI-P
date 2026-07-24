import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { services } from '../../app/providers/serviceContainer';
import { Product, ProductCategory } from '../../domain/product/types';
import { CartItem } from '../../domain/order/types';
import { PageMeta } from '../../shared/ui/PageMeta';
import { PageTitle } from '../../shared/ui/PageTitle';

export const DemoPage: React.FC = () => {
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [compatibility, setCompatibility] = useState<any>(null);

  useEffect(() => {
    const load = async () => {
      const cats = await services.catalog.getCategories('eco');
      setCategories(cats);
      
      const prods = await services.catalog.getEcoList({ limit: 20 });
      setProducts(prods.items);
      
      // Mixed cart example
      if (prods.items.length >= 2) {
        const item1: CartItem = {
          productId: prods.items[0].id,
          variantId: prods.items[0].variants?.[0]?.id || '',
          productType: 'eco',
          quantity: 1,
          unitPrice: prods.items[0].price,
          deliveryProfile: (prods.items[0] as any).deliveryProfile,
          requiresColdChain: (prods.items[0] as any).requiresColdChain
        };
        const item2: CartItem = {
          productId: prods.items[1].id,
          variantId: prods.items[1].variants?.[0]?.id || '',
          productType: 'eco',
          quantity: 1,
          unitPrice: prods.items[1].price,
          deliveryProfile: (prods.items[1] as any).deliveryProfile,
          requiresColdChain: (prods.items[1] as any).requiresColdChain
        };
        
        const compat = (services.cart as any).analyzeCartDeliveryCompatibility([item1, item2]);
        setCompatibility(compat);
      }
    };
    load();
  }, []);

  return (
    <div className="pt-24 pb-24">
      <PageMeta title="Демо данных (Eco)" description="Проверка данных" />
      <div className="container mx-auto px-4">
        <PageTitle>Eco Demo Data Check</PageTitle>
        
        <h2 className="text-xl text-brand-gold mt-8 mb-4">1. Семь категорий</h2>
        <ul className="list-disc pl-5 text-zinc-300">
          {categories.map(c => (
            <li key={c.id}>
              <Link to={`/eco/${c.slug}`} className="hover:underline">{c.name}</Link> ({c.slug}) - {c.imageAssetKey}
            </li>
          ))}
        </ul>

        <h2 className="text-xl text-brand-gold mt-8 mb-4">2. Экотовары ({products.length} шт.)</h2>
        <div className="flex flex-col gap-4">
          {products.map((p: any) => (
            <div key={p.id} className="p-4 border border-zinc-800 rounded bg-zinc-900">
              <Link to={`/eco/product/${p.slug}`} className="text-lg text-white hover:underline block mb-2">{p.name}</Link>
              <div className="text-sm text-zinc-400">
                Категория: {p.categoryId} <br/>
                Доставка: {p.deliveryProfile} <br/>
                Cold Chain: {p.requiresColdChain ? 'Да' : 'Нет'} <br/>
                Preorder: {p.availableForPreorder ? 'Да' : 'Нет'}
              </div>
              <div className="mt-2">
                <strong className="text-zinc-300 text-sm">Варианты:</strong>
                <ul className="list-disc pl-5 text-xs text-zinc-500">
                  {p.variants?.map((v: any) => (
                    <li key={v.id}>
                      {v.name} - {v.price} ₽ - {v.stockStatus} ({v.stock} шт.)
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <h2 className="text-xl text-brand-gold mt-8 mb-4">3. Пример совместимости корзины (Mixed Cart)</h2>
        {compatibility ? (
          <div className="p-4 border border-zinc-800 rounded bg-zinc-900 text-zinc-300 text-sm">
            <p><strong>Совместимо:</strong> {compatibility.compatible ? 'Да' : 'Нет'}</p>
            <p><strong>Требует разделения:</strong> {compatibility.requiresSplitShipment ? 'Да' : 'Нет'}</p>
            <p><strong>Профили доставки в корзине:</strong> {compatibility.profiles.join(', ')}</p>
            {compatibility.warnings.length > 0 && (
              <div className="mt-2 text-brand-gold">
                <strong>Предупреждения:</strong>
                <ul className="list-disc pl-5">
                  {compatibility.warnings.map((w: string, i: number) => <li key={i}>{w}</li>)}
                </ul>
              </div>
            )}
          </div>
        ) : (
          <p className="text-zinc-500">Недостаточно товаров для примера.</p>
        )}
      </div>
    </div>
  );
};
