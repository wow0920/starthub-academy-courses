export default function Loading() {
  return (
    <div className="min-h-screen from-indigo-50 via-white to-purple-50 bg-linear-to-br dark:from-zinc-900 dark:via-zinc-900 dark:to-indigo-950">
      {/* Back Button Skeleton */}
      <div className="from-indigo-50 via-white to-purple-50 bg-linear-to-br dark:from-zinc-900 dark:via-zinc-900 dark:to-indigo-950">
        <div className="px-6 pt-6 mx-auto max-w-7xl lg:px-8">
          <div className="w-32 h-5 rounded animate-pulse bg-zinc-200 dark:bg-zinc-800"></div>
        </div>
      </div>

      {/* Hero Skeleton */}
      <section className="animate-pulse">
        <div className="px-6 pt-8 pb-16 mx-auto max-w-7xl lg:px-8 lg:pb-24 lg:pt-12">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col justify-center">
              <div className="flex gap-3 items-center mb-4">
                <div className="w-24 h-6 rounded-full bg-zinc-200 dark:bg-zinc-800"></div>
                <div className="w-24 h-6 rounded-full bg-zinc-200 dark:bg-zinc-800"></div>
              </div>
              <div className="w-full h-12 rounded bg-zinc-200 dark:bg-zinc-800"></div>
              <div className="mt-4 w-4/5 h-12 rounded bg-zinc-200 dark:bg-zinc-800"></div>
              <div className="mt-6 space-y-2">
                <div className="w-full h-4 rounded bg-zinc-200 dark:bg-zinc-800"></div>
                <div className="w-full h-4 rounded bg-zinc-200 dark:bg-zinc-800"></div>
                <div className="w-3/4 h-4 rounded bg-zinc-200 dark:bg-zinc-800"></div>
              </div>
              <div className="flex gap-6 mt-8">
                <div className="w-32 h-4 rounded bg-zinc-200 dark:bg-zinc-800"></div>
                <div className="w-32 h-4 rounded bg-zinc-200 dark:bg-zinc-800"></div>
              </div>
              <div className="flex gap-4 mt-10">
                <div className="w-40 h-14 rounded-lg bg-zinc-200 dark:bg-zinc-800"></div>
                <div className="w-40 h-14 rounded-lg bg-zinc-200 dark:bg-zinc-800"></div>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl aspect-video bg-zinc-200 dark:bg-zinc-800"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Skeleton */}
      <section className="py-16 bg-white dark:bg-zinc-950">
        <div className="px-6 mx-auto max-w-7xl lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">
            <div className="animate-pulse lg:col-span-2">
              <div className="w-48 h-8 rounded bg-zinc-200 dark:bg-zinc-800"></div>
              <div className="mt-6 space-y-4">
                <div className="w-full h-4 rounded bg-zinc-200 dark:bg-zinc-800"></div>
                <div className="w-full h-4 rounded bg-zinc-200 dark:bg-zinc-800"></div>
                <div className="w-4/5 h-4 rounded bg-zinc-200 dark:bg-zinc-800"></div>
              </div>
            </div>
            <div className="animate-pulse lg:col-span-1">
              <div className="h-64 rounded-2xl bg-zinc-200 dark:bg-zinc-800"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
