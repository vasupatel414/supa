import { redirect } from "next/navigation";

import { ExpenseForm } from "@/components/ExpenseForm";
import { ExpenseList } from "@/components/ExpenseList";
import { Navbar } from "@/components/Navbar";
import { createClient } from "@/lib/supabase/server";
import type { Expense } from "@/lib/types";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

export default async function DashboardPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data, error } = await supabase
    .from("expenses")
    .select("*")
    .eq("user_id", user.id)
    .order("date", { ascending: false })
    .order("created_at", { ascending: false });

  const expenses = (data ?? []) as Expense[];
  const totalExpenses = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0,
  );

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <Navbar email={user.email ?? "Signed in"} />

        <section className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="panel p-6 sm:p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-300/80">
              Expense Overview
            </p>
            <div className="mt-5 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-3xl font-semibold text-white sm:text-4xl">
                  Personal Expense Tracker
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
                  Record daily spending, review your categories, and keep the
                  dashboard scoped to your own Supabase account.
                </p>
              </div>
              <div className="rounded-3xl border border-emerald-400/30 bg-emerald-500/10 px-5 py-4">
                <p className="text-xs uppercase tracking-[0.25em] text-emerald-200/80">
                  Total Expenses
                </p>
                <p className="mt-2 text-3xl font-semibold text-emerald-300">
                  {formatCurrency(totalExpenses)}
                </p>
              </div>
            </div>
          </div>

          <ExpenseForm />
        </section>

        <section className="panel p-6 sm:p-8">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-white">Your Expenses</h2>
              <p className="text-sm text-slate-400">
                {error
                  ? "There was a problem loading your expenses."
                  : `${expenses.length} expense${expenses.length === 1 ? "" : "s"} recorded.`}
              </p>
            </div>
          </div>

          {error ? (
            <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {error.message}
            </div>
          ) : (
            <ExpenseList expenses={expenses} />
          )}
        </section>
      </div>
    </main>
  );
}
