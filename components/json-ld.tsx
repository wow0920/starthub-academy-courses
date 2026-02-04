import { Course } from "@/lib/types/course";

interface CourseJsonLdProps {
  course: Course;
}

export function CourseJsonLd({ course }: CourseJsonLdProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.description,
    provider: {
      "@type": "Organization",
      name: course.provider,
      url: "https://starthub.academy",
    },
    instructor: {
      "@type": "Person",
      name: course.instructor,
      description: course.instructorBio,
      image: course.instructorImage,
    },
    image: course.thumbnail,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: course.rating.toString(),
      reviewCount: course.reviewCount.toString(),
      bestRating: "5",
      worstRating: "1",
    },
    offers: {
      "@type": "Offer",
      price: course.price.toString(),
      priceCurrency: course.currency,
      availability: "https://schema.org/InStock",
      url: `https://starthub.academy/courses/${course.slug}`,
      validFrom: course.lastUpdated,
    },
    educationalLevel: course.level,
    inLanguage: course.language,
    coursePrerequisites: course.prerequisites,
    teaches: course.learningOutcomes,
    timeRequired: course.duration,
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: course.duration,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
