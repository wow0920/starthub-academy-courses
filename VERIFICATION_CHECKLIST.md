# Verification Checklist

Use this checklist to verify all features are working correctly.

## ✅ Build & Development

- [ ] `npm install` completes without errors
- [ ] `npm run dev` starts development server
- [ ] `npm run build` completes successfully
- [ ] `npm run lint` shows no errors
- [ ] All pages load in development mode
- [ ] Hot reload works correctly

## ✅ Pages & Routes

### Homepage (/)
- [ ] Page loads successfully
- [ ] Shows 3 course cards
- [ ] Course images display correctly
- [ ] Ratings and prices visible
- [ ] Category and level badges show
- [ ] Links to course pages work
- [ ] Responsive on mobile
- [ ] Dark mode works

### Course Detail Pages (/courses/[slug])
- [ ] `/courses/advanced-nextjs-masterclass` loads
- [ ] `/courses/full-stack-typescript-bootcamp` loads
- [ ] `/courses/react-performance-optimization` loads
- [ ] All course information displays correctly
- [ ] Hero images load properly
- [ ] Rating stars display
- [ ] Enrollment count shows
- [ ] Features list visible
- [ ] Learning outcomes displayed
- [ ] Prerequisites shown
- [ ] Instructor bio with avatar
- [ ] Sidebar sticky behavior works
- [ ] CTA buttons present
- [ ] Responsive on mobile
- [ ] Dark mode works

### Special Routes
- [ ] `/sitemap.xml` returns valid XML
- [ ] `/robots.txt` returns correct content
- [ ] `/invalid-slug` shows 404 page
- [ ] 404 page has "Go back home" link

## ✅ SEO Metadata

### Title Tags
- [ ] Homepage has unique title
- [ ] Each course page has unique title
- [ ] Title includes course name
- [ ] Title includes site name
- [ ] Title length < 60 characters

### Meta Descriptions
- [ ] Homepage has meta description
- [ ] Each course page has unique description
- [ ] Description length < 160 characters
- [ ] Description is compelling

### Open Graph Tags
View page source (Ctrl/Cmd + U) and verify:
- [ ] `og:title` present
- [ ] `og:description` present
- [ ] `og:image` present
- [ ] `og:url` present
- [ ] `og:type` is "website"
- [ ] `og:site_name` present

### Twitter Cards
- [ ] `twitter:card` is "summary_large_image"
- [ ] `twitter:title` present
- [ ] `twitter:description` present
- [ ] `twitter:image` present
- [ ] `twitter:creator` present

### Canonical URLs
- [ ] Each page has `<link rel="canonical">`
- [ ] Canonical URL is correct
- [ ] No duplicate canonical tags

### Robots Meta
- [ ] `robots` meta tag present
- [ ] Set to index, follow
- [ ] No conflicting directives

## ✅ Structured Data (JSON-LD)

View page source and check for `<script type="application/ld+json">`:

- [ ] JSON-LD script tag present
- [ ] `@context` is "https://schema.org"
- [ ] `@type` is "Course"
- [ ] Course name present
- [ ] Course description present
- [ ] Provider object present
  - [ ] `@type` is "Organization"
  - [ ] Provider name correct
- [ ] Instructor object present
  - [ ] `@type` is "Person"
  - [ ] Instructor name correct
- [ ] aggregateRating present
  - [ ] `@type` is "AggregateRating"
  - [ ] ratingValue correct
  - [ ] reviewCount correct
- [ ] offers object present
  - [ ] `@type` is "Offer"
  - [ ] price correct
  - [ ] priceCurrency correct
- [ ] educationalLevel present
- [ ] inLanguage present
- [ ] coursePrerequisites present
- [ ] Valid JSON (no syntax errors)

## ✅ Semantic HTML

- [ ] Single `<h1>` per page (course title)
- [ ] Proper heading hierarchy (h1 → h2 → h3)
- [ ] `<main>` element present
- [ ] `<section>` elements used appropriately
- [ ] Images have `alt` attributes
- [ ] Links have descriptive text
- [ ] No empty links or buttons
- [ ] Form controls have labels (if any)

## ✅ Performance

### Images
- [ ] Images use Next.js Image component
- [ ] Hero images have `priority` attribute
- [ ] Images have proper `sizes` attribute
- [ ] Images have `alt` text
- [ ] No console warnings about images
- [ ] Images are responsive

### Fonts
- [ ] Fonts load without flash (FOUT/FOIT)
- [ ] No layout shift from font loading
- [ ] Fonts are preloaded

### JavaScript
- [ ] Minimal console errors/warnings
- [ ] No unnecessary re-renders
- [ ] Fast page transitions
- [ ] Smooth interactions

### Loading
- [ ] First paint is fast (< 1.5s)
- [ ] Content loads progressively
- [ ] No large layout shifts
- [ ] Loading skeleton shows (if applicable)

## ✅ Lighthouse Audit

Run Lighthouse in Chrome DevTools (F12 > Lighthouse):

### Performance (Target: 90+)
- [ ] Score: _____ / 100
- [ ] First Contentful Paint: < 1.8s
- [ ] Largest Contentful Paint: < 2.5s
- [ ] Total Blocking Time: < 200ms
- [ ] Cumulative Layout Shift: < 0.1
- [ ] Speed Index: < 3.4s

