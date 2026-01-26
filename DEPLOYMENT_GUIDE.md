# 🚀 Deployment Guide - News Aggregator

## Overview
This guide will help you deploy your full-stack News Aggregator application online for free.

**Deployment Stack:**
- 🗄️ **Database**: MongoDB Atlas (free tier - 512MB)
- 🔧 **Backend**: Render (free tier)
- 🌐 **Frontend**: Vercel (free tier)

---

## Step 1: Set Up MongoDB Atlas (Database)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Create a free account
3. Create a new cluster (choose free tier M0)
4. Click "Connect" → "Connect your application"
5. Copy the connection string, it looks like:
   ```
   mongodb+srv://username:<password>@cluster0.xxxxx.mongodb.net/news-aggregator
   ```
6. Replace `<password>` with your actual password
7. **Save this connection string** - you'll need it for backend deployment

---

## Step 2: Deploy Backend to Render

### 2.1 Prepare Backend Files

1. Create `render.yaml` in the backend folder (already created)
2. Ensure your backend has these environment variables ready

### 2.2 Deploy on Render

1. Go to [Render](https://render.com/) and sign up (use GitHub for easy deployment)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository or upload code
4. Configure:
   - **Name**: `news-aggregator-backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Root Directory**: `backend`

5. Add Environment Variables:
   ```
   MONGODB_URI = [Your MongoDB Atlas connection string]
   JWT_SECRET = [Generate a strong secret: use random string generator]
   PORT = 5000
   NEWS_API_KEY = 4fb1e9d491f742f787b5ac14a09fd323
   FRONTEND_URL = https://your-app.vercel.app
   NODE_ENV = production
   ```

6. Click "Create Web Service"
7. Wait for deployment (3-5 minutes)
8. **Copy your backend URL** (e.g., `https://news-aggregator-backend.onrender.com`)

---

## Step 3: Deploy Frontend to Vercel

### 3.1 Update Frontend API URL

Update `frontend/src/services/api.js` with your backend URL:
```javascript
const API_URL = process.env.REACT_APP_API_URL || 'https://news-aggregator-backend.onrender.com/api';
```

### 3.2 Deploy on Vercel

1. Go to [Vercel](https://vercel.com/) and sign up with GitHub
2. Click "Add New Project"
3. Import your repository
4. Configure:
   - **Framework Preset**: Create React App
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`

5. Add Environment Variable:
   ```
   REACT_APP_API_URL = https://news-aggregator-backend.onrender.com/api
   ```

6. Click "Deploy"
7. Wait for deployment (2-3 minutes)
8. **Your app is live!** 🎉

### 3.3 Update Backend FRONTEND_URL

Go back to Render and update the `FRONTEND_URL` environment variable with your Vercel URL:
```
FRONTEND_URL = https://your-app.vercel.app
```

---

## Step 4: Test Your Deployment

1. Visit your Vercel URL
2. Create an account
3. Test features:
   - ✅ Login/Signup
   - ✅ News feed in all languages
   - ✅ Save articles
   - ✅ Dark mode
   - ✅ Language switching

---

## Important Notes

⚠️ **Free Tier Limitations:**
- Render: App sleeps after 15 min of inactivity (first request may be slow)
- MongoDB Atlas: 512MB storage limit
- Vercel: Unlimited bandwidth for personal projects

🔒 **Security:**
- Never commit `.env` files to GitHub
- Use strong JWT_SECRET in production
- Keep your MongoDB credentials secure

📱 **Custom Domain (Optional):**
- Both Vercel and Render support custom domains
- Configure in their respective dashboards

---

## Troubleshooting

### Backend Issues
- Check Render logs for errors
- Verify MongoDB connection string
- Ensure all environment variables are set

### Frontend Issues
- Check browser console for errors
- Verify API_URL is correct
- Check CORS settings in backend

### CORS Errors
- Ensure FRONTEND_URL matches your Vercel domain exactly
- Check backend CORS configuration

---

## Alternative Deployment Options

### Railway (Backend Alternative)
- Similar to Render
- Better free tier (500 hours/month)
- [Railway.app](https://railway.app/)

### Netlify (Frontend Alternative)
- Similar to Vercel
- Great for static sites
- [Netlify.com](https://www.netlify.com/)

---

## Need Help?

If you encounter issues:
1. Check the logs in Render/Vercel dashboards
2. Verify all environment variables
3. Test backend API endpoints directly
4. Check MongoDB Atlas network access settings

Good luck with your deployment! 🚀
