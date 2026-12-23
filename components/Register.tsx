
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { authService } from "@/features/services/auth.service";

export default function Register() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await authService.register({
        name,
        email,
        password,
      });

      if (response.success) {
        setSuccess(response.message || "Registration successful!");

        // Redirect to login after successful registration
        router.push("/login");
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
        onSubmit={handleRegister}
        className="flex flex-col gap-4 p-8 rounded-lg shadow-lg w-80"
      >
        <h1 className="text-2xl font-bold text-center">
          Register
        </h1>

        <div className="flex flex-col gap-2">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            placeholder="Enter your Name..."
            className="border p-2 rounded"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            required
          />
        </div>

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
            autoComplete="new-password"
            required
          />
        </div>

        {error && (
          <p className="text-red-500 text-sm" role="alert">
            {error}
          </p>
        )}

        {success && (
          <p className="text-green-600 text-sm" role="status">
            {success}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="bg-amber-400 p-2 rounded hover:bg-amber-500 disabled:opacity-50"
        >
          {loading ? "Registering..." : "Register"}
        </button>

        <footer className="text-center text-sm">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-blue-500 hover:underline font-semibold"
          >
            Sign in
          </Link>
        </footer>
      </form>
    </div>
  );
}
