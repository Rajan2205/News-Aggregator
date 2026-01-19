# Architecture & Developer Guide

## 🏗️ Application Architecture

### High-Level Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (React.js)                       │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Pages: Login, Signup, Feed, Saved, Admin, Categories  │   │
│  │  Components: Navbar, NewsCard, ProtectedRoute, Spinner │   │
│  │  State: AuthContext (user, token, auth methods)        │   │
│  │  i18n: Multi-language support (EN, HI, GU)            │   │
│  └──────────────────────────────────────────────────────┘   │
│                    ↓ (Axios)                                  │
└─────────────────────────────────────────────────────────────┘
                    API Requests/Responses
                         ↓ ↑
┌─────────────────────────────────────────────────────────────┐
│                   Backend (Express.js)                       │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Routes: /auth, /news, /preferences, /admin           │   │
│  │  Controllers: Handle business logic                   │   │
│  │  Middleware: JWT auth, error handling                 │   │
│  │  Utils: Password hashing, token generation, News API  │   │
│  └──────────────────────────────────────────────────────┘   │
│                    ↓ (Mongoose)                               │
└─────────────────────────────────────────────────────────────┘
                  Database Queries
                       ↓ ↑
┌─────────────────────────────────────────────────────────────┐
│           MongoDB Database                                   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Collections: Users, SavedArticles                    │   │
│  │  Indexes: Email (unique), userId, createdAt           │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                    
                External Services
                       ↓ ↑
┌─────────────────────────────────────────────────────────────┐
│  News API (newsapi.org)                                     │
│  - Provides news articles by category and language          │
└─────────────────────────────────────────────────────────────┘
```

## 📊 Data Flow

### Authentication Flow
```
User Signup/Login
      ↓
Input Validation
      ↓
Password Hash/Compare
      ↓
Generate JWT Token
      ↓
Store Token in localStorage
      ↓
Attach Token to API Requests
      ↓
Server Verifies Token
      ↓
Grant/Deny Access
```

### News Fetching Flow
```
User Selects Categories
      ↓
Save Preferences to DB
      ↓
Fetch News via News API
      ↓
Filter by User Language
      ↓
Display in UI
      ↓
User Can Save Articles
      ↓
Store in SavedArticles Collection
```

## 🔐 Security Architecture

### Authentication & Authorization
- **JWT Tokens**: Stateless authentication
- **Token Storage**: localStorage (with option for httpOnly cookies)
- **Token Expiry**: 7 days
- **Protected Routes**: Frontend checks token, Backend verifies token
- **Password Security**: Bcryptjs with salt rounds = 10

### Input Validation
- Frontend: HTML5 validation + React validation
- Backend: Mongoose schema validation + express-validator
- CORS: Configured to accept only trusted origins

### Database Security
- Passwords stored as hashed values (never plain text)
- Sensitive data not exposed in API responses
- Unique indexes on email field

## 🎯 Component Architecture

### Frontend Components

#### Pages (Smart Components)
- **Login.js**: Handles authentication form
- **Signup.js**: Handles user registration
- **CategorySelection.js**: Lets users choose news categories
- **NewsFeed.js**: Main news display with filtering
- **SavedArticles.js**: Shows user's bookmarks
- **AdminDashboard.js**: Admin statistics
- **Home.js**: Landing page

#### Components (Presentational Components)
- **Navbar.js**: Top navigation with language switcher
- **NewsCard.js**: Individual news article card
- **ProtectedRoute.js**: Route protection wrapper
- **Spinner.js**: Loading indicator

#### Context & Hooks
- **AuthContext.js**: Global authentication state
- **useAuth.js**: Custom hook to access auth context

#### Services
- **api.js**: Centralized API client with request/response interceptors

## 🗄️ Backend Architecture

### Controller Pattern
Each controller handles a specific domain:
```javascript
// Example: newsController.js
export const getPersonalizedNews = async (req, res, next) => {
  // 1. Extract user info from request
  // 2. Fetch user preferences
  // 3. Call external API
  // 4. Process data
  // 5. Send response
}
```

### Middleware Pipeline
```
Request
  ↓
CORS Middleware
  ↓
Body Parser Middleware
  ↓
Authentication Middleware (if protected route)
  ↓
Route Handler
  ↓
Business Logic (Controller)
  ↓
Response
  ↓
Error Handler Middleware (if error)
```

### Error Handling Strategy
```javascript
try {
  // Business logic
} catch (error) {
  // Pass to error handler
  next(error);
}

// Global error handler
app.use((err, req, res, next) => {
  // Format error
  // Send response
});
```

## 📚 State Management

### Frontend State
```javascript
// AuthContext
{
  user: {
    id: string,
    name: string,
    email: string,
    preferredLanguage: 'en'|'hi'|'gu',
    selectedCategories: string[],
    role: 'user'|'admin'
  },
  token: string,
  isAuthenticated: boolean,
  loading: boolean,
  login: (userData, token) => void,
  logout: () => void,
  updateUser: (userData) => void
}

// Component State (useState)
articles: [],
loading: false,
error: '',
selectedCategory: 'all',
page: 1
```

### Backend State
- **Stateless**: Each request is independent
- **Session**: Stored in JWT token (client-side)
- **Database**: Persistent state in MongoDB

## 🔄 Request/Response Cycle

### Typical API Request
```javascript
// Frontend
const response = await newsService.getPersonalizedNews(page);

// Step 1: Axios Request Interceptor
// - Attach JWT token to header
// - Set baseURL and timeout

