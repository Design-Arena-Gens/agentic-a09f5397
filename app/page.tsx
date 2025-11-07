"use client";
import { useEffect, useMemo, useState } from "react";
import { Product, Transaction, TransactionType } from "../app/lib/types";
import { Storage } from "../app/lib/storage";
import { ProductForm } from "../app/components/ProductForm";
import { ProductTable } from "../app/components/ProductTable";
import { SalesForm } from "../app/components/SalesForm";
import { StatsCards } from "../app/components/StatsCards";
import { AlertsBar } from "../app/components/AlertsBar";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setProducts(Storage.loadProducts());
    setTransactions(Storage.loadTransactions());
    setHydrated(true);
  }, []);

  useEffect(() => { if (hydrated) Storage.saveProducts(products); }, [products, hydrated]);
  useEffect(() => { if (hydrated) Storage.saveTransactions(transactions); }, [transactions, hydrated]);

  const { revenue, cogs, profit, inventoryValue, totalStock, lowStock } = useMemo(() => {
    const priceOf = new Map(products.map(p => [p.id, p.salePrice]));
    const costOf = new Map(products.map(p => [p.id, p.costPrice]));
    const stockBy = new Map<string, number>(products.map(p => [p.id, p.stock]));

    let revenue = 0;
    let cogs = 0;

    for (const t of transactions) {
      if (t.type === "sale") {
        const price = priceOf.get(t.productId) ?? 0;
        const cost = costOf.get(t.productId) ?? 0;
        revenue += price * t.quantity;
        cogs += cost * t.quantity;
        stockBy.set(t.productId, (stockBy.get(t.productId) ?? 0) - t.quantity);
      } else if (t.type === "purchase") {
        const cost = costOf.get(t.productId) ?? 0;
        cogs += 0; // purchasing does not affect COGS until sold
        stockBy.set(t.productId, (stockBy.get(t.productId) ?? 0) + t.quantity);
      }
    }

    const profit = revenue - cogs;
    let inventoryValue = 0;
    let totalStock = 0;
    const lowStock: Product[] = [];

    for (const p of products) {
      const stock = stockBy.get(p.id) ?? 0;
      totalStock += stock;
      inventoryValue += stock * p.costPrice;
      if (stock <= p.restockThreshold) lowStock.push({ ...p, stock });
    }

    return { revenue, cogs, profit, inventoryValue, totalStock, lowStock };
  }, [products, transactions]);

  const upsertProduct = (product: Product) => {
    setProducts(prev => {
      const idx = prev.findIndex(p => p.id === product.id);
      if (idx === -1) return [...prev, product];
      const copy = [...prev];
      copy[idx] = product;
      return copy;
    });
  };

  const deleteProduct = (id: string) => setProducts(prev => prev.filter(p => p.id !== id));

  const addTransaction = (t: Transaction) => setTransactions(prev => [t, ...prev]);

  const adjustStock = (productId: string, delta: number) => {
    setProducts(prev => prev.map(p => (p.id === productId ? { ...p, stock: Math.max(0, p.stock + delta) } : p)));
  };

  const recordSale = (productId: string, quantity: number) => {
    const t: Transaction = { id: crypto.randomUUID(), productId, type: "sale", quantity, date: new Date().toISOString() };
    addTransaction(t);
    adjustStock(productId, -quantity);
  };

  const recordPurchase = (productId: string, quantity: number) => {
    const t: Transaction = { id: crypto.randomUUID(), productId, type: "purchase", quantity, date: new Date().toISOString() };
    addTransaction(t);
    adjustStock(productId, +quantity);
  };

  if (!hydrated) return <div className="section">Loading?</div>;

  return (
    <div className="grid">
      <AlertsBar lowStock={lowStock} />

      <section className="section">
        <StatsCards revenue={revenue} cogs={cogs} profit={profit} inventoryValue={inventoryValue} totalStock={totalStock} productCount={products.length} />
      </section>

      <section className="grid cols-2">
        <div className="section">
          <h2>Product Catalogue</h2>
          <ProductForm onSave={upsertProduct} />
          <hr className="div" />
          <ProductTable products={products} onDelete={deleteProduct} onSave={upsertProduct} />
        </div>
        <div className="section">
          <h2>Sales & Purchases</h2>
          <SalesForm products={products} onSale={recordSale} onPurchase={recordPurchase} />
          <hr className="div" />
          <h3 className="label">Recent Activity</h3>
          <table className="table">
            <thead>
              <tr>
                <th>When</th>
                <th>Product</th>
                <th>Type</th>
                <th>Qty</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(t => (
                <tr key={t.id}>
                  <td>{new Date(t.date).toLocaleString()}</td>
                  <td>{products.find(p => p.id === t.productId)?.name ?? "Unknown"}</td>
                  <td>{t.type}</td>
                  <td>{t.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
