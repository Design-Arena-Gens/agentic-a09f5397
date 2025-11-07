import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Store Dashboard",
  description: "Personalized product catalogue, sales, profit & stock alerts"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <header className="header">
            <h1>Store Dashboard</h1>
          </header>
          <main className="main">{children}</main>
          <footer className="footer">? {new Date().getFullYear()} Store Dashboard</footer>
        </div>
      </body>
    </html>
  );
}
