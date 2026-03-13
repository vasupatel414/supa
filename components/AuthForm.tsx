"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";

import { supabase } from "@/lib/supabaseClient";

type AuthFormProps = {
  mode: "login" | "register";
};

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const copy = useMemo(
    () =>
      mode === "login"
        ? {
            title: "Welcome back",
            subtitle: "Log in to review and manage your expenses.",
            button: "Log In",
            footerLabel: "Need an account?",
            footerLink: "/register",
            footerText: "Create one",
          }
        : {
            title: "Create account",
            subtitle: "Register with your email address to start tracking expenses.",
            button: "Register",
            footerLabel: "Already registered?",
            footerLink: "/login",
            footerText: "Log in",
          },
    [mode],
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    const trimmedEmail = email.trim().toLowerCase();

    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({
          email: trimmedEmail,
          password,
        });

        if (error) {
          throw error;
        }

        router.replace("/dashboard");
        router.refresh();
        return;
      }

      const { data, error } = await supabase.auth.signUp({
        email: trimmedEmail,
        password,
      });

      if (error) {
        throw error;
      }

      if (data.session) {
        router.replace("/dashboard");
        router.refresh();
        return;
      }

      setSuccessMessage(
        "Registration succeeded. If email confirmation is enabled in Supabase, confirm your email, then log in.",
      );
      router.push("/login");
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Unable to complete the request.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="panel w-full max-w-md overflow-hidden">
      <div className="border-b border-white/10 bg-white/[0.03] px-6 py-5 sm:px-8">
        <p className="text-xs uppercase tracking-[0.3em] text-emerald-300/80">
          Supabase Auth
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-white">{copy.title}</h1>
        <p className="mt-2 text-sm leading-6 text-slate-400">{copy.subtitle}</p>
      </div>

      <form className="space-y-5 px-6 py-6 sm:px-8 sm:py-8" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            className="field"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            type="password"
            className="field"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            minLength={6}
          />
        </div>

        {errorMessage ? (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {errorMessage}
          </div>
        ) : null}

        {successMessage ? (
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
            {successMessage}
          </div>
        ) : null}

        <button className="button-primary w-full" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Please wait..." : copy.button}
        </button>

        <p className="text-center text-sm text-slate-400">
          {copy.footerLabel}{" "}
          <Link
            className="font-medium text-emerald-300 hover:text-emerald-200"
            href={copy.footerLink}
          >
            {copy.footerText}
          </Link>
        </p>
      </form>
    </div>
  );
}
