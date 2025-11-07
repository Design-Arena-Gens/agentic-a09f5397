export type Product = {
  id: string;
  sku: string;
  name: string;
  category?: string;
  costPrice: number;
  salePrice: number;
  stock: number;
  restockThreshold: number;
};

export type TransactionType = "sale" | "purchase";

export type Transaction = {
  id: string;
  productId: string;
  type: TransactionType;
  quantity: number;
  date: string; // ISO
};
