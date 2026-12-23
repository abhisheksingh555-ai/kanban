
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { authService } from "@/features/services/auth.service";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await authService.login({
        email,
        password,
      });

      if (response.success) {
        // We'll connect this token to AuthContext next.
        console.log("User:", response.data.user);
        console.log("Access token:", response.data.accessToken);

        router.push("/dashboard");
      }
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <form
        onSubmit={handleLogin}
        className="flex flex-col gap-4 p-8 rounded-lg shadow-lg w-80"
      >
        <h1 className="text-2xl font-bold text-center">
          Login
        </h1>

        <div className="flex flex-col gap-2">
          <label htmlFor="email">Email</label>

          <input
            id="email"
            type="email"
            placeholder="Enter your Email..."
            className="border p-2 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="password">Password</label>

          <input
            id="password"
            type="password"
            placeholder="Enter your Password..."
            className="border p-2 rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </div>

        {error && (
          <p className="text-red-500 text-sm" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="bg-amber-400 p-2 rounded hover:bg-amber-500 disabled:opacity-50"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <footer className="text-center text-sm">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="text-blue-500 hover:underline font-semibold"
          >
            Sign up
          </Link>
        </footer>
      </form>
    </div>
  );
}
