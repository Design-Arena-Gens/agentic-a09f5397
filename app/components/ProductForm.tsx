"use client";
import { useMemo, useState } from "react";
import { Product } from "../lib/types";

export function ProductForm({ onSave }: { onSave: (p: Product) => void }) {
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [category, setCategory] = useState("");
  const [costPrice, setCostPrice] = useState(0);
  const [salePrice, setSalePrice] = useState(0);
  const [stock, setStock] = useState(0);
  const [restockThreshold, setRestockThreshold] = useState(5);

  const canSave = useMemo(() => {
    return name.trim().length > 0 && sku.trim().length > 0 && salePrice >= 0 && costPrice >= 0 && stock >= 0;
  }, [name, sku, salePrice, costPrice, stock]);

  const submit = () => {
    if (!canSave) return;
    const product: Product = {
      id: crypto.randomUUID(),
      name: name.trim(),
      sku: sku.trim(),
      category: category.trim() || undefined,
      costPrice: Number(costPrice),
      salePrice: Number(salePrice),
      stock: Number(stock),
      restockThreshold: Number(restockThreshold)
    };
    onSave(product);
    setName(""); setSku(""); setCategory(""); setCostPrice(0); setSalePrice(0); setStock(0); setRestockThreshold(5);
  };

  return (
    <div>
      <h3 className="label">Add Product</h3>
      <div className="grid cols-3">
        <div>
          <label className="label">Name</label>
          <input className="input" value={name} onChange={e => setName(e.target.value)} placeholder="Product name" />
        </div>
        <div>
          <label className="label">SKU</label>
          <input className="input" value={sku} onChange={e => setSku(e.target.value)} placeholder="SKU-123" />
        </div>
        <div>
          <label className="label">Category</label>
          <input className="input" value={category} onChange={e => setCategory(e.target.value)} placeholder="Category" />
        </div>
        <div>
          <label className="label">Cost Price</label>
          <input className="input" type="number" min={0} step={0.01} value={costPrice} onChange={e => setCostPrice(Number(e.target.value))} />
        </div>
        <div>
          <label className="label">Sale Price</label>
          <input className="input" type="number" min={0} step={0.01} value={salePrice} onChange={e => setSalePrice(Number(e.target.value))} />
        </div>
        <div>
          <label className="label">Initial Stock</label>
          <input className="input" type="number" min={0} step={1} value={stock} onChange={e => setStock(Number(e.target.value))} />
        </div>
        <div>
          <label className="label">Restock Threshold</label>
          <input className="input" type="number" min={0} step={1} value={restockThreshold} onChange={e => setRestockThreshold(Number(e.target.value))} />
        </div>
      </div>
      <div className="actions" style={{ marginTop: 12 }}>
        <button className="button" onClick={submit} disabled={!canSave}>Add</button>
      </div>
    </div>
  );
}
