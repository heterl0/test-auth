"use client";

import { useAuthActions } from "@/context/useAuthActions";
import { useAuthValues } from "@/context/useAuthValues";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";

export default function Home() {
  const router = useRouter();
  const { setToken, setUser } = useAuthActions();
  const { token } = useAuthValues();
  const [username, setUsername] = useState("test");
  const [password, setPassword] = useState("test123@");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setError(null);

    try {
      const response = await fetch("/api/v1/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error ?? "Login failed");
      }

      setToken(data.token);
      setUser({ name: username });
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error ? err.message : "Something went wrong. Try again."
      );
    }
  };

  useEffect(() => {
    if (token) {
      router.push("/dashboard");
    }
  }, [token, router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-12 font-sans text-zinc-900">
      <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 shadow-lg">
        <header className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-500">
            Demo Auth
          </p>
          <h1 className="mt-2 text-3xl font-semibold">Sign in</h1>
          <p className="mt-2 text-sm text-zinc-500">
            Use the mock credentials to test the API route.
          </p>
        </header>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-zinc-700">
              Username
            </label>
            <input
              className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-base outline-none transition focus:border-black focus:ring-2 focus:ring-black/20"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-zinc-700">
              Password
            </label>
            <input
              className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-base outline-none transition focus:border-black focus:ring-2 focus:ring-black/20"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="flex w-full items-center justify-center rounded-xl bg-black px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-400"
          >
            {status === "loading" ? "Signing in..." : "Sign in"}
          </button>
        </form>

        {status === "error" && error && (
          <p className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
