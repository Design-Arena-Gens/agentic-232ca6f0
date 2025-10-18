"use client";

import { useState } from "react";
import { Account } from "@/types/finance";

interface AccountsListProps {
  accounts: Account[];
  onAddAccount: (input: { name: string; type: Account["type"]; balance: number }) => void;
  onUpdateBalance: (id: string, balance: number) => void;
}

const typeLabels: Record<Account["type"], string> = {
  cash: "Cash",
  checking: "Checking",
  savings: "Savings",
  credit: "Credit",
  investment: "Investment"
};

export function AccountsList({ accounts, onAddAccount, onUpdateBalance }: AccountsListProps) {
  const [name, setName] = useState("");
  const [type, setType] = useState<Account["type"]>("checking");
  const [balance, setBalance] = useState("");

  const handleAdd = () => {
    if (!name.trim() || !balance) {
      return;
    }

    const numericBalance = Number(balance);
    if (Number.isNaN(numericBalance)) {
      return;
    }

    onAddAccount({ name: name.trim(), type, balance: numericBalance });
    setName("");
    setBalance("");
  };

  return (
    <div className="glass-card">
      <div className="card-heading">
        <div>
          <h3 className="card-title">Accounts</h3>
          <p className="card-subtitle">Track balances across cash, credit, and investments</p>
        </div>
      </div>

      <div className="form-grid full">
        <div className="form-group">
          <label htmlFor="account-name">Account Name</label>
          <input
            id="account-name"
            className="input"
            placeholder="e.g. Ally Savings"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="account-type">Type</label>
          <select
            id="account-type"
            className="input"
            value={type}
            onChange={(event) => setType(event.target.value as Account["type"])}
          >
            {Object.entries(typeLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="account-balance">Balance</label>
          <input
            id="account-balance"
            className="input"
            type="number"
            inputMode="decimal"
            value={balance}
            onChange={(event) => setBalance(event.target.value)}
          />
        </div>
        <div className="form-group" style={{ alignItems: "flex-end" }}>
          <button className="button secondary" type="button" onClick={handleAdd}>
            Add Account
          </button>
        </div>
      </div>

      <div className="list">
        {accounts.length ? (
          accounts.map((account) => (
            <div key={account.id} className="list-item">
              <div>
                <strong>{account.name}</strong>
                <p className="meta">{typeLabels[account.type]}</p>
              </div>
              <div>
                <input
                  className="input"
                  type="number"
                  inputMode="decimal"
                  defaultValue={account.balance}
                  onBlur={(event) => {
                    const value = Number(event.target.value);
                    if (Number.isNaN(value)) {
                      return;
                    }
                    onUpdateBalance(account.id, value);
                  }}
                  style={{ width: "120px" }}
                />
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state">Link your accounts to visualize your total net worth.</div>
        )}
      </div>
    </div>
  );
}
