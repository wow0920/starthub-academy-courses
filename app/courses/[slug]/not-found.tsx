import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col justify-center items-center px-6 min-h-screen bg-white dark:bg-zinc-950">
      <div className="text-center">
        <p className="text-base font-semibold text-indigo-600 dark:text-indigo-400">404</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">Course not found</h1>
        <p className="mt-6 text-base leading-7 text-zinc-600 dark:text-zinc-400">Sorry, we couldn&apos;t find the course you&apos;re looking for.</p>
        <div className="flex gap-x-6 justify-center items-center mt-10">
          <Link
            href="/"
            className="px-6 py-3 text-sm font-semibold text-white bg-indigo-600 rounded-lg shadow-sm hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-2-2 focus-visible:outline-2-offset-2 focus-visible:outline-2-indigo-600"
          >
            Go back home
          </Link>
          <Link href="/courses" className="text-sm font-semibold text-zinc-900 dark:text-white">
            Browse courses <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
