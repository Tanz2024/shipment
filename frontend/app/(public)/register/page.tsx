"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api/client";

type RegisterResponse = {
  ok: boolean;
  user: { username: string; role: string };
};

export default function RegisterPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await apiFetch<RegisterResponse>("/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      router.push("/login");
    } catch (err) {
      setError("Registration failed. Try a different username.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-4xl items-center px-6 py-16">
      <div className="grid w-full gap-8 rounded-3xl border border-slate-200 bg-white p-10 md:grid-cols-2">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Register</p>
          <h1 className="font-heading text-4xl font-semibold text-slate-900">Create your account</h1>
          <p className="text-sm text-slate-600">
            Register a customer account to create shipments and track deliveries.
          </p>
          <p className="text-sm text-slate-600">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-slate-900">
              Sign in
            </Link>
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-6">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Account</p>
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
              onClick={handleRegister}
              disabled={isLoading}
              className="w-full rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white"
            >
              {isLoading ? "Creating..." : "Create account"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
