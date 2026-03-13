import { NextResponse } from "next/server";

import { createClient } from "@/lib/supabase/server";

type AddExpensePayload = {
  amount: number | string;
  category: string;
  date: string;
  title: string;
};

export async function POST(request: Request) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as Partial<AddExpensePayload>;
  const title = body.title?.trim();
  const category = body.category?.trim();
  const date = body.date;
  const amount = Number(body.amount);

  if (!title || !category || !date || Number.isNaN(Date.parse(date))) {
    return NextResponse.json(
      { error: "Title, category, and a valid date are required." },
      { status: 400 },
    );
  }

  if (!Number.isFinite(amount) || amount <= 0) {
    return NextResponse.json(
      { error: "Amount must be a number greater than zero." },
      { status: 400 },
    );
  }

  const { data, error } = await supabase
    .from("expenses")
    .insert([
      {
        user_id: user.id,
        title,
        amount,
        category,
        date,
      },
    ])
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ expense: data }, { status: 201 });
}
