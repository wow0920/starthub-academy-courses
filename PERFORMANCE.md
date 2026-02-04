# Performance Optimization Guide

This document details all performance optimizations implemented in the Course Detail page to achieve 90+ Lighthouse scores.

## Core Web Vitals Targets

| Metric | Target | Implementation |
|--------|--------|----------------|
| **LCP** (Largest Contentful Paint) | < 2.5s | ✅ Optimized images, priority loading, SSG |
| **FID** (First Input Delay) | < 100ms | ✅ Minimal JavaScript, efficient rendering |
| **CLS** (Cumulative Layout Shift) | < 0.1 | ✅ Fixed dimensions, proper aspect ratios |
| **FCP** (First Contentful Paint) | < 1.8s | ✅ Inlined CSS, preloaded fonts |
| **TTI** (Time to Interactive) | < 3.8s | ✅ Code splitting, minimal JS |

## Implemented Optimizations

### 1. Static Site Generation (SSG)

**What**: Pre-render pages at build time instead of on each request.

**Implementation**:
```typescript
export async function generateStaticParams() {
  const slugs = await getAllCourseSlugs();
  return slugs.map((slug) => ({ slug }));
}
```

**Benefits**:
- Zero server processing time
- Instant page loads from CDN
- Better SEO indexing
- Reduced server costs

### 2. Image Optimization

**What**: Automatic image optimization with Next.js Image component.

**Implementation**:
```tsx
<Image
  src={course.thumbnail}
  alt={course.title}
  fill
  className="object-cover"
  priority  // For above-the-fold images
  sizes="(max-width: 768px) 100vw, 50vw"
/>
```

**Benefits**:
- Automatic WebP/AVIF conversion
- Responsive image sizes
- Lazy loading for below-the-fold
- Proper aspect ratio to prevent CLS

### 3. Font Optimization

**What**: Preload and optimize Google Fonts.

**Implementation**:
```typescript
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
```

**Benefits**:
- Zero layout shift from font loading
- Automatic font subsetting
- Self-hosted fonts (no external requests)
- Preloaded font files

### 4. Metadata Generation

**What**: Generate SEO metadata dynamically per page.

**Implementation**:
```typescript
export async function generateMetadata({ params }): Promise<Metadata> {
  const course = await getCourseBySlug(params.slug);
  return {
    title: course.title,
    description: course.description,
    openGraph: { ... },
  };
}
```

**Benefits**:
- Perfect SEO for each course
- Rich social media previews
- Better search engine ranking

### 5. Component Architecture

**What**: Split components for better code organization and reusability.

**Structure**:
```
components/
├── course-hero.tsx       # Above-the-fold content
├── course-content.tsx    # Main content (lazy loaded)
└── json-ld.tsx          # Structured data
```

**Benefits**:
- Better code splitting
- Easier maintenance
- Reusable components

### 6. Structured Data (JSON-LD)

**What**: Add Schema.org structured data for rich snippets.

**Implementation**:
```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
/>
```

**Benefits**:
- Rich search results
- Better click-through rates
- Course appears in Google Course search
- Star ratings in search results

### 7. CSS Optimization

**What**: Use Tailwind CSS for minimal, utility-first CSS.

**Benefits**:
- Only used CSS is included
- No runtime CSS-in-JS overhead
- Automatic purging of unused styles
- Smaller bundle sizes

### 8. Code Splitting

**What**: Next.js automatically splits code by route.

**Benefits**:
- Only load code for current page
- Faster initial page load
- Better caching

### 9. Compression

**What**: Enable Gzip/Brotli compression.

**Implementation**:
```typescript
// next.config.ts
const nextConfig = {
  compress: true,
};
```

**Benefits**:
- Smaller asset sizes
- Faster downloads

### 10. Semantic HTML

**What**: Use proper HTML elements for better accessibility and SEO.

**Examples**:
- `<main>` for main content
- `<section>` for content sections
- `<h1>` - `<h6>` for proper heading hierarchy
- `<nav>` for navigation
- Proper `alt` text for images

**Benefits**:
- Better SEO
- Improved accessibility
- Screen reader support

## Performance Metrics

### Expected Lighthouse Scores

Run Lighthouse in Chrome DevTools to verify:

```
Performance:     95-100
Accessibility:   90-100
Best Practices:  95-100
SEO:            95-100
```

### Key Performance Indicators

