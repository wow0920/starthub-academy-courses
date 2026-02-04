import { Course } from "@/lib/types/course";
import Image from "next/image";
import { LuCheck, LuChevronRight } from "react-icons/lu";

interface CourseContentProps {
  course: Course;
}

export function CourseContent({ course }: CourseContentProps) {
  return (
    <section className="py-16 bg-white dark:bg-zinc-950 lg:py-24">
      <div className="px-6 mx-auto max-w-7xl lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">
          {/* Main Content - 2 columns */}
          <div className="lg:col-span-2">
            <div className="mb-12">
              <h2 className="mb-6 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">What You&apos;ll Learn</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {course.learningOutcomes.map((outcome, index) => (
                  <div key={index} className="flex gap-3">
                    <LuCheck className="mt-1 w-5 h-5 text-green-500 shrink-0" />
                    <p className="text-zinc-700 dark:text-zinc-300">{outcome}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Course Description */}
            <div className="mb-12">
              <h2 className="mb-6 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">Course Description</h2>
              <div className="max-w-none prose prose-zinc dark:prose-invert">
                <p className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">{course.longDescription}</p>
              </div>
            </div>

            {/* Prerequisites */}
            {course.prerequisites.length > 0 && (
              <div className="mb-12">
                <h2 className="mb-6 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">Prerequisites</h2>
                <ul className="space-y-3">
                  {course.prerequisites.map((prerequisite, index) => (
                    <li key={index} className="flex gap-3 text-zinc-700 dark:text-zinc-300">
                      <LuChevronRight className="mt-1 w-5 h-5 shrink-0 text-zinc-400" />
                      <span>{prerequisite}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Instructor */}
            <div className="p-8 rounded-2xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
              <h2 className="mb-6 text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">Your Instructor</h2>
              <div className="flex gap-6">
                <div className="overflow-hidden relative w-24 h-24 rounded-full shrink-0">
                  <Image src={course.instructorImage} alt={course.instructor} fill className="object-cover" sizes="96px" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white">{course.instructor}</h3>
                  <p className="mt-2 text-zinc-700 dark:text-zinc-300">{course.instructorBio}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - 1 column */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              {/* Course Features Card */}
              <div className="p-6 bg-white rounded-2xl border shadow-lg border-zinc-200 dark:border-zinc-800 dark:bg-zinc-900">
                <h3 className="mb-4 text-xl font-bold text-zinc-900 dark:text-white">This Course Includes</h3>
                <ul className="space-y-3">
                  {course.features.map((feature, index) => (
                    <li key={index} className="flex gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                      <LuCheck className="mt-0.5 h-5 w-5 shrink-0 text-indigo-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Course Details Card */}
              <div className="p-6 bg-white rounded-2xl border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-900">
                <h3 className="mb-4 text-xl font-bold text-zinc-900 dark:text-white">Course Details</h3>
                <dl className="space-y-3">
                  <div>
                    <dt className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Level</dt>
                    <dd className="mt-1 text-sm text-zinc-900 dark:text-white">{course.level}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Duration</dt>
                    <dd className="mt-1 text-sm text-zinc-900 dark:text-white">{course.duration}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Language</dt>
                    <dd className="mt-1 text-sm text-zinc-900 dark:text-white">{course.language}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Subtitles</dt>
                    <dd className="mt-1 text-sm text-zinc-900 dark:text-white">{course.subtitles.join(", ")}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Last Updated</dt>
                    <dd className="mt-1 text-sm text-zinc-900 dark:text-white">
                      {new Date(course.lastUpdated).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
