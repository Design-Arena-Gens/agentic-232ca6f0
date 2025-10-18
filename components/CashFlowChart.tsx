"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { MonthlySnapshot } from "@/lib/finance";

interface CashFlowChartProps {
  data: MonthlySnapshot[];
}

const currencyFormatter = (value: number) => `$${value.toLocaleString()}`;

export function CashFlowChart({ data }: CashFlowChartProps) {
  return (
    <div className="glass-card">
      <div className="card-heading">
        <div>
          <h3 className="card-title">Cash Flow Trend</h3>
          <p className="card-subtitle">Track income versus spending month over month</p>
        </div>
      </div>

      {data.length ? (
        <div style={{ width: "100%", height: 280 }}>
          <ResponsiveContainer>
            <AreaChart data={data}>
              <defs>
                <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#34d399" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f87171" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#f87171" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
              <XAxis dataKey="month" stroke="rgba(148, 163, 184, 0.6)" tickLine={false} />
              <YAxis stroke="rgba(148, 163, 184, 0.6)" tickFormatter={currencyFormatter} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: "rgba(15, 23, 42, 0.92)",
                  borderRadius: 12,
                  border: "1px solid rgba(148, 163, 184, 0.25)"
                }}
                formatter={(value: number) => currencyFormatter(value)}
              />
              <Area type="monotone" dataKey="income" stroke="#34d399" fillOpacity={1} fill="url(#incomeGradient)" />
              <Area type="monotone" dataKey="expenses" stroke="#f87171" fillOpacity={1} fill="url(#expenseGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="empty-state">Add transactions to see your monthly cash flow story.</div>
      )}
    </div>
  );
}
