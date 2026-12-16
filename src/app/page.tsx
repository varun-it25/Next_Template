import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 p-6">
      <h1 className="text-2xl font-semibold">Home Page</h1>
      <div className="flex gap-3">
        <Link
          href="/auth/signin"
          className="px-4 py-2 rounded-md bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-sm font-medium"
        >
          Sign In
        </Link>
        <Link
          href="/auth/signup"
          className="px-4 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 text-sm font-medium"
        >
          Sign Up
        </Link>
      </div>
    </main>
  );
}