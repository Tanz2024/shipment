"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api/client";

type LoginResponse = {
  ok: boolean;
  user: { username: string; role: string };
};

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await apiFetch<LoginResponse>("/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const role = result.user.role === "Admin" ? "admin" : "user";
      document.cookie = `role=${role}; path=/`;
      router.push(role === "admin" ? "/admin" : "/portal");
    } catch (err) {
      setError("Invalid username or password.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-4xl items-center px-6 py-16">
      <div className="grid w-full gap-8 rounded-3xl border border-slate-200 bg-white p-10 md:grid-cols-2">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Login</p>
          <h1 className="font-heading text-4xl font-semibold text-slate-900">Sign in to your workspace</h1>
          <p className="text-sm text-slate-600">
            Use your credentials to access the customer portal or admin control center.
          </p>
          <p className="text-sm text-slate-600">
            Need an account?{" "}
            <Link href="/register" className="font-semibold text-slate-900">
              Register
            </Link>
          </p>
        </div>
        <div className="grid gap-4">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-6">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Credentials</p>
            <div className="mt-4 space-y-3">
              <input
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
                placeholder="Username"
              />
              <input
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                type="password"
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
                placeholder="Password"
              />
              {error ? <p className="text-xs text-red-600">{error}</p> : null}
              <button
                onClick={handleLogin}
                disabled={isLoading}
                className="w-full rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white"
              >
                {isLoading ? "Signing in..." : "Sign in"}
              </button>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-900 px-6 py-6 text-white">
            <p className="text-xs uppercase tracking-[0.3em] text-white/60">Access</p>
            <p className="mt-2 font-heading text-2xl">Admin or customer</p>
            <p className="mt-2 text-sm text-white/70">
              Admin users land in the ops control center. Customers land in the shipping portal.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