### SEO (Target: 90+)
- [ ] Score: _____ / 100
- [ ] Document has meta description
- [ ] Page has successful HTTP status code
- [ ] Links have descriptive text
- [ ] Document has title element
- [ ] Image elements have alt attributes
- [ ] Page is mobile-friendly
- [ ] Text is readable
- [ ] Tap targets are sized appropriately

### Accessibility (Target: 90+)
- [ ] Score: _____ / 100
- [ ] Images have alt attributes
- [ ] Proper color contrast
- [ ] Form elements have labels
- [ ] Links have names
- [ ] Buttons have names
- [ ] No heading order issues

### Best Practices (Target: 90+)
- [ ] Score: _____ / 100
- [ ] HTTPS used
- [ ] No browser errors in console
- [ ] Images have correct aspect ratios
- [ ] No deprecated APIs used

## ✅ SEO Tools Testing

### Google Rich Results Test
URL: https://search.google.com/test/rich-results

- [ ] No errors detected
- [ ] Course schema recognized
- [ ] Course name correct
- [ ] Provider shown
- [ ] Rating displayed
- [ ] Price displayed
- [ ] All required properties present

### Facebook Sharing Debugger
URL: https://developers.facebook.com/tools/debug/

- [ ] Preview image loads
- [ ] Title correct
- [ ] Description correct
- [ ] No errors or warnings

### Twitter Card Validator
URL: https://cards-dev.twitter.com/validator

- [ ] Card preview loads
- [ ] Image displays correctly
- [ ] Title correct
- [ ] Description correct
- [ ] Card type is "summary_large_image"

### PageSpeed Insights
URL: https://pagespeed.web.dev/

Mobile:
- [ ] Performance: _____ / 100
- [ ] Core Web Vitals: Passed / Failed

Desktop:
- [ ] Performance: _____ / 100
- [ ] Core Web Vitals: Passed / Failed

## ✅ Responsive Design

### Mobile (375px)
- [ ] Layout doesn't break
- [ ] Text is readable
- [ ] Images scale properly
- [ ] Buttons are tappable
- [ ] Navigation works
- [ ] No horizontal scroll

### Tablet (768px)
- [ ] Layout adjusts properly
- [ ] Two-column layout works
- [ ] Images scale correctly
- [ ] All content accessible

### Desktop (1440px)
- [ ] Layout is centered
- [ ] Max-width applied
- [ ] Sidebar sticky behavior
- [ ] Hover states work

## ✅ Dark Mode

- [ ] Toggle dark mode (system/manual)
- [ ] All colors have dark variants
- [ ] Text is readable
- [ ] Images look good
- [ ] No white flashes
- [ ] Gradients work in dark mode

## ✅ Browser Compatibility

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

## ✅ Accessibility

### Keyboard Navigation
- [ ] Tab through all interactive elements
- [ ] Focus indicators visible
- [ ] Enter/Space activate buttons
- [ ] Escape closes modals (if any)
- [ ] No keyboard traps

### Screen Reader
- [ ] Page structure makes sense
- [ ] Images have alt text
- [ ] Links are descriptive
- [ ] Headings provide structure
- [ ] Forms are labeled (if any)

### Visual
- [ ] Color contrast meets WCAG AA
- [ ] Text is resizable
- [ ] No information by color alone
- [ ] Focus indicators visible

## ✅ Code Quality

- [ ] No TypeScript errors
- [ ] No ESLint warnings
- [ ] Consistent code style
- [ ] Proper component structure
- [ ] No unused imports
- [ ] No console.log statements
- [ ] Proper error handling

## ✅ Documentation

- [ ] README.md is complete
- [ ] PERFORMANCE.md exists
- [ ] SEO_GUIDE.md exists
- [ ] PROJECT_SUMMARY.md exists
- [ ] ARCHITECTURE.md exists
- [ ] DEPLOYMENT.md exists
- [ ] All documentation is accurate
- [ ] Code has helpful comments

## ✅ Git & Version Control

- [ ] Git repository initialized
- [ ] .gitignore configured
- [ ] No sensitive files committed
- [ ] Commits have good messages
- [ ] README at project root

## 📊 Summary

### Scores
- Lighthouse Performance: _____ / 100
- Lighthouse SEO: _____ / 100
- Lighthouse Accessibility: _____ / 100
- Lighthouse Best Practices: _____ / 100

### Status
- [ ] All critical items passed
- [ ] Ready for demo
- [ ] Ready for production deployment

### Notes
```
Add any additional notes or issues found during testing:
```

---

## 🎯 Acceptance Criteria

For this project to be considered complete, minimum requirements:

**Must Have (Critical)**:
- ✅ All pages build and load successfully
- ✅ Dynamic metadata working (title, description, OG tags)
- ✅ JSON-LD structured data present and valid
- ✅ Lighthouse Performance score ≥ 90
- ✅ Lighthouse SEO score ≥ 90
- ✅ No build errors
- ✅ Responsive on mobile and desktop

**Should Have (Important)**:
- ✅ Dark mode working
- ✅ Loading states
- ✅ 404 page
- ✅ Accessibility score ≥ 90
- ✅ All documentation complete

**Nice to Have (Optional)**:
- ✅ Animations and transitions
- ✅ Hover effects
- ✅ Advanced SEO (sitemap, robots.txt)

---

**Tester Name**: _____________________

**Date**: _____________________

**Overall Status**: ⬜ Pass  ⬜ Fail  ⬜ Needs Review