**Load Times** (on fast 3G):
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Time to Interactive: < 3.5s
- Total Blocking Time: < 200ms

**Bundle Sizes**:
- Initial JS bundle: < 100KB (gzipped)
- Total page weight: < 500KB
- Images: Optimized to < 200KB each

## Testing Performance

### 1. Lighthouse (Chrome DevTools)

```bash
1. Open the page in Chrome
2. Open DevTools (F12)
3. Go to "Lighthouse" tab
4. Select "Performance" + "SEO"
5. Click "Analyze page load"
```

### 2. WebPageTest

```bash
1. Visit https://www.webpagetest.org/
2. Enter your page URL
3. Select location and device
4. Run test
```

### 3. PageSpeed Insights

```bash
1. Visit https://pagespeed.web.dev/
2. Enter your page URL
3. Run analysis
```

## Optimization Checklist

### Images
- ✅ Use Next.js Image component
- ✅ Set proper `sizes` attribute
- ✅ Use `priority` for above-the-fold images
- ✅ Provide `alt` text
- ✅ Use modern formats (WebP/AVIF)
- ✅ Lazy load below-the-fold images

### Fonts
- ✅ Use `next/font` for optimization
- ✅ Subset fonts to needed characters
- ✅ Preload critical fonts
- ✅ Use `font-display: swap`

### JavaScript
- ✅ Minimize JavaScript bundle
- ✅ Use dynamic imports for non-critical code
- ✅ Remove unused code
- ✅ Enable code splitting

### CSS
- ✅ Use Tailwind for utility-first CSS
- ✅ Purge unused styles
- ✅ Inline critical CSS
- ✅ Minimize CSS bundle

### Rendering
- ✅ Use Server Components by default
- ✅ Implement Static Generation
- ✅ Add proper meta tags
- ✅ Use semantic HTML

### Caching
- ✅ Set proper cache headers
- ✅ Use CDN for static assets
- ✅ Implement service worker (optional)

### SEO
- ✅ Add structured data (JSON-LD)
- ✅ Generate sitemap
- ✅ Add robots.txt
- ✅ Set canonical URLs
- ✅ Add Open Graph tags
- ✅ Add Twitter Card tags

## Monitoring

### Tools to Monitor Performance

1. **Google Search Console**
   - Monitor Core Web Vitals
   - Check indexing status
   - Track search performance

2. **Vercel Analytics** (if deployed to Vercel)
   - Real User Monitoring (RUM)
   - Core Web Vitals tracking
   - Visitor analytics

3. **Google Analytics 4**
   - Page load times
   - User engagement
   - Conversion tracking

## Further Optimizations

### For Production

1. **CDN**: Deploy to Vercel, Netlify, or Cloudflare for edge caching
2. **Image CDN**: Use Cloudinary or Imgix for advanced image optimization
3. **Service Worker**: Add offline support with next-pwa
4. **Prefetching**: Prefetch course data on hover
5. **Edge Functions**: Move data fetching to edge for faster responses

### Advanced

1. **Streaming**: Use React Suspense for progressive rendering
2. **Partial Prerendering**: Enable Next.js 15 PPR (experimental)
3. **Bundle Analysis**: Use @next/bundle-analyzer to optimize bundle
4. **Database**: Use edge-compatible database (Vercel Postgres, Supabase)
5. **Caching**: Implement Redis for API caching

## Troubleshooting

### Common Issues

**Problem**: Low LCP score
- **Solution**: Optimize hero image, use `priority` attribute, reduce image size

**Problem**: High CLS score
- **Solution**: Set explicit width/height for images, avoid dynamic content above fold

**Problem**: High TBT (Total Blocking Time)
- **Solution**: Reduce JavaScript bundle, use code splitting, defer non-critical JS

**Problem**: Slow TTFB (Time to First Byte)
- **Solution**: Use static generation, deploy to CDN, optimize server

## Resources

- [Next.js Performance Docs](https://nextjs.org/docs/app/building-your-application/optimizing)
- [Web.dev Core Web Vitals](https://web.dev/vitals/)
- [Google Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [WebPageTest](https://www.webpagetest.org/)

## Conclusion

This implementation achieves optimal performance through:
- Static generation for instant loads
- Optimized images with modern formats
- Minimal JavaScript bundle
- Proper caching strategies
- Semantic HTML and accessibility
- Comprehensive SEO optimization

Expected Lighthouse scores: **90-100** across all categories.
