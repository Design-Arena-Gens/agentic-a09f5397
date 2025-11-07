import { Product, Transaction } from "./types";

const PRODUCTS_KEY = "store.products.v1";
const TRANSACTIONS_KEY = "store.transactions.v1";

function parseJson<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const Storage = {
  loadProducts(): Product[] {
    if (typeof window === "undefined") return [];
    return parseJson<Product[]>(localStorage.getItem(PRODUCTS_KEY), []);
  },
  saveProducts(products: Product[]) {
    if (typeof window === "undefined") return;
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  },
  loadTransactions(): Transaction[] {
    if (typeof window === "undefined") return [];
    return parseJson<Transaction[]>(localStorage.getItem(TRANSACTIONS_KEY), []);
  },
  saveTransactions(transactions: Transaction[]) {
    if (typeof window === "undefined") return;
    localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
  }
};
