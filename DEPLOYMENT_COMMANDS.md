# 🚀 Quick Deployment Commands

## Before Deployment Checklist

### 1. Test Production Build Locally

```powershell
# Test backend
cd backend
npm install
$env:NODE_ENV="production"
node server.js

# Test frontend build
cd ../frontend
npm install
npm run build
# Test the build folder works
npx serve -s build
```

### 2. Verify Environment Variables

**Backend (.env):**
```
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your-strong-secret
PORT=5000
NEWS_API_KEY=4fb1e9d491f742f787b5ac14a09fd323
FRONTEND_URL=https://your-app.vercel.app
NODE_ENV=production
```

**Frontend (.env):**
```
REACT_APP_API_URL=https://your-backend.onrender.com/api
```

---

## Deploy with Git (Recommended)

### 1. Initialize Git (if not already)

```powershell
cd "c:\Users\rajan\OneDrive\Desktop\CV Project\news-aggregator"
git init
git add .
git commit -m "Initial commit - ready for deployment"
```

### 2. Push to GitHub

```powershell
# Create a new repository on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/news-aggregator.git
git branch -M main
git push -u origin main
```

### 3. Deploy Backend on Render

1. Go to https://render.com
2. Sign in with GitHub
3. New + → Web Service
4. Select your repository
5. Settings:
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `node server.js`
6. Add all environment variables
7. Create Web Service

### 4. Deploy Frontend on Vercel

```powershell
# Install Vercel CLI
npm install -g vercel

# Deploy
cd frontend
vercel

# Follow the prompts:
# Set up and deploy? Yes
# Which scope? (your account)
# Link to existing project? No
# Project name? news-aggregator-frontend
# Directory? ./
# Override settings? Yes
# Build Command? npm run build
# Output Directory? build
# Development Command? npm start
```

Or deploy via Vercel Dashboard:
1. Go to https://vercel.com
2. Import Project → Select repository
3. Root Directory: `frontend`
4. Add environment variable: `REACT_APP_API_URL`

---

## Alternative: Deploy with Railway

### Backend on Railway

```powershell
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Deploy backend
cd backend
railway init
railway up

# Add environment variables in Railway dashboard
```

---

## Environment Variables Summary

### Required for Backend (Render/Railway)
- `MONGODB_URI` - Your MongoDB Atlas connection string
- `JWT_SECRET` - Strong random string (generate with: openssl rand -base64 32)
- `PORT` - 5000
- `NEWS_API_KEY` - 4fb1e9d491f742f787b5ac14a09fd323
- `FRONTEND_URL` - Your Vercel frontend URL
- `NODE_ENV` - production

### Required for Frontend (Vercel)
- `REACT_APP_API_URL` - Your backend URL + /api

---

## Generate Strong JWT Secret

```powershell
# PowerShell
-join ((65..90) + (97..122) + (48..57) | Get-Random -Count 32 | ForEach-Object {[char]$_})

# Or use online generator:
# https://generate-random.org/api-key-generator
```

---

## Verify Deployment

### Check Backend
```powershell
# Test if backend is responding
Invoke-WebRequest -Uri "https://your-backend.onrender.com/api/health"
```

### Check Frontend
1. Visit your Vercel URL
2. Open DevTools → Network tab
3. Check API calls are going to correct backend URL

---

## Update Deployment

### Update Backend
```powershell
git add .
git commit -m "Update backend"
git push
# Render will auto-deploy
```

### Update Frontend
```powershell
git add .
git commit -m "Update frontend"
git push
# Vercel will auto-deploy

# Or use CLI
cd frontend
vercel --prod
```

---

## Rollback (if needed)

### Render
- Go to Dashboard → Deployments
- Click on previous deployment
- Click "Rollback to this version"

### Vercel
```powershell
vercel rollback
```

---

## Monitor Your App

### Render
- Dashboard → Logs (real-time)
- Metrics → CPU/Memory usage

### Vercel
- Dashboard → Deployments → Click deployment
- Runtime Logs

### MongoDB Atlas
- Dashboard → Metrics
- Monitor connections and queries

---

## Common Issues & Solutions

### Backend takes long to respond
- **Cause**: Render free tier sleeps after 15 min inactivity
- **Solution**: First request takes 30-60 seconds. Consider upgrading or using Railway.

### CORS errors
- **Fix**: Update `FRONTEND_URL` in backend to match exact Vercel URL
- **Check**: No trailing slash in URLs

### MongoDB connection fails
- **Fix**: Add `0.0.0.0/0` to MongoDB Atlas Network Access
- **Check**: Connection string is correct with password

### Build fails on Vercel
- **Fix**: Check `package.json` has all dependencies
- **Fix**: Ensure `build` folder is not in `.gitignore`

---

## Cost Estimate

**Current Setup: 100% FREE! 🎉**

- MongoDB Atlas: Free (512MB)
- Render: Free (sleeps after 15 min)
- Vercel: Free (unlimited for personal)

**If you need better performance:**
- Render Pro: $7/month (no sleep)
- MongoDB: $9/month (2GB)
- Vercel Pro: $20/month (advanced features)

Total for premium: ~$36/month

---

## Next Steps

1. ✅ Follow [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) step by step
2. ✅ Test your deployed app thoroughly
3. ✅ Set up custom domain (optional)
4. ✅ Add monitoring/analytics (optional)
5. ✅ Share your live app! 🎉

Good luck! 🚀
