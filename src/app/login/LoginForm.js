"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);
    if (signInError) {
      setError("Email atau password salah.");
      return;
    }

    router.replace("/admin");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      <div>
        <label htmlFor="email" className="block text-sm text-text-secondary">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="mt-2 w-full border border-subtle bg-background px-3 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
        />
      </div>
      <div>
        <label htmlFor="password" className="block text-sm text-text-secondary">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="mt-2 w-full border border-subtle bg-background px-3 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
        />
      </div>
      {error ? <p role="alert" className="text-sm text-primary">{error}</p> : null}
      <button
        type="submit"
        disabled={loading}
        className="w-full border border-primary bg-primary px-4 py-3 text-sm font-medium text-background transition-colors duration-200 hover:bg-transparent hover:text-primary disabled:opacity-50"
      >
        {loading ? "Memproses..." : "Masuk"}
      </button>
    </form>
  );
}
