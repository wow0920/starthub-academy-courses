export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  instructor: string;
  instructorBio: string;
  instructorImage: string;
  provider: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  category: string;
  price: number;
  currency: string;
  rating: number;
  reviewCount: number;
  enrollmentCount: number;
  language: string;
  subtitles: string[];
  lastUpdated: string;
  features: string[];
  learningOutcomes: string[];
  prerequisites: string[];
  thumbnail: string;
  video?: string;
}
