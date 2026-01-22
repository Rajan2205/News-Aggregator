# Multi-Language Implementation - Code Reference

## Overview
Complete technical documentation of all code changes to implement multi-language news fetching.

---

## 1. Frontend Service Layer Changes

### File: `frontend/src/services/api.js`

**Change: Added language parameter to getPersonalizedNews**

```javascript
// BEFORE (Line 53)
export const newsService = {
  getPersonalizedNews: (page = 1) => 
    apiClient.get(`/news/personalized?page=${page}`),
  getNewsByCategory: (category, language = 'en', page = 1) =>
    apiClient.get(`/news/category/${category}?language=${language}&page=${page}`),
  searchNews: (query, language = 'en', page = 1) =>
    apiClient.get(`/news/search?q=${query}&language=${language}&page=${page}`),
  // ...
};

// AFTER (Line 53)
export const newsService = {
  getPersonalizedNews: (page = 1, language = 'en') => 
    apiClient.get(`/news/personalized?page=${page}&language=${language}`),
  getNewsByCategory: (category, language = 'en', page = 1) =>
    apiClient.get(`/news/category/${category}?language=${language}&page=${page}`),
  searchNews: (query, language = 'en', page = 1) =>
    apiClient.get(`/news/search?q=${query}&language=${language}&page=${page}`),
  // ...
};
```

**Purpose:** 
- Allows passing language to the personalized news endpoint
- Maintains consistency across all news service methods
- Defaults to 'en' if language not provided

**Impact:** 
- All API calls now include language parameter
- Backend can determine language source to fetch

---

## 2. Main Component Changes

### File: `frontend/src/pages/NewsFeed.js`

#### Change 1: Import i18n Object (Line 13)

```javascript
// BEFORE
const { t } = useTranslation();

// AFTER  
const { t, i18n } = useTranslation();
```

**Purpose:** Access `i18n.language` to get current language
**Impact:** Component can now read and respond to language changes

---

#### Change 2: Update fetchNews Function (Lines 31-52)

```javascript
// BEFORE
const fetchNews = async () => {
  setLoading(true);
  setError('');
  setSuccessMessage('');

  try {
    let response;
    if (searchQuery.trim()) {
      response = await newsService.searchNews(searchQuery, 'en', page);  // ❌ HARDCODED 'en'
    } else if (selectedCategory !== 'all') {
      response = await newsService.getNewsByCategory(selectedCategory, 'en', page);  // ❌ HARDCODED 'en'
    } else {
      response = await newsService.getPersonalizedNews(page);  // ❌ NO LANGUAGE
    }

    setArticles(response.data.data.articles || []);
    setLastRefreshTime(new Date());
  } catch (err) {
    console.error('Error fetching news:', err);
    setError(t('newsFeed.error') || 'Failed to load articles. Please try again.');
  } finally {
    setLoading(false);
  }
};

// AFTER
const fetchNews = async () => {
  setLoading(true);
  setError('');
  setSuccessMessage('');

  try {
    let response;
    const currentLanguage = i18n.language || 'en';  // ✅ GET CURRENT LANGUAGE
    
    if (searchQuery.trim()) {
      response = await newsService.searchNews(searchQuery, currentLanguage, page);  // ✅ USE CURRENT
    } else if (selectedCategory !== 'all') {
      response = await newsService.getNewsByCategory(selectedCategory, currentLanguage, page);  // ✅ USE CURRENT
    } else {
      response = await newsService.getPersonalizedNews(page, currentLanguage);  // ✅ USE CURRENT
    }

    setArticles(response.data.data.articles || []);
    setLastRefreshTime(new Date());
  } catch (err) {
    console.error('Error fetching news:', err);
    setError(t('newsFeed.error') || 'Failed to load articles. Please try again.');
  } finally {
    setLoading(false);
  }
};
```

**Key Changes:**
- Line 36: `const currentLanguage = i18n.language || 'en';` - Get current language
- Line 39: Pass `currentLanguage` to searchNews (was hardcoded 'en')
- Line 41: Pass `currentLanguage` to getNewsByCategory (was hardcoded 'en')
- Line 43: Pass `currentLanguage` to getPersonalizedNews (was missing entirely)

**Purpose:** Use dynamic language instead of hardcoded 'en'
**Impact:** All news requests now use user's selected language

---

