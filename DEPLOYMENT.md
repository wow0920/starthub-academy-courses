# Deployment Guide

Complete guide to deploying your Course Detail page to production.

## 🚀 Quick Deploy to Vercel (Recommended)

Vercel is the recommended platform (created by Next.js team) for optimal performance.

### Method 1: Deploy from Git

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Course Detail page"
   git branch -M main
   git remote add origin https://github.com/yourusername/course-detail.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your repository
   - Click "Deploy"
   
   **Done!** Your site will be live in ~2 minutes.

### Method 2: Deploy with CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   # Preview deployment
   vercel
   
   # Production deployment
   vercel --prod
   ```

### Vercel Configuration

The project works out-of-the-box with Vercel. No configuration needed!

**Automatic features**:
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Image optimization
- ✅ Edge functions
- ✅ Analytics (optional)
- ✅ Custom domain support

## 🌐 Deploy to Netlify

### Method 1: Deploy from Git

1. **Push to GitHub** (same as Vercel method)

2. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site"
   - Import from Git
   - Configure:
     - Build command: `npm run build`
     - Publish directory: `.next`
   - Click "Deploy"

### Method 2: Deploy with CLI

1. **Install Netlify CLI**
   ```bash
   npm i -g netlify-cli
   ```

2. **Login**
   ```bash
   netlify login
   ```

3. **Build & Deploy**
   ```bash
   npm run build
   netlify deploy --prod
   ```

### Netlify Configuration

Create `netlify.toml`:
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

## ☁️ Deploy to Cloudflare Pages

1. **Push to GitHub**

2. **Connect Cloudflare Pages**
   - Go to [pages.cloudflare.com](https://pages.cloudflare.com)
   - Click "Create a project"
   - Connect your repository
   - Configure:
     - Build command: `npm run build`
     - Build output: `.next`
   - Click "Save and Deploy"

**Benefits**:
- ✅ Free SSL
- ✅ Global CDN
- ✅ Unlimited bandwidth
- ✅ DDoS protection

## 🐳 Deploy with Docker

### Dockerfile

Create `Dockerfile`:
```dockerfile
FROM node:20-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package*.json ./
RUN npm ci

# Build the application
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]
```

### Build & Run

```bash
# Build image
docker build -t course-detail .

# Run container
docker run -p 3000:3000 course-detail
```

### Deploy to Cloud Platforms

**AWS ECS, Google Cloud Run, Azure Container Apps**:
```bash
# Push to registry
docker tag course-detail your-registry/course-detail
docker push your-registry/course-detail

