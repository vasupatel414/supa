"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

const CATEGORY_OPTIONS = [
  "Food",
  "Transport",
  "Shopping",
  "Bills",
  "Health",
  "Entertainment",
  "Other",
];

const today = new Date().toISOString().split("T")[0];

export function ExpenseForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(CATEGORY_OPTIONS[0]);
  const [date, setDate] = useState(today);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/expenses/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          amount,
          category,
          date,
        }),
      });

      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error ?? "Unable to add expense.");
      }

      setTitle("");
      setAmount("");
      setCategory(CATEGORY_OPTIONS[0]);
      setDate(today);
      router.refresh();
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Unable to add expense.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="panel p-6 sm:p-8">
      <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">
        Add Expense
      </p>
      <h2 className="mt-3 text-2xl font-semibold text-white">
        Capture a new expense
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-400">
        Save a title, amount, category, and date. New entries will appear in
        your dashboard immediately after submission.
      </p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200" htmlFor="title">
            Title
          </label>
          <input
            id="title"
            className="field"
            placeholder="Groceries"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-200" htmlFor="amount">
              Amount
            </label>
            <input
              id="amount"
              type="number"
              step="0.01"
              min="0.01"
              className="field"
              placeholder="0.00"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <label
              className="text-sm font-medium text-slate-200"
              htmlFor="category"
            >
              Category
            </label>
            <select
              id="category"
              className="field"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {CATEGORY_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200" htmlFor="date">
            Date
          </label>
          <input
            id="date"
            type="date"
            className="field"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            required
          />
        </div>

        {errorMessage ? (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {errorMessage}
          </div>
        ) : null}

        <button className="button-primary w-full" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Add Expense"}
        </button>
      </form>
    </section>
  );
}
