"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import type { Expense } from "@/lib/types";

type ExpenseListProps = {
  expenses: Expense[];
};

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

export function ExpenseList({ expenses }: ExpenseListProps) {
  const router = useRouter();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleDelete(id: string) {
    setDeletingId(id);
    setErrorMessage("");

    try {
      const response = await fetch(`/api/expenses/${id}`, {
        method: "DELETE",
      });

      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error ?? "Unable to delete expense.");
      }

      router.refresh();
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Unable to delete expense.",
      );
    } finally {
      setDeletingId(null);
    }
  }

  if (!expenses.length) {
    return (
      <div className="rounded-3xl border border-dashed border-white/10 bg-white/[0.02] px-6 py-12 text-center">
        <p className="text-lg font-medium text-white">No expenses yet.</p>
        <p className="mt-2 text-sm text-slate-400">
          Use the form above to add your first expense.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {errorMessage ? (
        <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {errorMessage}
        </div>
      ) : null}

      <div className="overflow-hidden rounded-3xl border border-white/10">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-white/10">
            <thead className="bg-white/[0.03]">
              <tr className="text-left text-xs uppercase tracking-[0.2em] text-slate-400">
                <th className="px-4 py-4 font-medium">Title</th>
                <th className="px-4 py-4 font-medium">Category</th>
                <th className="px-4 py-4 font-medium">Date</th>
                <th className="px-4 py-4 font-medium">Amount</th>
                <th className="px-4 py-4 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 bg-slate-950/40">
              {expenses.map((expense) => (
                <tr key={expense.id} className="text-sm text-slate-200">
                  <td className="px-4 py-4 font-medium text-white">{expense.title}</td>
                  <td className="px-4 py-4">{expense.category}</td>
                  <td className="px-4 py-4">
                    {new Date(expense.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-4 py-4 text-emerald-300">
                    {formatCurrency(Number(expense.amount))}
                  </td>
                  <td className="px-4 py-4">
                    <button
                      type="button"
                      className="rounded-xl border border-red-400/20 bg-red-500/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-red-200 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-70"
                      onClick={() => handleDelete(expense.id)}
                      disabled={deletingId === expense.id}
                    >
                      {deletingId === expense.id ? "Deleting" : "Delete"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
