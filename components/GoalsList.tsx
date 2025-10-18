"use client";

import { useState } from "react";
import { Goal } from "@/types/finance";

interface GoalsListProps {
  goals: Goal[];
  onAddGoal: (input: { name: string; targetAmount: number; deadline?: string }) => void;
  onUpdateProgress: (id: string, amount: number) => void;
  getGoalStatus: (goal: Goal) => { progress: number; status: "on-track" | "at-risk" };
}

export function GoalsList({ goals, onAddGoal, onUpdateProgress, getGoalStatus }: GoalsListProps) {
  const [name, setName] = useState("");
  const [target, setTarget] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleAdd = () => {
    if (!name.trim() || !target) {
      return;
    }

    const numericTarget = Number(target);
    if (Number.isNaN(numericTarget) || numericTarget <= 0) {
      return;
    }

    onAddGoal({
      name: name.trim(),
      targetAmount: numericTarget,
      deadline: deadline || undefined
    });

    setName("");
    setTarget("");
    setDeadline("");
  };

  return (
    <div className="glass-card">
      <div className="card-heading">
        <div>
          <h3 className="card-title">Savings Goals</h3>
          <p className="card-subtitle">Track how close you are to the milestones that matter</p>
        </div>
      </div>

      <div className="form-grid full">
        <div className="form-group">
          <label htmlFor="goal-name">Goal Name</label>
          <input
            id="goal-name"
            className="input"
            placeholder="e.g. Home Down Payment"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="goal-target">Target Amount ($)</label>
          <input
            id="goal-target"
            className="input"
            type="number"
            inputMode="decimal"
            value={target}
            onChange={(event) => setTarget(event.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="goal-deadline">Deadline</label>
          <input
            id="goal-deadline"
            className="input"
            type="date"
            value={deadline}
            onChange={(event) => setDeadline(event.target.value)}
          />
        </div>
        <div className="form-group" style={{ alignItems: "flex-end" }}>
          <button className="button" type="button" onClick={handleAdd}>
            Add Goal
          </button>
        </div>
      </div>

      <div className="list">
        {goals.length ? (
          goals.map((goal) => {
            const { progress, status } = getGoalStatus(goal);
            const statusClass = status === "on-track" ? "status-on-track" : "status-at-risk";

            return (
              <div key={goal.id} className="list-item" style={{ flexDirection: "column", alignItems: "stretch", gap: "1rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <strong>{goal.name}</strong>
                    <p className="meta">
                      ${goal.currentAmount.toLocaleString()} of ${goal.targetAmount.toLocaleString()} saved
                    </p>
                  </div>
                  <span className={`status-pill ${statusClass}`}>{progress}%</span>
                </div>
                <div className="progress-bar">
                  <span style={{ width: `${progress}%` }} />
                </div>
                <div className="form-grid full">
                  <div className="form-group">
                    <label htmlFor={`goal-progress-${goal.id}`}>Update Progress ($)</label>
                    <input
                      id={`goal-progress-${goal.id}`}
                      className="input"
                      type="number"
                      inputMode="decimal"
                      defaultValue={goal.currentAmount}
                      onBlur={(event) => {
                        const value = Number(event.target.value);
                        if (Number.isNaN(value)) {
                          return;
                        }
                        onUpdateProgress(goal.id, value);
                      }}
                    />
                  </div>
                  <div className="form-group">
                    <label>Status</label>
                    <span className="pill">
                      {status === "on-track" ? "On Track" : "Needs Attention"}
                      {goal.deadline ? ` · Due ${goal.deadline}` : ""}
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="empty-state">Set your next savings win and watch the progress.</div>
        )}
      </div>
    </div>
  );
}
