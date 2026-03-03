# 🚀 Deployment Guide

Complete guide for deploying your LMS to production.

---

## Overview

This guide covers:
1. **Frontend** → Vercel
2. **Backend** → Render
3. **Database** → PlanetScale (MySQL)

Alternative options provided for each service.

---

## Prerequisites

- GitHub account
- Vercel account (free tier available)
- Render account (free tier available)
- PlanetScale account (free tier available)

---

## Part 1: Database Deployment (PlanetScale)

### Why PlanetScale?
- Serverless MySQL
- Free tier (5GB storage, 1B read rows/month)
- Automatic scaling
- Branching workflow
- Easy connection strings

### Steps

#### 1. Create Database
```bash
# Sign up at https://planetscale.com
# Click "New Database"
# Name: lms-db
# Region: Choose closest to your users
```

#### 2. Create Tables
```bash
# In PlanetScale dashboard:
# Go to your database → Console tab
# Paste contents of database/schema.sql
# Click "Run"
```

#### 3. Get Connection String
```bash
# Database → Settings → Passwords
# Click "Add password"
# Name: production
# Copy the connection string
# Format: mysql://user:password@host/database?ssl={"rejectUnauthorized":true}
```

#### 4. Update Backend Env
Save this for backend deployment:
```env
DATABASE_URL="your_planetscale_connection_string"
```

---

## Part 2: Backend Deployment (Render)

### Why Render?
- Free tier available
- Auto-deploy from GitHub
- HTTPS by default
- Easy environment variables
- PostgreSQL and MySQL support

### Steps

#### 1. Prepare Backend Code
```bash
# Ensure all files are committed to Git
cd lms
git init
git add .
git commit -m "Initial commit"
git branch -M main
```

#### 2. Push to GitHub
```bash
# Create new repository on GitHub
# Then:
git remote add origin https://github.com/yourusername/lms-backend.git
git push -u origin main
```

#### 3. Create Web Service on Render
```bash
# Sign up at https://render.com
# Click "New +" → "Web Service"
# Connect your GitHub repository
# Configure:
#   - Name: lms-backend
#   - Region: Choose closest to users
#   - Branch: main
#   - Root Directory: backend
#   - Runtime: Node
#   - Build Command: npm install
#   - Start Command: npm start
#   - Instance Type: Free
```

#### 4. Set Environment Variables
In Render dashboard → Environment:
```env
NODE_ENV=production
PORT=5000
DB_HOST=<planetscale_host>
DB_PORT=3306
DB_NAME=lms_db
DB_USER=<planetscale_user>
DB_PASSWORD=<planetscale_password>
JWT_ACCESS_SECRET=<generate_strong_random_string>
JWT_REFRESH_SECRET=<generate_strong_random_string>
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=30d
FRONTEND_URL=https://your-app.vercel.app
BCRYPT_ROUNDS=10
```

#### 5. Deploy
```bash
# Click "Create Web Service"
# Wait for deployment (2-5 minutes)
# Copy the URL: https://lms-backend.onrender.com
```

---

## Part 3: Frontend Deployment (Vercel)

### Why Vercel?
- Built for Next.js
- Automatic HTTPS
- Global CDN
- Preview deployments
- Free tier generous

### Steps

#### 1. Push to GitHub (if separate repo)
```bash
cd frontend
git init
git add .
git commit -m "Initial commit"
# Create GitHub repo and push
git remote add origin https://github.com/yourusername/lms-frontend.git
git push -u origin main
```

#### 2. Import to Vercel
```bash
# Sign up at https://vercel.com
# Click "Add New Project"
# Import your GitHub repository
# Root Directory: frontend (if monorepo)
```

#### 3. Configure Build Settings
```bash
# Framework Preset: Next.js
# Build Command: npm run build
# Output Directory: .next (auto-detected)
```

#### 4. Set Environment Variables
In Vercel project settings → Environment Variables:
```env
NEXT_PUBLIC_API_URL=https://lms-backend.onrender.com/api
```

#### 5. Deploy
```bash
# Click "Deploy"
# Wait for build (1-3 minutes)
# Your app is live at: https://your-app.vercel.app
```