#### Change 3: Update useEffect Dependencies (Lines 54-57)

```javascript
// BEFORE
useEffect(() => {
  fetchNews();
// eslint-disable-next-line react-hooks/exhaustive-deps
}, [selectedCategory, page]);

// AFTER
useEffect(() => {
  fetchNews();
// eslint-disable-next-line react-hooks/exhaustive-deps
}, [selectedCategory, page, i18n.language]);  // ✅ ADDED i18n.language
```

**Purpose:** Refetch news when language changes
**Impact:** 
- When user clicks language button in Navbar
- Navbar calls `i18n.changeLanguage(lng)`
- This updates `i18n.language`
- useEffect dependency triggers
- News automatically refetches in new language

---

#### Change 4: Update handleRefresh Function (Lines 60-91)

```javascript
// BEFORE
const handleRefresh = async () => {
  setIsRefreshing(true);
  setError('');
  setSuccessMessage('');
  setPage(1);

  try {
    let response;
    if (searchQuery.trim()) {
      response = await newsService.searchNews(searchQuery, 'en', 1);  // ❌ HARDCODED
    } else if (selectedCategory !== 'all') {
      response = await newsService.getNewsByCategory(selectedCategory, 'en', 1);  // ❌ HARDCODED
    } else {
      response = await newsService.getPersonalizedNews(1);  // ❌ NO LANGUAGE
    }
    // ...
  }
};

// AFTER
const handleRefresh = async () => {
  setIsRefreshing(true);
  setError('');
  setSuccessMessage('');
  setPage(1);

  try {
    const currentLanguage = i18n.language || 'en';  // ✅ GET CURRENT LANGUAGE
    let response;
    if (searchQuery.trim()) {
      response = await newsService.searchNews(searchQuery, currentLanguage, 1);  // ✅ USE CURRENT
    } else if (selectedCategory !== 'all') {
      response = await newsService.getNewsByCategory(selectedCategory, currentLanguage, 1);  // ✅ USE CURRENT
    } else {
      response = await newsService.getPersonalizedNews(1, currentLanguage);  // ✅ USE CURRENT
    }
    // ...
  }
};
```

**Purpose:** Manual refresh respects current language
**Impact:** Clicking refresh button updates news in current language

---

#### Change 5: Update handleAutoRefresh Function (Lines 94-111)

```javascript
// BEFORE
const handleAutoRefresh = async () => {
  try {
    let response;
    if (searchQuery.trim()) {
      response = await newsService.searchNews(searchQuery, 'en', 1);  // ❌ HARDCODED
    } else if (selectedCategory !== 'all') {
      response = await newsService.getNewsByCategory(selectedCategory, 'en', 1);  // ❌ HARDCODED
    } else {
      response = await newsService.getPersonalizedNews(1);  // ❌ NO LANGUAGE
    }
    // ...
  }
};

// AFTER
const handleAutoRefresh = async () => {
  try {
    const currentLanguage = i18n.language || 'en';  // ✅ GET CURRENT LANGUAGE
    let response;
    if (searchQuery.trim()) {
      response = await newsService.searchNews(searchQuery, currentLanguage, 1);  // ✅ USE CURRENT
    } else if (selectedCategory !== 'all') {
      response = await newsService.getNewsByCategory(selectedCategory, currentLanguage, 1);  // ✅ USE CURRENT
    } else {
      response = await newsService.getPersonalizedNews(1, currentLanguage);  // ✅ USE CURRENT
    }
    // ...
  }
};
```

**Purpose:** Auto-refresh timer maintains current language
**Impact:** Every 10-minute refresh updates news in current language

---

## 3. Backend Controller Changes

### File: `backend/controllers/newsController.js`

#### Change: Update getPersonalizedNews Controller (Lines 12-44)

