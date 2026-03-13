"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { supabase } from "@/lib/supabaseClient";

type NavbarProps = {
  email: string;
};

export function Navbar({ email }: NavbarProps) {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function handleLogout() {
    setIsSigningOut(true);

    try {
      await supabase.auth.signOut();
      router.replace("/login");
      router.refresh();
    } finally {
      setIsSigningOut(false);
    }
  }

  return (
    <header className="panel flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
          Signed in as
        </p>
        <p className="mt-2 text-lg font-semibold text-white">{email}</p>
      </div>

      <button
        type="button"
        className="button-secondary"
        onClick={handleLogout}
        disabled={isSigningOut}
      >
        {isSigningOut ? "Logging out..." : "Logout"}
      </button>
    </header>
  );
}
