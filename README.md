# NewsVista - Global News Aggregator

A complete, production-ready multi-language personalized news aggregator web application built with React, Node.js, and MongoDB.

## 🌟 Features

### Authentication & User Management
- User registration and login with JWT authentication
- Secure password hashing with bcryptjs
- Protected routes for authenticated users
- User profiles with preferences

### Multi-Language Support
- English (EN)
- Hindi (हिन्दी - HI)
- Gujarati (ગુજરાતી - GU)
- Language switcher in navbar
- Persistent language preferences

### Personalized News Feed
- Fetch news from external News API
- Category-based filtering (Business, Entertainment, General, Health, Science, Sports, Technology)
- Language-specific news based on user preferences
- Search functionality
- Pagination support

### News Management
- Save/bookmark articles for later reading
- View saved articles
- Remove articles from bookmarks
- Read full articles from external sources
- Article metadata (author, source, publish date)

### Admin Dashboard
- View total users and saved articles
- Language preference statistics
- Popular categories analytics
- Admin-only access control

### User Interface
- Modern, clean, and professional design
- Responsive design (mobile, tablet, desktop)
- Smooth page transitions and navigation
- Beautiful card-based layouts
- Hover effects and animations
- Loading spinners and error messages

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **react-i18next** - Multi-language support
- **CSS3** - Responsive styling

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **News API** - External news source

### Development Tools
- **nodemon** - Auto-reload during development
- **dotenv** - Environment variables

## 📁 Project Structure

```
news-aggregator/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # Authentication logic
│   │   ├── newsController.js     # News fetching logic
│   │   ├── preferencesController.js
│   │   └── adminController.js    # Admin analytics
│   ├── middleware/
│   │   ├── auth.js               # JWT verification
│   │   └── errorHandler.js       # Error handling
│   ├── models/
│   │   ├── User.js               # User schema
│   │   └── SavedArticle.js       # Saved articles schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── newsRoutes.js
│   │   ├── preferencesRoutes.js
│   │   └── adminRoutes.js
│   ├── utils/
│   │   ├── newsAPI.js            # News API service
│   │   ├── passwordUtils.js      # Password hashing
│   │   └── tokenUtils.js         # JWT utilities
│   ├── server.js                 # Express app initialization
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js          # Navigation bar
    │   │   ├── Navbar.css
    │   │   ├── NewsCard.js        # News card component
    │   │   ├── NewsCard.css
    │   │   ├── ProtectedRoute.js  # Route protection
    │   │   ├── Spinner.js         # Loading spinner
    │   │   └── Spinner.css
    │   ├── context/
    │   │   └── AuthContext.js     # Auth state management
    │   ├── hooks/
    │   │   └── useAuth.js         # Custom auth hook
    │   ├── i18n/
    │   │   ├── en.json            # English translations
    │   │   ├── hi.json            # Hindi translations
    │   │   ├── gu.json            # Gujarati translations
    │   │   └── i18n.js            # i18n configuration
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Signup.js
    │   │   ├── AuthPages.css
    │   │   ├── Home.js
    │   │   ├── Home.css
    │   │   ├── CategorySelection.js
    │   │   ├── CategorySelection.css
    │   │   ├── NewsFeed.js
    │   │   ├── NewsFeed.css
    │   │   ├── SavedArticles.js
    │   │   ├── SavedArticles.css
    │   │   ├── AdminDashboard.js
    │   │   └── AdminDashboard.css
    │   ├── services/
    │   │   └── api.js             # API service layer
    │   ├── styles/
    │   │   └── global.css         # Global styles
    │   ├── App.js                 # Main app component
    │   └── index.js               # React entry point
    ├── package.json
    └── .gitignore
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- News API Key (from https://newsapi.org)

### Backend Setup

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create .env file:**
```bash
cp .env.example .env
```

4. **Update .env with your credentials:**
```env
MONGODB_URI=mongodb://localhost:27017/news-aggregator
JWT_SECRET=your_super_secret_key_here
PORT=5000
NEWS_API_KEY=your_newsapi_key_here
FRONTEND_URL=http://localhost:3000
```

5. **Start MongoDB** (if running locally):
```bash
mongod
```

6. **Start the backend server:**
```bash
npm run dev  # Development with nodemon
# or
npm start   # Production mode
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create .env file (optional):**
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. **Start the React development server:**
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile (Protected)

