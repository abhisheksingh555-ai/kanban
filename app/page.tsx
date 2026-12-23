import Link from "next/link";

export default function Home() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <Link
        href="/login"
        className="bg-amber-400 p-5 rounded m-2.5 hover:bg-amber-500"
      >
        Login
      </Link>
    </div>
  );
}