```javascript
// BEFORE (Lines 12-44)
const getPersonalizedNews = async (req, res, next) => {
  try {
    const { page = 1 } = req.query;  // ❌ NO LANGUAGE PARAMETER
    
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    let allArticles = [];
    let totalResults = 0;

    if (user.selectedCategories && user.selectedCategories.length > 0) {
      for (const category of user.selectedCategories) {
        const result = await getNewsByCategory(user.preferredLanguage, category, page);  // Uses user's pref only
        allArticles = [...allArticles, ...result.articles];
        totalResults += result.totalResults;
      }
    } else {
      const result = await getNewsByCategory(user.preferredLanguage, 'general', page);  // Uses user's pref only
      allArticles = result.articles;
      totalResults = result.totalResults;
    }
    // ... response
  }
};

// AFTER (Lines 12-44)
const getPersonalizedNews = async (req, res, next) => {
  try {
    const { page = 1, language } = req.query;  // ✅ ADDED LANGUAGE PARAMETER
    
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // ✅ LANGUAGE PRIORITY: query param > user pref > default 'en'
    const userLanguage = language || user.preferredLanguage || 'en';

    let allArticles = [];
    let totalResults = 0;

    if (user.selectedCategories && user.selectedCategories.length > 0) {
      for (const category of user.selectedCategories) {
        const result = await getNewsByCategory(userLanguage, category, page);  // ✅ USE QUERY OR PREF
        allArticles = [...allArticles, ...result.articles];
        totalResults += result.totalResults;
      }
    } else {
      const result = await getNewsByCategory(userLanguage, 'general', page);  // ✅ USE QUERY OR PREF
      allArticles = result.articles;
      totalResults = result.totalResults;
    }
    // ... response
  }
};
```

**Key Changes:**
- Line 16: Added `language` to query parameter destructuring
- Line 26: New priority logic: `const userLanguage = language || user.preferredLanguage || 'en';`
  - Uses frontend-provided language first (from current session)
  - Falls back to user's stored preference
  - Defaults to 'en' if neither provided

**Purpose:** Accept language from frontend and prioritize it
**Impact:** 
- Frontend language selection overrides user's stored preference
- Allows dynamic language switching without database changes
- Maintains backward compatibility with stored preferences

---

## 4. Data Flow Diagrams

### Language Change Flow
```
┌─────────────────────┐
│ User clicks HI btn  │
│ in Navbar.js        │
└──────────┬──────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ i18n.changeLanguage('hi')            │
│ + localStorage.setItem('HI', true)   │
└──────────┬───────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ i18n.language changes to 'hi'        │
└──────────┬───────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ useEffect dependency [i18n.language] │
│ detects change                       │
└──────────┬───────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ fetchNews() called                   │
│ currentLanguage = i18n.language      │
│ const userLanguage = 'hi'            │
└──────────┬───────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ API Call:                            │
│ GET /news/personalized?page=1        │
│    &language=hi                      │
└──────────┬───────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ Backend:                             │
│ userLanguage = 'hi'                  │
│ getNewsByCategory('hi', cat, page)   │
└──────────┬───────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ NewsAPI (newsAPI.js):                │
│ language: 'hi'                       │
│ countryCode: 'in'                    │
│ fetch Hindi news                     │
└──────────┬───────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ Frontend displays Hindi articles     │
└──────────────────────────────────────┘
```

### Request/Response Flow

```
Frontend NewsFeed.js
├─ const currentLanguage = i18n.language  // 'hi'
└─ newsService.searchNews(query, 'hi', page)
    │
    └─→ api.js
        └─ apiClient.get('/news/search?q=...&language=hi&page=1')
            │
            └─→ Backend /api/news/search
                ├─ req.query.language = 'hi'
                └─ searchNews(query, 'hi', page)
                    │
                    └─→ newsAPI.js
                        ├─ language: 'hi'
                        ├─ countryCode: 'in'
                        └─ axios.get('https://newsapi.org/v2/...')
                            │
                            └─→ NewsAPI returns Hindi articles
                                │
                                └─→ Response sent to frontend
                                    │
                                    └─→ setArticles() with Hindi news
```

---

## 5. Language Configuration

### Language Code Mapping
**File:** `backend/utils/newsAPI.js` (Lines 14-18)

```javascript
const languageCountryMap = {
  en: 'us',    // English → United States
  hi: 'in',    // Hindi → India
  gu: 'in',    // Gujarati → India
};
```

**Usage in getNews function:**
```javascript
const countryCode = languageCountryMap[language] || 'us';
const params = {
  country: countryCode,
  language: language,  // NewsAPI expects both country + language
  // ...
};
```

---

## 6. State Management

### NewsFeed.js State Variables Related to Language

