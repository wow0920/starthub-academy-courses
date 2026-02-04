# Getting Started

Welcome! This guide will help you get the Course Detail page up and running in minutes.

## 🚀 Quick Start (3 steps)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open in Browser
Open [http://localhost:3000](http://localhost:3000)

**That's it!** 🎉 You should see the homepage with 3 courses.

## 📍 Available Pages

Once the server is running, visit:

- **Homepage**: http://localhost:3000
- **Course 1**: http://localhost:3000/courses/advanced-nextjs-masterclass
- **Course 2**: http://localhost:3000/courses/full-stack-typescript-bootcamp
- **Course 3**: http://localhost:3000/courses/react-performance-optimization
- **Sitemap**: http://localhost:3000/sitemap.xml
- **Robots**: http://localhost:3000/robots.txt

## ⚡ Common Commands

```bash
# Development
npm run dev          # Start dev server (http://localhost:3000)

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
```

## 📁 Project Structure

```
course-detail/
├── app/                    # Next.js pages
│   ├── page.tsx           # Homepage (/)
│   └── courses/[slug]/    # Course pages
│       └── page.tsx
├── components/             # React components
├── lib/                    # Data & types
└── Documentation/          # Guides
```

## 🎯 What to Explore

### 1. Homepage (`app/page.tsx`)
- Displays all courses
- Card-based layout
- Links to course detail pages

### 2. Course Detail Page (`app/courses/[slug]/page.tsx`)
- Dynamic metadata generation
- JSON-LD structured data
- Beautiful hero section
- Comprehensive course information

### 3. Components (`components/`)
- `course-hero.tsx` - Hero section with image
- `course-content.tsx` - Main content layout
- `json-ld.tsx` - SEO structured data

### 4. Mock Data (`lib/data/courses.ts`)
- 3 sample courses
- Easy to add more courses
- Replace with real API later

## 🔍 Key Features to Test

### SEO Features
1. **View Page Source** (Ctrl/Cmd + U)
   - Check `<title>` tag
   - Find `<meta>` tags
   - Look for JSON-LD script

2. **Open Graph Tags**
   - Share on social media (or use debugger tools)
   - See rich preview

3. **Structured Data**
   - Use Google Rich Results Test
   - Verify Course schema

### Performance Features
1. **Lighthouse Audit** (Chrome DevTools)
   - F12 > Lighthouse tab
   - Run all audits
   - Check scores (should be 90+)

2. **Image Optimization**
   - Right-click images > Inspect
   - See Next.js optimization

3. **Loading Speed**
   - Notice instant page loads
   - Fast navigation between pages

### UI Features
1. **Dark Mode**
   - Toggle system dark mode
   - See theme change

2. **Responsive Design**
   - Resize browser window
   - Test on mobile (DevTools)

3. **Interactive Elements**
   - Hover over buttons
   - Click course cards
   - Test navigation

## 🎨 Customization

### Add a New Course

Edit `lib/data/courses.ts`:

```typescript
export const courses: Course[] = [
  // Existing courses...
  {
    id: "4",
    slug: "your-new-course",
    title: "Your New Course Title",
    description: "Short description...",
    longDescription: "Detailed description...",
    instructor: "Instructor Name",
    instructorBio: "Bio...",
    instructorImage: "https://...",
    provider: "StartHub Academy",
    duration: "10 weeks",
    level: "Intermediate",
    category: "Web Development",
    price: 99.99,
    currency: "USD",
    rating: 4.5,
    reviewCount: 100,
    enrollmentCount: 500,
    language: "English",
    subtitles: ["English"],
    lastUpdated: "2026-02-04",
    features: ["Feature 1", "Feature 2"],
    learningOutcomes: ["Outcome 1", "Outcome 2"],
    prerequisites: ["Prerequisite 1"],
    thumbnail: "https://images.unsplash.com/...",
  },
];
```

### Change Colors

Edit components or use Tailwind classes:
```tsx
// Example: Change primary color from indigo to blue
className="bg-indigo-600"  // Change to
className="bg-blue-600"
```

### Modify Layout

Edit components:
- `components/course-hero.tsx` - Hero section
- `components/course-content.tsx` - Main content
- `app/page.tsx` - Homepage layout

## 📚 Learn More

Read the comprehensive documentation:

1. **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Complete overview
2. **[ARCHITECTURE.md](ARCHITECTURE.md)** - System design
3. **[PERFORMANCE.md](PERFORMANCE.md)** - Performance guide
4. **[SEO_GUIDE.md](SEO_GUIDE.md)** - SEO implementation
5. **[DEPLOYMENT.md](DEPLOYMENT.md)** - Deploy to production
6. **[VERIFICATION_CHECKLIST.md](VERIFICATION_CHECKLIST.md)** - Testing checklist

## 🐛 Troubleshooting

### Port 3000 Already in Use

```bash
# Kill the process using port 3000
lsof -ti:3000 | xargs kill -9

# Or use a different port
npm run dev -- -p 3001
```

### Build Fails

```bash
# Clear cache and reinstall
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

### Images Not Loading

- Check internet connection (images from Unsplash)
- Verify `next.config.ts` has correct domains
- Check browser console for errors

### TypeScript Errors

```bash
# Restart TypeScript server in VS Code
Cmd+Shift+P > "TypeScript: Restart TS Server"

# Check tsconfig.json is correct
cat tsconfig.json
```

## 💡 Tips

1. **VS Code Extensions** (Recommended):
   - ESLint
   - Prettier
   - Tailwind CSS IntelliSense
   - TypeScript

2. **Browser Extensions**:
   - React Developer Tools
   - Lighthouse

3. **Testing Tools**:
   - Google Rich Results Test
   - PageSpeed Insights
   - Facebook Sharing Debugger

## 🎓 Next Steps

### For Learning
1. Read the architecture docs
2. Study the component structure
3. Experiment with customizations
4. Add new features

### For Production
1. Replace mock data with real API
2. Add authentication
3. Implement course enrollment
4. Deploy to Vercel
5. Set up analytics

## ❓ FAQ

**Q: Can I use this in production?**
A: Yes! Just replace the mock data with a real database or API.

**Q: How do I add more courses?**
A: Edit `lib/data/courses.ts` and add to the courses array.

**Q: Can I change the design?**
A: Absolutely! Edit the components and Tailwind classes.

**Q: How do I deploy this?**
A: See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

**Q: Why are images from Unsplash?**
A: For demo purposes. Replace with your own images in production.

**Q: Can I use a different database?**
A: Yes! Replace the functions in `lib/data/courses.ts` with your database queries.

## 📞 Need Help?

If you encounter any issues:

1. Check the documentation files
2. Review error messages in console
3. Run `npm run lint` to check for code issues
4. Ensure you're using Node 18+ (`node --version`)
5. Try clearing the cache (`rm -rf .next`)

## ✅ Success Checklist

- [ ] Dependencies installed (`npm install`)
- [ ] Dev server running (`npm run dev`)
- [ ] Homepage loads at http://localhost:3000
- [ ] All 3 course pages load
- [ ] No errors in browser console
- [ ] Images display correctly
- [ ] Dark mode works
- [ ] Build succeeds (`npm run build`)

If all checked ✅, you're ready to go! 🚀

---

**Happy coding!** 👨‍💻👩‍💻
