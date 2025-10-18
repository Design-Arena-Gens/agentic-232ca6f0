"use client";

import { Pie, PieChart, ResponsiveContainer, Cell, Tooltip } from "recharts";
import { CategorySummary } from "@/lib/finance";

const colors = ["#38bdf8", "#a855f7", "#f97316", "#22d3ee", "#facc15", "#c084fc", "#f87171", "#34d399"];

interface SpendingChartProps {
  data: CategorySummary[];
}

const currencyFormatter = (value: number) => `$${value.toLocaleString()}`;

export function SpendingChart({ data }: SpendingChartProps) {
  const expenseData = data
    .filter((entry) => entry.expenses > 0)
    .map((entry) => ({ name: entry.category, value: entry.expenses }));

  return (
    <div className="glass-card">
      <div className="card-heading">
        <div>
          <h3 className="card-title">Spending by Category</h3>
          <p className="card-subtitle">Visualize where your money goes</p>
        </div>
      </div>

      {expenseData.length ? (
        <>
          <div style={{ width: "100%", height: 260 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={expenseData} dataKey="value" nameKey="name" innerRadius={65} outerRadius={100} paddingAngle={4}>
                  {expenseData.map((entry, index) => (
                    <Cell key={entry.name} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number, _name, payload) => [currencyFormatter(value), payload?.payload?.name]}
                  contentStyle={{
                    background: "rgba(15, 23, 42, 0.92)",
                    border: "1px solid rgba(148, 163, 184, 0.25)",
                    borderRadius: 12
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="legend">
            {expenseData.map((entry, index) => (
              <span key={entry.name} className="legend-item">
                <span className="legend-color" style={{ backgroundColor: colors[index % colors.length] }} />
                {entry.name} ({currencyFormatter(entry.value)})
              </span>
            ))}
          </div>
        </>
      ) : (
        <div className="empty-state">Log expenses to generate your category breakdown.</div>
      )}
    </div>
  );
}
