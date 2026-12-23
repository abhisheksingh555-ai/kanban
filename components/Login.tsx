import Link from "next/link";

export default function Login() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="flex flex-col gap-4 p-8 rounded-lg shadow-lg w-80">
        <h1 className="text-2xl font-bold text-center">Login</h1>

        <div className="flex flex-col gap-2">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="Enter your Email..."
            className="border p-2 rounded"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter your Password..."
            className="border p-2 rounded"
          />
        </div>

        <button className="bg-amber-400 p-2 rounded hover:bg-amber-500">
          Login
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
      </div>
    </div>
  );
}