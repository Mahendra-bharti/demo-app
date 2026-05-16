# Deployment Guide - Bull Titans Frontend

Complete deployment instructions for production, staging, and development environments.

## 🚀 Deployment Options

### Option 1: Vercel (Recommended - Easiest)
**Best for**: Production deployments with automatic scaling
**Cost**: Free tier available, paid plans for higher traffic
**Setup Time**: < 5 minutes

### Option 2: Netlify
**Best for**: Static/JAMstack deployment
**Cost**: Free tier available
**Setup Time**: < 5 minutes

### Option 3: Docker + Self-Hosted
**Best for**: Full control, on-premise deployment
**Cost**: Server costs only
**Setup Time**: 30 minutes

### Option 4: AWS Amplify
**Best for**: AWS ecosystem
**Cost**: Pay-as-you-go
**Setup Time**: 10 minutes

---

## 📋 Pre-Deployment Checklist

- [ ] All tests passing
- [ ] QA sign-off received
- [ ] Environment variables configured
- [ ] API endpoints verified
- [ ] SSL certificate ready (for custom domains)
- [ ] CDN configured (optional)
- [ ] Monitoring setup (optional)
- [ ] Backup strategy in place
- [ ] Rollback plan documented
- [ ] Load testing completed

---

## 🔧 Environment Configuration

### Production Environment Variables

**File**: `.env.production` (create in project root)

```env
# API Configuration
NEXT_PUBLIC_API_BASE_URL=https://api.bulltitans.com
NEXT_PUBLIC_API_REGISTER_ENDPOINT=/register

# Analytics (optional)
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXXXXX

# Feature Flags (optional)
NEXT_PUBLIC_ENABLE_KYC=true
NEXT_PUBLIC_MAINTENANCE_MODE=false
```

### Staging Environment Variables

**File**: `.env.staging`

```env
NEXT_PUBLIC_API_BASE_URL=https://staging-api.bulltitans.com
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=G-STAGING_ID
NEXT_PUBLIC_ENABLE_KYC=true
```

### Development Environment Variables

