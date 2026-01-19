# 🚀 Deployment Guide

Complete guide to deploy the News Aggregator application to production.

## Deployment Overview

```
┌─────────────────────────────────────┐
│   Frontend (React App)              │
│   Deployed to: Vercel, Netlify      │
└─────────────────────────────────────┘
              ↕
        (HTTPS API calls)
              ↕
┌─────────────────────────────────────┐
│   Backend (Express Server)          │
│   Deployed to: Heroku, Railway, AWS │
└─────────────────────────────────────┘
              ↕
        (Mongoose ORM)
              ↕
┌─────────────────────────────────────┐
│   MongoDB Atlas (Cloud Database)    │
│   Free tier available               │
└─────────────────────────────────────┘
```

## Prerequisites for Deployment

- ✅ GitHub account (for code hosting)
- ✅ News API key (get from newsapi.org)
- ✅ MongoDB Atlas account (free tier available)
- ✅ Hosting account (Vercel/Netlify for frontend, Heroku/Railway for backend)
- ✅ Domain name (optional but recommended)

---

## 📦 Option 1: Deploy to Vercel + Railway (Recommended)

### A. Backend Setup (Railway)

#### Step 1: Prepare Backend for Railway

```bash
# Add a Procfile in backend directory
echo "web: node server.js" > backend/Procfile

# Make sure package.json has start script
# It should have: "start": "node server.js"
```

#### Step 2: Push to GitHub

```bash
# Initialize git (if not already)
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/news-aggregator.git
git push -u origin main
```

#### Step 3: Deploy on Railway