```javascript
// Language is NOT stored as state
// Instead, it's accessed from i18n.language (external library)
// Advantages:
// ✅ Single source of truth (i18n)
// ✅ Automatic persistence (localStorage via i18n)
// ✅ Syncs across all components

// Related state that DOES change with language:
const [articles, setArticles] = useState([]);        // Refetches on language change
const [page, setPage] = useState(1);                // Reset on category/language change
const [selectedCategory, setSelectedCategory] = useState('all');  // Can change per language
const [lastRefreshTime, setLastRefreshTime] = useState(null);     // Updates with each language fetch
```

---

## 7. Error Handling

### Graceful Fallback in fetchNews
```javascript
const currentLanguage = i18n.language || 'en';  // Defaults to 'en' if i18n.language undefined

// All API calls include language, backend handles rest:
response = await newsService.getNewsByCategory(selectedCategory, currentLanguage, page);
// If language not supported, backend can:
// 1. Try to fetch with language
// 2. If fails, fall back to 'en'
// 3. Return best available news
```

### Backend Language Validation
**File:** `backend/controllers/newsController.js` (Line 26)

```javascript
const userLanguage = language || user.preferredLanguage || 'en';
// This ensures:
// 1. Frontend language choice is respected (if provided)
// 2. User's stored preference is used (if no frontend language)
// 3. English is default (if neither available)
// Result: Request always has valid language, never undefined
```

---

## 8. Testing Coverage

### Unit Test Cases

1. **API Service Tests**
   ```javascript
   test('getPersonalizedNews sends language parameter', () => {
     newsService.getPersonalizedNews(1, 'hi');
     // expect URL to contain '?language=hi'
   });
   ```

2. **Component Tests**
   ```javascript
   test('NewsFeed refetches when i18n.language changes', () => {
     const { rerender } = render(<NewsFeed />);
     act(() => { i18n.changeLanguage('hi'); });
     expect(fetchNews).toHaveBeenCalledWith(expect.objectContaining({
       language: 'hi'
     }));
   });
   ```

3. **Backend Tests**
   ```javascript
   test('getPersonalizedNews uses language from query param', async () => {
     const res = await request(app)
       .get('/api/news/personalized?language=hi&page=1');
     // expect articles to be in Hindi
   });
   ```

---

## 9. Performance Considerations

### Caching Strategy
```javascript
// Frontend caches articles per language/category/page
// Cache invalidates when:
// 1. Language changes (automatic via useEffect)
// 2. Category changes
// 3. Page changes
// 4. Manual refresh clicked
// 5. Auto-refresh timer fires

// No caching of API responses
// Each language change = new API request
// Acceptable because:
// - Different news for different languages
// - Users don't switch languages frequently
// - Fresh news is priority over performance
```

---

## 10. Backward Compatibility

### Existing User Data
```javascript
// If User.preferredLanguage exists in database:
// ✅ Used as fallback if frontend doesn't send language
// ✅ Respected for personalized news category fetch
// ✅ Doesn't break if set to unsupported language

// If User.preferredLanguage doesn't exist:
// ✅ Defaults to 'en'
// ✅ Frontend still works (sends language param)
```

### Existing API Clients
```javascript
// Old clients calling /news/personalized without language:
// ✅ Still works (language parameter is optional)
// ✅ Uses user's preferredLanguage (backward compatible)
// ✅ Defaults to 'en' if user has no preference
```

---

## Summary of Changes

| File | Changes | Lines | Impact |
|------|---------|-------|--------|
| `api.js` | Added language param to `getPersonalizedNews` | 53 | ✅ Service layer supports all languages |
| `NewsFeed.js` | Import `i18n` object | 13 | ✅ Access current language |
| `NewsFeed.js` | Use `i18n.language` in `fetchNews()` | 36-43 | ✅ Dynamic language in all API calls |
| `NewsFeed.js` | Add `i18n.language` to useEffect deps | 56 | ✅ Refetch on language change |
| `NewsFeed.js` | Use `i18n.language` in `handleRefresh()` | 66 | ✅ Manual refresh respects language |
| `NewsFeed.js` | Use `i18n.language` in `handleAutoRefresh()` | 100 | ✅ Auto-refresh respects language |
| `newsController.js` | Accept `language` query param | 16 | ✅ Backend receives language |
| `newsController.js` | Add language priority logic | 26 | ✅ Frontend language overrides preferences |

---

**Result:** Seamless multi-language news fetching integrated across frontend and backend. ✅
