"use client";
import { Product } from "../lib/types";

export function AlertsBar({ lowStock }: { lowStock: Product[] }) {
  if (lowStock.length === 0) return null;
  return (
    <div className="section" style={{ borderColor: "#7f1d1d", background: "#111827" }}>
      <strong>Stock Alerts:</strong>
      <ul>
        {lowStock.map(p => (
          <li key={p.id} style={{ marginTop: 6 }}>
            <span className="badge red">Low</span> {p.name} ({p.sku}) ? {p.stock} ? {p.restockThreshold}
          </li>
        ))}
      </ul>
    </div>
  );
}