1. Visit [https://railway.app](https://railway.app)
2. Sign up with GitHub
3. Create new project → Deploy from GitHub
4. Select your repository
5. Select `backend` directory
6. Add environment variables:
   ```
   MONGODB_URI: mongodb+srv://user:password@cluster.mongodb.net/news-aggregator
   JWT_SECRET: your-random-secret
   NEWS_API_KEY: your-news-api-key
   PORT: (leave empty - Railway assigns)
   FRONTEND_URL: https://your-frontend-domain.vercel.app
   NODE_ENV: production
   ```
7. Deploy

Your backend will be available at: `https://your-project-name.up.railway.app`

### B. Frontend Setup (Vercel)

#### Step 1: Update API URL

Edit `frontend/src/services/api.js`:
```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://your-railway-url.up.railway.app/api';
```

Create `.env.production`:
```env
REACT_APP_API_URL=https://your-railway-url.up.railway.app/api
```

#### Step 2: Deploy on Vercel

1. Visit [https://vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Import project
4. Select GitHub repository
5. Configure:
   - Framework: React
   - Root Directory: `frontend`
   - Environment variables:
     ```
     REACT_APP_API_URL=https://your-railway-url.up.railway.app/api
     ```
6. Deploy

Your frontend will be available at: `https://your-project-name.vercel.app`

#### Step 3: Update Backend FRONTEND_URL

Update Railway environment variable:
```
FRONTEND_URL: https://your-project-name.vercel.app
```

---

## 🗄️ Database Setup (MongoDB Atlas)

### Step 1: Create MongoDB Atlas Account

1. Visit [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up (free tier available)
3. Create a project

### Step 2: Create Database Cluster

1. Create M0 (free) cluster
2. Choose region (closest to your users)
3. Create database user:
   - Username: `admin`
   - Password: Generate secure password
4. Whitelist IP addresses:
   - Click "Network Access"
   - Add IP address: `0.0.0.0/0` (for development)
   - For production, add specific IPs

### Step 3: Get Connection String

1. Click "Connect"
2. Choose "Connect your application"
3. Copy connection string:
   ```
   mongodb+srv://admin:PASSWORD@cluster.mongodb.net/news-aggregator?retryWrites=true&w=majority
   ```
4. Replace `admin` and `PASSWORD` with your credentials
5. Use as MONGODB_URI

### Step 4: Verify Connection

Test connection locally before deploying:
```bash
cd backend
MONGODB_URI="your-connection-string" npm start
```

---

## 📝 Environment Variables Checklist

### Frontend (.env.production)
```env
REACT_APP_API_URL=https://your-backend-domain.com/api
```

### Backend (.env on Railway)
```env
MONGODB_URI=mongodb+srv://admin:PASSWORD@cluster.mongodb.net/news-aggregator?retryWrites=true&w=majority
JWT_SECRET=generate-secure-random-string
NEWS_API_KEY=your-news-api-key-from-newsapi.org
PORT=
FRONTEND_URL=https://your-frontend-domain.vercel.app
NODE_ENV=production
```

---

## ✅ Post-Deployment Checklist

- [ ] Backend health check: `https://backend-url/api/health`
- [ ] Can signup new user
- [ ] Can login with existing user
- [ ] Can see news feed
- [ ] Can save articles
- [ ] Can view saved articles
- [ ] Language switcher works
- [ ] Admin dashboard accessible (if admin)
- [ ] No CORS errors
- [ ] No console errors
- [ ] Mobile responsive
- [ ] Database connection working

---

## 🔧 Option 2: Deploy to Heroku (Alternative)

### Backend Deployment

#### Step 1: Install Heroku CLI

```bash
# Download from https://devcenter.heroku.com/articles/heroku-cli
# Or use npm
npm install -g heroku
```

#### Step 2: Login to Heroku

```bash
heroku login
```

#### Step 3: Create Heroku App

```bash
cd backend
heroku create your-app-name
```

#### Step 4: Add Environment Variables

```bash
heroku config:set MONGODB_URI="your-mongodb-uri"
heroku config:set JWT_SECRET="your-secret"
heroku config:set NEWS_API_KEY="your-api-key"
heroku config:set FRONTEND_URL="your-frontend-url"
heroku config:set NODE_ENV="production"
```

#### Step 5: Deploy

```bash
git push heroku main
# Or if deploying subdirectory:
git push heroku `git subtree split --prefix backend main`:main
```

#### Step 6: View Logs

```bash
heroku logs --tail
```

---

## 🌐 Custom Domain Setup

### Add Custom Domain

#### Frontend (Vercel)
1. Go to project settings
2. Add Domain
3. Update DNS records with provider
4. Vercel provides specific DNS records to add

#### Backend (Railway)
1. Go to project settings
2. Add custom domain
3. Update DNS CNAME record

### SSL/HTTPS

- ✅ Vercel: Automatic SSL
- ✅ Railway: Automatic SSL
- ✅ Heroku: Automatic SSL
- ✅ MongoDB Atlas: Automatic SSL

---

## 🔍 Monitoring & Debugging

### Frontend Monitoring
- **Vercel Analytics**: Included in dashboard
- **Sentry**: Add error tracking (optional)
- **Google Analytics**: Track user behavior

### Backend Monitoring
- **Railway/Heroku Logs**: Check deployment logs
- **MongoDB Atlas Monitoring**: Monitor database
- **Sentry**: Add error tracking (optional)

### Health Checks

```bash
# Check backend health
curl https://your-backend-url/api/health

# Check frontend loads
curl https://your-frontend-url

# Test API endpoint
curl -H "Authorization: Bearer YOUR_TOKEN" \
  https://your-backend-url/api/auth/me
```

---

## 🚨 Common Deployment Issues

### CORS Error
```
Error: Access-Control-Allow-Origin

Solution:
1. Update FRONTEND_URL in backend .env
2. Ensure exact domain match (with https://)
3. Redeploy backend
```

### MongoDB Connection Failed
```
Error: connect ENOTFOUND

Solution:
1. Verify MongoDB Atlas connection string
2. Check IP whitelist includes 0.0.0.0/0
3. Test connection locally first
4. Check environment variable is set
```

### News API Error
```
Error: Invalid API key

Solution:
1. Get new API key from newsapi.org
2. Update NEWS_API_KEY in backend
3. Verify key is active
4. Check rate limits not exceeded
```

### Token Verification Failed
```
Error: Invalid token

Solution:
1. Ensure JWT_SECRET is consistent
2. Don't change JWT_SECRET after deployment
3. Clear browser cache/localStorage
4. Regenerate token by logging in again
```

### Frontend Can't Reach Backend
```
Error: 404 or Network Error

Solution:
1. Update REACT_APP_API_URL to correct domain
2. Ensure backend is running
3. Check no typos in URL
4. Verify CORS is configured
5. Check firewall/network rules
```

---

## 🔐 Production Security Checklist

### Backend Security
- ✅ Changed default JWT_SECRET to random string
- ✅ Using strong passwords for MongoDB
- ✅ DATABASE URL uses strong credentials
- ✅ NEWS_API_KEY is secure (not exposed)
- ✅ NODE_ENV is set to "production"
- ✅ Error messages don't expose sensitive info
- ✅ CORS configured for specific domain
- ✅ HTTPS enabled for all API calls

### Frontend Security
- ✅ Using HTTPS only
- ✅ Environment variables for secrets
- ✅ API calls use Authorization header
- ✅ No hardcoded secrets in code
- ✅ Content Security Policy headers set
- ✅ XSS protection enabled

### Database Security
- ✅ MongoDB Atlas cluster password set
- ✅ IP whitelist configured properly
- ✅ Automated backups enabled
- ✅ Authentication required

---

## 📈 Performance Optimization

### Frontend
```bash
# Optimize build
cd frontend
npm run build

# Analyze bundle size
npm install -g source-map-explorer
source-map-explorer 'build/static/js/*.js'
```

### Backend
- Use clustering for multiple cores
- Implement caching with Redis
- Add rate limiting middleware
- Optimize database queries with indexes

### Database
- Create indexes for frequently queried fields
- Monitor slow queries
- Use connection pooling
- Regular maintenance and cleanup

---

## 🔄 Continuous Integration/Deployment (CI/CD)

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: vercel/action@master
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
      - run: echo "Deployed successfully"
```

---

## 📊 Monitoring Checklist

### Weekly Tasks
- [ ] Check error logs
- [ ] Monitor API response times
- [ ] Check database size
- [ ] Review user count
- [ ] Check News API usage

### Monthly Tasks
- [ ] Update dependencies
- [ ] Review security logs
- [ ] Backup database
- [ ] Check disk usage
- [ ] Analyze performance metrics

### Quarterly Tasks
- [ ] Security audit
- [ ] Update all packages
- [ ] Review architecture
- [ ] Plan improvements
- [ ] Check compatibility

---

## 💰 Cost Estimation

### Free Tier Options
- **Vercel**: Free tier included (generous limits)
- **Railway**: Free tier included ($5 credit/month)
- **MongoDB Atlas**: Free tier (512MB storage)
- **News API**: Free tier (500 requests/day)

### Paid Tiers (Recommended for Production)
- **Vercel Pro**: $20/month
- **Railway**: Pay-as-you-go (usually $5-10/month)
- **MongoDB Atlas**: $57/month (dedicated)
- **News API Pro**: $10+/month

### Total Monthly Cost
- **Free Tier**: $0 (for small projects)
- **Small Production**: $15-30/month
- **Large Production**: $50+/month

---

## 🎉 Deployment Complete!

After following these steps, your application should be:
- ✅ Deployed to production
- ✅ Accessible via custom domain
- ✅ Connected to cloud database
- ✅ Running with secure environment variables
- ✅ Ready for users

### Next Steps
1. Share your deployed application
2. Monitor logs and performance
3. Collect user feedback
4. Plan improvements
5. Implement enhancements

---

## 📞 Support

### Deployment Help
- Vercel Support: https://vercel.com/support
- Railway Support: https://railway.app/docs
- Heroku Support: https://devcenter.heroku.com
- MongoDB Help: https://docs.mongodb.com

### Debugging
- Check deployment logs
- Review error messages
- Test locally first
- Check environment variables
- Verify credentials

---

**Congratulations on deploying your application! 🚀**

For questions, refer to the main README.md or ARCHITECTURE.md files.
