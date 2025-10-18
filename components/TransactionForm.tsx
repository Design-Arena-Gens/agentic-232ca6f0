"use client";

import { useState } from "react";
import { TransactionType } from "@/types/finance";

interface TransactionFormProps {
  onSubmit: (input: {
    date: string;
    description: string;
    category: string;
    amount: number;
    type: TransactionType;
    account: string;
    notes?: string;
  }) => void;
  availableCategories: string[];
  availableAccounts: string[];
}

export function TransactionForm({ onSubmit, availableCategories, availableAccounts }: TransactionFormProps) {
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [account, setAccount] = useState(availableAccounts[0] ?? "");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [type, setType] = useState<TransactionType>("expense");
  const [notes, setNotes] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!description.trim() || !category.trim() || !amount || !account) {
      return;
    }

    const numericAmount = Number(amount);
    if (Number.isNaN(numericAmount) || numericAmount <= 0) {
      return;
    }

    onSubmit({
      date,
      description: description.trim(),
      category: category.trim(),
      amount: numericAmount,
      type,
      account,
      notes: notes.trim() || undefined
    });

    setDescription("");
    setAmount("");
    setNotes("");
  };

  return (
    <div className="glass-card">
      <div className="card-heading">
        <div>
          <h3 className="card-title">Log Transaction</h3>
          <p className="card-subtitle">Capture personal cash flow as it happens</p>
        </div>
      </div>

      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-grid full">
          <div className="form-group">
            <label htmlFor="transaction-type">Type</label>
            <select
              id="transaction-type"
              className="input"
              value={type}
              onChange={(event) => setType(event.target.value as TransactionType)}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="transaction-date">Date</label>
            <input
              id="transaction-date"
              className="input"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="transaction-description">Description</label>
            <input
              id="transaction-description"
              className="input"
              placeholder="e.g. Grocery run"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="transaction-category">Category</label>
            <input
              id="transaction-category"
              className="input"
              list="transaction-category-options"
              placeholder="e.g. Food"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            />
            <datalist id="transaction-category-options">
              {availableCategories.map((label) => (
                <option key={label} value={label} />
              ))}
            </datalist>
          </div>
          <div className="form-group">
            <label htmlFor="transaction-amount">Amount</label>
            <input
              id="transaction-amount"
              className="input"
              type="number"
              inputMode="decimal"
              placeholder="0.00"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="transaction-account">Account</label>
            <select
              id="transaction-account"
              className="input"
              value={account}
              onChange={(event) => setAccount(event.target.value)}
            >
              {availableAccounts.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="transaction-notes">Notes</label>
          <textarea
            id="transaction-notes"
            className="input"
            rows={3}
            placeholder="Capture additional context"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
          />
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button className="button" type="submit">
            Save Transaction
          </button>
        </div>
      </form>
    </div>
  );
}
