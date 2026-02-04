import Link from "next/link";
import Image from "next/image";
import { LuStar } from "react-icons/lu";
import { courses } from "@/lib/data/courses";

export default function Home() {
  return (
    <div className="min-h-screen from-indigo-50 via-white to-purple-50 bg-linear-to-br dark:from-zinc-950 dark:via-zinc-900 dark:to-indigo-950">
      <main className="px-6 py-24 mx-auto max-w-7xl sm:py-32 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-6xl">StartHub Academy</h1>
          <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Master cutting-edge technologies with industry experts. Browse our collection of premium courses.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 mx-auto mt-16 max-w-2xl lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {courses.map((course) => (
            <Link
              key={course.id}
              href={`/courses/${course.slug}`}
              className="flex overflow-hidden flex-col bg-white rounded-2xl border shadow-lg transition-all group border-zinc-200 hover:shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="overflow-hidden relative w-full h-48 bg-zinc-100 dark:bg-zinc-800">
                <Image
                  src={course.thumbnail}
                  alt={course.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="flex flex-col flex-1 p-6">
                <div className="flex gap-2 items-center mb-2">
                  <span className="inline-flex items-center rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
                    {course.category}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-medium text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">
                    {course.level}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-zinc-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                  {course.title}
                </h2>
                <p className="flex-1 mt-3 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3">{course.description}</p>
                <div className="flex justify-between items-center pt-4 mt-4 border-t border-zinc-200 dark:border-zinc-800">
                  <div className="flex gap-1 items-center">
                    <LuStar className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-sm font-semibold text-zinc-900 dark:text-white">{course.rating}</span>
                    <span className="text-sm text-zinc-500 dark:text-zinc-400">({course.reviewCount.toLocaleString()})</span>
                  </div>
                  <span className="text-lg font-bold text-zinc-900 dark:text-white">${course.price}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
