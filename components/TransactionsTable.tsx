"use client";

import { format } from "date-fns";
import { Transaction } from "@/types/finance";

interface TransactionsTableProps {
  transactions: Transaction[];
  onRemove: (id: string) => void;
}

export function TransactionsTable({ transactions, onRemove }: TransactionsTableProps) {
  return (
    <div className="glass-card">
      <div className="card-heading">
        <div>
          <h3 className="card-title">Recent Activity</h3>
          <p className="card-subtitle">A live feed of your latest transactions</p>
        </div>
      </div>
      {transactions.length ? (
        <div style={{ overflowX: "auto" }}>
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Account</th>
                <th>Amount</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {transactions.slice(0, 10).map((transaction) => (
                <tr key={transaction.id}>
                  <td>{format(new Date(transaction.date), "MMM d, yyyy")}</td>
                  <td>{transaction.description}</td>
                  <td>{transaction.category}</td>
                  <td>{transaction.account}</td>
                  <td className={transaction.type === "income" ? "income" : "expense"}>
                    {transaction.type === "income" ? "+" : "-"}${transaction.amount.toLocaleString()}
                  </td>
                  <td>
                    <button className="button secondary" type="button" onClick={() => onRemove(transaction.id)}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">Track your first transaction to bring this dashboard to life.</div>
      )}
    </div>
  );
}
