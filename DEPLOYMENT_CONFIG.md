# 🔐 Deployment Configuration Reference

## Your MongoDB Atlas Credentials (SECURE - DO NOT SHARE)

```
Connection String: mongodb+srv://rajanpatel3042205_db_user:IiE1kxkBlSQxJd1t@cluster0.jqf6sdi.mongodb.net/news-aggregator?retryWrites=true&w=majority
Username: rajanpatel3042205_db_user
Database: news-aggregator
Cluster: cluster0.jqf6sdi.mongodb.net
```

⚠️ **KEEP THIS SECRET** - Never share publicly!

---

## Render Deployment Configuration

### Web Service Settings
```
Name: news-aggregator-backend
Region: (pick closest to you)
Root Directory: backend
Build Command: npm install
Start Command: node server.js
Restart Policy: Always
```

### Environment Variables (Copy Exactly)

```
MONGODB_URI=mongodb+srv://rajanpatel3042205_db_user:IiE1kxkBlSQxJd1t@cluster0.jqf6sdi.mongodb.net/news-aggregator?retryWrites=true&w=majority

JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345

PORT=5000

NEWS_API_KEY=4fb1e9d491f742f787b5ac14a09fd323

FRONTEND_URL=http://localhost:3000

NODE_ENV=production

WEATHER_API_KEY=a4702112cae77ab44d708dd2a64af461
```

**After Vercel deployment, update FRONTEND_URL to your Vercel URL**

---

## Vercel Deployment Configuration

### Project Settings
```
Framework Preset: Create React App
Root Directory: frontend
Build Command: npm run build
Output Directory: build
```

### Environment Variables

```
REACT_APP_API_URL=https://news-aggregator-backend.onrender.com/api
```

(Replace with your actual Render backend URL after deployment)

---

## GitHub Repository Setup

### .gitignore (Already Configured)
```
node_modules/
.env
.env.local
.env.production
build/
dist/
```

### Deploy Steps

```powershell
# 1. Initialize git (if not done)
cd news-aggregator
git init

# 2. Add all files
git add .

# 3. First commit
git commit -m "News Aggregator - Ready for deployment with MongoDB Atlas"

# 4. Create repository on GitHub (https://github.com/new)

# 5. Connect to GitHub
git remote add origin https://github.com/YOUR_USERNAME/news-aggregator.git
git branch -M main
git push -u origin main

# 6. Subsequent updates
git add .
git commit -m "Description of changes"
git push
```

---

## Deployment Checklist

### Before Pushing to GitHub
- [ ] .env file exists with MongoDB Atlas connection
- [ ] .gitignore includes .env (prevents committing secrets)
- [ ] Backend tests locally: `npm start`
- [ ] Frontend tests locally: `npm start`
- [ ] Both can communicate: http://localhost:3000 → http://localhost:5000/api

### Render Setup
- [ ] Create Render account at https://render.com
- [ ] Connect GitHub account
- [ ] New Web Service → Select repository
- [ ] Configure with settings above
- [ ] Add all environment variables
- [ ] Deploy

### Vercel Setup  
- [ ] Create Vercel account at https://vercel.com
- [ ] Connect GitHub account
- [ ] Add New Project → Select repository
- [ ] Configure with settings above
- [ ] Add REACT_APP_API_URL variable
- [ ] Deploy

### Post-Deployment
- [ ] Visit Vercel URL in browser
- [ ] Test login/signup
- [ ] Test news feed
- [ ] Test language switching
- [ ] Test dark mode
- [ ] Test save articles
- [ ] Check browser console for errors
- [ ] Update FRONTEND_URL on Render if needed

---

## Useful Links

- Render Dashboard: https://dashboard.render.com
- Vercel Dashboard: https://vercel.com/dashboard
- MongoDB Atlas: https://cloud.mongodb.com
- GitHub: https://github.com

---

## Troubleshooting

### "MongoDB connection failed"
- Check connection string in MONGODB_URI
- Verify MongoDB Atlas Network Access allows 0.0.0.0/0
- Check username/password is correct

### "CORS errors"
- Verify FRONTEND_URL in backend matches Vercel URL exactly
- No trailing slash in URLs
- Restart backend after changing FRONTEND_URL

### "Build failed on Vercel"
- Check build logs in Vercel dashboard
- Verify package.json has all dependencies
- Ensure no syntax errors in code

### "App sleeps on Render"
- Free tier sleeps after 15 min inactivity
- First request after sleep may take 30-60 seconds
- Upgrade to paid plan for always-on service

---

## Security Notes

1. **Never commit .env to GitHub**
2. **Change JWT_SECRET before production** (see ENV_SETUP_GUIDE.md)
3. **Keep MongoDB credentials secure**
4. **Use strong passwords for all accounts**
5. **Enable 2FA on GitHub, Render, Vercel**
6. **Monitor MongoDB Atlas usage** (512MB free limit)

---

## Next Step

Read [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for step-by-step instructions!