# Deploy using platform CLI
```

## 🌩️ Deploy to AWS

### AWS Amplify

1. **Push to GitHub**

2. **Connect Amplify**
   - Go to AWS Amplify Console
   - Click "New app" > "Host web app"
   - Connect your repository
   - Configure build:
     ```yaml
     version: 1
     frontend:
       phases:
         preBuild:
           commands:
             - npm ci
         build:
           commands:
             - npm run build
       artifacts:
         baseDirectory: .next
         files:
           - '**/*'
       cache:
         paths:
           - node_modules/**/*
     ```
   - Click "Save and deploy"

### AWS S3 + CloudFront

For static export only:

1. **Update next.config.ts**
   ```typescript
   const nextConfig = {
     output: 'export',
   };
   ```

2. **Build**
   ```bash
   npm run build
   ```

3. **Deploy to S3**
   ```bash
   aws s3 sync out/ s3://your-bucket --delete
   aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"
   ```

**Note**: Loses some Next.js dynamic features.

## 📊 Post-Deployment

### 1. Verify Deployment

**Check all pages load**:
- [ ] Homepage: `/`
- [ ] Course pages: `/courses/*`
- [ ] Sitemap: `/sitemap.xml`
- [ ] Robots: `/robots.txt`

**Test functionality**:
- [ ] Images load correctly
- [ ] Fonts display properly
- [ ] Dark mode works
- [ ] Responsive on mobile
- [ ] Links work
- [ ] No 404 errors

### 2. Configure Domain

**Vercel**:
```bash
vercel domains add yourdomain.com
# Add DNS records as instructed
```

**Netlify**:
```bash
netlify domains:add yourdomain.com
# Configure DNS
```

### 3. Enable Analytics

**Vercel Analytics**:
```bash
npm install @vercel/analytics

# app/layout.tsx
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

**Google Analytics 4**:
```tsx
// app/layout.tsx
<Script
  src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  `}
</Script>
```

### 4. SEO Setup

**Google Search Console**:
1. Go to [search.google.com/search-console](https://search.google.com/search-console)
2. Add property (your domain)
3. Verify ownership (DNS or HTML file)
4. Submit sitemap: `https://yourdomain.com/sitemap.xml`

**Bing Webmaster Tools**:
1. Go to [bing.com/webmasters](https://bing.com/webmasters)
2. Add site
3. Verify ownership
4. Submit sitemap

### 5. Test SEO

**Google Rich Results Test**:
```
https://search.google.com/test/rich-results
Enter URL: https://yourdomain.com/courses/advanced-nextjs-masterclass
```

**Verify**:
- [ ] Course schema detected
- [ ] No errors or warnings
- [ ] Rating displayed
- [ ] Price displayed

**Facebook Debugger**:
```
https://developers.facebook.com/tools/debug/
Enter URL: https://yourdomain.com/courses/advanced-nextjs-masterclass
```

**Verify**:
- [ ] Image displays
- [ ] Title correct
- [ ] Description correct

### 6. Performance Testing

**Lighthouse**:
```bash
# Chrome DevTools
1. Open page
2. F12 > Lighthouse
3. Select all categories
4. Run analysis
```

**Target scores**:
- Performance: 90+
- SEO: 90+
- Accessibility: 90+
- Best Practices: 90+

**PageSpeed Insights**:
```
https://pagespeed.web.dev/
Enter URL: https://yourdomain.com
```

**WebPageTest**:
```
https://www.webpagetest.org/
Enter URL: https://yourdomain.com
Select location and device
Run test
```

### 7. Monitoring

**Vercel**:
- View analytics in dashboard
- Monitor Core Web Vitals
- Track visitor stats

**Google Analytics**:
- Monitor traffic
- Track user behavior
- Conversion tracking

**Sentry** (Error Tracking):
```bash
npm install @sentry/nextjs

# Initialize Sentry
npx @sentry/wizard@latest -i nextjs
```

### 8. Set Up CI/CD

**GitHub Actions** (`.github/workflows/deploy.yml`):
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        run: npm run build
        
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

## 🔒 Security

### Environment Variables

**Never commit**:
- API keys
- Database credentials
- Secret tokens

**Add to .gitignore**:
```
.env
.env.local
.env.production
```

**Configure in platform**:
- Vercel: Settings > Environment Variables
- Netlify: Site settings > Environment variables

### Headers

Add security headers in `next.config.ts`:
```typescript
const nextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          }
        ]
      }
    ]
  }
};
```

## 📝 Deployment Checklist

### Pre-Deployment
- [ ] Run `npm run build` successfully
- [ ] Fix all linter errors
- [ ] Test all pages locally
- [ ] Verify images load
- [ ] Check responsive design
- [ ] Test dark mode
- [ ] Review SEO metadata
- [ ] Check console for errors

### Deployment
- [ ] Choose hosting platform
- [ ] Connect repository
- [ ] Configure build settings
- [ ] Deploy to production
- [ ] Verify deployment success

### Post-Deployment
- [ ] Test live site
- [ ] Configure custom domain
- [ ] Set up analytics
- [ ] Submit sitemap to search engines
- [ ] Test SEO with tools
- [ ] Run Lighthouse audit
- [ ] Set up monitoring
- [ ] Configure CI/CD (optional)

## 🆘 Troubleshooting

### Build Fails

**Issue**: `npm run build` fails

**Solutions**:
```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build

# Check Node version
node --version  # Should be 18+

# Check for errors
npm run lint
```

### Images Not Loading

**Issue**: Images return 404

**Solutions**:
- Verify `next.config.ts` has correct domains
- Check image URLs are accessible
- Ensure images are in `public/` folder (if local)

### Slow Performance

**Issue**: Low Lighthouse scores

**Solutions**:
- Enable compression in `next.config.ts`
- Optimize images (use WebP/AVIF)
- Check bundle size with `@next/bundle-analyzer`
- Ensure static generation is working

### SEO Not Working

**Issue**: Rich snippets not showing

**Solutions**:
- Validate JSON-LD with Google's tool
- Check meta tags in page source
- Submit sitemap to Search Console
- Wait 24-48 hours for indexing

## 📚 Resources

- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com)
- [Docker Documentation](https://docs.docker.com)
- [AWS Amplify Documentation](https://docs.amplify.aws)

## 🎉 Success!

Your Course Detail page is now:
- ✅ Deployed to production
- ✅ Accessible worldwide
- ✅ Optimized for performance
- ✅ Indexed by search engines
- ✅ Monitored for issues

**Congratulations!** 🚀
