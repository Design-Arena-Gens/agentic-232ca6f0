"use client";

import { nanoid } from "nanoid";
import { useMemo } from "react";
import { usePersistentState } from "@/hooks/usePersistentState";
import { Account, Budget, Goal, Transaction, TransactionType } from "@/types/finance";
import {
  FinanceSummary,
  calculateBudgetUsage,
  calculateGoalStatus,
  calculateSummary,
  buildCategorySummaries,
  generateMonthlySnapshots
} from "@/lib/finance";

const seedTransactions: Transaction[] = [
  {
    id: "tx-1",
    date: new Date().toISOString().slice(0, 10),
    description: "Paycheck",
    category: "Salary",
    amount: 4200,
    type: "income",
    account: "Checking"
  },
  {
    id: "tx-2",
    date: new Date().toISOString().slice(0, 10),
    description: "Rent",
    category: "Housing",
    amount: 1500,
    type: "expense",
    account: "Checking"
  },
  {
    id: "tx-3",
    date: new Date().toISOString().slice(0, 10),
    description: "Groceries",
    category: "Food",
    amount: 220,
    type: "expense",
    account: "Credit Card"
  },
  {
    id: "tx-4",
    date: new Date().toISOString().slice(0, 10),
    description: "Investment Contribution",
    category: "Investments",
    amount: 400,
    type: "expense",
    account: "Checking"
  }
];

const seedBudgets: Budget[] = [
  { id: "budget-1", category: "Housing", amount: 1500, spent: 0 },
  { id: "budget-2", category: "Food", amount: 600, spent: 0 },
  { id: "budget-3", category: "Transportation", amount: 250, spent: 0 },
  { id: "budget-4", category: "Lifestyle", amount: 300, spent: 0 }
];

const seedGoals: Goal[] = [
  {
    id: "goal-1",
    name: "Emergency Fund",
    targetAmount: 10000,
    currentAmount: 3500,
    deadline: new Date(new Date().getFullYear(), new Date().getMonth() + 6, 1).toISOString().slice(0, 10)
  },
  {
    id: "goal-2",
    name: "Vacation",
    targetAmount: 4000,
    currentAmount: 1200,
    deadline: new Date(new Date().getFullYear(), new Date().getMonth() + 4, 1).toISOString().slice(0, 10)
  }
];

const seedAccounts: Account[] = [
  { id: "acct-1", name: "Checking", type: "checking", balance: 2200 },
  { id: "acct-2", name: "High-Yield Savings", type: "savings", balance: 5400 },
  { id: "acct-3", name: "Brokerage", type: "investment", balance: 8600 },
  { id: "acct-4", name: "Credit Card", type: "credit", balance: -650 }
];

export interface FinanceData {
  transactions: Transaction[];
  budgets: Budget[];
  goals: Goal[];
  accounts: Account[];
  summary: FinanceSummary;
  netWorth: number;
  monthlySnapshots: ReturnType<typeof generateMonthlySnapshots>;
  categoryBreakdown: ReturnType<typeof buildCategorySummaries>;
  budgetUsage: Budget[];
  addTransaction: (input: {
    date: string;
    description: string;
    category: string;
    amount: number;
    type: TransactionType;
    account: string;
    notes?: string;
  }) => void;
  removeTransaction: (id: string) => void;
  addBudget: (input: { category: string; amount: number }) => void;
  addGoal: (input: { name: string; targetAmount: number; deadline?: string }) => void;
  updateGoalProgress: (id: string, amount: number) => void;
  addAccount: (input: { name: string; type: Account["type"]; balance: number }) => void;
  updateAccountBalance: (id: string, balance: number) => void;
  getGoalStatus: (goal: Goal) => { progress: number; status: "on-track" | "at-risk" };
}

export function useFinanceData(): FinanceData {
  const [transactions, setTransactions] = usePersistentState<Transaction[]>("pf.transactions", seedTransactions);
  const [budgets, setBudgets] = usePersistentState<Budget[]>("pf.budgets", seedBudgets);
  const [goals, setGoals] = usePersistentState<Goal[]>("pf.goals", seedGoals);
  const [accounts, setAccounts] = usePersistentState<Account[]>("pf.accounts", seedAccounts);

  const netWorth = useMemo(() => accounts.reduce((total, account) => total + account.balance, 0), [accounts]);

  const summary = useMemo(() => calculateSummary(transactions, accounts), [transactions, accounts]);
  const monthlySnapshots = useMemo(() => generateMonthlySnapshots(transactions), [transactions]);
  const categoryBreakdown = useMemo(() => buildCategorySummaries(transactions), [transactions]);
  const budgetUsage = useMemo(() => calculateBudgetUsage(budgets, transactions), [budgets, transactions]);

  const addTransaction: FinanceData["addTransaction"] = (input) => {
    setTransactions((prev) => [
      {
        id: nanoid(),
        ...input
      },
      ...prev
    ]);
    setAccounts((prev) =>
      prev.map((account) => {
        if (account.name !== input.account) {
          return account;
        }

        const delta = input.type === "income" ? input.amount : -input.amount;
        return { ...account, balance: account.balance + delta };
      })
    );
  };

  const removeTransaction: FinanceData["removeTransaction"] = (id) => {
    const toRemove = transactions.find((transaction) => transaction.id === id);
    if (!toRemove) {
      return;
    }

    setTransactions((prev) => prev.filter((transaction) => transaction.id !== id));

    setAccounts((prev) =>
      prev.map((account) => {
        if (account.name !== toRemove.account) {
          return account;
        }

        const delta = toRemove.type === "income" ? -toRemove.amount : toRemove.amount;
        return { ...account, balance: account.balance + delta };
      })
    );
  };

  const addBudget: FinanceData["addBudget"] = ({ category, amount }) => {
    setBudgets((prev) => [{ id: nanoid(), category, amount, spent: 0 }, ...prev]);
  };

  const addGoal: FinanceData["addGoal"] = ({ name, targetAmount, deadline }) => {
    setGoals((prev) => [
      {
        id: nanoid(),
        name,
        targetAmount,
        currentAmount: 0,
        deadline
      },
      ...prev
    ]);
  };

  const updateGoalProgress: FinanceData["updateGoalProgress"] = (id, amount) => {
    setGoals((prev) =>
      prev.map((goal) => (goal.id === id ? { ...goal, currentAmount: Math.max(0, Math.min(goal.targetAmount, amount)) } : goal))
    );
  };

  const addAccount: FinanceData["addAccount"] = ({ name, type, balance }) => {
    setAccounts((prev) => [{ id: nanoid(), name, type, balance }, ...prev]);
  };

  const updateAccountBalance: FinanceData["updateAccountBalance"] = (id, balance) => {
    setAccounts((prev) => prev.map((account) => (account.id === id ? { ...account, balance } : account)));
  };

  const getGoalStatus: FinanceData["getGoalStatus"] = (goal) => calculateGoalStatus(goal);

  return {
    transactions,
    budgets,
    goals,
    accounts,
    summary,
    netWorth,
    monthlySnapshots,
    categoryBreakdown,
    budgetUsage,
    addTransaction,
    removeTransaction,
    addBudget,
    addGoal,
    updateGoalProgress,
    addAccount,
    updateAccountBalance,
    getGoalStatus
  };
}
