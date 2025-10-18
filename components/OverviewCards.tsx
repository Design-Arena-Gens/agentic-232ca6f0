"use client";

import { format } from "date-fns";
import { FinanceSummary } from "@/lib/finance";

interface OverviewCardsProps {
  summary: FinanceSummary;
  netWorth: number;
  accounts: number;
  transactionsThisMonth: number;
}

export function OverviewCards({ summary, netWorth, accounts, transactionsThisMonth }: OverviewCardsProps) {
  const today = format(new Date(), "MMMM d, yyyy");
  const netTrend = summary.netCashFlow >= 0 ? "trend-positive" : "trend-negative";
  const netTrendLabel = summary.netCashFlow >= 0 ? "Up" : "Down";

  return (
    <section className="grid cols-4">
      <div className="glass-card">
        <div className="card-heading">
          <div>
            <h3 className="card-title">Net Worth</h3>
            <p className="card-subtitle">Total value across all accounts</p>
          </div>
          <span className="pill">{today}</span>
        </div>
        <div className="stat-value">${netWorth.toLocaleString()}</div>
        <div className={`stat-trend ${netTrend}`}>
          <span>{netTrendLabel}</span>
          <strong>${Math.abs(summary.netCashFlow).toLocaleString()}</strong>
        </div>
      </div>

      <div className="glass-card">
        <div className="card-heading">
          <h3 className="card-title">Income (30d)</h3>
          <span className="pill">Cash Inflow</span>
        </div>
        <div className="stat-value">${summary.totalIncome.toLocaleString()}</div>
        <p className="card-subtitle">Average per day ${(summary.totalIncome / 30).toFixed(2)}</p>
      </div>

      <div className="glass-card">
        <div className="card-heading">
          <h3 className="card-title">Expenses (30d)</h3>
          <span className="pill">Cash Out</span>
        </div>
        <div className="stat-value">${summary.totalExpenses.toLocaleString()}</div>
        <p className="card-subtitle">Daily spend ${summary.averageDailySpend.toFixed(2)}</p>
      </div>

      <div className="glass-card">
        <div className="card-heading">
          <h3 className="card-title">Pulse Check</h3>
          <span className="pill">{accounts} Accounts</span>
        </div>
        <div className="stat-value">{summary.savingsRate.toFixed(1)}%</div>
        <p className="card-subtitle">{transactionsThisMonth} tracked transactions this month</p>
      </div>
    </section>
  );
}
