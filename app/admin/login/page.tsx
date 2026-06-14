"use client";

import { FormEvent, useState } from "react";
import { Lock, Loader2 } from "lucide-react";

export default function AdminLoginPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const formData = new FormData(event.currentTarget);
    const password = String(formData.get("password") || "");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Login failed");
      }

      window.location.href = "/admin/bookings";
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Unable to login"
      );
    }
  }

  return (
    <main className="min-h-[calc(100vh-160px)] py-24">
      <div className="container-soft">
        <div className="mx-auto max-w-md rounded-[3rem] bg-white p-8 soft-shadow md:p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E7D1C6]">
            <Lock className="text-[#9C7B6A]" />
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#9C7B6A]">
              Owner Area
            </p>
            <h1 className="mt-3 font-serif text-4xl font-semibold text-[#1F1F1F]">
              Admin Login
            </h1>
            <p className="mt-3 text-sm leading-6 text-[#1F1F1F]/60">
              Enter the salon admin password to manage booking requests.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8">
            <label
              htmlFor="password"
              className="text-sm font-semibold text-[#1F1F1F]"
            >
              Password
            </label>

            <input
              id="password"
              name="password"
              type="password"
              required
              className="mt-2 w-full rounded-2xl border border-[#9C7B6A]/20 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#9C7B6A]"
            />

            <button
              type="submit"
              disabled={status === "loading"}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1F1F1F] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#9C7B6A] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "loading" ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Logging in
                </>
              ) : (
                "Login"
              )}
            </button>

            {status === "error" && (
              <div className="mt-5 rounded-2xl bg-red-50 p-4 text-sm text-red-800">
                {errorMessage}
              </div>
            )}
          </form>
        </div>
      </div>
    </main>
  );
}