**File**: `.env.local` (local only, don't commit)

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001
```

---

## 📌 Option 1: Vercel Deployment (RECOMMENDED)

### Step 1: Create Vercel Account
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub/GitLab/Bitbucket
3. Create new team (optional)

### Step 2: Push Code to Git
```bash
git init
git add .
git commit -m "Initial commit: Bull Titans frontend"
git remote add origin https://github.com/YOUR_USERNAME/bull-titans.git
git push -u origin main
```

### Step 3: Import Project in Vercel
1. Go to Vercel dashboard
2. Click "New Project"
3. Select your repository
4. Click "Import"

### Step 4: Configure Environment Variables
1. In Vercel dashboard, go to Settings → Environment Variables
2. Add production variables:
   ```
   NEXT_PUBLIC_API_BASE_URL = https://api.bulltitans.com
   ```
3. Add staging environment (optional)
4. Click "Save"

### Step 5: Deploy
1. Vercel auto-deploys on push to main branch
2. Check deployment URL in Vercel dashboard
3. Test form submission on production API

### Custom Domain Setup (Vercel)
1. Settings → Domains
2. Add your domain (e.g., register.bulltitans.com)
3. Update DNS records with Vercel's nameservers
4. Wait for DNS propagation (up to 24 hours)
5. SSL certificate auto-generated

---

## 📌 Option 2: Netlify Deployment

### Step 1: Connect to Git
1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Connect your Git provider
4. Select repository

### Step 2: Configure Build Settings
**Build command**: `npm run build`
**Publish directory**: `.next` (for Next.js)

### Step 3: Add Environment Variables
1. Site settings → Build & deploy → Environment
2. Add environment variables:
   ```
   NEXT_PUBLIC_API_BASE_URL = https://api.bulltitans.com
   ```

### Step 4: Deploy
1. Click "Deploy site"
2. Wait for build to complete
3. Check deployment URL

### Custom Domain (Netlify)
1. Domain settings → Custom domain
2. Add your domain
3. Update DNS at your registrar
4. SSL auto-configured

---

## 📌 Option 3: Docker + Self-Hosted

### Step 1: Create Dockerfile

**File**: `Dockerfile` (in project root)

```dockerfile
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine
WORKDIR /app
ENV NODE_ENV=production
RUN npm install -g pm2

COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package*.json ./

RUN npm ci --production

EXPOSE 3000

CMD ["pm2-runtime", "start", "npm", "--name", "bull-titans-frontend", "--", "start"]
```

### Step 2: Create Docker Compose File

**File**: `docker-compose.yml`

```yaml
version: '3.8'

services:
  frontend:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_API_BASE_URL=https://api.bulltitans.com
      - NODE_ENV=production
    restart: always
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s
```

### Step 3: Build and Run Docker Image

```bash
# Build image
docker build -t bull-titans-frontend:latest .

# Run container
docker run -d \
  -p 3000:3000 \
  -e NEXT_PUBLIC_API_BASE_URL=https://api.bulltitans.com \
  --name bull-titans \
  bull-titans-frontend:latest

# Using Docker Compose
docker-compose up -d
```

### Step 4: Using PM2 for Process Management

**File**: `ecosystem.config.js`

```javascript
module.exports = {
  apps: [
    {
      name: 'bull-titans-frontend',
      script: 'npm',
      args: 'start',
      instances: 'max',
      exec_mode: 'cluster',
      env: {
        NODE_ENV: 'production',
        NEXT_PUBLIC_API_BASE_URL: 'https://api.bulltitans.com',
      },
      error_file: 'logs/error.log',
      out_file: 'logs/out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    },
  ],
};
```

### Step 5: Deploy Commands

```bash
# Build production bundle
npm run build

# Start with PM2
pm2 start ecosystem.config.js

# Monitor processes
pm2 monitor

# View logs
pm2 logs bull-titans-frontend

# Restart
pm2 restart bull-titans-frontend

# Stop
pm2 stop bull-titans-frontend
```

---

## 📌 Option 4: AWS Amplify Deployment

### Step 1: Install Amplify CLI
```bash
npm install -g @aws-amplify/cli
amplify configure
```

### Step 2: Initialize Amplify
```bash
amplify init
# Select your AWS region
# Follow prompts
```

### Step 3: Deploy Frontend
```bash
amplify add hosting
# Select: Hosting with Amplify Console
amplify publish
```

### Step 4: Configure Custom Domain
1. Go to AWS Amplify Console
2. App settings → Custom domains
3. Add your domain
4. Update DNS records

---

## 🔐 SSL/HTTPS Setup

### For Custom Domains

#### Using Let's Encrypt (Free)
```bash
# Using Certbot
sudo certbot certonly --standalone -d register.bulltitans.com

# Renew automatically
sudo certbot renew --quiet --no-self-upgrade
```

#### Using AWS Certificate Manager (Free for AWS)
```bash
# Request certificate in ACM console
# Validate domain ownership
# Use in Amplify/Elastic Beanstalk
```

---

## 🌍 CDN Configuration

### Cloudflare Setup (Recommended)

1. **Add site to Cloudflare**
   - Go to cloudflare.com
   - Click "Add site"
   - Enter domain
   - Update nameservers at registrar

2. **Configure caching rules**
   ```
   Path: /api/* → Cache Level: Bypass
   Path: /_next/static/* → Cache Level: Cache Everything
   Path: /static/* → Cache Level: Cache Everything
   ```

3. **Enable features**
   - Enable Gzip compression
   - Enable Brotli compression
   - Enable Auto Minify
   - Enable Browser Cache
   - Set TTL: 30 days

---

## 📊 Monitoring & Observability

### Application Monitoring

#### Using Sentry (Error Tracking)
```bash
npm install @sentry/nextjs

# In app/layout.tsx:
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  integrations: [
    new Sentry.Replay(),
  ],
});
```

#### Using New Relic
```bash
npm install newrelic

# Create newrelic.js configuration file
# Reference in package.json start script
```

### Uptime Monitoring

#### Using Uptime Robot (Free)
1. Go to uptimerobot.com
2. Add monitoring for your domain
3. Set alert email
4. Monitor 24/7

---

## 📈 Performance Optimization

### Build Optimization
```bash
# Analyze bundle size
npm run build -- --analyze

# Check performance
npx lighthouse register.bulltitans.com
```

### Caching Strategy
```typescript
// app/layout.tsx
export const revalidate = 3600; // ISR: 1 hour
```

### Image Optimization
```typescript
// Use Next.js Image component (when adding images)
import Image from 'next/image';

<Image
  src="/logo.png"
  alt="Logo"
  width={100}
  height={100}
  priority
/>
```

---

## 🔄 CI/CD Pipeline

### GitHub Actions Example

**File**: `.github/workflows/deploy.yml`

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npm run lint
      - run: npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Vercel
        uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

---

## 🚨 Troubleshooting

### Issue: "Module not found" in production
**Solution**: Ensure all dependencies installed
```bash
npm ci --production
npm run build
```

### Issue: Static files not loading
**Solution**: Check public folder and next.config.js
```bash
# Verify public folder exists
ls public/
```

### Issue: 404 on custom routes
**Solution**: Check app folder structure and vercel.json
```json
{
  "rewrites": [
    {
      "source": "/:path*",
      "destination": "/:path*"
    }
  ]
}
```

### Issue: Environment variables not loading
**Solution**: Rebuild and redeploy (not just restart)
```bash
npm run build
# Then deploy
```

---

## 📋 Rollback Procedure

### Vercel Rollback
1. Go to Vercel dashboard
2. Deployments → Select previous deployment
3. Click "Promote to Production"
4. Done - previous version restored

### Docker Rollback
```bash
# Tag current version
docker tag bull-titans-frontend:latest bull-titans-frontend:v1.0.0

# Use previous version
docker run -d -p 3000:3000 bull-titans-frontend:v0.9.9
```

### PM2 Rollback
```bash
# Save current state
pm2 save

# Restore from saved state
pm2 resurrect
```

---

## 📝 Post-Deployment Checklist

- [ ] Website loads without errors
- [ ] All pages accessible
- [ ] Form submissions work
- [ ] API integration working
- [ ] Mobile responsive
- [ ] SSL certificate valid
- [ ] Performance metrics acceptable
- [ ] Monitoring alerts configured
- [ ] Backup verified
- [ ] Team notified of deployment

---

## 🔄 Continuous Deployment Strategy

### Auto-Deploy Configuration
```
Branch → Environment → Auto-Deploy
main   → production  → Yes (after tests pass)
develop → staging   → Yes (after tests pass)
feature/* → preview → Yes (per PR)
```

---

## 💾 Backup & Recovery

### Database Backup (If using database)
```bash
# Daily backup
0 2 * * * /scripts/backup.sh

# Store in: AWS S3 / Azure Blob / GCS
```

### Code Backup
```bash
# Git handles versioning
git tag v1.0.0
git push origin v1.0.0
```

---

## 📞 Support & Maintenance

### Maintenance Window
- **Schedule**: Sunday 2:00 AM UTC
- **Duration**: 1 hour
- **Frequency**: Monthly

### Update Strategy
1. Test updates in staging
2. Schedule maintenance window
3. Deploy to production
4. Verify functionality
5. Monitor for issues

---

## ✅ Deployment Sign-Off Checklist

- [ ] Code reviewed and approved
- [ ] Tests passing
- [ ] QA sign-off obtained
- [ ] Environment variables configured
- [ ] Backup created
- [ ] Monitoring configured
- [ ] Team notified
- [ ] Deployment successful
- [ ] Post-deployment verification completed
- [ ] Documentation updated

---

**Deployment Status**: [TO BE UPDATED]
**Last Deployment**: [TO BE UPDATED]
**Deployed Version**: [TO BE UPDATED]
**Deployed By**: [TO BE UPDATED]

