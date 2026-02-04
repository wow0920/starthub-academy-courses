import { Course } from "../types/course";

// Mock course database
export const courses: Course[] = [
  {
    id: "1",
    slug: "advanced-nextjs-masterclass",
    title: "Advanced Next.js Masterclass: Build Production-Ready Apps",
    description:
      "Master Next.js 15 with App Router, Server Components, and advanced performance optimization techniques for production applications.",
    longDescription:
      "Dive deep into Next.js 15 and learn how to build lightning-fast, SEO-optimized web applications. This comprehensive course covers everything from Server Components and Server Actions to advanced caching strategies, image optimization, and Core Web Vitals optimization. You'll learn industry best practices used by top tech companies to build scalable applications that delight users and rank well in search engines.",
    instructor: "Sarah Chen",
    instructorBio:
      "Senior Frontend Architect at TechCorp with 10+ years of experience building scalable web applications. Sarah has taught over 50,000 students worldwide and specializes in modern React and Next.js development.",
    instructorImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&q=80",
    provider: "StartHub Academy",
    duration: "12 weeks",
    level: "Advanced",
    category: "Web Development",
    price: 149.99,
    currency: "USD",
    rating: 4.8,
    reviewCount: 2847,
    enrollmentCount: 15420,
    language: "English",
    subtitles: ["English", "Spanish", "French", "German"],
    lastUpdated: "2026-01-15",
    features: [
      "40+ hours of video content",
      "50+ hands-on projects",
      "Lifetime access",
      "Certificate of completion",
      "Private Discord community",
      "Weekly live Q&A sessions",
      "Source code included",
      "30-day money-back guarantee",
    ],
    learningOutcomes: [
      "Build production-ready Next.js applications with App Router",
      "Master Server Components and Server Actions for optimal performance",
      "Implement advanced SEO strategies with dynamic metadata",
      "Optimize Core Web Vitals to achieve 90+ Lighthouse scores",
      "Deploy scalable applications to Vercel, AWS, and other platforms",
      "Integrate authentication, payments, and real-time features",
      "Write clean, maintainable, and testable TypeScript code",
    ],
    prerequisites: [
      "Solid understanding of JavaScript/TypeScript",
      "Basic React knowledge (hooks, components, props)",
      "Familiarity with HTML and CSS",
      "Git and command line basics",
    ],
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
    video: "https://www.example.com/intro-video.mp4",
  },
  {
    id: "2",
    slug: "full-stack-typescript-bootcamp",
    title: "Full-Stack TypeScript Bootcamp: From Zero to Hero",
    description:
      "Learn to build modern full-stack applications with TypeScript, React, Node.js, and PostgreSQL from scratch.",
    longDescription:
      "Transform yourself into a full-stack TypeScript developer. This intensive bootcamp covers both frontend and backend development, teaching you how to build complete applications with TypeScript. You'll work with React, Next.js, Node.js, Express, PostgreSQL, and modern deployment tools. By the end, you'll have a portfolio of real-world projects and the skills to land your dream developer job.",
    instructor: "Michael Rodriguez",
    instructorBio:
      "Full-stack engineer and tech educator with experience at Google and startup companies. Michael has mentored hundreds of developers and specializes in teaching practical, job-ready skills.",
    instructorImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&q=80",
    provider: "StartHub Academy",
    duration: "16 weeks",
    level: "Intermediate",
    category: "Full-Stack Development",
    price: 199.99,
    currency: "USD",
    rating: 4.9,
    reviewCount: 3521,
    enrollmentCount: 18900,
    language: "English",
    subtitles: ["English", "Spanish", "Portuguese"],
    lastUpdated: "2026-01-20",
    features: [
      "60+ hours of comprehensive content",
      "80+ coding exercises",
      "10 portfolio projects",
      "Job preparation module",
      "Resume review included",
      "Interview preparation",
      "Career counseling sessions",
      "Lifetime updates",
    ],
    learningOutcomes: [
      "Master TypeScript from fundamentals to advanced patterns",
      "Build responsive UIs with React and modern CSS",
      "Create RESTful and GraphQL APIs with Node.js",
      "Design and manage databases with PostgreSQL",
      "Implement authentication and authorization",
      "Write comprehensive tests with Jest and React Testing Library",
      "Deploy applications to production environments",
      "Build a complete portfolio to showcase to employers",
    ],
    prerequisites: [
      "Basic programming knowledge in any language",
      "Understanding of HTML and CSS",
      "Willingness to learn and practice daily",
    ],
    thumbnail: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80",
  },
  {
    id: "3",
    slug: "react-performance-optimization",
    title: "React Performance Optimization: Speed Up Your Apps",
    description:
      "Learn advanced React performance optimization techniques to build lightning-fast applications that scale.",
    longDescription:
      "Take your React applications to the next level with advanced performance optimization techniques. This course dives deep into React's rendering behavior, profiling tools, and optimization strategies. You'll learn how to identify and fix performance bottlenecks, reduce bundle sizes, implement effective caching, and create smooth, responsive user experiences even with complex state management.",
    instructor: "Emma Thompson",
    instructorBio:
      "Performance engineering specialist with a track record of optimizing high-traffic applications at major tech companies. Emma is passionate about making the web faster for everyone.",
    instructorImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&q=80",
    provider: "StartHub Academy",
    duration: "8 weeks",
    level: "Advanced",
    category: "React",
    price: 129.99,
    currency: "USD",
    rating: 4.7,
    reviewCount: 1923,
    enrollmentCount: 9830,
    language: "English",
    subtitles: ["English", "Japanese", "Korean"],
    lastUpdated: "2026-02-01",
    features: [
      "25+ hours of advanced content",
      "Real-world optimization case studies",
      "Performance profiling toolkit",
      "Before & after project transformations",
      "Expert code reviews",
      "Performance checklist",
      "Exclusive performance tools",
    ],
    learningOutcomes: [
      "Profile and diagnose React performance issues",
      "Optimize component rendering with memoization",
      "Implement code splitting and lazy loading effectively",
      "Master React Server Components for better performance",
      "Reduce JavaScript bundle sizes significantly",
      "Optimize images, fonts, and other assets",
      "Achieve perfect Lighthouse scores consistently",
    ],
    prerequisites: [
      "Strong React experience (hooks, context, state management)",
      "Understanding of JavaScript performance concepts",
      "Experience building production React applications",
    ],
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  },
];

// Simulate API fetch with delay
export async function getCourseBySlug(slug: string): Promise<Course | null> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 100));
  
  const course = courses.find((c) => c.slug === slug);
  return course || null;
}

export async function getAllCourseSlugs(): Promise<string[]> {
  return courses.map((course) => course.slug);
}
