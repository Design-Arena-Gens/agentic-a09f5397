"use client";

export function StatsCards({ revenue, cogs, profit, inventoryValue, totalStock, productCount }: { revenue: number; cogs: number; profit: number; inventoryValue: number; totalStock: number; productCount: number; }) {
  const items = [
    { label: "Revenue", value: revenue, format: (v: number) => v.toFixed(2) },
    { label: "COGS", value: cogs, format: (v: number) => v.toFixed(2) },
    { label: "Profit", value: profit, format: (v: number) => v.toFixed(2) },
    { label: "Inventory Value", value: inventoryValue, format: (v: number) => v.toFixed(2) },
    { label: "Total Units", value: totalStock, format: (v: number) => v.toString() },
    { label: "Products", value: productCount, format: (v: number) => v.toString() }
  ];

  return (
    <div className="grid cols-3">
      {items.map(i => (
        <div className="card" key={i.label}>
          <h3>{i.label}</h3>
          <div className="value">{i.format(i.value)}</div>
        </div>
      ))}
    </div>
  );
}
