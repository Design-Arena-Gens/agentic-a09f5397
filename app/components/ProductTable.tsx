"use client";
import { useState } from "react";
import { Product } from "../lib/types";

export function ProductTable({ products, onDelete, onSave }: { products: Product[]; onDelete: (id: string) => void; onSave: (p: Product) => void; }) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Partial<Product>>({});

  const startEdit = (p: Product) => { setEditingId(p.id); setDraft({ ...p }); };
  const cancel = () => { setEditingId(null); setDraft({}); };
  const commit = () => {
    if (!editingId) return;
    const base = products.find(p => p.id === editingId);
    if (!base) return;
    const updated: Product = {
      ...base,
      name: String(draft.name ?? base.name),
      sku: String(draft.sku ?? base.sku),
      category: draft.category === undefined ? base.category : draft.category,
      costPrice: Number(draft.costPrice ?? base.costPrice),
      salePrice: Number(draft.salePrice ?? base.salePrice),
      stock: Math.max(0, Number(draft.stock ?? base.stock)),
      restockThreshold: Math.max(0, Number(draft.restockThreshold ?? base.restockThreshold))
    };
    onSave(updated);
    setEditingId(null);
    setDraft({});
  };

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Name</th>
          <th>SKU</th>
          <th>Category</th>
          <th>Cost</th>
          <th>Price</th>
          <th>Stock</th>
          <th>Threshold</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {products.map(p => (
          <tr key={p.id}>
            <td>{editingId === p.id ? <input className="input" value={String(draft.name ?? p.name)} onChange={e => setDraft({ ...draft, name: e.target.value })} /> : p.name}</td>
            <td>{editingId === p.id ? <input className="input" value={String(draft.sku ?? p.sku)} onChange={e => setDraft({ ...draft, sku: e.target.value })} /> : p.sku}</td>
            <td>{editingId === p.id ? <input className="input" value={String(draft.category ?? p.category ?? "")} onChange={e => setDraft({ ...draft, category: e.target.value })} /> : (p.category ?? "?")}</td>
            <td>{editingId === p.id ? <input className="input" type="number" step={0.01} value={Number(draft.costPrice ?? p.costPrice)} onChange={e => setDraft({ ...draft, costPrice: Number(e.target.value) })} /> : p.costPrice.toFixed(2)}</td>
            <td>{editingId === p.id ? <input className="input" type="number" step={0.01} value={Number(draft.salePrice ?? p.salePrice)} onChange={e => setDraft({ ...draft, salePrice: Number(e.target.value) })} /> : p.salePrice.toFixed(2)}</td>
            <td>{editingId === p.id ? <input className="input" type="number" step={1} value={Number(draft.stock ?? p.stock)} onChange={e => setDraft({ ...draft, stock: Number(e.target.value) })} /> : p.stock}</td>
            <td>{editingId === p.id ? <input className="input" type="number" step={1} value={Number(draft.restockThreshold ?? p.restockThreshold)} onChange={e => setDraft({ ...draft, restockThreshold: Number(e.target.value) })} /> : p.restockThreshold}</td>
            <td>
              <div className="actions">
                {editingId === p.id ? (
                  <>
                    <button className="button" onClick={commit}>Save</button>
                    <button className="button secondary" onClick={cancel}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button className="button" onClick={() => startEdit(p)}>Edit</button>
                    <button className="button danger" onClick={() => onDelete(p.id)}>Delete</button>
                  </>
                )}
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