#### 6. Update Backend CORS
Go back to Render backend settings:
```env
FRONTEND_URL=https://your-app.vercel.app
```

Redeploy backend to apply CORS changes.

---

## Alternative Deployment Options

### Backend Alternatives

#### Railway
```bash
# Similar to Render
# Free tier: $5 credit/month
# Often faster than Render free tier
# Website: https://railway.app
```

#### Heroku
```bash
# More mature platform
# No longer has free tier
# Better for production apps
# Website: https://heroku.com
```

#### DigitalOcean App Platform
```bash
# Starting at $5/month
# Great performance
# Good support
# Website: https://digitalocean.com
```

### Database Alternatives

#### AWS RDS
```bash
# Enterprise-grade
# Free tier for 12 months
# More configuration options
# Website: https://aws.amazon.com/rds
```

#### Supabase
```bash
# PostgreSQL-based
# Great free tier
# Built-in auth
# Website: https://supabase.com
# Requires schema adjustments
```

#### MySQL on DigitalOcean
```bash
# Managed MySQL
# Starting at $15/month
# Easy setup
# Good performance
```

### Frontend Alternatives

#### Netlify
```bash
# Similar to Vercel
# Great for static sites
# Also supports Next.js
# Website: https://netlify.com
```

#### Cloudflare Pages
```bash
# Fast global CDN
# Generous free tier
# Good integration with Cloudflare ecosystem
# Website: https://pages.cloudflare.com
```

---

## Post-Deployment Checklist

### Backend
- [ ] Health check endpoint responds: `https://your-backend.com/health`
- [ ] Database connection works
- [ ] Can register new user via API
- [ ] Can login and get JWT token
- [ ] Protected routes require authentication
- [ ] CORS allows frontend domain
- [ ] Rate limiting active

### Frontend
- [ ] Homepage loads
- [ ] All pages render correctly
- [ ] Login/register forms work
- [ ] Dashboard shows data
- [ ] Video player loads YouTube videos
- [ ] Progress saves correctly
- [ ] No console errors
- [ ] Mobile responsive

### Database
- [ ] All tables created
- [ ] Indexes in place
- [ ] Sample data inserted (optional)
- [ ] Connection string secure
- [ ] Backups enabled (if available)

---

## Custom Domain Setup

### Frontend (Vercel)
```bash
# Project Settings → Domains
# Add your domain: example.com
# Update DNS records as shown
# Wait for SSL certificate (5-10 min)
```

### Backend (Render)
```bash
# Web Service Settings → Custom Domains
# Add domain: api.example.com
# Update DNS with CNAME record
# Auto-provisioned SSL
```

---

## Environment Variables Reference

### Backend Production .env
```env
NODE_ENV=production
PORT=5000

# Database (PlanetScale example)
DB_HOST=<host_from_planetscale>
DB_PORT=3306
DB_NAME=lms_db
DB_USER=<user>
DB_PASSWORD=<password>

# JWT (Use strong random strings!)
JWT_ACCESS_SECRET=super_secret_key_min_32_chars_long_for_production
JWT_REFRESH_SECRET=another_super_secret_key_min_32_chars_long
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=30d

# CORS
FRONTEND_URL=https://your-app.vercel.app

# Security
BCRYPT_ROUNDS=10
```

### Frontend Production .env.local
```env
NEXT_PUBLIC_API_URL=https://your-backend.onrender.com/api
```

---

## Monitoring & Logs

### Render
```bash
# Dashboard → Logs tab
# Real-time logs
# Error tracking
# Performance metrics
```

### Vercel
```bash
# Project → Activity tab
# Deployment logs
# Function logs
# Analytics (if enabled)
```

### PlanetScale
```bash
# Dashboard → Insights
# Query performance
# Connection metrics
# Slow query log
```

---

## Backup Strategy

### Database Backups
```sql
-- PlanetScale automatic daily backups (free tier)
-- Retained for 7 days
-- Can restore from dashboard
```

### Manual Backup
```bash
# Export database
mysqldump -u user -p lms_db > backup.sql

# Import if needed
mysql -u user -p lms_db < backup.sql
```

### Code Backups
```bash
# Keep code in GitHub/GitLab
# Enable branch protection
# Regular commits
```

