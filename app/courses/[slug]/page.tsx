import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { LuChevronLeft } from "react-icons/lu";
import { getCourseBySlug, getAllCourseSlugs } from "@/lib/data/courses";
import { CourseHero } from "@/components/course-hero";
import { CourseContent } from "@/components/course-content";
import { CourseJsonLd } from "@/components/json-ld";

interface CoursePageProps {
  params: Promise<{ slug: string }>;
}

// Generate static params for all courses (SSG)
export async function generateStaticParams() {
  const slugs = await getAllCourseSlugs();
  return slugs.map((slug) => ({ slug }));
}

// Generate dynamic metadata for SEO
export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);

  if (!course) {
    return {
      title: "Course Not Found",
      description: "The course you're looking for doesn't exist.",
    };
  }

  const siteUrl = "https://starthub.academy";
  const courseUrl = `${siteUrl}/courses/${course.slug}`;

  return {
    title: `${course.title} | StartHub Academy`,
    description: course.description,
    keywords: [course.title, course.category, course.level, course.instructor, "online course", "web development", "programming", course.provider],
    authors: [{ name: course.instructor }],
    creator: course.instructor,
    publisher: course.provider,
    openGraph: {
      type: "website",
      url: courseUrl,
      title: course.title,
      description: course.description,
      siteName: course.provider,
      images: [
        {
          url: course.thumbnail,
          width: 1200,
          height: 630,
          alt: course.title,
        },
      ],
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: course.title,
      description: course.description,
      images: [course.thumbnail],
      creator: "@starthubacademy",
      site: "@starthubacademy",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: courseUrl,
    },
    other: {
      "price:amount": course.price.toString(),
      "price:currency": course.currency,
      "course:rating": course.rating.toString(),
      "course:rating:count": course.reviewCount.toString(),
    },
  };
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  return (
    <>
      <CourseJsonLd course={course} />
      <main>
        {/* Back Navigation */}
        <div className="from-indigo-50 via-white to-purple-50 bg-linear-to-br dark:from-zinc-900 dark:via-zinc-900 dark:to-indigo-950">
          <div className="px-6 pt-6 mx-auto max-w-7xl lg:px-8">
            <Link
              href="/"
              className="inline-flex gap-2 items-center text-sm font-medium transition-colors text-zinc-600 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
            >
              <LuChevronLeft className="w-4 h-4" />
              Back to Courses
            </Link>
          </div>
        </div>

        <CourseHero course={course} />
        <CourseContent course={course} />
      </main>
    </>
  );
}
