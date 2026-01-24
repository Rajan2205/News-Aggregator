# COMPLETE FREE DEPLOYMENT GUIDE
# Deploy NewsVista to Render (Backend) + Vercel (Frontend)

## 🎯 DEPLOYMENT OVERVIEW

Your app will be deployed in 2 parts:
1. **Backend (Node.js Express)** → Render.com (FREE)
2. **Frontend (React)** → Vercel (FREE)
3. **Database (MongoDB)** → MongoDB Atlas (FREE)

Total Cost: **$0/month** ✅

---

## 📋 PREREQUISITES

Before deployment, you need:
- [ ] GitHub account (already have: github.com/Rajan2205)
- [ ] MongoDB Atlas account (free at mongodb.com/cloud/atlas)
- [ ] Render account (free at render.com)
- [ ] Vercel account (free at vercel.com)

---

## 🚀 STEP 1: CREATE MONGODB ATLAS DATABASE (FREE)

### A. Sign Up
1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Sign Up"
3. Use your email
4. Verify email

### B. Create Free Cluster
1. Click "Create a deployment"
2. Choose **"Shared"** (FREE)
3. Provider: AWS
4. Region: closest to you
5. Click "Create"

### C. Create Database User
1. Go to "Database Access"
2. Click "Add Database User"
3. Username: `admin`
4. Password: `YourStrongPassword123!`
5. Click "Add User"

### D. Whitelist IP Address
1. Go to "Network Access"
2. Click "Add IP Address"
3. Select "Allow Access from Anywhere" → Add IP **0.0.0.0/0**
4. Click "Confirm"

### E. Get Connection String
1. Go to "Clusters"
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string:
```
mongodb+srv://admin:YourStrongPassword123!@cluster.mongodb.net/news-aggregator?retryWrites=true&w=majority
```

✅ **SAVE THIS CONNECTION STRING**

---

## 🚀 STEP 2: DEPLOY BACKEND TO RENDER (FREE)

### A. Create Render Account
1. Go to https://render.com
2. Click "Get Started"
3. Sign up with GitHub (github.com/Rajan2205)
4. Authorize Render

### B. Deploy Backend Service
1. Click **"New +"** → **"Web Service"**
2. Connect your GitHub repo: **Rajan2205/News-Aggregator**
3. Name: `news-aggregator-backend`
4. Environment: `Node`
5. Build command: `npm install`
6. Start command: `npm start`
7. Instance Type: **Free** (important!)
8. Click **"Create Web Service"**

### C. Add Environment Variables
Wait for deployment page to load, then:

1. Go to **"Environment"** tab
2. Add these variables:

```
MONGODB_URI = mongodb+srv://admin:YourStrongPassword123!@cluster.mongodb.net/news-aggregator?retryWrites=true&w=majority

JWT_SECRET = your-super-secret-jwt-key-change-this-12345

NEWS_API_KEY = 4fb1e9d491f742f787b5ac14a09fd323

FRONTEND_URL = https://your-vercel-app.vercel.app

NODE_ENV = production

WEATHER_API_KEY = a4702112cae77ab44d708dd2a64af461
```

3. Click **"Save"**
4. Render will auto-redeploy

### D. Get Your Backend URL
1. Wait for deployment to complete (green checkmark)
2. Copy the URL shown at top:
```
https://news-aggregator-backend.onrender.com
```

✅ **SAVE THIS URL**

---

## 🚀 STEP 3: DEPLOY FRONTEND TO VERCEL (FREE)

### A. Create Vercel Account
1. Go to https://vercel.com
2. Click "Sign up"
3. Choose GitHub
4. Authorize Vercel with github.com/Rajan2205

### B. Import Your Repository
1. Click **"Import Project"**
2. Click **"Continue with GitHub"**
3. Select: **Rajan2205/News-Aggregator**
4. Click **"Import"**

### C. Configure Settings
1. **Project Name**: `news-aggregator`
2. **Framework**: Select **React**
3. **Root Directory**: Select **frontend** ⭐ IMPORTANT!
4. Click **"Continue"**

### D. Add Environment Variables
1. Under "Environment Variables" section:
   - Name: `REACT_APP_API_URL`
   - Value: `https://news-aggregator-backend.onrender.com/api`
2. Click **"Add"**
3. Click **"Deploy"**

### E. Wait for Deployment
- Vercel will build your React app
- This takes 2-3 minutes
- Once done, you'll see your live URL:
```
https://news-aggregator-xxx.vercel.app
```

✅ **YOUR FRONTEND IS NOW LIVE!**

---

## ✅ VERIFICATION CHECKLIST

Test your deployed app:

1. **Open Frontend URL** in browser
   - Should see NewsVista homepage

2. **Click "Sign Up"**
   - Fill in: Name, Email, Password
   - Should successfully create account

3. **Select News Categories**
   - Choose 3-4 categories
   - Click "Continue to News"

4. **View News Feed**
   - Should see news articles loading
   - Click "Read More" to open article

5. **Save Articles**
   - Click bookmark icon on article
   - Go to "Saved Articles"
   - Should see saved articles

6. **Test Dark Mode** (if enabled)
   - Toggle dark mode in navbar
   - Should switch themes

---

## 🎉 FINAL URLS

Your live application:

| Component | URL |
|-----------|-----|
| **Frontend** | https://news-aggregator-xxx.vercel.app |
| **Backend API** | https://news-aggregator-backend.onrender.com |
| **Database** | MongoDB Atlas (mongodb+srv://...) |

---

## ⚠️ IMPORTANT NOTES

1. **Free Tier Limits:**
   - Render free tier: 750 hours/month (enough for always-on)
   - Vercel: Unlimited free tier
   - MongoDB: 512MB storage (enough for testing)

2. **Database Connection:**
   - Make sure you whitelisted IP 0.0.0.0/0 in MongoDB Atlas
   - Connection should work from anywhere

3. **Environment Variables:**
   - Double-check MONGODB_URI has correct username/password
   - Make sure FRONTEND_URL matches your Vercel URL

4. **If Something Goes Wrong:**
   - Check Render logs in dashboard
   - Check Vercel logs in dashboard
   - Verify environment variables are correct

---

## 📞 SUPPORT

If deployment fails:
1. Check the deployment logs in Render/Vercel dashboard
2. Verify MongoDB Atlas connection string is correct
3. Make sure environment variables are set
4. Check firewall/IP whitelist settings

---

## 🎊 CONGRATULATIONS!

Your NewsVista app is now live on the internet!
Share your URL: https://news-aggregator-xxx.vercel.app