---

## Scaling Considerations

### When to Upgrade

#### Frontend
- > 100k monthly visitors → Vercel Pro ($20/month)
- Need analytics → Vercel Analytics
- Need faster builds → Vercel Pro

#### Backend
- > 500 concurrent users → Render Standard ($7/month)
- Need more RAM → Upgrade instance
- High CPU usage → Scale vertically

#### Database
- > 1GB data → PlanetScale Scaler plan
- Need more queries → Upgrade tier
- Multi-region → PlanetScale multi-region

---

## Cost Estimation

### Free Tier (Hobby Project)
```
Frontend (Vercel):     $0/month
Backend (Render):      $0/month
Database (PlanetScale): $0/month
Total:                 $0/month
```

**Limits:**
- 100GB bandwidth (frontend)
- 512MB RAM (backend)
- 5GB storage (database)
- Suitable for: 100-500 users/month

### Starter Tier (Small Business)
```
Frontend (Vercel Pro):    $20/month
Backend (Render Std):     $7/month
Database (Scaler):        $29/month
Total:                    $56/month
```

**Supports:**
- 10k+ users/month
- Faster performance
- Priority support
- More resources

---

## Troubleshooting

### Backend Won't Start on Render
```bash
# Check logs in Render dashboard
# Common issues:
# - Wrong start command (should be "npm start")
# - Missing environment variables
# - Database connection string incorrect
# - Port not set to 5000 or process.env.PORT
```

### Frontend Shows CORS Errors
```bash
# Verify FRONTEND_URL in backend matches exactly
# Include protocol: https:// not https://www.
# Redeploy backend after changing
# Clear browser cache
```

### Database Connection Fails
```bash
# Check connection string format
# Ensure SSL is enabled (PlanetScale requires it)
# Verify database name is correct
# Check firewall settings
```

### Videos Not Loading
```bash
# Check YouTube URLs are valid
# Verify video IDs exist
# Check CORS for YouTube iframe API
# Browser console for errors
```

---

## Security Best Practices

### Production Checklist
- [ ] All environment variables set
- [ ] HTTPS enabled everywhere
- [ ] Strong JWT secrets (32+ chars)
- [ ] Database credentials rotated
- [ ] CORS restricted to production domain
- [ ] Rate limiting enabled
- [ ] Error messages don't leak info
- [ ] Dependencies updated regularly

### Secrets Management
```bash
# Never commit .env files
# Use environment variable services
# Rotate secrets every 90 days
# Use different secrets for dev/prod
```

---

## Performance Optimization

### Frontend
```bash
# Enable Next.js caching
# Optimize images (use next/image)
# Lazy load components
# Minimize bundle size
# Use Vercel Analytics
```

### Backend
```bash
# Enable response compression
# Database query optimization
# Connection pooling tuned
# Cache frequently accessed data
# Use Redis for sessions (optional)
```

### Database
```bash
# Proper indexes on foreign keys
# Query optimization
# Connection pool sizing
# Regular maintenance
```

---

## Continuous Deployment

### Automatic Deployments
```bash
# Push to main branch → Auto deploy
# Pull requests → Preview deployments
# Vercel: Automatic
# Render: Automatic
# Configure in repository settings
```

### Deployment Workflow
```bash
# Develop on feature branch
# Test locally
# Create pull request
# Review preview deployment
# Merge to main
# Auto-deploy to production
```

---

## Support & Resources

### Documentation Links
- [Vercel Docs](https://vercel.com/docs)
- [Render Docs](https://render.com/docs)
- [PlanetScale Docs](https://planetscale.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)

### Community Support
- Vercel Community
- Render Community
- Stack Overflow
- GitHub Issues

---

## Congratulations! 🎉

Your LMS is now deployed and accessible worldwide!

### You've Achieved:
✅ Professional deployment
✅ HTTPS security
✅ Automatic scaling
✅ Global CDN
✅ Zero downtime deployments
✅ Easy updates via Git

### Monitor & Maintain:
- Check logs regularly
- Monitor performance
- Update dependencies monthly
- Backup database weekly
- Rotate secrets quarterly

---

**Happy Deploying! 🚀**
