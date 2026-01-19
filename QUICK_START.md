# 🚀 Quick Start Guide

Get the News Aggregator application up and running in minutes!

## Prerequisites

Before you begin, make sure you have installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org)
- **MongoDB** - [Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **News API Key** - [Get Free Key](https://newsapi.org)
- **Git** (optional)

## 5-Minute Setup

### Step 1: Get API Key (2 minutes)
1. Visit [https://newsapi.org](https://newsapi.org)
2. Click "Get API Key"
3. Sign up with email
4. Verify email
5. Copy your API key

### Step 2: Backend Setup (2 minutes)

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env and add:
# MONGODB_URI=mongodb://localhost:27017/news-aggregator
# JWT_SECRET=your-random-secret-key
# NEWS_API_KEY=your-api-key-from-step-1
# PORT=5000
# FRONTEND_URL=http://localhost:3000

# Start backend
npm run dev
```

Backend running at: `http://localhost:5000`

### Step 3: Frontend Setup (1 minute)

```bash
# In a new terminal, navigate to frontend
cd frontend

# Install dependencies
npm install

# Start frontend
npm start
```

Frontend running at: `http://localhost:3000`

## 🎯 Test the Application

### Create Test Account
1. Click "Sign Up"
2. Fill in details:
   - Name: John Doe
   - Email: john@example.com
   - Password: test123456
3. Click "Sign Up"

### Select Categories
1. Choose 3-4 categories (Tech, Sports, Health)
2. Click "Continue to News"

### View News Feed
1. See personalized news articles
2. Click "Read More" to open articles
3. Click bookmark icon to save articles

### Save Articles
1. Go to "Saved Articles" in navbar
2. See your saved articles
3. Click "Remove" to remove

### Try Admin (if admin)
1. Go to "Admin" in navbar
2. See user statistics
3. View language preferences

### Switch Language
1. Click language buttons (EN/HI/GU) in navbar
2. See UI text change
3. Fetch news in selected language

## 📋 Complete File Checklist

### Backend Files
- ✅ `server.js` - Main server file
- ✅ `config/db.js` - Database connection
- ✅ `models/User.js` - User schema
- ✅ `models/SavedArticle.js` - SavedArticle schema
- ✅ `controllers/authController.js` - Auth logic
- ✅ `controllers/newsController.js` - News logic
- ✅ `controllers/preferencesController.js` - Preferences logic
- ✅ `controllers/adminController.js` - Admin logic
- ✅ `routes/authRoutes.js` - Auth routes
- ✅ `routes/newsRoutes.js` - News routes
- ✅ `routes/preferencesRoutes.js` - Preferences routes
- ✅ `routes/adminRoutes.js` - Admin routes
- ✅ `middleware/auth.js` - JWT middleware
- ✅ `middleware/errorHandler.js` - Error handler
- ✅ `utils/newsAPI.js` - News API service
- ✅ `utils/passwordUtils.js` - Password hashing
- ✅ `utils/tokenUtils.js` - JWT utilities
- ✅ `package.json` - Dependencies
- ✅ `.env.example` - Environment template

### Frontend Files
- ✅ `src/App.js` - Main app component
- ✅ `src/index.js` - React entry point
- ✅ `src/pages/Home.js` - Landing page
- ✅ `src/pages/Login.js` - Login page
- ✅ `src/pages/Signup.js` - Signup page
- ✅ `src/pages/CategorySelection.js` - Category selection
- ✅ `src/pages/NewsFeed.js` - Main news feed
- ✅ `src/pages/SavedArticles.js` - Saved articles
- ✅ `src/pages/AdminDashboard.js` - Admin dashboard
- ✅ `src/components/Navbar.js` - Navigation
- ✅ `src/components/NewsCard.js` - News card
- ✅ `src/components/ProtectedRoute.js` - Route protection
- ✅ `src/components/Spinner.js` - Loading spinner
- ✅ `src/context/AuthContext.js` - Auth context
- ✅ `src/hooks/useAuth.js` - Auth hook
- ✅ `src/services/api.js` - API service
- ✅ `src/i18n/i18n.js` - i18n config
- ✅ `src/i18n/en.json` - English translations
- ✅ `src/i18n/hi.json` - Hindi translations
- ✅ `src/i18n/gu.json` - Gujarati translations
- ✅ `src/styles/global.css` - Global styles
- ✅ `public/index.html` - HTML template
- ✅ `package.json` - Dependencies

### Documentation Files
- ✅ `README.md` - Main documentation
- ✅ `ENV_SETUP_GUIDE.md` - Environment setup
- ✅ `ARCHITECTURE.md` - Architecture details
- ✅ `QUICK_START.md` - This file

## 🆘 Troubleshooting

### "MongoDB connection failed"
```bash
# Start MongoDB (if local)
mongod

# Or use MongoDB Atlas cloud version
# Update MONGODB_URI in .env
```

### "Cannot find module..."
```bash
# Reinstall dependencies
npm install

# Clear npm cache
npm cache clean --force
```

### "API key error"
```bash
# Check News API key
# Visit https://newsapi.org
# Generate new key if needed
# Update NEWS_API_KEY in .env
```

### "Port already in use"
```bash
# Change PORT in .env
# Or kill process using the port
# Windows: netstat -ano | findstr :5000
# Mac/Linux: lsof -i :5000
```

### "CORS error"
```bash
# Make sure backend is running
# Check FRONTEND_URL in backend .env
# Should be http://localhost:3000
```

## 📚 Next Steps

1. **Explore the Code**
   - Read comments in files
   - Understand folder structure
   - Review API endpoints

2. **Customize**
   - Add more categories
   - Change colors in CSS
   - Add more languages
   - Create custom components

3. **Deploy**
   - Frontend: Vercel, Netlify
   - Backend: Heroku, Railway, AWS
   - Database: MongoDB Atlas

4. **Learn More**
   - Read ARCHITECTURE.md for deep dive
   - Check README.md for detailed docs
   - Explore source code

## 🎓 Learn by Doing

### Challenge 1: Add a new language
- Create new JSON translation file
- Update i18n configuration
- Add language button to navbar

### Challenge 2: Add email notifications
- Send email when articles are saved
- Use nodemailer or similar service
- Add email template

### Challenge 3: Add articles filters
- Add date range filter
- Add read time filter
- Add author filter

### Challenge 4: Improve UI
- Add dark mode toggle
- Add animations
- Improve mobile design
- Add new color themes

## 📞 Support

### Common Issues
- Check terminal for error messages
- Review .env file configuration
- Verify all dependencies are installed
- Check MongoDB is running
- Verify News API key is valid

### Resources
- [React Documentation](https://react.dev)
- [Express Documentation](https://expressjs.com)
- [MongoDB Documentation](https://docs.mongodb.com)
- [News API Docs](https://newsapi.org/docs)

## ✅ Verification Checklist

Before considering setup complete:
- [ ] Backend server running on :5000
- [ ] Frontend app running on :3000
- [ ] Can signup with new account
- [ ] Can select categories
- [ ] Can see news articles
- [ ] Can save articles
- [ ] Can switch language
- [ ] No errors in console

## 🎉 Success!

If all items in the checklist are completed, you have successfully set up the News Aggregator application!

**What's Next?**
- Explore the application
- Customize according to your needs
- Deploy to production
- Add new features
- Share with others

---

**Happy Coding! 💻📰**

For detailed documentation, see:
- Main guide: [README.md](README.md)
- Architecture: [ARCHITECTURE.md](ARCHITECTURE.md)
- Environment setup: [ENV_SETUP_GUIDE.md](ENV_SETUP_GUIDE.md)
