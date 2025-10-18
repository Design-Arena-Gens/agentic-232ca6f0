"use client";

import { useMemo, useState } from "react";
import { Budget } from "@/types/finance";

interface BudgetListProps {
  budgets: Budget[];
  onAdd: (input: { category: string; amount: number }) => void;
}

export function BudgetList({ budgets, onAdd }: BudgetListProps) {
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");

  const sortedBudgets = useMemo(() => [...budgets].sort((a, b) => b.amount - a.amount), [budgets]);

  const handleAdd = () => {
    if (!category.trim() || !amount) {
      return;
    }
    const numericAmount = Number(amount);
    if (Number.isNaN(numericAmount) || numericAmount <= 0) {
      return;
    }
    onAdd({ category: category.trim(), amount: numericAmount });
    setCategory("");
    setAmount("");
  };

  return (
    <div className="glass-card">
      <div className="card-heading">
        <div>
          <h3 className="card-title">Budget Health</h3>
          <p className="card-subtitle">Stay mindful of your monthly allocations</p>
        </div>
      </div>

      <div className="form-grid full">
        <div className="form-group">
          <label htmlFor="budget-category">Category</label>
          <input
            id="budget-category"
            className="input"
            placeholder="e.g. Dining Out"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="budget-amount">Monthly Budget ($)</label>
          <input
            id="budget-amount"
            className="input"
            type="number"
            inputMode="decimal"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
        </div>
        <div className="form-group" style={{ alignItems: "flex-end" }}>
          <button className="button" type="button" onClick={handleAdd}>
            Add Budget
          </button>
        </div>
      </div>

      <div className="list">
        {sortedBudgets.length ? (
          sortedBudgets.map((budget) => {
            const usage = Math.min(100, Math.round((budget.spent / budget.amount) * 100));
            const statusClass = usage > 90 ? "status-at-risk" : "status-on-track";

            return (
              <div key={budget.id} className="list-item">
                <div>
                  <strong>{budget.category}</strong>
                  <p className="meta">
                    ${budget.spent.toLocaleString()} of ${budget.amount.toLocaleString()} spent
                  </p>
                  <div className="progress-bar">
                    <span style={{ width: `${usage}%` }} />
                  </div>
                </div>
                <span className={`status-pill ${statusClass}`}>{usage}%</span>
              </div>
            );
          })
        ) : (
          <div className="empty-state">Create budgets to keep spending intentional.</div>
        )}
      </div>
    </div>
  );
}