### News
- `GET /api/news/personalized` - Get personalized news (Protected)
- `GET /api/news/category/:category` - Get news by category
- `GET /api/news/search?q=query` - Search news
- `POST /api/news/save` - Save an article (Protected)
- `GET /api/news/saved` - Get saved articles (Protected)
- `DELETE /api/news/saved/:articleId` - Remove saved article (Protected)

### Preferences
- `GET /api/preferences` - Get user preferences (Protected)
- `PUT /api/preferences` - Update user preferences (Protected)

### Admin
- `GET /api/admin/stats` - Get admin statistics (Protected, Admin only)

## 🔐 Authentication Flow

1. User signs up or logs in
2. Backend validates credentials and returns JWT token
3. Token is stored in localStorage on frontend
4. Token is sent with every API request in Authorization header
5. Protected routes verify token before allowing access
6. If token expires, user is redirected to login

## 🎨 UI/UX Features

### Design Highlights
- Modern gradient backgrounds
- Smooth transitions and hover effects
- Professional color scheme
- Mobile-responsive layout
- Accessibility considerations
- Clean typography

### User Experience
- Intuitive navigation flow
- Clear call-to-action buttons
- Loading indicators for async operations
- Error messages and success notifications
- Category selection with visual feedback
- Article cards with images and metadata

## 🌐 Multi-Language Implementation

The app uses `react-i18next` for language management:
- Translations stored in JSON files
- Language switcher in navbar
- Language preference persisted to database
- All UI text is translatable

## 📊 Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  preferredLanguage: String (en|hi|gu),
  selectedCategories: [String],
  role: String (user|admin),
  createdAt: Date,
  updatedAt: Date
}
```

### SavedArticle Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  title: String,
  description: String,
  url: String,
  urlToImage: String,
  source: String,
  author: String,
  publishedAt: Date,
  content: String,
  category: String,
  language: String (en|hi|gu),
  createdAt: Date,
  updatedAt: Date
}
```

## 🧪 Testing the Application

### Test Accounts
Create test accounts in signup or use demo accounts from login page.

### Test Flow
1. Signup with email and password
2. Select favorite news categories
3. Browse personalized news feed
4. Search for specific topics
5. Save articles for later
6. View saved articles
7. Switch language (EN/HI/GU)
8. View admin dashboard (if admin)

## 🚨 Error Handling

- Comprehensive try-catch blocks
- Meaningful error messages
- Automatic token refresh on expiry
- Graceful degradation for API failures
- User-friendly error notifications

## 📈 Performance Optimizations

- Lazy loading of components
- Pagination for news articles
- Efficient state management with React hooks
- API request debouncing
- CSS class reuse and optimization
- Responsive image loading

## 🔒 Security Features

- JWT token-based authentication
- Password hashing with bcryptjs
- CORS enabled for frontend access
- Protected API routes
- Input validation on backend
- XSS protection with React

## 📱 Responsive Breakpoints

- Desktop: 1280px+
- Tablet: 768px - 1279px
- Mobile: < 768px

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Verify network access if using MongoDB Atlas

### News API Key Error
- Get a free API key from https://newsapi.org
- Add it to backend .env as NEWS_API_KEY
- Check API rate limits

### CORS Error
- Ensure backend is running on correct port
- Check FRONTEND_URL in backend .env
- Verify API base URL in frontend services/api.js

### Token Expiration
- Tokens expire after 7 days
- User will be redirected to login page
- Re-login to get a new token

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Docs](https://docs.mongodb.com)
- [News API Documentation](https://newsapi.org/docs)
- [react-i18next Docs](https://react.i18next.com)

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built as a complete full-stack application demonstrating modern web development practices, including:
- Clean code architecture
- RESTful API design
- Multi-language support
- Responsive UI design
- Production-ready error handling
- Professional development workflow

---

**Happy News Aggregating! 📰🌍**
