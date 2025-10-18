"use client";

import { useMemo, useState } from "react";
import { useFinanceData } from "@/hooks/useFinanceData";
import { OverviewCards } from "@/components/OverviewCards";
import { CashFlowChart } from "@/components/CashFlowChart";
import { SpendingChart } from "@/components/SpendingChart";
import { TransactionForm } from "@/components/TransactionForm";
import { TransactionsTable } from "@/components/TransactionsTable";
import { BudgetList } from "@/components/BudgetList";
import { GoalsList } from "@/components/GoalsList";
import { AccountsList } from "@/components/AccountsList";

const perspectives = [
  { id: "overview", label: "Overview" },
  { id: "transactions", label: "Transactions" },
  { id: "planning", label: "Planning" }
] as const;

type Perspective = (typeof perspectives)[number]["id"];

export default function Home() {
  const {
    summary,
    netWorth,
    transactions,
    budgets,
    goals,
    accounts,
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
  } = useFinanceData();

  const [activePerspective, setActivePerspective] = useState<Perspective>("overview");

  const transactionsThisMonth = useMemo(() => {
    const currentMonth = new Date().toISOString().slice(0, 7);
    return transactions.filter((transaction) => transaction.date.startsWith(currentMonth)).length;
  }, [transactions]);

  const availableCategories = useMemo(
    () => Array.from(new Set([...transactions.map((t) => t.category), ...budgets.map((b) => b.category)])).sort(),
    [transactions, budgets]
  );

  const availableAccounts = useMemo(() => accounts.map((account) => account.name), [accounts]);

  const renderPerspective = () => {
    switch (activePerspective) {
      case "overview":
        return (
          <>
            <OverviewCards
              summary={summary}
              netWorth={netWorth}
              accounts={accounts.length}
              transactionsThisMonth={transactionsThisMonth}
            />
            <section className="grid cols-2">
              <CashFlowChart data={monthlySnapshots} />
              <SpendingChart data={categoryBreakdown} />
            </section>
            <section className="grid cols-2">
              <BudgetList budgets={budgetUsage} onAdd={addBudget} />
              <GoalsList goals={goals} onAddGoal={addGoal} onUpdateProgress={updateGoalProgress} getGoalStatus={getGoalStatus} />
            </section>
          </>
        );
      case "transactions":
        return (
          <>
            <TransactionForm onSubmit={addTransaction} availableCategories={availableCategories} availableAccounts={availableAccounts} />
            <TransactionsTable transactions={transactions} onRemove={removeTransaction} />
          </>
        );
      case "planning":
        return (
          <>
            <section className="grid cols-2">
              <AccountsList accounts={accounts} onAddAccount={addAccount} onUpdateBalance={updateAccountBalance} />
              <GoalsList goals={goals} onAddGoal={addGoal} onUpdateProgress={updateGoalProgress} getGoalStatus={getGoalStatus} />
            </section>
            <BudgetList budgets={budgetUsage} onAdd={addBudget} />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="segment">
      <div className="section-heading">
        <div>
          <h2 className="section-title">Command Center</h2>
          <p className="section-description">Monitor cash flow, adjust plans, and keep goals aligned.</p>
        </div>
        <div className="tabs" role="tablist">
          {perspectives.map((perspective) => (
            <button
              key={perspective.id}
              type="button"
              role="tab"
              className={`tab ${activePerspective === perspective.id ? "active" : ""}`}
              onClick={() => setActivePerspective(perspective.id)}
            >
              {perspective.label}
            </button>
          ))}
        </div>
      </div>
      {renderPerspective()}
    </div>
  );
}
