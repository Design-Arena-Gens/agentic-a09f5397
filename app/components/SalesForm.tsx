"use client";
import { useMemo, useState } from "react";
import { Product } from "../lib/types";

export function SalesForm({ products, onSale, onPurchase }: { products: Product[]; onSale: (productId: string, qty: number) => void; onPurchase: (productId: string, qty: number) => void; }) {
  const [productId, setProductId] = useState<string>(products[0]?.id ?? "");
  const [quantity, setQuantity] = useState<number>(1);

  const selected = useMemo(() => products.find(p => p.id === productId), [products, productId]);

  const canAct = productId && quantity > 0;

  return (
    <div>
      <h3 className="label">Record Sale or Purchase</h3>
      <div className="grid cols-3">
        <div>
          <label className="label">Product</label>
          <select className="input" value={productId} onChange={e => setProductId(e.target.value)}>
            {products.map(p => (
              <option value={p.id} key={p.id}>{p.name} ({p.sku})</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Quantity</label>
          <input className="input" type="number" min={1} step={1} value={quantity} onChange={e => setQuantity(Number(e.target.value))} />
        </div>
        <div className="actions" style={{ alignItems: "end" }}>
          <button className="button" disabled={!canAct || !selected || selected.stock < quantity} onClick={() => onSale(productId, quantity)}>Record Sale</button>
          <button className="button secondary" disabled={!canAct} onClick={() => onPurchase(productId, quantity)}>Record Purchase</button>
        </div>
      </div>
      {selected && (
        <p className="label" style={{ marginTop: 8 }}>Current stock: {selected.stock} | Price: {selected.salePrice.toFixed(2)} | Cost: {selected.costPrice.toFixed(2)}</p>
      )}
    </div>
  );
}
