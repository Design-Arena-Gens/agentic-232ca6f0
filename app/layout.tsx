"use client";

import "./globals.css";
import { Inter } from "next/font/google";
import { PropsWithChildren, useEffect } from "react";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }: PropsWithChildren) {
  useEffect(() => {
    document.documentElement.classList.add("light-theme");
  }, []);

  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="app-shell">
          <header className="app-header">
            <div className="app-brand">
              <span className="brand-icon">₿</span>
              <div>
                <h1>My Money Map</h1>
                <p className="brand-subtitle">
                  Take control of your personal finances with clarity.
                </p>
              </div>
            </div>
            <div className="header-actions">
              <span className="badge beta">Personal Finance Tracker</span>
            </div>
          </header>
          <main className="app-main">{children}</main>
          <footer className="app-footer">
            <span>Built for insights, designed for action.</span>
          </footer>
        </div>
      </body>
    </html>
  );
}