// Step 2: Backend Receives Request
// - Parse request body
// - Verify JWT middleware
// - Extract userId from token

// Step 3: Controller Logic
// - Query database for user preferences
// - Call external News API
// - Filter and process data

// Step 4: Send Response
// - Format response object
// - Include status code and data

// Step 5: Axios Response Interceptor
// - Check for 401/403 (expired token)
// - Handle errors
// - Return data to component
```

## 🛡️ Middleware Explanation

### Auth Middleware
```javascript
// Verifies JWT token in Authorization header
// Extracts userId and attaches to req.userId
// Returns 401 if token invalid/missing
```

### Error Handler Middleware
```javascript
// Catches all errors
// Formats error messages
// Returns appropriate HTTP status codes
// Handles MongoDB validation errors
// Handles duplicate key errors
```

## 📱 Responsive Design Strategy

### Breakpoints
- **Desktop**: 1280px+ (Full layout)
- **Tablet**: 768px - 1279px (Medium layout)
- **Mobile**: < 768px (Stacked layout)

### CSS Variables for Theming
```css
:root {
  --primary: #2563eb;
  --text-dark: #1f2937;
  --spacing-lg: 1.5rem;
  /* ... more variables ... */
}
```

### Responsive Utilities
```css
@media (max-width: 768px) {
  /* Stack items vertically */
  /* Reduce font sizes */
  /* Adjust padding/margins */
}
```

## 🌍 Multi-Language Implementation

### i18n Setup
```javascript
// i18n.js
i18n
  .use(initReactI18next)
  .init({
    resources: { en, hi, gu },
    fallbackLng: 'en',
    // ... config ...
  });
```

### Usage in Components
```javascript
const { t, i18n } = useTranslation();
t('auth.login') // Returns translated text
i18n.changeLanguage('hi') // Switch language
```

### Translation Files
```json
// en.json
{ "auth": { "login": "Login" } }

// hi.json
{ "auth": { "login": "लॉगिन" } }
```

## 📝 Code Organization Principles

### Single Responsibility
- Each file has one main purpose
- Controllers handle business logic only
- Components handle UI only
- Services handle API calls

### DRY (Don't Repeat Yourself)
- Reusable components (NewsCard, Spinner)
- Utility functions (passwordUtils, tokenUtils)
- Shared services (API service)

### SOLID Principles
- **S**ingle Responsibility: Each file has one job
- **O**pen/Closed: Open for extension, closed for modification
- **L**iskov Substitution: Components are interchangeable
- **I**nterface Segregation: Specific interfaces for components
- **D**ependency Inversion: Depend on abstractions (services)

## 🚀 Performance Optimizations

### Frontend
- Code splitting with React Router
- Lazy loading components
- Memoization with React.memo() (if needed)
- Image optimization
- CSS minification in production

### Backend
- Database indexing on frequently queried fields
- Pagination for large datasets
- Request/response compression
- Connection pooling for database

### Database
```javascript
// Indexes for faster queries
email: { unique: true } // Quick email lookup
userId: { index: true } // Fast user document access
createdAt: { index: true } // Sorting and filtering
```

## 🧪 Testing Recommendations

### Frontend Testing
```javascript
// Unit Tests: Jest + React Testing Library
test('Login form submits correctly', () => {
  // Render component
  // Fill form
  // Click button
  // Assert behavior
});

// Integration Tests: Test components + services
// E2E Tests: Cypress/Playwright for full flows
```

### Backend Testing
```javascript
// Unit Tests: Jest
test('generateToken creates valid JWT', () => {
  // Create token
  // Verify token
  // Assert payload
});

// Integration Tests: Supertest
test('POST /api/auth/login returns token', async () => {
  // Send request
  // Check status
  // Verify token
});
```

## 📈 Scalability Considerations

### Current Limitations
- Single MongoDB instance
- No caching layer
- Stateless (each request independent)
- News API rate limited

### Future Improvements
- Add Redis for caching
- Implement database replication
- Add message queue for async tasks
- Implement pagination with cursor-based approach
- Add rate limiting middleware
- Implement background jobs for news updates
- Add CDN for static assets
- Database sharding for large datasets

## 🔧 Debugging Tips

### Frontend
- Use React DevTools browser extension
- Check browser console for errors
- Use Redux DevTools (if Redux added)
- Network tab to inspect API calls
- localStorage for debugging auth state

### Backend
- Use console.log() or dedicated logger
- Use Postman/Insomnia for API testing
- Check MongoDB Compass for data
- Use NODE_ENV for debug logging
- Check server logs for errors

## 📚 Code Comments Strategy

### When to Comment
- Explain WHY, not WHAT
- Complex algorithms
- Non-obvious implementations
- Important business logic
- Security-critical code

### Example
```javascript
// Good: Explains the why
// We sort by createdAt descending to show newest articles first
const sorted = articles.sort((a, b) => 
  b.createdAt - a.createdAt
);

// Bad: Explains the obvious
// Sort the articles
const sorted = articles.sort(...);
```

## 🎓 Learning Resources

### Concepts Demonstrated
- REST API design
- JWT authentication
- Database design and querying
- React hooks and context
- Multi-language support
- Responsive design
- Error handling
- Security best practices

### Further Learning
- Advanced React patterns (Custom hooks, compound components)
- Testing strategies (Unit, Integration, E2E)
- Database optimization (Indexes, query planning)
- DevOps (CI/CD, containerization)
- Microservices architecture

---

**This guide provides a foundation for understanding and extending the application. Feel free to ask questions or refer to the code comments for clarification.**
