import { Course } from "@/lib/types/course";
import Image from "next/image";
import { LuStar, LuUsers, LuClock, LuPlay } from "react-icons/lu";

interface CourseHeroProps {
  course: Course;
}

export function CourseHero({ course }: CourseHeroProps) {
  return (
    <section className="from-indigo-50 via-white to-purple-50 bg-linear-to-br dark:from-zinc-900 dark:via-zinc-900 dark:to-indigo-950">
      <div className="px-6 pt-8 pb-16 mx-auto max-w-7xl lg:px-8 lg:pb-24 lg:pt-12">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Column - Course Info */}
          <div className="flex flex-col justify-center">
            <div className="flex gap-3 items-center mb-4">
              <span className="inline-flex items-center px-3 py-1 text-sm font-medium text-indigo-700 bg-indigo-100 rounded-full dark:bg-indigo-900/30 dark:text-indigo-300">
                {course.category}
              </span>
              <span className="inline-flex items-center px-3 py-1 text-sm font-medium text-purple-700 bg-purple-100 rounded-full dark:bg-purple-900/30 dark:text-purple-300">
                {course.level}
              </span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl">{course.title}</h1>

            <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-300">{course.longDescription}</p>

            <div className="flex flex-wrap gap-6 items-center mt-8 text-sm text-zinc-600 dark:text-zinc-400">
              <div className="flex gap-2 items-center">
                <LuStar className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <span className="font-semibold text-zinc-900 dark:text-white">{course.rating}</span>
                <span>({course.reviewCount.toLocaleString()} reviews)</span>
              </div>

              <div className="flex gap-2 items-center">
                <LuUsers className="w-5 h-5" />
                <span>{course.enrollmentCount.toLocaleString()} enrolled</span>
              </div>

              <div className="flex gap-2 items-center">
                <LuClock className="w-5 h-5" />
                <span>{course.duration}</span>
              </div>
            </div>

            <div className="flex flex-col gap-4 mt-10 sm:flex-row">
              <button className="px-8 py-4 text-base font-semibold text-white bg-indigo-600 rounded-lg shadow-lg transition-all cursor-pointer hover:bg-indigo-700 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
                Enroll Now - ${course.price}
              </button>
              <button className="px-8 py-4 text-base font-semibold bg-white rounded-lg border-2 transition-all cursor-pointer border-zinc-300 text-zinc-900 hover:border-zinc-400 hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:hover:border-zinc-600 dark:hover:bg-zinc-800">
                Preview Course
              </button>
            </div>
          </div>

          {/* Right Column - Course Image */}
          <div className="relative">
            <div className="overflow-hidden relative rounded-2xl shadow-2xl aspect-video">
              <Image src={course.thumbnail} alt={course.title} fill className="object-cover" priority sizes="(max-width: 768px) 100vw, 50vw" />
              {course.video && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px] transition-opacity hover:bg-black/30">
                  <button className="flex justify-center items-center w-20 h-20 text-indigo-600 rounded-full shadow-2xl transition-transform bg-white/90 hover:scale-110 hover:bg-white">
                    <LuPlay className="ml-1 w-10 h-10 fill-indigo-600" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
