import Link from "next/link";

export default function Regsiter() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="flex flex-col gap-4 p-8 rounded-lg shadow-lg w-80">
        <h1 className="text-2xl font-bold text-center">Regsiter</h1>

        <div className="flex flex-col gap-2">
          <label htmlFor="text">Name</label>
          <input
            id="name"
            type="name"
            placeholder="Enter your Name..."
            className="border p-2 rounded"
          />
        </div>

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
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-blue-500 hover:underline font-semibold"
          >
            Sign in 
          </Link>
        </footer>
      </div>
    </div>
  );
}